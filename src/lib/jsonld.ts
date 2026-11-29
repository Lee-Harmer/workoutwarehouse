/**
 * Structured data built ONLY from confirmed facts in src/data/. No geo (unconfirmed), no rating,
 * no price range claims. The integration agent may extend this (e.g. per-page BreadcrumbList).
 */
import { siteConfig } from '../config/site';
import { business } from '../data/business';
import { phone, email } from '../data/contact';
import { openingHours } from '../data/hours';
import { socials } from '../data/socials';

const DAY: Record<string, string> = {
  mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday',
};

export function localBusinessJsonLd(): Record<string, unknown> {
  const url = siteConfig.url.replace(/\/$/, '') + '/';
  const a = business.address;
  return {
    '@context': 'https://schema.org',
    '@type': 'HealthClub',
    '@id': `${url}#business`,
    name: business.name,
    url,
    telephone: phone.e164,
    email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.town,
      addressRegion: a.province,
      postalCode: a.postalCode,
      addressCountry: a.countryCode,
    },
    openingHoursSpecification: openingHours
      .filter((p) => p.opens && p.closes)
      .map((p) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: p.days.map((d) => DAY[d]),
        opens: p.opens,
        closes: p.closes,
      })),
    sameAs: socials.filter((s) => s.id !== 'google').map((s) => s.url),
  };
}
