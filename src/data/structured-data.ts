import type { FAQItem, ServiceDemo } from './services/types';
import { ORGANIZATION_ID, SITE_NAME, WEBSITE_ID } from './site';

export type Breadcrumb = { name: string; href: string };
export type SchemaEntity = Readonly<{ '@type': string; [key: string]: unknown }>;

export function organizationReference(site: URL) {
  return { '@id': new URL(ORGANIZATION_ID, site).href };
}

export function organizationIdentity(site: URL) {
  return {
    ...organizationReference(site),
    '@type': 'Organization',
    name: SITE_NAME,
    url: new URL('/', site).href,
  };
}

export function websiteReference(site: URL) {
  return { '@id': new URL(WEBSITE_ID, site).href };
}

export function homepageSchema(site: URL) {
  const organization = organizationIdentity(site);
  return [
    {
      ...organization,
      description: 'Kavalir Labs helps businesses streamline operations through intelligent automation, custom AI solutions and seamless system integrations. Based in Malta, working internationally.',
      email: 'info@kavalirlabs.com',
      logo: new URL('/apple-touch-icon.png', site).href,
      address: { '@type': 'PostalAddress', addressCountry: 'MT' },
      sameAs: [
        'https://www.facebook.com/kavalirlabs',
        'https://www.linkedin.com/company/kavalirlabs',
      ],
    },
    {
      ...websiteReference(site),
      '@type': 'WebSite',
      name: SITE_NAME,
      url: organization.url,
      publisher: organizationReference(site),
      inLanguage: 'en',
    },
  ];
}

export function breadcrumbSchema(items: readonly Breadcrumb[], canonical: URL, site: URL) {
  return {
    '@type': 'BreadcrumbList',
    '@id': new URL('#breadcrumb', canonical).href,
    itemListElement: items.map(({ name, href }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: new URL(href, site).href,
    })),
  };
}

export function faqSchema(items: readonly FAQItem[], canonical: URL) {
  return {
    '@type': 'FAQPage',
    '@id': new URL('#faq', canonical).href,
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer.join(' ') },
    })),
  };
}

export function videoSchema(demo: ServiceDemo, site: URL) {
  const { video } = demo;
  if (!video?.uploadDate || !video.duration || !video.poster) return undefined;

  const contentUrl = new URL(video.src, site);
  return {
    '@type': 'VideoObject',
    '@id': new URL('#video', contentUrl).href,
    name: demo.title,
    description: [demo.description, demo.disclaimer ?? video.schemaNote].filter(Boolean).join(' '),
    thumbnailUrl: new URL(video.poster, site).href,
    contentUrl: contentUrl.href,
    uploadDate: video.uploadDate,
    duration: video.duration,
    creator: organizationIdentity(site),
  };
}
