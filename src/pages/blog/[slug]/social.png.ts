import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from 'astro';
import { publishedPosts } from '../../../data/blog';
import { renderSocialCard } from '../../../lib/social-card';

export const getStaticPaths = (async () => {
  const posts = await publishedPosts();
  return posts.flatMap(({ data }) => data.socialCard ? [{
    params: { slug: data.slug },
    props: { ...data.socialCard, label: data.socialCard.label ?? data.category },
  }] : []);
}) satisfies GetStaticPaths;

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = async ({ props, site, params }) => {
  try {
    const png = await renderSocialCard({
      title: props.title,
      subtitle: props.subtitle,
      label: props.label,
      domain: site!.hostname,
    });
    return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
  } catch (error) {
    throw new Error(`Could not generate the social image for ${params.slug}`, { cause: error });
  }
};
