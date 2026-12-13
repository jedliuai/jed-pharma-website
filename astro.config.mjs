import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";
import { readdirSync, readFileSync } from "node:fs";
import { contentUpdatedAt } from "./src/config/content-meta.mjs";

const origin = "https://jedliupharma.com";

// 站点地图里每个网址的 lastmod：文章用自己的 updated/date，列表页用该语言最新文章的日期
const noteDates = new Map();
const latestByLocale = { en: contentUpdatedAt, es: contentUpdatedAt, zh: contentUpdatedAt };
for (const locale of ["en", "es", "zh"]) {
  const dir = new URL(`./src/content/notes/${locale}/`, import.meta.url);
  for (const file of readdirSync(dir).filter((name) => name.endsWith(".md") && !name.startsWith("_"))) {
    const front = readFileSync(new URL(file, dir), "utf8").split("---")[1] ?? "";
    if (/^draft:\s*true/m.test(front)) continue;
    const date = (front.match(/^updated:\s*["']?(\d{4}-\d{2}-\d{2})/m) ?? front.match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m))?.[1];
    if (!date) continue;
    const prefix = locale === "en" ? "/notes/" : `/${locale}/notes/`;
    noteDates.set(`${origin}${prefix}${file.replace(/\.md$/, "")}/`, date);
    if (date > latestByLocale[locale]) latestByLocale[locale] = date;
  }
}

export default defineConfig({
  site: origin,
  output: "static",
  trailingSlash: "always",
  build: { inlineStylesheets: "always" },
  integrations: [
    icon({
      include: {
        ph: ["arrow-right", "arrow-up-right", "envelope-simple", "linkedin-logo", "list", "rss-simple", "wechat-logo", "whatsapp-logo", "x"]
      }
    }),
    sitemap({
      filter: (page) => !page.includes("/404"),
      i18n: { defaultLocale: "en", locales: { en: "en", es: "es", zh: "zh-CN" } },
      serialize(item) {
        const locale = item.url.startsWith(`${origin}/zh/`) ? "zh" : item.url.startsWith(`${origin}/es/`) ? "es" : "en";
        item.lastmod = noteDates.get(item.url) ?? (item.url.includes("/notes/") ? latestByLocale[locale] : contentUpdatedAt);
        return item;
      }
    })
  ]
});
