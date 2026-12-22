# Kun Xu 个人网站（动态版工程）

Astro 内容站：英文主站 `/` + 中文镜像 `/zh/`（双向 hreflang），首页 + 日记（中英 Markdown 动态生成页面/RSS/sitemap）+ `/verify/` 资质核验页（中英）+ 联系表单（邮件预填 kun@fsbige.com + WhatsApp 直连，无第三方表单占位）。

## 本地运行
```bash
npm install
npm run dev     # 本地预览
npm run build   # 生成 dist/
```

## 域名
正式域名 https://www.bgxukun.com（2026-12-20 注册上线，阿里云 OSS 香港静态托管；裸域 301 到 www 在阿里云部署层配置）。astro.config.mjs 默认 SITE_URL、public/robots.txt、public/llms.txt 均指向 www 正式域名。

## 发日记
英文在 `src/content/journal/`、中文在 `src/content/journal-zh/` 各新增同名 `.md`，重新部署即自动生成详情页、列表、RSS、sitemap 与 llms-full.txt 条目。每周更新三次由助理执行。

## 内容红线
定版数字：2015 / 12,000㎡（工厂 10,000 + 展厅 2,000）/ 50 国 / 300 柜 / E0 / 5 年保修 / ISO 9001（只写 9001）；BV 只写验厂报告句式并说明非单品认证；唯一邮箱 kun@fsbige.com；公开 WhatsApp +86 189 2856 2556；不写价格/MOQ/交期死数；渲染图标型号、实拍标年份；敏感市场不公开表述。
