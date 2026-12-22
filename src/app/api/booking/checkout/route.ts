import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createHold, findExperience, releaseHold } from '@/lib/booking/store';
import { checkoutUrl } from '@/lib/booking/urls';
import { paymentUrl } from '@/lib/booking/pay';
import { stripeEnabled } from '@/lib/stripe';

export const dynamic = 'force-dynamic';

const body = z.object({
  experience: z.string(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  adults: z.number().int().min(1).max(50),
  children: z.number().int().min(0).max(50),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(6).max(40),
  notes: z.string().trim().max(1000).default(''),
  locale: z.enum(['en', 'hr']),
  terms: z.literal(true),
  website: z.string().max(0).optional(), // honeypot
});

export async function POST(req: Request) {
  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: 'invalid', fields: parsed.error.issues.map((i) => i.path.join('.')) }, { status: 400 });
  }
  const input = parsed.data;
  const exp = findExperience(input.experience);
  if (!exp) return NextResponse.json({ error: 'invalid', fields: ['experience'] }, { status: 400 });

  const mode = stripeEnabled() ? 'stripe' : 'demo';
  const hold = await createHold({ ...input, experience: exp, paymentMode: mode });
  if (!hold.ok) return NextResponse.json({ error: hold.reason }, { status: 409 });
  const b = hold.booking;

  if (mode === 'demo') return NextResponse.json({ url: checkoutUrl(input.locale, b.id, b.token), mode });

  try {
    return NextResponse.json({ url: await paymentUrl(b, exp), mode });
  } catch (e) {
    console.error('[checkout]', e);
    await releaseHold(b.id, 'cancelled');
    return NextResponse.json({ error: 'generic' }, { status: 502 });
  }
}
