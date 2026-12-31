import { business, links } from '../config/site';
import { areas, alsoServing } from '../config/areas';
import { absolute } from './url';

type Site = URL | string | undefined;

export function localBusiness(site: Site) {
  const sameAs = [links.social.instagram, links.social.facebook].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    '@id': absolute('/', site) + '#business',
    name: business.legalName,
    alternateName: business.name,
    description: business.description,
    url: absolute('/', site),
    logo: absolute('/icon-512.png', site),
    image: absolute('/og-default.jpg', site),
    telephone: business.phone.e164,
    email: business.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
    openingHoursSpecification: business.hours.spec.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: [...areas.map((a) => a.name), ...alsoServing.map((a) => a.name)].map((name) => ({
      '@type': 'City',
      name: `${name}, OH`,
    })),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function breadcrumbs(site: Site, trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: absolute(t.path, site),
    })),
  };
}

export function serviceSchema(site: Site, s: { name: string; description: string; path: string; areaNames?: string[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url: absolute(s.path, site),
    provider: { '@id': absolute('/', site) + '#business' },
    areaServed: (s.areaNames ?? areas.map((a) => a.name)).map((name) => ({ '@type': 'City', name: `${name}, OH` })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleSchema(site: Site, a: { title: string; description: string; path: string; date: Date; updated?: Date; image?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    mainEntityOfPage: absolute(a.path, site),
    datePublished: a.date.toISOString(),
    dateModified: (a.updated ?? a.date).toISOString(),
    ...(a.image ? { image: a.image } : {}),
    author: { '@type': 'Organization', name: business.legalName },
    publisher: { '@id': absolute('/', site) + '#business' },
  };
}
