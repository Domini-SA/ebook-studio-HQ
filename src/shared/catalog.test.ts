import { readFileSync } from 'node:fs';

import { BUNDLE, bundleSaving, EBOOKS, productBySlug } from './catalog';

describe('catálogo', () => {
  it('soma 580 páginas e economiza US$37 no pacote (06)', () => {
    expect(BUNDLE.pages).toBe(580);
    expect(bundleSaving()).toBe(37);
  });

  it('acha ebook ou pacote pelo slug e recusa o resto', () => {
    expect(productBySlug('clean-field-audio')?.price).toBe(29);
    expect(productBySlug('bundle')?.ebooks).toHaveLength(4);
    expect(productBySlug('toString')).toBeUndefined();
    expect(productBySlug(null)).toBeUndefined();
  });

  it('tem os mesmos preços que o servidor de checkout (PRICES)', () => {
    const src = readFileSync(new URL('../../server/checkout.mjs', import.meta.url), 'utf8');
    const block = /const PRICES = \{([\s\S]*?)\};/.exec(src)?.[1] ?? '';
    const server = Object.fromEntries([...block.matchAll(/'?([a-z-]+)'?:\s*(\d+)/g)].map((m) => [m[1], Number(m[2])]));
    const site = Object.fromEntries([...EBOOKS.map((e) => [e.slug, e.price]), [BUNDLE.slug, BUNDLE.price]]);
    expect(server).toEqual(site);
  });
});
