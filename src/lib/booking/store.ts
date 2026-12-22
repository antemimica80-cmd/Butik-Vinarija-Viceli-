import 'server-only';
import { randomBytes } from 'node:crypto';
import { db, type Query } from '@/lib/db';
import { availability } from '@content/availability';
import { experiences } from '@content/experiences';
import type { Experience } from '@/lib/content-schema';
import { depositFor } from './deposit';
import { checkBookable, monthAvailability, slotKey, terracesBusy, withSlotOverrides, type Rules } from './slots';

export const rules: Rules = availability;

export { depositFor, depositOf } from './deposit';

export type Booking = {
  id: string;
  token: string;
  experience: string;
  date: string;
  time: string;
  slot_key: string;
  adults: number;
  children: number;
  guests: number;
  amount_cents: number;
  currency: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
  locale: string;
  status: 'held' | 'paid' | 'cancelled' | 'expired';
  hold_expires_at: string | null;
  stripe_session_id: string | null;
  payment_mode: 'demo' | 'stripe';
  created_at: string;
  paid_at: string | null;
  emails_sent_at: string | null;
  /** Owner, 22 Dec 2026: the part paid online (30 %); the rest is paid at the tasting. Null on old rows = paid in full. */
  deposit_cents: number | null;
  enquiry_id: string | null;
};



export function findExperience(slug: string): Experience | undefined {
  return experiences.find((e) => e.slug === slug);
}

/** Seats that count against capacity: paid bookings and holds that have not expired. */
const LIVE = `(status = 'paid' OR (status = 'held' AND hold_expires_at > now()))`;
/** With terraces each booking is one private group: count bookings, not seats. */
const COUNT = rules.terraces ? 'COUNT(*)::int' : 'SUM(guests)::int';

async function takenFor(q: Query, keys: string[]) {
  const taken = new Map<string, number>();
  if (keys.length === 0) return taken;
  const rows = await q<{ slot_key: string; n: number }>(
    `SELECT slot_key, ${COUNT} AS n FROM bookings WHERE slot_key = ANY($1) AND ${LIVE} GROUP BY slot_key`,
    [keys],
  );
  for (const r of rows) taken.set(r.slot_key, Number(r.n));
  return taken;
}

async function takenOnDate(q: Query, date: string) {
  const rows = await q<{ slot_key: string; n: number }>(
    `SELECT slot_key, ${COUNT} AS n FROM bookings WHERE date = $1 AND ${LIVE} GROUP BY slot_key`,
    [date],
  );
  return new Map(rows.map((r) => [r.slot_key, Number(r.n)]));
}

/** Blocked keys are either a whole date ('2026-10-11') or one slot ('vineyard-tasting|2026-10-11|11:00'). */
async function blockedSet(q: Query, datePrefix: string) {
  const rows = await q<{ key: string }>(`SELECT key FROM blocked WHERE key LIKE $1`, [`%${datePrefix}%`]);
  return new Set(rows.map((r) => r.key));
}

export async function getMonth(base: Experience, month: string, now = new Date()) {
  const { query } = await db();
  const exp = withSlotOverrides(base, await getSlotOverrides(query));
  const rows = await query<{ slot_key: string; n: number }>(
    `SELECT slot_key, ${COUNT} AS n FROM bookings WHERE date LIKE $1 AND ${LIVE} GROUP BY slot_key`,
    [`${month}-%`],
  );
  const taken = new Map(rows.map((r) => [r.slot_key, Number(r.n)]));
  const blocked = await blockedSet(query, month);
  return monthAvailability(exp, month, { rules, now, taken, blocked });
}

// ── Slot times set by the owner in /admin (owner, 22 Dec 2026) ─────────────

export async function getSlotOverrides(q?: Query): Promise<Record<string, string[]>> {
  const query = q ?? (await db()).query;
  const rows = await query<{ value: Record<string, string[]> }>(`SELECT value FROM settings WHERE key = 'slots'`);
  return rows[0]?.value ?? {};
}

export async function setSlotOverride(experience: string, times: string[] | null) {
  const { query } = await db();
  const current = await getSlotOverrides(query);
  if (times && times.length) current[experience] = times;
  else delete current[experience];
  await query(`INSERT INTO settings (key, value, updated_at) VALUES ('slots', $1, now()) ON CONFLICT (key) DO UPDATE SET value = $1, updated_at = now()`, [JSON.stringify(current)]);
}

function newId() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = randomBytes(6);
  return 'VCL-' + Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('');
}

export type HoldInput = {
  experience: Experience;
  date: string;
  time: string;
  adults: number;
  children: number;
  name: string;
  email: string;
  phone: string;
  notes: string;
  locale: string;
  paymentMode: 'demo' | 'stripe';
};

