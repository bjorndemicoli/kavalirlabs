import { getCollection, type CollectionEntry } from 'astro:content';
import { BLOG_URL } from './site';
import type { Breadcrumb } from './structured-data';

export type BlogEntry = CollectionEntry<'blog'>;
export const socialCardSize = { width: 1200, height: 630 } as const;

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

export function blogPath(slug: string) {
  return `${BLOG_URL}${slug}/`;
}

export function blogSocialImage({ slug, socialCard, coverImage, coverAlt, title }: BlogEntry['data']) {
  if (socialCard) {
    return { src: `${blogPath(slug)}social.png`, alt: socialCard.alt, ...socialCardSize };
  }
  if (coverImage) {
    return { src: coverImage.src, alt: coverAlt ?? title, width: coverImage.width, height: coverImage.height };
  }
}

export async function publishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => Date.parse(b.data.publishedAt) - Date.parse(a.data.publishedAt) || a.id.localeCompare(b.id));
}

export function formatBlogDate(date: string) {
  return dateFormat.format(new Date(date.slice(0, 10)));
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
