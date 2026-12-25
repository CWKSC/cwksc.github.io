import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { entryUrl, getPosts } from '../lib/entries';
import { siteName, tagline } from '../lib/site';

export async function GET({ site }: APIContext) {
  const posts = await getPosts();
  return rss({
    title: siteName,
    description: tagline,
    site: site!,
    customData: '<language>zh-Hant</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      categories: post.data.tags,
      link: entryUrl(post),
    })),
  });
}