/**
 * Hold seats for the guest while they pay. The per-slot advisory lock makes
 * "check remaining seats, then insert" atomic, so two guests can never take the last seats.
 */
export async function createHold(input: HoldInput): Promise<{ ok: true; booking: Booking } | { ok: false; reason: string }> {
  const { date, time, adults, children } = input;
  const guests = adults + children;
  const price = input.experience.pricePerPerson;
  if (price === 'TBD') return { ok: false, reason: 'price_tbd' };
  const total = adults * price * 100;
  const deposit = depositFor(input.experience, total);
  const key = slotKey(input.experience.slug, date, time, rules.sharedCapacity);
  const { tx } = await db();

  return tx(async (q) => {
    // Shared calendar (terraces / exclusive): lock the whole day and look at every booking on it.
    const wholeDay = rules.terraces || rules.exclusive;
    await q(`SELECT pg_advisory_xact_lock(hashtext($1))`, [wholeDay ? `day|${date}` : key]);
    const exp = withSlotOverrides(input.experience, await getSlotOverrides(q));
    const taken = wholeDay ? await takenOnDate(q, date) : await takenFor(q, [key]);
    const blocked = await blockedSet(q, date);
    const reason = checkBookable(exp, date, time, guests, { rules, now: new Date(), taken, blocked });
    if (reason) return { ok: false as const, reason };

    const rows = await q<Booking>(
      `INSERT INTO bookings (id, token, experience, date, time, slot_key, adults, children, guests, amount_cents, name, email, phone, notes, locale, status, hold_expires_at, payment_mode, deposit_cents)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,'held', now() + ($16 || ' minutes')::interval, $17, $18)
       RETURNING *`,
      [
        newId(),
        randomBytes(18).toString('base64url'),
        exp.slug,
        date,
        time,
        key,
        adults,
        children,
        guests,
        total,
        input.name,
        input.email,
        input.phone,
        input.notes,
        input.locale,
        String(availability.holdMinutes),
        input.paymentMode,
        deposit,
      ],
    );
    return { ok: true as const, booking: rows[0] };
  });
}

export async function getBooking(id: string, token?: string): Promise<Booking | null> {
  const { query } = await db();
  const rows = await query<Booking>(`SELECT * FROM bookings WHERE id = $1`, [id]);
  const b = rows[0];
  if (!b || (token !== undefined && b.token !== token)) return null;
  return b;
}

export async function setStripeSession(id: string, sessionId: string) {
  const { query } = await db();
  await query(`UPDATE bookings SET stripe_session_id = $2 WHERE id = $1`, [id, sessionId]);
}

/**
 * Mark a booking paid. Idempotent. A paid hold that had already expired is still
 * honoured (the guest paid) — the winery is told if that overbooks the slot.
 * Returns the booking and whether this call is the one that confirmed it.
 */
export async function markPaid(id: string): Promise<{ booking: Booking; firstTime: boolean } | null> {
  const { query } = await db();
  const rows = await query<Booking>(
    `UPDATE bookings SET status = 'paid', paid_at = now(), hold_expires_at = NULL WHERE id = $1 AND status IN ('held','expired') RETURNING *`,
    [id],
  );
  if (rows[0]) return { booking: rows[0], firstTime: true };
  const existing = await getBooking(id);
  return existing ? { booking: existing, firstTime: false } : null;
}

/** Claim the right to send confirmation emails exactly once. */
export async function claimEmails(id: string): Promise<boolean> {
  const { query } = await db();
  const rows = await query(`UPDATE bookings SET emails_sent_at = now() WHERE id = $1 AND emails_sent_at IS NULL RETURNING id`, [id]);
  return rows.length > 0;
}

export async function releaseHold(id: string, status: 'expired' | 'cancelled' = 'expired') {
  const { query } = await db();
  await query(`UPDATE bookings SET status = $2 WHERE id = $1 AND status = 'held'`, [id, status]);
}

export async function slotOverbooked(b: Booking) {
  const exp = findExperience(b.experience);
  if (!exp) return false;
  const { query } = await db();
  if (rules.terraces) {
    // The booking itself is in the count, so more than the number of terraces means a clash.
    const taken = await takenOnDate(query, b.date);
    return terracesBusy(exp, b.date, b.time, { rules, now: new Date(), taken, blocked: new Set() }) > rules.terraces;
  }
  const taken = await takenFor(query, [b.slot_key]);
  return (taken.get(b.slot_key) ?? 0) > exp.capacityPerSlot;
}

