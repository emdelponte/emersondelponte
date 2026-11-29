import rss from '@astrojs/rss';
import { getCollection, getEntry } from 'astro:content';
import type { APIContext } from 'astro';
import { excerpt } from '../lib/utils';

export async function GET(context: APIContext) {
  const settings = (await getEntry('settings', 'site'))!.data;
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: `${settings.name} · Posts`,
    description: settings.tagline,
    site: new URL(import.meta.env.BASE_URL, context.site),
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description || excerpt(p.body ?? '', 280),
      link: `posts/${p.id}/`,
    })),
  });
}
