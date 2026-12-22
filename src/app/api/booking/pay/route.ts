import { NextResponse } from 'next/server';
import { findExperience, getBooking } from '@/lib/booking/store';
import { paymentUrl } from '@/lib/booking/pay';
import { bookedUrl, experienceUrl } from '@/lib/booking/urls';

export const dynamic = 'force-dynamic';

/**
 * The deposit link sent to a guest once a winter request is confirmed (owner, 22 Dec 2026).
 * Each click opens a fresh payment session, so the link keeps working while the booking is held.
 */
export async function GET(req: Request) {
  const u = new URL(req.url);
  const b = await getBooking(u.searchParams.get('b') ?? '', u.searchParams.get('t') ?? '');
  if (!b) return new NextResponse('Not found', { status: 404 });
  const locale = b.locale === 'hr' ? 'hr' : 'en';
  const exp = findExperience(b.experience);
  if (b.status === 'paid') return NextResponse.redirect(bookedUrl(locale, b.id, b.token), 303);
  const live = b.status === 'held' && b.hold_expires_at && new Date(b.hold_expires_at).getTime() > Date.now();
  if (!live || !exp) return NextResponse.redirect(`${experienceUrl(locale, exp?.slug)}?expired=1`, 303);
  try {
    return NextResponse.redirect(await paymentUrl(b, exp), 303);
  } catch (e) {
    console.error('[pay]', e);
    return new NextResponse('Payment is temporarily unavailable. Please try again in a few minutes.', { status: 502 });
  }
}
