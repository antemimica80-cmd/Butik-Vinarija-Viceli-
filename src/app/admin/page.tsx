import { revalidatePath } from 'next/cache';
import { experiences } from '@content/experiences';
import { availability } from '@content/availability';
import { REQUEST_HOLD_DAYS, depositOf, getSlotOverrides, holdFromEnquiry, listBlocked, listBookings, listWinterEnquiries, setBlocked, setSlotOverride } from '@/lib/booking/store';
import { sendDepositLink } from '@/lib/booking/confirm';
import { stripeEnabled } from '@/lib/stripe';
import { formatDate, todayIn } from '@/lib/booking/time';
import { formatEur } from '@/lib/format';
import { getStock, listOrders, setAvailable } from '@/lib/shop/store';
import { wines } from '@content/wines';
import { addressLines } from '@/lib/shop/confirm';

export const dynamic = 'force-dynamic';

async function block(form: FormData) {
  'use server';
  const date = String(form.get('date') ?? '');
  const exp = String(form.get('experience') ?? '');
  const time = String(form.get('time') ?? '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
  const key = exp && time ? `${exp}|${date}|${time}` : date;
  await setBlocked(key, true, String(form.get('reason') ?? ''));
  revalidatePath('/admin');
}

async function toggleWine(form: FormData) {
  'use server';
  await setAvailable(String(form.get('wine')), form.get('available') === '1');
  revalidatePath('/admin');
}

/** Owner, 22 Dec 2026: change the April–October times of a tasting without a developer. */
async function saveSlots(form: FormData) {
  'use server';
  const exp = String(form.get('experience') ?? '');
  if (!experiences.some((e) => e.slug === exp)) return;
  if (form.get('reset') === '1') {
    await setSlotOverride(exp, null);
  } else {
    const times = [...new Set(String(form.get('times') ?? '').match(/\b([01]\d|2[0-3]):[0-5]\d\b/g) ?? [])].sort();
    if (times.length) await setSlotOverride(exp, times);
  }
  revalidatePath('/admin');
}

/** Winter request: confirm a time, hold it for a few days and email the guest a deposit link. */
async function confirmRequest(form: FormData) {
  'use server';
  const id = String(form.get('id') ?? '');
  const time = String(form.get('time') ?? '').trim();
  const res = await holdFromEnquiry(id, time, stripeEnabled() ? 'stripe' : 'demo');
  if (res.ok) await sendDepositLink(res.booking, REQUEST_HOLD_DAYS).catch((e) => console.error('[deposit link]', e));
  else console.error('[confirm request]', id, res.reason);
  revalidatePath('/admin');
}

async function unblock(form: FormData) {
  'use server';
  await setBlocked(String(form.get('key')), false);
  revalidatePath('/admin');
}

export default async function Admin() {
  const today = todayIn(availability.timezone);
  const [bookings, blocked, orders, stock, overrides, winter] = await Promise.all([listBookings(today), listBlocked(), listOrders(50), getStock(), getSlotOverrides(), listWinterEnquiries()]);
  const byDate = Map.groupBy(bookings, (b) => b.date);
  const paid = bookings.filter((b) => b.status === 'paid');

  return (
    <main className="container-x py-10">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="text-display-m font-light" style={{ fontFamily: 'Georgia, serif' }}>
          Rezervacije
        </h1>
        <p className="font-mono text-sm text-ink-soft">
          {paid.length} plaćenih · {paid.reduce((n, b) => n + b.guests, 0)} gostiju · ukupno {formatEur(paid.reduce((n, b) => n + b.amount_cents, 0) / 100, 'hr')} · pologa plaćeno {formatEur(paid.reduce((n, b) => n + depositOf(b).deposit, 0) / 100, 'hr')}
        </p>
      </div>

      <section className="mt-10">
        {bookings.length === 0 && <p className="text-ink-soft">Nema nadolazećih rezervacija.</p>}
        {[...byDate.entries()].map(([date, list]) => (
          <div key={date} className="mb-8">
            <h2 className="label mb-3 text-sun-deep">{formatDate(date, 'hr')}</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[56rem] table-fixed border-collapse text-sm">
                <colgroup>
                  <col className="w-16" />
                  <col className="w-40" />
                  <col className="w-14" />
                  <col className="w-64" />
                  <col />
                  <col className="w-32" />
                  <col className="w-44" />
                </colgroup>
                <tbody>
                  {list.map((b) => (
                    <tr key={b.id} className="border-b border-basalt/10 align-top">
                      <td className="py-2 pr-3 font-mono">{b.time}</td>
                      <td className="py-2 pr-3">{experiences.find((e) => e.slug === b.experience)?.name}</td>
                      <td className="py-2 pr-3 font-mono">
                        {b.adults}+{b.children}
                      </td>
                      <td className="py-2 pr-3">
                        {b.name}
                        <br />
                        <a className="text-ink-soft underline" href={`mailto:${b.email}`}>
                          {b.email}
                        </a>{' '}
                        {b.phone && (
                          <a className="text-ink-soft underline" href={`https://wa.me/${b.phone.replace(/\D/g, '')}`}>
                            {b.phone}
                          </a>
                        )}
                      </td>
                      <td className="py-2 pr-3 text-ink-soft">{b.notes}</td>
                      <td className="py-2 pr-3 font-mono">
                        {formatEur(b.amount_cents / 100, 'hr')}
                        {depositOf(b).balance > 0 && (
                          <span className="block text-xs text-ink-soft">
                            polog {formatEur(depositOf(b).deposit / 100, 'hr')}
                            <br />
                            ostatak {formatEur(depositOf(b).balance / 100, 'hr')}
                          </span>
                        )}
                      </td>
                      <td className="py-2 font-mono text-xs">
                        <span className={b.status === 'paid' ? 'text-basalt' : 'text-sun-deep'}>{b.status === 'paid' ? 'PLAĆENO' : 'ČEKA PLAĆANJE'}</span>
                        <br />
                        {b.id} · {b.payment_mode}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-display-s font-light" style={{ fontFamily: 'Georgia, serif' }}>
            Narudžbe
          </h2>
          <div className="flex flex-wrap gap-2 text-sm">
            {wines.map((w) => {
              const on = (stock[w.slug] ?? 0) > 0;
              return (
                <form key={w.slug} action={toggleWine} className="flex items-center gap-2 border border-basalt/20 px-3 py-1.5">
                  <input type="hidden" name="wine" value={w.slug} />
                  <input type="hidden" name="available" value={on ? '0' : '1'} />
                  <span>{w.name}:</span>
                  <strong className={on ? '' : 'text-plavac'}>{on ? 'Dostupno' : 'Rasprodano'}</strong>
                  <button type="submit" className="underline">{on ? 'označi rasprodano' : 'vrati u prodaju'}</button>
                </form>
              );
            })}
          </div>
        </div>
        {orders.length === 0 && <p className="mt-4 text-ink-soft">Nema plaćenih narudžbi.</p>}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[56rem] border-collapse text-sm">
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-basalt/10 align-top">
                  <td className="py-2 pr-3 font-mono text-xs">
                    {o.id}
                    <br />
                    {o.paid_at && new Date(o.paid_at).toLocaleString('hr-HR', { timeZone: 'Europe/Zagreb' })}
                  </td>
                  <td className="py-2 pr-3">
                    {o.lines.map((x) => (
                      <span key={x.sku} className="block">
                        {x.qty} × {x.name} · {x.format}
                      </span>
                    ))}
                  </td>
                  <td className="py-2 pr-3">
                    {o.name}
                    <br />
                    <a className="text-ink-soft underline" href={`mailto:${o.email}`}>
                      {o.email}
                    </a>{' '}
                    {o.phone}
                  </td>
                  <td className="py-2 pr-3 text-ink-soft">{'pickup' in o.address ? 'Preuzimanje na imanju' : addressLines(o).slice(1).join(', ')}</td>
                  <td className="py-2 pr-3 font-mono">{formatEur(o.total_cents / 100, 'hr')}</td>
                  <td className="py-2 font-mono text-xs">
                    {o.stock_ok === false ? <span className="text-plavac">⚠ ZALIHE</span> : 'OK'} · {o.payment_mode}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Owner, 22 Dec 2026: winter (November–March) tastings are on request */}
      <section className="mt-14">
        <h2 className="text-display-s font-light" style={{ fontFamily: 'Georgia, serif' }}>
          Zimski upiti
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          Potvrdite vrijeme i gost odmah dobiva e-poštu s poveznicom za uplatu pologa. Termin ostaje rezerviran {REQUEST_HOLD_DAYS} dana; kad gost plati, stiže uobičajena potvrda.
        </p>
        {winter.length === 0 && <p className="mt-4 text-ink-soft">Nema upita.</p>}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[56rem] border-collapse text-sm">
            <tbody>
              {winter.map((e) => {
                const p = e.payload;
                const name = experiences.find((x) => x.slug === p.experience)?.name ?? p.experience;
                const held = bookings.find((b) => b.id === e.booking_id);
                return (
                  <tr key={e.id} className="border-b border-basalt/10 align-top">
                    <td className="py-2 pr-3 font-mono">{formatDate(p.date, 'hr', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</td>
                    <td className="py-2 pr-3">
                      {name}
                      <br />
                      <span className="text-ink-soft">
                        {p.adults ?? p.guests}+{p.children ?? 0} · želi {p.time || '—'}
                      </span>
                    </td>
                    <td className="py-2 pr-3">
                      {p.name}
                      <br />
                      <a className="text-ink-soft underline" href={`mailto:${p.email}`}>
                        {p.email}
                      </a>{' '}
                      {p.phone}
                    </td>
                    <td className="py-2 pr-3 text-ink-soft">{p.message}</td>
                    <td className="py-2 font-mono text-xs">
                      {e.booking_id ? (
                        <span>
                          POTVRĐENO · {e.booking_id}
                          <br />
                          {held?.status === 'paid' ? 'polog plaćen' : 'čeka polog'}
                        </span>
                      ) : (
                        <form action={confirmRequest} className="flex items-center gap-2">
                          <input type="hidden" name="id" value={e.id} />
                          <input name="time" defaultValue={p.time ?? ''} pattern="\d{2}:\d{2}" required className="w-20 border border-basalt/25 bg-limestone px-2 py-1" />
                          <button className="underline">Potvrdi i pošalji link</button>
                        </form>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Owner, 22 Dec 2026: April–October times per tasting */}
      <section className="mt-14">
        <h2 className="text-display-s font-light" style={{ fontFamily: 'Georgia, serif' }}>
          Termini (travanj – listopad)
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-soft">
          Upišite vremena odvojena zarezom, npr. 10:00, 12:00. Dvije terase: istodobno mogu biti dvije privatne degustacije; svaka zauzima terasu za trajanje + {availability.prepMinutes} min pripreme.
        </p>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {experiences.map((e) => {
            const base = e.seasons.find((s) => !s.onRequestOnly)?.slots ?? [];
            const current = overrides[e.slug] ?? base;
            return (
              <form key={e.slug} action={saveSlots} className="space-y-3 border border-basalt/15 bg-bone p-5">
                <input type="hidden" name="experience" value={e.slug} />
                <p className="label">
                  {e.name} · {e.durationMinutes} min
                </p>
                <input name="times" defaultValue={current.join(', ')} className="w-full border border-basalt/25 bg-limestone px-3 py-2 font-mono" />
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  <button className="btn btn-primary">Spremi</button>
                  {overrides[e.slug] && (
                    <button name="reset" value="1" className="underline">
                      Vrati zadano ({base.join(', ')})
                    </button>
                  )}
                </div>
              </form>
            );
          })}
        </div>
      </section>

      <section className="mt-14 grid gap-10 lg:grid-cols-2">
        <form action={block} className="space-y-3 border border-basalt/15 bg-bone p-6">
          <h2 className="label">Blokiraj datum ili termin</h2>
          <p className="text-sm text-ink-soft">Bez degustacije i vremena blokira se cijeli dan za sve degustacije.</p>
          <input type="date" name="date" required className="w-full border border-basalt/25 bg-limestone px-3 py-2" />
          <select name="experience" className="w-full border border-basalt/25 bg-limestone px-3 py-2">
            <option value="">Sve degustacije (cijeli dan)</option>
            {experiences.map((e) => (
              <option key={e.slug} value={e.slug}>
                {e.name}
              </option>
            ))}
          </select>
          <input name="time" placeholder="Vrijeme, npr. 11:00 (neobavezno)" pattern="\d{2}:\d{2}" className="w-full border border-basalt/25 bg-limestone px-3 py-2" />
          <input name="reason" placeholder="Razlog (interno)" className="w-full border border-basalt/25 bg-limestone px-3 py-2" />
          <button className="btn btn-primary">Blokiraj</button>
        </form>
        <div>
          <h2 className="label mb-3">Blokirano</h2>
          {blocked.length === 0 && <p className="text-sm text-ink-soft">Ništa.</p>}
          <ul className="space-y-2">
            {blocked.map((b) => (
              <li key={b.key} className="flex items-center justify-between gap-4 border-b border-basalt/10 py-2 font-mono text-sm">
                <span>
                  {b.key} {b.reason && <span className="text-ink-soft">— {b.reason}</span>}
                </span>
                <form action={unblock}>
                  <input type="hidden" name="key" value={b.key} />
                  <button className="text-xs underline">Odblokiraj</button>
                </form>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
