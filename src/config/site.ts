export type Locale = "en" | "es" | "zh";
/** 顺序就是语言切换里的顺序。英文是默认语言（网址不带前缀），其他语言放在 /es/、/zh/ 下面 */
export const locales: Locale[] = ["en", "es", "zh"];
/** hreflang / html lang 用的语言代码 */
export const hreflangs: Record<Locale, string> = { en: "en", es: "es", zh: "zh-CN" };

export const site = {
  name: "Jed Liu — Pharmaceutical Export",
  nameZh: "Jed Liu · 医药外贸",
  nameEs: "Jed Liu — Exportación farmacéutica",
  domain: "jedliupharma.com",
  origin: "https://jedliupharma.com",
  // 两个站共用同一个人物身份，搜索引擎据此知道是同一个人
  personId: "https://jedliuai.com/#person",
  personalSite: "https://jedliuai.com/",
  github: "https://github.com/jedliuai",
  email: "jed@jedliuai.com",
  phone: "+86 176 8640 3091",
  whatsapp: "https://wa.me/8617686403091",
  linkedin: "https://www.linkedin.com/in/jed-liu-pharma/",
  contactCard: "https://card.jedliuai.com",
  quoteTool: "https://quote.jedliuai.com",
  // 同一个人在其他平台的主页（只给搜索引擎认人用，页面上不显示）
  sameAs: [
    "https://www.youtube.com/@jedliuai",
    "https://x.com/Jedliu88",
    "https://space.bilibili.com/382781125",
    "https://www.douyin.com/user/MS4wLjABAAAAc4TpMCDAQB0EEk73G3agNV4EyQR5QoFIEnhF2sveQ2DRfLLzEgZ4yjrjSwk1D3_B",
    "https://www.xiaohongshu.com/user/profile/64410cd1000000002a00a093"
  ],
  portrait: "/brand/jed-portrait.webp",
  logo: "/brand/jed-logo-transparent.png",
  wechatCard: "/brand/jed-wechat-card.jpg",
  ogImage: { en: "/og/og-en.png", es: "/og/og-es.png", zh: "/og/og-zh.png" }
} as const;

export const siteName = (locale: Locale) => ({ en: site.name, es: site.nameEs, zh: site.nameZh })[locale];

/** 首页路径 */
export const homePath = (locale: Locale) => (locale === "en" ? "/" : `/${locale}/`);
/** 笔记列表路径 */
export const notesPath = (locale: Locale) => `${homePath(locale)}notes/`;
export const notePath = (locale: Locale, slug: string) => `${notesPath(locale)}${slug}/`;
export const topicPath = (locale: Locale, topic: string) => `${notesPath(locale)}topic/${topic}/`;
export const absolute = (path: string) => new URL(path, site.origin).toString();
