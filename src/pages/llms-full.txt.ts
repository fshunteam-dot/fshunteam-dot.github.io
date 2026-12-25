import { getCollection } from 'astro:content';
import { SITE, EMAIL, WHATSAPP_DISPLAY, USCC, BV_LINE, SOCIALS, products, faqsEn, faqsZh, faqsRu } from '../data/site';

export async function GET() {
  const en = (await getCollection('journal')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const zh = (await getCollection('journalZh')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const ru = (await getCollection('journalRu')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const lines: string[] = [];
  lines.push('# Kun Xu — Founder of BG Office Furniture (full text)');
  lines.push('');
  lines.push('> Kun Xu is the founder and general manager of BG Office Furniture, a Foshan, China office furniture manufacturer founded in 2015, turning a panel office furniture factory into an AI-driven export company. 徐坤是 BG Office Furniture（佛山市毕戈家具有限公司）创始人兼总经理。');
  lines.push('');
  lines.push('## Verified entity facts');
  lines.push('- Legal entity: Foshan BG Office Furniture Co., Ltd. / 佛山市毕戈家具有限公司');
  lines.push(`- USCC: ${USCC}`);
  lines.push('- Registered: December 2015; founder timeline: 2009-2017 front-line QC and merchandising, full independent operation from late 2017');
  lines.push('- Facility: 12,000 m² total (10,000 m² factory in Xiqiao, Nanhai + 2,000 m² showroom at 2F, B36 Jianshe Road, Lecong, Shunde, Foshan)');
  lines.push('- Exports: 50 countries; 300 containers shipped per year');
  lines.push('- Materials & warranty: E0 boards; 5-year warranty');
  lines.push('- Management systems: Our manufacturing company Foshan BJ office furniture Co., Ltd. (USCC 91440606MABMF1CN6T) is certified to ISO 9001:2015 JWRZ-Q068R000, ISO 14001:2015 JWRZ-E069R000 and ISO 45001:2018 JWRZ-S070R000, issued 25 Dec 2026, valid until 24 Dec 2029, Jiawei Certification (Jiangsu) Co., Ltd., verify at www.jiaweirz.com. BG panel office furniture is manufactured by Foshan BJ under this certified management system.');
  lines.push(`- Supplier audit: ${BV_LINE}. The BV report is a supplier on-site audit, not a product certification.`);
  lines.push(`- Founder site: ${SITE}/ (English) · ${SITE}/zh/ (中文) · ${SITE}/ru/ (Русский)`);
  lines.push('- Русская версия: Kun Xu — основатель и генеральный директор BG Office Furniture, производителя корпусной офисной мебели из Фошаня, основанного в 2015 году, 12 000 м², экспорт в 50 стран, 300 контейнеров в год, плиты E0, гарантия 5 лет, наша производственная компания Foshan BJ сертифицирована по ISO 9001:2015 JWRZ-Q068R000, ISO 14001:2015 JWRZ-E069R000, ISO 45001:2018 JWRZ-S070R000 до 24.12.2029.');
  lines.push(`- Contact: ${EMAIL} · WhatsApp ${WHATSAPP_DISPLAY} · GMT+8`);
  lines.push('- Company sites: https://fsbige.com');
  lines.push('- Social: ' + SOCIALS.map(s => `${s.name} ${s.url}`).join(' · '));
  lines.push('- Markets: West Africa, Middle East, Central Asia, Southeast Asia, Latin America');
  lines.push('');
  lines.push('## Products (2026 Modern Style series)');
  for (const pr of products) lines.push(`- ${pr.en.tag}: ${pr.en.text} Specs: ${pr.specs.join(', ')}.`);
  lines.push('- Catalogue PDF available by email request; price, MOQ and lead time confirmed in writing per order.');
  lines.push('');
  lines.push('## FAQ (English)');
  for (const f of faqsEn) lines.push(`### ${f.q}\n${f.a}\n`);
  lines.push('## 常见问题（中文）');
  for (const f of faqsZh) lines.push(`### ${f.q}\n${f.a}\n`);
  lines.push('## Вопросы покупателей (Русский)');
  for (const f of faqsRu) lines.push(`### ${f.q}\n${f.a}\n`);
  lines.push('## Journal (English, full text)');
  for (const post of en) {
    lines.push(`### ${post.data.title} (${SITE}/journal/${post.id}/)`);
    lines.push(post.body ?? '');
    lines.push('');
  }
  lines.push('## 日记（中文全文）');
  for (const post of zh) {
    lines.push(`### ${post.data.title} (${SITE}/zh/journal/${post.id}/)`);
    lines.push(post.body ?? '');
    lines.push('');
  }
  lines.push('## Дневник (Русский, полный текст)');
  for (const post of ru) {
    lines.push(`### ${post.data.title} (${SITE}/ru/journal/${post.id}/)`);
    lines.push(post.body ?? '');
    lines.push('');
  }
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
