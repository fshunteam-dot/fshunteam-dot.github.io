import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET() {
  const en = await getCollection('journal');
  const zh = await getCollection('journalZh');
  const ru = await getCollection('journalRu');
  const paths = ['/', '/zh/', '/ru/', '/journal/', '/zh/journal/', '/ru/journal/', '/verify/', '/zh/verify/', '/ru/verify/',
    ...en.map(p => `/journal/${p.id}/`), ...zh.map(p => `/zh/journal/${p.id}/`), ...ru.map(p => `/ru/journal/${p.id}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map(p => `  <url><loc>${SITE}${p}</loc></url>`).join('\n') + `\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
