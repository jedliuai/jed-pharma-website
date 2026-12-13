import { absolute, homePath, hreflangs, locales, notesPath, site, siteName, type Locale } from "@/config/site";
import { t } from "@/i18n/ui";

/* 结构化数据（JSON-LD）。人物身份统一用主站的 @id，两个站会被识别为同一个人。 */

export const personNode = (locale: Locale) => ({
  "@type": "Person",
  "@id": site.personId,
  name: "Jed Liu",
  alternateName: t(locale).person.alternateName,
  url: absolute(homePath(locale)),
  image: absolute(site.portrait),
  jobTitle: t(locale).person.jobTitle,
  description: t(locale).seo.description,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  knowsLanguage: ["zh", "en"],
  workLocation: { "@type": "Country", name: "China" },
  knowsAbout: t(locale).person.knowsAbout,
  sameAs: [site.personalSite, site.linkedin, site.github, site.contactCard, ...site.sameAs]
});

export const websiteNode = (locale: Locale) => ({
  "@type": "WebSite",
  "@id": `${site.origin}/#website`,
  url: `${site.origin}/`,
  name: siteName(locale),
  inLanguage: locales.map((l) => hreflangs[l]),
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
