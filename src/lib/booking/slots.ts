/**
 * Availability — pure functions, no I/O. Given the rules (content files), the
 * seats already taken and the admin-blocked slots, what can a guest book?
 */
import type { Experience } from '@/lib/content-schema';
import { experiences as allExperiences } from '@content/experiences';
import { addDays, dayOfWeek, daysInMonth, inSeason, todayIn, zonedToUtc } from './time';

export type Rules = {
  timezone: string;
  leadTimeHours: number;
  maxAdvanceDays: number;
  blackoutDates: string[];
  sharedCapacity: boolean;
  /**
   * One private group at a time across ALL experiences (owner, 15 Dec 2026: every tasting is
   * private and hosted by him, one shared calendar). A booked slot is full, and any slot of any
   * experience whose time overlaps it is full too.
   */
  exclusive?: boolean;
  /**
   * Owner, 22 Dec 2026: two separate terraces, so two private groups can be hosted at the same
   * time, whatever the tasting. Each booking holds one terrace from its start for the tasting's
   * length plus `prepMinutes` to reset the terrace. With `terraces` set, the taken map counts
   * BOOKINGS per slot key (not seats) and `exclusive` is ignored.
   */
  terraces?: number;
  prepMinutes?: number;
};

export type SlotStatus = 'open' | 'full' | 'past' | 'blocked';
export type Slot = { time: string; status: SlotStatus; remaining: number };
export type DayStatus = 'open' | 'full' | 'closed' | 'request';
export type Day = { date: string; status: DayStatus; slots: Slot[] };

/** Seat counts are keyed by slot. With shared capacity the experience part is '*'. */
export function slotKey(experience: string, date: string, time: string, shared = false) {
  return `${shared ? '*' : experience}|${date}|${time}`;
}

type Ctx = {
  rules: Rules;
  now: Date;
  /** seats taken (paid + live holds) per slot key */
  taken: Map<string, number>;
  /** slot keys (experience-specific) or 'date' strings blocked by the admin */
  blocked: Set<string>;
};

export function dayAvailability(exp: Experience, date: string, ctx: Ctx): Day {
  const { rules, now } = ctx;
  const today = todayIn(rules.timezone, now);
  const last = addDays(today, rules.maxAdvanceDays);
  const season = exp.seasons.find((s) => inSeason(date, s.from, s.to));

  if (date < today || date > last || !season || !season.days.includes(dayOfWeek(date)) || rules.blackoutDates.includes(date) || ctx.blocked.has(date)) {
    return { date, status: 'closed', slots: [] };
  }
  if (season.onRequestOnly) return { date, status: 'request', slots: [] };

  const earliest = now.getTime() + rules.leadTimeHours * 3600_000;
  const capacity = exp.capacityPerSlot;
  const slots: Slot[] = season.slots.map((time) => {
    const start = zonedToUtc(date, time, rules.timezone).getTime();
    if (start < earliest) return { time, status: 'past', remaining: 0 };
    if (ctx.blocked.has(slotKey(exp.slug, date, time))) return { time, status: 'blocked', remaining: 0 };
    if (rules.terraces) {
      if (terracesBusy(exp, date, time, ctx) >= rules.terraces) return { time, status: 'full', remaining: 0 };
      return { time, status: exp.maxGuests >= exp.minGuests ? 'open' : 'full', remaining: exp.maxGuests };
    }
    const taken = ctx.taken.get(slotKey(exp.slug, date, time, rules.sharedCapacity)) ?? 0;
    if (rules.exclusive && clashes(exp, date, time, ctx)) return { time, status: 'full', remaining: 0 };
    const remaining = Math.max(0, Math.min(capacity - taken, exp.maxGuests));
    return { time, status: remaining >= exp.minGuests ? 'open' : 'full', remaining };
  });

  const bookable = slots.filter((s) => s.status !== 'past');
  if (bookable.length === 0) return { date, status: 'closed', slots };
  return { date, status: bookable.some((s) => s.status === 'open') ? 'open' : 'full', slots };
}

/**
 * Terraces: the most bookings (any tasting) running at the same moment during this slot's
 * window [start, start + duration + prep). Bookings are read from the taken map, whose keys
 * carry experience, date and time, so admin-changed slot times still count correctly.
 */
export function terracesBusy(exp: Experience, date: string, time: string, ctx: Ctx) {
  const { timezone, prepMinutes = 0 } = ctx.rules;
  const span = (e: Pick<Experience, 'durationMinutes'>) => (e.durationMinutes + prepMinutes) * 60_000;
  const start = zonedToUtc(date, time, timezone).getTime();
  const end = start + span(exp);
  const intervals: [number, number][] = [];
  for (const [key, n] of ctx.taken) {
    const [slug, d, t] = key.split('|');
    if (d !== date || !t || n <= 0) continue;
    const other = slug === exp.slug ? exp : allExperiences.find((e) => e.slug === slug);
    if (!other) continue;
    const s2 = zonedToUtc(date, t, timezone).getTime();
    const e2 = s2 + span(other);
    if (s2 < end && start < e2) for (let i = 0; i < n; i++) intervals.push([s2, e2]);
  }
  // The peak overlap inside the window is reached at the window start or at some booking's start.
  const points = [start, ...intervals.map(([a]) => a).filter((a) => a > start && a < end)];
  return Math.max(0, ...points.map((p) => intervals.filter(([a, b]) => a <= p && p < b).length));
}

/** Admin-set slot times (per tasting) replace the content times in the bookable (non-request) seasons. */
export function withSlotOverrides(exp: Experience, overrides: Record<string, string[]>): Experience {
  const times = overrides[exp.slug];
  if (!times?.length) return exp;
  return { ...exp, seasons: exp.seasons.map((s) => (s.onRequestOnly ? s : { ...s, slots: times })) };
}

/** Exclusive calendar: does any live booking (this or another experience) overlap this slot? */
function clashes(exp: Experience, date: string, time: string, ctx: Ctx) {
  const { timezone } = ctx.rules;
  const start = zonedToUtc(date, time, timezone).getTime();
  const end = start + exp.durationMinutes * 60_000;
  const list = allExperiences.some((e) => e.slug === exp.slug) ? allExperiences : [...allExperiences, exp];
  for (const other of list) {
    for (const season of other.seasons) {
      for (const t of season.slots) {
        if ((ctx.taken.get(slotKey(other.slug, date, t)) ?? 0) <= 0) continue;
        const s2 = zonedToUtc(date, t, timezone).getTime();
        const e2 = s2 + other.durationMinutes * 60_000;
        if (s2 < end && start < e2) return true;
      }
    }
  }
  return false;
}

export function monthAvailability(exp: Experience, month: string, ctx: Ctx): Day[] {
  return daysInMonth(month).map((date) => dayAvailability(exp, date, ctx));
}

/** Server-side re-check before holding seats. Returns null if bookable, else a reason. */
export function checkBookable(exp: Experience, date: string, time: string, guests: number, ctx: Ctx): string | null {
  if (guests < exp.minGuests) return 'too_few_guests';
  if (guests > exp.maxGuests) return 'too_many_guests';
  const day = dayAvailability(exp, date, ctx);
  if (day.status === 'closed' || day.status === 'request') return 'date_unavailable';
  const slot = day.slots.find((s) => s.time === time);
  if (!slot || slot.status === 'past' || slot.status === 'blocked') return 'slot_unavailable';
  if (slot.remaining < guests) return 'not_enough_seats';
  return null;
}
