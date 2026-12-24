import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection('journalRu')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  return rss({
    title: 'Kun Xu — дневник основателя BG Office Furniture',
    description: 'Записи об экспортном производстве мебели с помощью ИИ из Фошаня.',
    site: context.site!,
    items: posts.map(p => ({ title: p.data.title, description: p.data.description, pubDate: p.data.pubDate, link: `/ru/journal/${p.id}/` })),
  });
}
