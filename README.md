# jed-pharma-website

Jed Liu 的医药外贸个人网站 [jedliupharma.com](https://jedliupharma.com/)：英文为默认语言，`/es/` 为西班牙语（写给拉美客户），`/zh/` 为中文。首页是个人介绍，`/notes/` 是医药出口的实操笔记，用来做长尾搜索和 AI 搜索（GEO）。

它是个人职业网站，不代表任何雇主或制药企业。

## 写文章

看 [写文章指南.md](写文章指南.md)。一句话版本：

```powershell
pnpm note zh 网址名 "标题"
```

写完把 `draft: true` 改成 `false`，`pnpm build && pnpm seo:check` 通过后推送即可。

## 目录

| 位置 | 内容 |
|---|---|
| `src/content/notes/en/`、`es/`、`zh/` | 笔记（Markdown）。同名文件 = 互为译文 |
| `src/i18n/ui.ts` | 全站英 / 西 / 中文案（首页、导航、问答、页脚）。西语术语约定写在 es 段开头 |
| `src/config/site.ts` | 联系方式、社媒、域名 |
| `src/config/content-meta.mjs` | 首页个人介绍的修改时间（内容真改了才动） |
| `src/components/` | 页面组件：首页、笔记列表、笔记页、页头页脚 |
| `src/lib/schema.ts` | 结构化数据（Person / WebSite / BlogPosting / FAQ / 面包屑） |
| `src/pages/llms.txt.ts` | 自动生成 `/llms.txt` 和 `/llms-full.txt` |
| `src/styles/global.css` | 设计系统：纸白、海军蓝、Jed 标志蓝 |
| `scripts/verify-seo.mjs` | 构建后逐页检查 SEO/GEO |
| `scripts/make-og.mjs` | 重新生成分享图 `public/og/`（需要本机 Chrome） |

## 自动生成的 SEO / GEO

- 每页：标题、描述、canonical、hreflang（只链接真实存在的译文）、Open Graph / Twitter 分享图。
- 结构化数据：统一人物身份 `https://jedliuai.com/#person`；首页 ProfilePage + FAQPage；笔记 BlogPosting + BreadcrumbList（可选 FAQPage）；列表页 CollectionPage / Blog。
- 站点地图 `sitemap-index.xml`，每篇文章用自己的更新时间做 lastmod。
- RSS：`/notes/rss.xml`、`/es/notes/rss.xml`、`/zh/notes/rss.xml`。
- 浏览器语言是西语的访客打开英文 / 中文页时，底部出现「Ver en español」提示（不自动跳转）。
- `/llms.txt`（站点摘要 + 全部笔记清单）与 `/llms-full.txt`（全部笔记全文）。
- 旧地址 `/guides/*` 在 `public/_redirects` 里 301 到 `/notes/*`。

## 技术

- Astro 7 + TypeScript，静态输出，Cloudflare Pages（推送 `main` 自动部署）。
- 正式域名 `https://jedliupharma.com`（2026-12-05 起；之前是 `pharma.jedliuai.com`）。

## 域名与跳转

- Pages 项目 `jed-pharma-website` 绑定了 `jedliupharma.com`、`www.jedliupharma.com`，旧的 `pharma.jedliuai.com` 也还挂着。
- 按域名的跳转用 Cloudflare 的 Single Redirect 规则（Pages 的 `_redirects` 只能按路径跳）：
  - `www.jedliupharma.com/*` → `https://jedliupharma.com/<同一路径>`（301）。
  - `pharma.jedliuai.com/*` → `https://jedliupharma.com/<同一路径>`（301），要长期保留。
- 邮箱暂时还是 `jed@jedliuai.com`；以后开通 `@jedliupharma.com` 邮箱时改 `src/config/site.ts`。

## 本地开发

```powershell
pnpm install
```

```powershell
pnpm dev
```

## 构建、检查、发布

```powershell
pnpm build
```

```powershell
pnpm seo:check
```

推送到 `main` 后 Cloudflare 自动部署。确认正式站已更新后，可以通知 Bing 等搜索引擎：

```powershell
pnpm indexnow
```

返回 200/202 只代表收到提交，不代表已经收录。

## 内容边界

- 只展示脱敏区间和匿名案例；文中例子注明是示意。
- 不公开雇主、客户、合同、批次、价格、付款或未公开注册信息。
- 产品经验不是实时目录，任何供应和市场状态均需项目确认。

---

<!-- jedliuai-footer -->
由 **[杰德Jed](https://jedliuai.com/)**（Jed Liu）维护 · 用 AI 重构工作、生活与创作。<br />
业务介绍：[jedliupharma.com](https://jedliupharma.com/) · [全部开源项目](https://jedliuai.com/open-source/) · [GitHub](https://github.com/jedliuai) · [YouTube](https://www.youtube.com/@jedliuai)
