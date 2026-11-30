import { getCollection, type CollectionEntry } from 'astro:content';
import { BLOG_URL, ORGANIZATION_ID, SITE_NAME } from './site';

export type BlogEntry = CollectionEntry<'blog'>;
export type Breadcrumb = { name: string; href: string };

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

export function blogPath(slug: string) {
  return `${BLOG_URL}${slug}/`;
}

export async function publishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.publishedAt.localeCompare(a.data.publishedAt) || a.id.localeCompare(b.id));
}

export function formatBlogDate(date: string) {
  return dateFormat.format(new Date(date));
}

export function readingMinutes(body = '') {
  const text = body.replace(/<!--[^]*?-->/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/<[^>]+>/g, '');
  const words = text.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
  return Math.max(1, Math.ceil(words / 200));
}

export const blogBreadcrumbs: readonly Breadcrumb[] = [
  { name: 'Home', href: '/' },
  { name: 'Blog', href: BLOG_URL },
];

export function blogBreadcrumbSchema(items: readonly Breadcrumb[], site: URL) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, href }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: new URL(href, site).href,
    })),
  };
}

export function blogOrganization(site: URL) {
  return {
    '@type': 'Organization',
    '@id': new URL(ORGANIZATION_ID, site).href,
    name: SITE_NAME,
    url: site.href,
  };
}
