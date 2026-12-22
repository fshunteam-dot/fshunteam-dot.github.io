import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection('journalZh')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  return rss({
    title: '徐坤 — BG Office Furniture 创始人日记',
    description: '来自佛山工厂一线的 AI 出海实录。',
    site: context.site!,
    items: posts.map(p => ({ title: p.data.title, description: p.data.description, pubDate: p.data.pubDate, link: `/zh/journal/${p.id}/` })),
  });
}
