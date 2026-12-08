import { absolute, homePath, notesPath, site, type Locale } from "@/config/site";
import { t } from "@/i18n/ui";

/* 结构化数据（JSON-LD）。人物身份统一用主站的 @id，两个站会被识别为同一个人。 */

export const personNode = (locale: Locale) => ({
  "@type": "Person",
  "@id": site.personId,
  name: "Jed Liu",
  alternateName: locale === "zh" ? ["Jed", "杰德"] : ["Jed"],
  url: absolute(homePath(locale)),
  image: absolute(site.portrait),
  jobTitle: locale === "zh" ? "医药外贸从业者" : "Pharmaceutical export professional",
  description: t(locale).seo.description,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  knowsLanguage: ["zh", "en"],
  workLocation: { "@type": "Country", name: "China" },
  knowsAbout:
    locale === "zh"
      ? ["医药外贸", "药品出口", "原料药与制剂出口", "药品注册资料协调", "医药出口单证与发运", "拉丁美洲医药市场", "中亚/CIS 医药市场", "外贸工作中的 AI 与自动化"]
      : ["Pharmaceutical export", "Active pharmaceutical ingredients (APIs)", "Finished dosage forms", "Pharmaceutical registration document coordination", "Export documentation and shipping", "Latin American pharmaceutical markets", "Central Asia and CIS pharmaceutical markets", "AI and automation in trade workflows"],
  sameAs: [site.personalSite, site.linkedin, site.github, site.contactCard, ...site.sameAs]
});

export const websiteNode = (locale: Locale) => ({
  "@type": "WebSite",
  "@id": `${site.origin}/#website`,
  url: `${site.origin}/`,
  name: locale === "zh" ? site.nameZh : site.name,
  inLanguage: ["en", "zh-CN"],
  publisher: { "@id": site.personId },
  author: { "@id": site.personId }
});

export const blogNode = (locale: Locale) => ({
  "@type": "Blog",
  "@id": `${absolute(notesPath(locale))}#blog`,
  url: absolute(notesPath(locale)),
  name: t(locale).notes.indexTitle,
  description: t(locale).notes.indexDescription,
  inLanguage: t(locale).htmlLang,
  author: { "@id": site.personId },
  publisher: { "@id": site.personId },
  isPartOf: { "@id": `${site.origin}/#website` }
});

export const breadcrumbNode = (url: string, items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  "@id": `${url}#breadcrumb`,
  // 列表本身也给个名字，否则 Search Console 的面包屑报告里显示成 "Unnamed item"
  name: items.map((item) => item.name).join(" › "),
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absolute(item.path)
  }))
});

export const faqNode = (url: string, locale: Locale, items: readonly { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  url: `${url}#faq`,
  inLanguage: t(locale).htmlLang,
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a }
  }))
});
