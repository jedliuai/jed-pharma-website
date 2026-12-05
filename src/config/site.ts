export type Locale = "en" | "zh";

export type Metric = {
  value: string;
  amount: number;
  suffix: string;
  label: Record<Locale, string>;
};

export type ContactChannel = {
  id: "linkedin" | "email" | "whatsapp" | "wechat" | "card";
  label: Record<Locale, string>;
  value: string;
  href?: string;
  external?: boolean;
  dialog?: boolean;
};

export const designTokens = {
  warmIvory: "#EEEAE2",
  nearBlackBrown: "#2C2621",
  terracotta: "#D45D35",
  terracottaInk: "#A64227",
  cobalt: "#1F55B5"
} as const;

export const site = {
  name: "Jed Liu — Pharmaceutical International Business",
  nameZh: "Jed 医药国际业务",
  domain: "pharma.jedliuai.com",
  origin: "https://pharma.jedliuai.com",
  canonicalPersonId: "https://jedliuai.com/#person",
  personalSite: "https://jedliuai.com/",
  github: "https://github.com/jedliuai",
  email: "jed@jedliuai.com",
  phone: "+86 176 8640 3091",
  whatsapp: "https://wa.me/8617686403091",
  linkedin: "https://www.linkedin.com/in/jed-liu-pharma/",
  contactCard: "https://card.jedliuai.com",
  // 同一个人在其他平台的主页（只给搜索引擎认人用，页面上不显示）
  sameAs: [
    "https://www.youtube.com/@jedliuai",
    "https://x.com/Jedliu88",
    "https://space.bilibili.com/382781125",
    "https://www.douyin.com/user/MS4wLjABAAAAc4TpMCDAQB0EEk73G3agNV4EyQR5QoFIEnhF2sveQ2DRfLLzEgZ4yjrjSwk1D3_B",
    "https://www.xiaohongshu.com/user/profile/64410cd1000000002a00a093",
  ],
  quoteTool: "https://quote.jedliuai.com",
  location: {
    en: "China · Working internationally",
    zh: "中国 · 面向国际市场"
  },
  portrait: "/brand/jed-portrait.webp",
  logo: "/brand/jed-logo-transparent.png",
  wechatCard: "/brand/jed-wechat-card.jpg"
} as const;

export const metrics: Metric[] = [
  { value: "5+", amount: 5, suffix: "+", label: { en: "Years in pharmaceutical international business", zh: "年医药国际业务经验" } },
  { value: "50+", amount: 50, suffix: "+", label: { en: "Customer accounts managed", zh: "客户账户管理经验" } },
  { value: "10+", amount: 10, suffix: "+", label: { en: "International markets", zh: "国际市场经验" } },
  { value: "US$32M+", amount: 32, suffix: "M+", label: { en: "Contract value managed", zh: "经手管理合同金额" } },
  { value: "80+", amount: 80, suffix: "+", label: { en: "Finished dosage forms & APIs", zh: "制剂与原料药产品经验" } }
];

export const contacts: ContactChannel[] = [
  { id: "linkedin", label: { en: "LinkedIn", zh: "LinkedIn" }, value: "Connect professionally", href: site.linkedin, external: true },
  { id: "email", label: { en: "Email", zh: "邮箱" }, value: site.email, href: `mailto:${site.email}` },
  { id: "whatsapp", label: { en: "WhatsApp", zh: "WhatsApp" }, value: site.phone, href: site.whatsapp, external: true },
  { id: "wechat", label: { en: "WeChat contact card", zh: "微信联系卡" }, value: site.phone, dialog: true },
  { id: "card", label: { en: "Contact Card", zh: "超级名片" }, value: "card.jedliuai.com", href: site.contactCard, external: true }
];

export const routeMap = { home: { en: "/", zh: "/zh/" } } as const;
export const alternatePath = (path: string, locale: Locale) => {
  const englishPath = path.replace(/^\/zh(?=\/)/, "") || "/";
  return locale === "zh" ? `/zh${englishPath}` : englishPath;
};