// ── Admin ────────────────────────────────────────────────────────────────

export async function listBookings(from: string) {
  const { query } = await db();
  return query<Booking>(`SELECT * FROM bookings WHERE date >= $1 AND ${LIVE} ORDER BY date, time, created_at`, [from]);
}

export async function listBlocked() {
  const { query } = await db();
  return query<{ key: string; reason: string }>(`SELECT key, reason FROM blocked ORDER BY key`);
}

export async function setBlocked(key: string, blocked: boolean, reason = '') {
  const { query } = await db();
  if (blocked) await query(`INSERT INTO blocked (key, reason) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET reason = $2`, [key, reason]);
  else await query(`DELETE FROM blocked WHERE key = $1`, [key]);
}

export async function saveEnquiry(kind: 'trade' | 'winter', payload: Record<string, unknown>) {
  const { query } = await db();
  const id = `${kind}-${Date.now()}-${randomBytes(3).toString('hex')}`;
  await query(`INSERT INTO enquiries (id, kind, payload) VALUES ($1, $2, $3)`, [id, kind, JSON.stringify(payload)]);
  return id;
}

// ── Winter tastings on request (owner, 22 Dec 2026) ───────────────────────
// The guest sends a request; once the owner confirms a time in /admin, a booking is held for
// a few days and the guest gets a link to pay the deposit.

export type WinterEnquiry = {
  id: string;
  created_at: string;
  booking_id: string | null;
  payload: {
    experience: string;
    date: string;
    time?: string;
    guests: number;
    adults?: number;
    children?: number;
    name: string;
    email: string;
    phone?: string;
    message?: string;
    locale?: string;
  };
};

export async function listWinterEnquiries(limit = 30) {
  const { query } = await db();
  return query<WinterEnquiry>(`SELECT id, created_at, booking_id, payload FROM enquiries WHERE kind = 'winter' ORDER BY created_at DESC LIMIT $1`, [limit]);
}

/** Days a confirmed winter request stays reserved while the guest pays the deposit. */
export const REQUEST_HOLD_DAYS = 5;

export async function holdFromEnquiry(
  enquiryId: string,
  time: string,
  paymentMode: 'demo' | 'stripe',
): Promise<{ ok: true; booking: Booking } | { ok: false; reason: string }> {
  const { tx } = await db();
  return tx(async (q) => {
    const rows = await q<WinterEnquiry>(`SELECT id, created_at, booking_id, payload FROM enquiries WHERE id = $1`, [enquiryId]);
    const e = rows[0];
    if (!e) return { ok: false as const, reason: 'not_found' };
    if (e.booking_id) return { ok: false as const, reason: 'already_confirmed' };
    const p = e.payload;
    const exp = findExperience(p.experience);
    if (!exp || exp.pricePerPerson === 'TBD') return { ok: false as const, reason: 'experience' };
    if (!/^\d{2}:\d{2}$/.test(time)) return { ok: false as const, reason: 'time' };
    const adults = Math.max(1, p.adults ?? p.guests);
    const children = Math.max(0, p.children ?? p.guests - adults);
    await q(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`day|${p.date}`]);
    const taken = await takenOnDate(q, p.date);
    const blocked = await blockedSet(q, p.date);
    if (blocked.has(p.date)) return { ok: false as const, reason: 'blocked' };
    if (rules.terraces && terracesBusy(exp, p.date, time, { rules, now: new Date(), taken, blocked }) >= rules.terraces) {
      return { ok: false as const, reason: 'busy' };
    }
    const total = adults * exp.pricePerPerson * 100;
    const ins = await q<Booking>(
      `INSERT INTO bookings (id, token, experience, date, time, slot_key, adults, children, guests, amount_cents, name, email, phone, notes, locale, status, hold_expires_at, payment_mode, deposit_cents, enquiry_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,'held', now() + ($16 || ' days')::interval, $17, $18, $19)
       RETURNING *`,
      [
        newId(),
        randomBytes(18).toString('base64url'),
        exp.slug,
        p.date,
        time,
        slotKey(exp.slug, p.date, time, rules.sharedCapacity),
        adults,
        children,
        adults + children,
        total,
        p.name,
        p.email,
        p.phone ?? '',
        p.message ?? '',
        p.locale === 'hr' ? 'hr' : 'en',
        String(REQUEST_HOLD_DAYS),
        paymentMode,
        depositFor(exp, total),
        e.id,
      ],
    );
    await q(`UPDATE enquiries SET booking_id = $2 WHERE id = $1`, [e.id, ins[0].id]);
    return { ok: true as const, booking: ins[0] };
  });
}
