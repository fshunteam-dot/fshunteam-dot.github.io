# bgxukun.com 免登录部署 SOP（2026-12-21 定版）

## 结论
更新网站不再登录阿里云后台。目标架构：GitHub 仓库 `fshunteam-dot/fshunteam-dot.github.io`（公开仓，内容本就公开）→ push main → GitHub Actions 自动解码图片、Astro build、部署 GitHub Pages。全程零 Secrets（只用自动 GITHUB_TOKEN），零总经理动作。

## 为什么不用 Actions+OSS
OSS 同步需要 RAM AccessKey 存入 GitHub Secrets，连接器无代填 Secrets 的工具，必须总经理亲手填——不满足零动作，降为备选（workflow 旧版 deploy-oss.yml 保留在工程 .github/workflows/ 供参考，暂存仓已移除以免误触发）。

## 图片二进制闭环
连接器 push_files 只接受 UTF-8。图片/视频以 base64 文本存 `assets-b64/<原路径>.b64` 入仓，Actions 构建前解码回原路径。新图流程：本地放 public/images/xxx.jpg → base64 编码为 assets-b64/public/images/xxx.jpg.b64 → 随内容一起 push。本地已实测解码图片与原图逐字节一致（cmp 通过）、19 页构建通过、GA4/验证文件/IndexNow 文件齐全。

## 日常更新（助理全自动）
1. 改 src/ 内容（日记 md 等）；新图按上条编码。
2. 同步到暂存仓 ~/workspace/goals/bg/files/kunxu-site-pages-repo/（文本直拷、二进制转 b64）。
3. github push-files 分批推送（每批约 1.8MB 以内；2026-12-23 凌晨已把 12MB 视频 b64 拆成 9 个 .b64.partNN 分片、workflow 自动拼回解码并加 dist 视频守卫，本地拼回哈希与原文件一致、解码 MP4 完整。推送顺序：先资产分片批次，最后含 workflow 与源码的批次，避免 Actions 在文件不全时失败）。
4. 等 Actions 完成，curl 验证预览/正式 URL 200 与新内容。
5. 提交 IndexNow 新 URL。

## 当前卡点（2026-12-21 实测）
- GitHub 连接器账号 fshunteam-dot 已连接，但 create_repository 返回 403 Resource not accessible by integration——Muse GitHub App 无建仓权限，仓库尚不存在。
- 唯一前置：建公开仓 fshunteam-dot.github.io 并在 App 安装设置中勾选该仓。优先由父代理用浏览器已有 GitHub 会话尝试创建（零总经理动作）；会话未登录才需总经理点一次建仓+勾选。此后永久零动作。
- 仓库建好后助理分批 push 暂存仓 99 文件（20.4MB），configure-pages enablement:true 自动启用 Pages，预览 https://fshunteam-dot.github.io 验证全站+一次测试更新。

## DNS 切换（需总经理批准，重大动作）
预览验证通过后报批：www.bgxukun.com CNAME 改指 fshunteam-dot.github.io，仓库 Settings→Pages 填自定义域名并开 Enforce HTTPS，workflow 里 SITE_URL 改回 https://www.bgxukun.com 再 push。切换前 OSS 站照常服务，Blogger 死链靠 OSS 部署或切换任一先通解决。裸域 301 需在 DNS/域名转发层保留处理。GSC/Bing 验证文件与 IndexNow key 已在仓内，切换后重新提交 sitemap。

## 失败排查
- Actions 红：看 run 日志，常见 npm ci 锁文件、图片 b64 损坏（本地 cmp 复核）。
- Pages 404：确认 configure-pages enablement 成功、deploy job 绿、等 CDN 数分钟。
- 回滚：push 上一个好 commit 内容（或 revert），Actions 自动重部署；OSS 旧站切换前一直是回滚兜底。

## 提醒
- OSS 免费 DV 证书 2027-03-19 到期；切 Pages 后由 GitHub 自动证书替代。
- 旧 RAM AccessKey（2026-12-20 两把）切 Pages 后建议禁用轮换，OSS bucket 保留作备份。
- Cloudflare Pages 等需新账号/验证，已排除。
