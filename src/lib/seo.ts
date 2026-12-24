import type { Metadata } from 'next';
import { site } from './site';

export function absolute(path: string) {
  if (!path) return site.url;
  if (/^https?:\/\//.test(path)) return path;
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`;
}

type SeoInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  published?: string;
  modified?: string;
  authors?: string[];
  keywords?: string[];
  noIndex?: boolean;
};

export function buildMetadata(input: SeoInput): Metadata {
  const url = absolute(input.path);
  const image = absolute(input.image || '/opengraph-image');
  const fullTitle = input.title.includes(site.name) ? input.title : `${input.title} — ${site.name}`;
  return {
    title: fullTitle,
    description: input.description,
    alternates: { canonical: url },
    keywords: input.keywords,
    authors: input.authors?.map((name) => ({ name })),
    robots: input.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
    openGraph: {
      title: fullTitle,
      description: input.description,
      url,
      siteName: site.name,
      locale: site.locale,
      type: input.type || 'website',
      images: [{ url: image, width: 1200, height: 630, alt: `${site.name} — ${input.title}` }],
      ...(input.published ? { publishedTime: input.published } : {}),
      ...(input.modified ? { modifiedTime: input.modified } : {}),
      ...(input.authors ? { authors: input.authors } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: input.description,
      images: [image],
    },
  };
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.legalName,
    alternateName: site.name,
    url: site.url,
    email: site.email,
    description: site.description,
    foundingDate: site.founded,
    founder: { '@type': 'Person', name: site.founder },
    brand: { '@type': 'Brand', name: site.name, logo: `${site.url}/icon.svg` },
    logo: `${site.url}/icon.svg`,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: site.email,
      availableLanguage: ['English'],
      areaServed: 'NG',
    },
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.description,
    publisher: { '@id': `${site.url}/#organization` },
    inLanguage: 'en',
  };
}

export function softwareApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${site.url}/#software`,
    name: site.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Android, Web',
    description: site.shortDescription,
    url: site.url,
    downloadUrl: absolute('/download'),
    installUrl: absolute('/download'),
    softwareVersion: site.version,
    license: `${site.url}/open-source`,
    author: { '@id': `${site.url}/#organization` },
    publisher: { '@id': `${site.url}/#organization` },
    featureList: [
      'Business registration and profile',
      'Category-based business discovery',
      'Bank-transfer payment details and confirmations',
      'Monthly subscription billing',
      'Promo codes',
      'Referral programme',
      'In-app announcements',
      'Support request queue',
      'Operator admin console',
    ],
    areaServed: { '@type': 'Country', name: 'Nigeria' },
    offers: {
      '@type': 'Offer',
      name: 'Levee Business monthly plan',
      priceCurrency: 'NGN',
      availability: 'https://schema.org/InStock',
      url: absolute('/pricing'),
      description: 'Single monthly subscription in Nigerian naira. Current price is shown in the app before payment.',
    },
  };
}

export function webpageSchema(name: string, description: string, path: string, extra: Record<string, unknown> = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${absolute(path)}#webpage`,
    url: absolute(path),
    name,
    description,
    isPartOf: { '@id': `${site.url}/#website` },
    about: { '@id': `${site.url}/#software` },
    inLanguage: 'en',
    ...extra,
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absolute(item.href),
    })),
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

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  section?: string;
  keywords?: string[];
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${absolute(input.path)}#article`,
    headline: input.title,
    description: input.description,
    url: absolute(input.path),
    datePublished: input.datePublished,
    dateModified: input.dateModified || input.datePublished,
    author: { '@type': 'Person', name: input.author },
    publisher: { '@id': `${site.url}/#organization` },
    mainEntityOfPage: absolute(input.path),
    image: absolute(input.image || '/opengraph-image'),
    articleSection: input.section,
    keywords: input.keywords?.join(', '),
    inLanguage: 'en',
    isPartOf: { '@id': `${site.url}/#website` },
  };
}

export function techArticleSchema(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  author: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${absolute(input.path)}#article`,
    headline: input.title,
    description: input.description,
    url: absolute(input.path),
    datePublished: input.datePublished,
    dateModified: input.dateModified || input.datePublished,
    author: { '@type': 'Person', name: input.author },
    publisher: { '@id': `${site.url}/#organization` },
    mainEntityOfPage: absolute(input.path),
    inLanguage: 'en',
  };
}

export function serviceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Levee business listing and payments platform',
    serviceType: 'Business software platform',
    provider: { '@id': `${site.url}/#organization` },
    areaServed: { '@type': 'Country', name: 'Nigeria' },
    url: site.url,
    description: site.shortDescription,
  };
}

export function productSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: site.name,
    description: site.shortDescription,
    brand: { '@type': 'Brand', name: site.name },
    manufacturer: { '@id': `${site.url}/#organization` },
    category: 'Business software',
    url: absolute('/product'),
  };
}

export function howToSchema(name: string, steps: { name: string; text: string }[], path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    url: absolute(path),
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
  };
}
