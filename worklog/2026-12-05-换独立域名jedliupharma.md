# 医药站从 pharma.jedliuai.com 搬到 jedliupharma.com

## 做了什么

1. **新域名接到医药站上。**
   - Jed 自己在 Cloudflare 买了 `jedliupharma.com`，域名就在同一个账号里。
   - 新域名和 `www.jedliupharma.com` 都绑到了 Pages 项目 `jed-pharma-website`，DNS 是两条代理的 CNAME，指向 `jed-pharma-website.pages.dev`。
2. **医药站本身改成新域名**（仓库 `jedliuai/jed-pharma-website`，提交 a630a28）。
   - 改了 canonical、站点地图、robots、llms.txt、ai-summary 和 IndexNow 脚本。
   - README 里记了跳转规则放在哪。
3. **旧地址全部 301 到新域名，路径和参数都保留。** 比如 `pharma.jedliuai.com/zh/guides/` 会跳到 `jedliupharma.com/zh/guides/`。
   - 这条规则放在 `jedliuai.com` 区的 Single Redirects 里，排在 Beszel 监控那条后面。
   - `www.jedliupharma.com` 也 301 到不带 www 的主域名。
4. **主站和其他地方同步更新**（主站仓库 jedliuai/jedliuai.com，提交 83e6675）。
   - 本站 `content/profile.json` 的医药站卡片换成新域名，Jed 要求的。
   - GitHub 上的 `jed-pharma-website` 仓库主页、README 末尾链接，以及个人主页 README 的 Pharma 链接，都换成了新域名。
5. **IndexNow 通知了新域名的 10 个网址。**

## 值得记住的决策

- **旧域名跳转不写在医药站仓库的 `_redirects` 里。** Pages 的 `_redirects` 只能按路径跳，不能按域名跳，所以用 Cloudflare 的 Single Redirect 规则。这条规则要长期保留，LinkedIn、旧链接和搜索引擎都还在用旧地址。
- **`pharma.jedliuai.com` 仍挂在 Pages 项目上**，DNS 和证书照旧，访问会先被跳转规则截走。哪天要彻底删掉，先确认搜索引擎已经全部换成新地址。
- **邮箱暂时还是 `jed@jedliuai.com`。** 以后开通 `@jedliupharma.com` 邮箱，再改医药站 `src/config/site.ts` 里的 `email`。
- **两个站的人物身份编号不变**，还是 `https://jedliuai.com/#person`，搜索引擎照样知道两个站是同一个人。

## 还需要 Jed 自己做

- **Google Search Console：**
  - 添加 `jedliupharma.com` 网域资源，按提示在 Cloudflare 加一条 TXT 记录验证。
  - 提交 `https://jedliupharma.com/sitemap-index.xml`。
  - 在旧的 `https://pharma.jedliuai.com/` 资源里，用「设置 → 更改地址」指向新域名。
- **Bing Webmaster Tools：** 从 GSC 导入新站点，或用它的 Site Move 工具。
- **LinkedIn** 页头的网址换成 `https://jedliupharma.com`。

## 一句话亮点

换域名不丢一个链接：旧地址的每一页都原样 301 到新家，搜索引擎的积累一起搬过去。
