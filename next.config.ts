import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** `STATIC_EXPORT=1` (scripts/build-static.mjs) builds the static GitHub Pages preview. */
const isStatic = process.env.STATIC_EXPORT === '1';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

/**
 * Old WordPress addresses on vicelic.hr → the new pages (301), so Google results, ads and
 * bookmarks keep working. Croatian pages had no prefix; English ones were under /en/ with the
 * same Croatian slugs. From the old sitemap and menus, 26 Dec 2026.
 */
const oldPages: [from: string, en: string, hr: string][] = [
  ['o-nama', 'family', 'obitelj'],
  ['nasa-vina', 'wines', 'vina'],
  ['trgovina', 'wines', 'vina'],
  ['vinska-tura-i-degustacije', 'experience', 'degustacije'],
  ['kontakt', 'visit', 'posjet'],
  ['kosarica', 'shop/cart', 'trgovina/kosarica'],
  ['placanje/:rest*', 'shop/cart', 'trgovina/kosarica'],
  ['moj-racun/:rest*', '', ''],
  ['novosti', '', ''],
  ['uvjeti-kupnje-povrata-i-reklamacija', 'legal/terms', 'pravno/terms'],
  ['pravila-privatnosti', 'legal/privacy', 'pravno/privacy'],
  ...['proizvod', 'product'].flatMap((p): [string, string, string][] => [
    [`${p}/dingac`, 'wines/dingac', 'vina/dingac'],
    [`${p}/plavac-mali`, 'wines/plavac-mali', 'vina/plavac-mali'],
    [`${p}/opolo-rose`, 'wines/opolo-rose', 'vina/opolo-rose'],
    [`${p}/orolo-rose`, 'wines/opolo-rose', 'vina/opolo-rose'], // spelled like this in the old menu
    [`${p}/:rest*`, 'wines', 'vina'],
  ]),
  ['kategorija-proizvoda/:rest*', 'wines', 'vina'],
  ['product-category/:rest*', 'wines', 'vina'],
];

const redirects: NextConfig['redirects'] = async () =>
  oldPages.flatMap(([from, en, hr]) => [
    { source: `/${from}`, destination: `/hr/${hr}`.replace(/\/$/, ''), statusCode: 301 as const },
    { source: `/en/${from}`, destination: `/en/${en}`.replace(/\/$/, ''), statusCode: 301 as const },
  ]);

const nextConfig: NextConfig = {
  serverExternalPackages: ['@electric-sql/pglite', 'pg'],
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: isStatic,
  },
  ...(isStatic ? { output: 'export' as const, trailingSlash: true, basePath, distDir: '.next-static' } : { redirects }),
};

export default withNextIntl(nextConfig);
