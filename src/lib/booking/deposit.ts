/** Deposit maths, shared by the booking form (browser) and the server. Owner, 22 Dec 2026: 30 % online, the rest at the tasting. */

/** What is paid online now, and what is left for the day. Old rows without a deposit were paid in full. */
export function depositOf(b: { amount_cents: number; deposit_cents: number | null }) {
  const deposit = b.deposit_cents ?? b.amount_cents;
  return { deposit, balance: b.amount_cents - deposit };
}

/** Deposit for a total in cents, from the tasting's percentage, rounded to whole euros. */
export function depositFor(exp: { depositPercent: number }, totalCents: number) {
  const pct = Math.max(0, Math.min(100, exp.depositPercent));
  if (pct >= 100) return totalCents;
  return Math.round((totalCents * pct) / 100 / 100) * 100;
}
