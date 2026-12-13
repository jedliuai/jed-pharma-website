// 构建后检查：pnpm build && pnpm seo:check
// 对 dist/ 里每一个页面检查 SEO / GEO 基本项。新文章会被自动覆盖，不用改这个脚本。
import { access, readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";

const dist = resolve("dist");
const origin = "https://jedliupharma.com";
const personId = "https://jedliuai.com/#person";
const errors = [];
const warnings = [];
const fail = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warnings.push(`${page}: ${msg}`);

const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map((m) => attrs(m[0]));
const strip = (s) => s.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').trim();
const exists = async (path) => access(resolve(dist, path)).then(() => true, () => false);
const fileFor = (urlPath) => {
  const clean = decodeURI(urlPath.split(/[?#]/)[0]);
  return clean.endsWith("/") ? `${clean.slice(1)}index.html` : clean.slice(1);
};

const files = (await readdir(dist, { recursive: true }))
  .map((f) => f.replaceAll("\\", "/"))
  .filter((f) => f.endsWith("index.html"));

const pages = new Map();
for (const file of files) {
  const route = `/${file.replace(/index\.html$/, "")}`;
  pages.set(route, await readFile(resolve(dist, file), "utf8"));
}

const titles = new Map();
const descriptions = new Map();
const hreflangMap = new Map();
let articleCount = 0;

for (const [route, html] of pages) {
  const meta = tags(html, "meta");
  const links = tags(html, "link");
  const lang = tags(html, "html")[0]?.lang;
  const expectLang = route.startsWith("/zh/") ? "zh-CN" : route.startsWith("/es/") ? "es" : "en";
  if (lang !== expectLang) fail(route, `html lang is "${lang}", expected "${expectLang}"`);

  const h1 = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
  if (h1.length !== 1) fail(route, `expected exactly one <h1>, found ${h1.length}`);
  else if (strip(h1[0][1]).length < 4) fail(route, "<h1> has no meaningful text");

  const title = strip(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
  const description = meta.find((m) => m.name === "description")?.content ?? "";
  if (!title) fail(route, "missing <title>");
  if (title.length > (expectLang === "zh-CN" ? 60 : 90)) warn(route, `title is long (${title.length} chars) and may be cut off in search results`);
  if (description.length < 30) fail(route, "meta description missing or too short");
  if (description.length > (expectLang === "zh-CN" ? 110 : 170)) warn(route, `description is long (${description.length} chars)`);
  if (titles.has(title)) fail(route, `duplicate title with ${titles.get(title)}`);
  if (descriptions.has(description)) fail(route, `duplicate description with ${descriptions.get(description)}`);
  titles.set(title, route);
  descriptions.set(description, route);

  if (meta.find((m) => m.name === "robots")?.content?.includes("noindex")) fail(route, "page is noindex");
  const canonical = links.find((l) => l.rel === "canonical")?.href;
  if (canonical !== `${origin}${route}`) fail(route, `canonical is ${canonical}`);
  if (!meta.find((m) => m.property === "og:image")?.content?.startsWith(origin)) fail(route, "og:image must be an absolute URL");
  const ogImage = meta.find((m) => m.property === "og:image")?.content;
  if (ogImage && !(await exists(fileFor(new URL(ogImage).pathname)))) fail(route, `og:image file missing: ${ogImage}`);

  // hreflang：必须包含自己，指向的页面必须存在，并且对方也要指回来
  const alternates = links.filter((l) => l.rel === "alternate" && l.hreflang);
  const own = alternates.find((l) => l.href === `${origin}${route}`);
  if (alternates.length && !own) fail(route, "hreflang set does not include the page itself");
  for (const alt of alternates) {
    const path = new URL(alt.href).pathname;
    if (!pages.has(path)) fail(route, `hreflang ${alt.hreflang} points to missing page ${path}`);
  }
  hreflangMap.set(route, alternates.filter((a) => a.hreflang !== "x-default").map((a) => new URL(a.href).pathname));

  // JSON-LD
  const blocks = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  if (!blocks.length) fail(route, "no JSON-LD");
  let graph = [];
  try { graph = blocks.flatMap((b) => JSON.parse(b[1])["@graph"] ?? []); } catch (e) { fail(route, `invalid JSON-LD: ${e.message}`); }
  if (!graph.some((n) => n["@type"] === "Person" && n["@id"] === personId)) fail(route, "Person entity missing or wrong @id");

  const article = graph.find((n) => n["@type"] === "BlogPosting");
  if (route.match(/\/notes\/(?!topic\/)[^/]+\/$/)) {
    articleCount++;
    if (!article) fail(route, "article page without BlogPosting");
    else {
      if (article.url !== `${origin}${route}`) fail(route, "BlogPosting url mismatch");
      if (article.author?.["@id"] !== personId) fail(route, "BlogPosting author must be the shared Person @id");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(article.datePublished ?? "")) fail(route, "datePublished missing");
      if (article.dateModified < article.datePublished) fail(route, "dateModified earlier than datePublished");
      if (new Date(article.datePublished) > new Date()) warn(route, "datePublished is in the future");
      if (!strip(html).includes(strip(article.headline))) fail(route, "headline not visible on the page");
    }
    if (!graph.some((n) => n["@type"] === "BreadcrumbList")) fail(route, "BreadcrumbList missing");
  }
  const faq = graph.find((n) => n["@type"] === "FAQPage");
  if (faq) {
    const text = strip(html).replace(/\s+/g, " ");
    for (const q of faq.mainEntity) {
      if (!text.includes(q.name)) fail(route, `FAQ question not visible: ${q.name}`);
      if (!text.includes(q.acceptedAnswer.text)) fail(route, `FAQ answer not visible: ${q.name}`);
    }
  }

  // 站内链接和图片必须存在
  for (const a of tags(html, "a")) {
    const href = a.href;
    if (!href || !href.startsWith("/") || href.startsWith("//")) continue;
    if (!(await exists(fileFor(href)))) fail(route, `broken internal link ${href}`);
  }
  for (const img of tags(html, "img")) {
    if (!("alt" in img)) fail(route, `image without alt: ${img.src}`);
    if (img.src?.startsWith("/") && !(await exists(fileFor(img.src)))) fail(route, `missing image ${img.src}`);
    if (!img.width || !img.height) warn(route, `image without width/height: ${img.src}`);
  }
}

// hreflang 双向
for (const [route, alts] of hreflangMap) {
  for (const target of alts) {
    if (target !== route && !(hreflangMap.get(target) ?? []).includes(route)) fail(route, `hreflang to ${target} is not reciprocal`);
  }
}

// 站点地图、llms.txt、RSS
const sitemap = await readFile(resolve(dist, "sitemap-0.xml"), "utf8").catch(() => "");
const llms = await readFile(resolve(dist, "llms.txt"), "utf8").catch(() => "");
for (const route of pages.keys()) {
  if (!sitemap.includes(`<loc>${origin}${route}</loc>`)) fail(route, "not in sitemap");
  if (/\/notes\/(?!topic\/)[^/]+\/$/.test(route) && !llms.includes(`${origin}${route}`)) fail(route, "article missing from llms.txt");
}
for (const feed of ["notes/rss.xml", "es/notes/rss.xml", "zh/notes/rss.xml", "llms-full.txt", "robots.txt"]) {
  if (!(await exists(feed))) fail("/", `${feed} missing`);
}
if (await exists("404.html").then((ok) => ok) && sitemap.includes("404")) fail("/", "404 page is in sitemap");

for (const w of warnings) console.warn(`WARN  ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`FAIL  ${e}`);
  console.error(`\n${errors.length} problem(s) in ${pages.size} pages.`);
  process.exit(1);
}
console.log(`PASS  ${pages.size} pages (${articleCount} articles): titles, descriptions, canonical, hreflang, JSON-LD, FAQ, links, images, sitemap, llms.txt, RSS.`);
