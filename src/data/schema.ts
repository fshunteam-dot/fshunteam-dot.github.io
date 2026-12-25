import { SITE, EMAIL, USCC, BV_LINE, SAME_AS, PERSON_SAME_AS, products, faqsEn, faqsZh, faqsRu, type Lang } from './site';

export const person = (lang: Lang) => ({
  '@type': 'Person', '@id': SITE + '/#kunxu', name: 'Kun Xu', alternateName: '徐坤',
  jobTitle: lang === 'zh' ? '创始人兼总经理' : lang === 'ru' ? 'Основатель и генеральный директор' : 'Founder and General Manager',
  worksFor: { '@id': SITE + '/#bg' }, email: 'mailto:' + EMAIL, telephone: '+86-189-2856-2556', url: SITE + '/',
  image: SITE + '/images/kun-xu-portrait.jpg',
  description: lang === 'zh'
    ? '徐坤是 BG Office Furniture（佛山市毕戈家具有限公司）创始人兼总经理，佛山板式办公家具制造商，2015 年成立，正在把传统工厂做成 AI 驱动的出海公司。'
    : lang === 'ru'
    ? 'Kun Xu — основатель и генеральный директор BG Office Furniture, производителя корпусной офисной мебели из Фошаня, основанного в 2015 году, превращающего фабрику в экспортную компанию, управляемую с помощью ИИ.'
    : 'Kun Xu is the founder and general manager of BG Office Furniture, a Foshan office furniture manufacturer founded in 2015, turning a panel office furniture factory into an AI-driven export company.',
  knowsAbout: ['Panel office furniture manufacturing', 'Office furniture export', 'Factory quality control', 'Mixed-container dealer programmes', 'AI-driven export operations'],
  sameAs: PERSON_SAME_AS,
});

export const organization = (lang: Lang) => ({
  '@type': 'Organization', '@id': SITE + '/#bg', name: 'BG Office Furniture',
  legalName: 'Foshan BG Office Furniture Co., Ltd.',
  alternateName: '佛山市毕戈家具有限公司',
  foundingDate: '2015-12', url: 'https://fsbige.com', email: EMAIL,
  telephone: '+86 189 2856 2556', slogan: 'BG FOR YOUR BETTER OFFICE',
  identifier: { '@type': 'PropertyValue', propertyID: 'USCC', value: USCC },
  address: [
    { '@type': 'PostalAddress', name: 'Lecong Showroom (2,000 m²)', streetAddress: '2F, B36 Jianshe Road, Lecong, Shunde', addressLocality: 'Foshan', addressRegion: 'Guangdong', addressCountry: 'CN' },
    { '@type': 'PostalAddress', name: 'Xiqiao Factory (10,000 m²)', streetAddress: 'Xiqiao Industrial Zone, Nanhai', addressLocality: 'Foshan', addressRegion: 'Guangdong', addressCountry: 'CN' },
  ],
  contactPoint: { '@type': 'ContactPoint', telephone: '+86-189-2856-2556', email: EMAIL, contactType: 'sales', availableLanguage: ['English', 'Chinese', 'Russian'] },
  founder: { '@id': SITE + '/#kunxu' },
  description: lang === 'zh'
    ? '佛山板式办公家具制造商：总面积 12,000㎡（工厂 10,000㎡ + 展厅 2,000㎡），出口 50 国，年出货 300 柜，E0 板材，5 年保修，制造公司 Foshan BJ 已通过 ISO 9001:2015 JWRZ-Q068R000、ISO 14001:2015 JWRZ-E069R000、ISO 45001:2018 JWRZ-S070R000（有效至 2029-12-24），Bureau Veritas 验厂报告 MIC-ASR2611191（2026 年 10 月复审）。'
    : lang === 'ru'
    ? 'Производитель корпусной офисной мебели из Фошаня: 12 000 м² в общей сложности (фабрика 10 000 м² + шоурум 2 000 м²), экспорт в 50 стран, 300 контейнеров в год, плиты E0, гарантия 5 лет, наша производственная компания Foshan BJ сертифицирована по ISO 9001:2015 JWRZ-Q068R000, ISO 14001:2015 JWRZ-E069R000, ISO 45001:2018 JWRZ-S070R000 (до 24.12.2029), Bureau Veritas Audited Supplier — отчёт об аудите № MIC-ASR2611191 (повторный аудит, октябрь 2026 года).'
    : `Foshan panel office furniture manufacturer: 12,000 m² total (10,000 m² factory + 2,000 m² showroom), exports to 50 countries, 300 containers shipped per year, E0 boards, 5-year warranty; our manufacturing company Foshan BJ is certified to ISO 9001:2015 JWRZ-Q068R000, ISO 14001:2015 JWRZ-E069R000, ISO 45001:2018 JWRZ-S070R000 (valid until 24 Dec 2029); ${BV_LINE}.`,
  sameAs: SAME_AS,
});

export const website = (lang: Lang) => ({
  '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/',
  name: 'Kun Xu — Founder of BG Office Furniture',
  publisher: { '@id': SITE + '/#kunxu' }, inLanguage: ['en', 'zh-Hans', 'ru'],
});

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE + it.path })),
});

export const homeGraph = (lang: Lang) => {
  const faqs = lang === 'zh' ? faqsZh : lang === 'ru' ? faqsRu : faqsEn;
  const home = lang === 'en' ? '/' : '/' + lang + '/';
  return [
    { '@type': 'ProfilePage', '@id': SITE + home + '#profile', url: SITE + home, name: 'Kun Xu — Founder of BG Office Furniture', inLanguage: lang === 'zh' ? 'zh-CN' : lang, mainEntity: { '@id': SITE + '/#kunxu' } },
    person(lang), organization(lang), website(lang),
    { '@type': 'FAQPage', '@id': SITE + home + '#faq', inLanguage: lang === 'zh' ? 'zh-CN' : lang, mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    { '@type': 'ItemList', '@id': SITE + home + '#products', name: lang === 'zh' ? '2026 Modern Style 系列' : lang === 'ru' ? 'Серия 2026 Modern Style' : '2026 Modern Style series', itemListElement: products.map((pr, i) => ({ '@type': 'ListItem', position: i + 1, name: (lang === 'zh' ? pr.zh : lang === 'ru' ? pr.ru : pr.en).tag, url: SITE + home + '#products' })) },
  ];
};
