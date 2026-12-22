/**
 * Booking rules shared by every experience. Per-experience seasons, days, slots
 * and capacity live in experiences.ts. Confirmed by the owner, 15 Dec 2026.
 */
export const availability = {
  timezone: 'Europe/Zagreb',
  /** No bookings closer than this to the start of a slot. */
  leadTimeHours: 12,
  /** How far ahead guests can book. */
  maxAdvanceDays: 270,
  /** How long seats are held while the guest pays. Stripe Checkout needs ≥ 30 min. */
  holdMinutes: 35,
  /** Whole days with no tastings (YYYY-MM-DD). Harvest days, holidays, family days. */
  blackoutDates: [
    // Owner to add later (15 Dec 2026). Single days and slots can also be blocked in /admin.
  ] as string[],
  /**
   * Whether all experiences share one pool of seats per time slot.
   * false = each experience has its own capacity (e.g. The Vineyard Tasting and
   * The Vineyard Table can run at the same time).
   */
  sharedCapacity: false,
  /** One shared calendar: every tasting is private and hosted by the owner (15 Dec 2026). */
  exclusive: true,
  /**
   * Owner, 22 Dec 2026: two separate terraces — two private tastings can run at the same time,
   * of either kind. Each one keeps its terrace for the tasting plus 30 minutes to prepare it.
   * Replaces `exclusive` above.
   */
  terraces: 2,
  prepMinutes: 30,
};
