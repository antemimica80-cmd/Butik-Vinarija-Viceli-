import 'server-only';
import type { Locale } from '@/i18n/routing';
import type { Experience } from '@/lib/content-schema';
import { formatEur } from '@/lib/format';
import { stripe, stripeEnabled } from '@/lib/stripe';
import { availability } from '@content/availability';
import { depositOf, setStripeSession, type Booking } from './store';
import { formatDate } from './time';
import { bookedUrl, checkoutUrl, experienceUrl } from './urls';

/**
 * Where the guest pays the deposit for a held booking: Stripe Checkout, or the demo page
 * while no Stripe keys are set. Owner, 22 Dec 2026: only the deposit is charged online.
 */
export async function paymentUrl(b: Booking, exp: Experience): Promise<string> {
  const locale = (b.locale === 'hr' ? 'hr' : 'en') as Locale;
  if (!stripeEnabled() || b.payment_mode === 'demo') return checkoutUrl(locale, b.id, b.token);
  const { deposit, balance } = depositOf(b);
  const hr = locale === 'hr';
  const session = await stripe().checkout.sessions.create({
    mode: 'payment',
    locale,
    customer_email: b.email,
    client_reference_id: b.id,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: 'eur',
          unit_amount: deposit,
          product_data: {
            name: balance > 0 ? `${hr ? 'Polog' : 'Deposit'} ${exp.depositPercent} % — ${exp.name}, Vicelić` : `${exp.name} — Vicelić`,
            description: `${formatDate(b.date, locale)}, ${b.time} · ${b.guests} ${hr ? 'gostiju' : 'guests'} · ${b.id}${
              balance > 0 ? ` · ${hr ? 'ukupno' : 'total'} ${formatEur(b.amount_cents / 100, locale)}, ${hr ? 'ostatak na degustaciji' : 'rest paid at the tasting'} ${formatEur(balance / 100, locale)}` : ''
            }`,
          },
        },
      },
    ],
    metadata: { booking_id: b.id, kind: 'tasting' },
    payment_intent_data: { metadata: { booking_id: b.id, kind: 'tasting' }, description: `Tasting ${b.id}` },
    expires_at: Math.floor(Date.now() / 1000) + Math.max(30, availability.holdMinutes - 2) * 60,
    success_url: bookedUrl(locale, b.id, b.token, '&session_id={CHECKOUT_SESSION_ID}'),
    cancel_url: b.enquiry_id ? `${experienceUrl(locale, exp.slug)}#book` : `${experienceUrl(locale, exp.slug)}?cancelled=${b.id}&t=${b.token}#book`,
  });
  await setStripeSession(b.id, session.id);
  return session.url!;
}
