import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { siteUrl } from '@/lib/stripe';

export function bookedUrl(locale: Locale, id: string, token: string, extra = '') {
  return `${siteUrl()}${getPathname({ locale, href: '/experience/booked' })}?b=${id}&t=${token}${extra}`;
}

export function checkoutUrl(locale: Locale, id: string, token: string) {
  return `${siteUrl()}${getPathname({ locale, href: '/experience/checkout' })}?b=${id}&t=${token}`;
}

/** The page of one tasting (with its booking), or the overview when no slug is given. */
export function experienceUrl(locale: Locale, slug?: string) {
  const href = slug ? ({ pathname: '/experience/[slug]', params: { slug } } as const) : '/experience';
  return `${siteUrl()}${getPathname({ locale, href })}`;
}
