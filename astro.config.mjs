import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canonical domain: https://www.bgxukun.com (apex 301 handled at Aliyun deploy layer).
const SITE_URL = process.env.SITE_URL || 'https://www.bgxukun.com';

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  build: { format: 'directory' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh', 'ru'],
    routing: { prefixDefaultLocale: false },
  },
});
