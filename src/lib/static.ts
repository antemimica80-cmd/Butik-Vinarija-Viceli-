/**
 * Static preview (GitHub Pages): no server, so no payments, emails or stored
 * bookings. Set at build time by scripts/build-static.mjs.
 */
export const STATIC_PREVIEW = process.env.NEXT_PUBLIC_STATIC_EXPORT === '1';

/** Path prefix when the site is served from a sub-folder (GitHub Pages project site). */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Version stamp for /media files on the static preview, so phones never show a cached old photo. */
const MEDIA_VERSION = process.env.NEXT_PUBLIC_MEDIA_VERSION ?? '';

/** Public URL of a file in /public (base path + cache-busting version on the static preview). */
export function mediaUrl(src: string) {
  return `${BASE_PATH}${src}${MEDIA_VERSION ? `?v=${MEDIA_VERSION}` : ''}`;
}

export const staticNotice = {
  en: 'This is a preview of the design. In the full version this step opens secure payment (Stripe) and sends the confirmation.',
  hr: 'Ovo je pregled dizajna. U punoj verziji ovaj korak otvara sigurno plaćanje (Stripe) i šalje potvrdu.',
};
