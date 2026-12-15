import { describe, expect, it } from 'vitest';
import { priceCart, products } from './catalog';

describe('shop pricing', () => {
  it('sells single bottles only (any number, any mix)', () => {
    expect(products.map((p) => p.formats.map((f) => f.sku))).toEqual([['dingac-1'], ['plavac-mali-1'], ['opolo-rose-1'], ['dingac-selekcija-1']]);
  });

  it('prices lines, counts bottles per wine and ignores unknown SKUs', () => {
    const p = priceCart([
      { sku: 'dingac-1', qty: 2 },
      { sku: 'plavac-mali-1', qty: 3 },
      { sku: 'opolo-rose-1', qty: 1 },
      { sku: 'dingac-selekcija-1', qty: 1 },
      { sku: 'nope', qty: 3 },
    ]);
    expect(p.lines).toHaveLength(4);
    expect(p.bottlesByWine).toEqual({ dingac: 2, 'plavac-mali': 3, 'opolo-rose': 1, 'dingac-selekcija': 1 });
    expect(p.bottles).toBe(7);
    expect(p.subtotal).toBe(35 * 2 + 18 * 3 + 18 + 65);
  });

  it('includes delivery in Croatia and at the estate', () => {
    expect(priceCart([{ sku: 'dingac-1', qty: 1 }], 'HR').shipping).toBe(0);
    expect(priceCart([{ sku: 'dingac-1', qty: 1 }], 'PICKUP').shipping).toBe(0);
  });

  it('ships free to the other EU countries (owner, 15 Dec 2026)', () => {
    const p = priceCart([{ sku: 'dingac-1', qty: 1 }], 'DE');
    expect(p.zone?.id).toBe('eu');
    expect(p.shipping).toBe(0);
  });

  it('refuses countries outside the zones (e.g. Japan)', () => {
    expect(priceCart([{ sku: 'dingac-1', qty: 1 }], 'JP').zone).toBeUndefined();
  });

  it('extracts the VAT included in the total', () => {
    const p = priceCart([{ sku: 'dingac-1', qty: 1 }], 'HR'); // 35 incl. VAT and delivery
    expect(p.total).toBe(35);
    expect(p.vat).toBe(7);
  });

  it('flags carts over the per-order limit', () => {
    expect(priceCart([{ sku: 'plavac-mali-1', qty: 61 }], 'HR').overZoneLimit).toBe(true);
  });
});
