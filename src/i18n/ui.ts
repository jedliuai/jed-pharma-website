import type { Locale } from "@/config/site";

/* ---------------------------------------------------------------
   全站文案都在这里。中英文分开写，不是互相直译：
   英文写给海外客户，中文写给国内同行和合作方。
---------------------------------------------------------------- */

export const ui = {
  en: {
    lang: "en",
    htmlLang: "en",
    ogLocale: "en_US",
    switchLabel: "中文",
    skip: "Skip to content",
    nav: { work: "Work", markets: "Markets", notes: "Notes", contact: "Contact" },
    menu: "Menu",
    close: "Close",
    homeLabel: "Jed Liu — home",
    brandSub: "Pharma export",

    seo: {
      title: "Jed Liu | Pharmaceutical Export from China to Latin America & Central Asia",
      description:
        "Jed Liu works on pharmaceutical exports from China: quotes, registration documents, production follow-up and shipping for buyers in Latin America and Central Asia."
    },

    hero: {
      name: "Jed Liu",
      role: "Pharmaceutical export, China",
      title: "I help pharmaceuticals and APIs made in China reach Latin America and Central Asia.",
      lede:
        "Since 2021 I’ve handled the whole run: quoting, chasing registration documents, following production, and checking the shipping papers before the container leaves. Mostly sterile injectables, antibiotics and APIs — for buyers from Bogotá to Tashkent.",
      primary: "WhatsApp me",
      secondary: "Email",
      tertiary: "Read my notes",
      caption: "Based in China. I reply in English and Chinese."
    },

    metrics: [
      { value: "5+", label: "years in pharma export" },
      { value: "50+", label: "customer accounts" },
      { value: "10+", label: "markets" },
      { value: "US$32M+", label: "contract value handled" },
      { value: "80+", label: "FDFs and APIs worked on" }
    ],
    metricsNote:
      "Rounded personal records since 2021: work I handled or coordinated. Not revenue, and not an employer’s figures.",

    work: {
      kicker: "Work",
      title: "What the job actually is",
      intro:
        "Selling pharmaceuticals across borders is a small amount of selling and a large amount of getting the details right. Three things take up most of my week.",
      items: [
        {
          title: "Quotes that survive the contract",
          body: "Spec, pack size, shelf life, Incoterms, lead time. I pin them down before a price goes out, so the contract doesn’t reopen everything."
        },
        {
          title: "Registration paperwork",
          body: "Your regulatory team asks, the factory’s QA answers. I sit in the middle, track every document and version, and stop questions from going in circles."
        },
        {
          title: "Production to port",
          body: "Batch schedule, release, booking, documents. I follow the order until the invoice, packing list and COA all match the cargo."
        }
      ],
      chainLabel: "One person, the whole chain",
      chain: ["Inquiry", "Quote", "Registration", "Contract", "Production", "Shipping", "Delivery"]
    },

    markets: {
      kicker: "Markets",
      title: "Where my customers are",
      intro:
        "Most of my Latin American customers are 11 to 14 hours behind China. When I start my morning, Bogotá is still finishing yesterday. Tashkent is only three hours behind.",
      boardLabel: "Local time now",
      home: "Me",
      regions: [
        {
          name: "Latin America",
          note: "Registration comes first, and it takes time. Partnerships last years, so when I’m not sure, I say “let me confirm” instead of promising."
        },
        {
          name: "Central Asia / CIS",
          note: "Technical questions arrive early and in detail. Supply has to be realistic before anything else can move."
        }
      ],
      productsTitle: "What I’ve worked with",
      products: [
        { name: "Finished dosage forms", detail: "Sterile injectables, antibiotics and other FDFs" },
        { name: "APIs", detail: "With their technical and quality documents" }
      ],
      productsNote:
        "This is experience, not a catalogue. Availability, registration status and specs are always confirmed project by project."
    },

    notes: {
      kicker: "Notes",
      title: "Field notes",
      intro: "Practical notes on pharma export: what I check, where things go wrong, and how I’d handle it.",
      all: "All notes",
      indexTitle: "Field notes on pharmaceutical export",
      indexDescription:
        "Practical notes by Jed Liu on pharmaceutical export from China: quotes and contracts, registration documents, shipping and markets in Latin America and Central Asia.",
      allTopics: "All",
      shortAnswer: "Short answer",
      onThisPage: "On this page",
      published: "Published",
      updated: "Updated",
      minRead: "min read",
      sources: "Sources",
      faq: "Questions",
      related: "More notes",
      readIn: "Read in Chinese",
      authorTitle: "Written by Jed Liu",
      authorBio:
        "I work on pharmaceutical exports from China to Latin America and Central Asia — quotes, registration documents, production and shipping. These notes are what I’d tell a colleague.",
      disclaimer:
        "General business notes, not legal or regulatory advice. Examples are illustrative. Always check requirements with the responsible authority and qualified professionals.",
      empty: "No notes in this topic yet.",
      rss: "RSS",
      back: "All notes",
      topicPrefix: "Notes on"
    },

    topics: {
      commercial: { name: "Quotes & contracts", blurb: "Inquiries, pricing, terms and the details that keep a contract from reopening." },
      registration: { name: "Registration", blurb: "Dossier requests, document versions and working with regulatory teams." },
      logistics: { name: "Shipping & documents", blurb: "Release, booking, export documents and the handover to the buyer." },
      markets: { name: "Markets", blurb: "What I see in Latin America, Central Asia/CIS and the Chinese supply side." },
      tools: { name: "AI & tools", blurb: "Software, automation and AI I actually use in export work." }
    },

    tools: {
      kicker: "Tools",
      title: "Tools I built for myself",
      intro: "Too much of this job used to happen in spreadsheets. So I wrote two tools for it.",
      items: [
        {
          title: "Quote & PI calculator",
          body: "Quantities, units, prices and totals worked out line by line, with a review step before anything reaches a customer.",
          cta: "Try it"
        },
        {
          title: "Order cockpit",
          body: "Customer balances, account value and concentration on one screen. The screenshots use made-up companies and synthetic numbers.",
          cta: "View screens"
        }
      ],
      tabs: ["Balances", "Account value", "Concentration"]
    },

    faq: {
      kicker: "FAQ",
      title: "Straight answers",
      items: [
        {
          q: "What does Jed Liu do?",
          a: "I work in pharmaceutical export from China. On a typical order I handle the customer conversation, the quote, registration document coordination, production follow-up, shipping documents and delivery."
        },
        {
          q: "Which markets do you cover?",
          a: "Mainly Latin America — Colombia, Venezuela, Mexico, Peru, Paraguay, Chile and Honduras — and Central Asia/CIS, including Uzbekistan and nearby markets. I work from China."
        },
        {
          q: "What kinds of pharmaceutical products?",
          a: "Finished dosage forms, including sterile injectables and antibiotics, and APIs with their technical and quality documents. That is my experience, not a live product list."
        },
        {
          q: "Can you help with registration documents?",
          a: "Yes, on the coordination side: I track what your regulatory team or the authority asked for, get the answer from the manufacturer’s technical team, and keep every version straight. Regulatory decisions stay with qualified regulatory professionals."
        },
        {
          q: "How do you use AI in export work?",
          a: "For the repetitive parts: quotes, contract drafts, order tracking and following market news. Relationships, judgement and final confirmations are still done by a person — me."
        },
        {
          q: "Is this a manufacturer’s website or a product offer?",
          a: "No. It’s my personal website. Nothing here is an offer; availability, registration status, specifications and terms are confirmed project by project."
        }
      ]
    },

    contact: {
      kicker: "Contact",
      title: "Got a product or a market in mind?",
      body: "Tell me the country, the product, and where it’s stuck. A few lines is enough.",
      note: "Please keep dossiers, contracts and prices out of the first message.",
      channels: { whatsapp: "WhatsApp", email: "Email", wechat: "WeChat", linkedin: "LinkedIn" },
      wechatTitle: "Add me on WeChat",
      wechatBody: "Scan the card, or add the number below. A line about your project helps me reply with context."
    },

    footer: {
      line: "Personal website of Jed Liu. Not a manufacturer’s site, and nothing here is a product offer.",
      other: "My other site",
      otherDesc: "jedliuai.com — how I use AI at work",
      card: "Contact card"
    },

    notFound: {
      title: "This page didn’t make it through customs.",
      body: "The link may be old. The notes moved to a new address recently.",
      home: "Back home",
      notes: "Browse notes"
    }
  },

  zh: {
    lang: "zh",
    htmlLang: "zh-CN",
    ogLocale: "zh_CN",
    switchLabel: "EN",
    skip: "跳到正文",
    nav: { work: "工作", markets: "市场", notes: "笔记", contact: "联系" },
    menu: "菜单",
    close: "关闭",
    homeLabel: "Jed Liu 医药外贸首页",
    brandSub: "医药外贸",

    seo: {
      title: "Jed Liu｜医药外贸：中国药品出口拉美与中亚",
      description:
        "Jed Liu，医药外贸从业者。2021 年起做中国药品出口，跟报价、注册资料、生产和发运，市场主要在拉丁美洲和中亚/CIS。也在这里写医药出口的实操笔记。"
    },

    hero: {
      name: "Jed Liu",
      role: "医药外贸",
      title: "我做医药外贸，把国内工厂的药，送到拉美和中亚。",
      lede:
        "2021 年入行。报价、跟注册资料、盯生产、核单证，一单从头跟到尾。经手最多的是无菌注射剂、抗生素和原料药，客户从波哥大到塔什干。",
      primary: "加微信",
      secondary: "发邮件",
      tertiary: "看我的笔记",
      caption: "人在中国，中英文都可以聊。"
    },

    metrics: [
      { value: "5+", label: "年医药外贸" },
      { value: "50+", label: "个客户账户" },
      { value: "10+", label: "个市场" },
      { value: "US$32M+", label: "经手合同金额" },
      { value: "80+", label: "种制剂与原料药" }
    ],
    metricsNote: "2021 年以来的个人工作记录，已取整、脱敏。指我经手或协调的业务，不是个人收入，也不代表任何雇主。",

    work: {
      kicker: "工作",
      title: "这份工作，具体在做什么",
      intro: "把药卖到国外，“卖”只占一小部分，大部分时间在把细节钉牢。我的一周，主要花在三件事上。",
      items: [
        {
          title: "报价报到签合同也不翻车",
          body: "规格、包装、效期、贸易术语、交期，报价前先问清楚，签合同时就不用推倒重来。"
        },
        {
          title: "注册资料两头跑",
          body: "客户的注册团队提问，工厂的 QA 回答，我在中间：每份文件、每个版本记清楚，问题不来回打转。"
        },
        {
          title: "从车间跟到码头",
          body: "排产、放行、订舱、单证，一路跟到发票、箱单、COA 和货都对得上。"
        }
      ],
      chainLabel: "一个人，跟完整条链",
      chain: ["询盘", "报价", "注册", "合同", "生产", "发运", "交付"]
    },

    markets: {
      kicker: "市场",
      title: "我的客户在哪里",
      intro: "拉美客户大多比我晚 11 到 14 个小时。我早上开工的时候，波哥大还在过昨天。塔什干只差 3 个小时。",
      boardLabel: "当地时间",
      home: "我",
      regions: [
        {
          name: "拉丁美洲",
          note: "注册在前，周期长。合作一做就是好几年，所以拿不准的事，我宁可说“我再确认一下”，也不先答应。"
        },
        {
          name: "中亚 / CIS",
          note: "技术问题来得早、问得细。供应先得靠谱，别的才谈得下去。"
        }
      ],
      productsTitle: "经手过的产品",
      products: [
        { name: "制剂", detail: "无菌注射剂、抗生素及其他剂型" },
        { name: "原料药", detail: "连同技术资料和质量文件" }
      ],
      productsNote: "这是经验，不是产品目录。能不能供、注册到哪一步、具体规格，都按项目单独确认。"
    },

    notes: {
      kicker: "笔记",
      title: "业务笔记",
      intro: "医药出口的实操笔记：我会检查什么，哪里容易出错，换我会怎么处理。",
      all: "全部笔记",
      indexTitle: "医药外贸业务笔记",
      indexDescription: "Jed Liu 的医药外贸实操笔记：询盘报价与合同、注册资料协调、发运单证，以及拉美、中亚市场观察。",
      allTopics: "全部",
      shortAnswer: "先说结论",
      onThisPage: "本文目录",
      published: "发布",
      updated: "更新",
      minRead: "分钟读完",
      sources: "参考资料",
      faq: "常见问题",
      related: "更多笔记",
      readIn: "Read in English",
      authorTitle: "作者 Jed Liu",
      authorBio: "做中国药品出口，市场在拉美和中亚：报价、注册资料、生产和发运。这些笔记，是我会讲给同事听的那些话。",
      disclaimer: "这是一般性的业务经验，不构成法律或注册法规意见。文中例子为示意。具体要求请以主管机构和专业人员的意见为准。",
      empty: "这个分类下还没有笔记。",
      rss: "RSS 订阅",
      back: "全部笔记",
      topicPrefix: "笔记 ·"
    },

    topics: {
      commercial: { name: "报价与合同", blurb: "询盘、报价、条款，以及让合同不用推倒重来的那些细节。" },
      registration: { name: "注册资料", blurb: "资料需求、文件版本，以及怎么和注册团队配合。" },
      logistics: { name: "发运与单证", blurb: "放行、订舱、出口单证，以及和客户的交接。" },
      markets: { name: "市场观察", blurb: "拉美、中亚/CIS 市场，以及国内供应端的变化。" },
      tools: { name: "AI 与工具", blurb: "我在外贸工作里真正在用的软件、自动化和 AI。" }
    },

    tools: {
      kicker: "工具",
      title: "给自己写的工具",
      intro: "这行太多活以前都在 Excel 里做。我干脆自己写了两个工具。",
      items: [
        {
          title: "报价 / PI 计算器",
          body: "数量、单位、单价、总额一行行算清楚，发给客户之前多一步复核。",
          cta: "在线试试"
        },
        {
          title: "订单驾驶舱",
          body: "客户货款余额、客户价值、客户集中度，一屏看完。截图里是虚构公司和模拟数据。",
          cta: "看截图"
        }
      ],
      tabs: ["货款余额", "客户价值", "客户集中度"]
    },

    faq: {
      kicker: "问答",
      title: "直接回答",
      items: [
        {
          q: "Jed Liu 是做什么的？",
          a: "我做中国药品出口。一单业务里，客户沟通、报价、注册资料协调、生产跟进、发运单证到最后交付，都是我在跟。"
        },
        {
          q: "主要做哪些市场？",
          a: "主要是拉丁美洲——哥伦比亚、委内瑞拉、墨西哥、秘鲁、巴拉圭、智利、洪都拉斯，以及中亚/CIS，包括乌兹别克斯坦和周边市场。我在中国工作。"
        },
        {
          q: "做过哪些药品？",
          a: "制剂，包括无菌注射剂和抗生素；还有原料药，以及相关的技术和质量文件。这是我的经验，不是实时产品清单。"
        },
        {
          q: "注册资料能帮忙吗？",
          a: "可以，做协调这一块：记清楚客户注册团队或主管机构要了什么，从生产企业的技术团队拿到答复，把每个版本管好。注册上的判断，仍由有资质的注册专业人员负责。"
        },
        {
          q: "AI 在你的外贸工作里用在哪？",
          a: "用在重复的部分：报价、合同草稿、订单跟踪、跟进行业新闻。客户关系、判断和最终确认，还是人来做——也就是我。"
        },
        {
          q: "这是药厂官网或者产品报价吗？",
          a: "不是。这是我的个人网站，这里的内容都不构成报价或供货承诺。能不能供、注册状态、规格和条款，都要按项目确认。"
        }
      ]
    },

    contact: {
      kicker: "联系",
      title: "有产品或市场想聊？",
      body: "告诉我国家、产品，还有卡在哪一步。几句话就够。",
      note: "第一条消息先别发注册资料、合同或价格。",
      channels: { whatsapp: "WhatsApp", email: "邮箱", wechat: "微信", linkedin: "LinkedIn" },
      wechatTitle: "加我微信",
      wechatBody: "扫码，或者加下面的号码。备注一句项目背景，我回复会更快。"
    },

    footer: {
      line: "Jed Liu 的个人网站。不是药厂官网，这里的内容不构成报价或供货承诺。",
      other: "我的另一个站",
      otherDesc: "jedliuai.com —— 用 AI 重构工作",
      card: "电子名片"
    },

    notFound: {
      title: "这一页没能清关。",
      body: "链接可能是旧的。笔记最近换了新地址。",
      home: "回首页",
      notes: "看看笔记"
    }
  }
} as const;

export type UI = (typeof ui)[Locale];
export const t = (locale: Locale) => ui[locale];

/** 首页上显示的市场时钟（IANA 时区） */
export const clocks = [
  { code: "CN", city: { en: "China", zh: "中国" }, tz: "Asia/Shanghai", home: true },
  { code: "UZ", city: { en: "Tashkent", zh: "塔什干" }, tz: "Asia/Tashkent" },
  { code: "CL", city: { en: "Santiago", zh: "圣地亚哥" }, tz: "America/Santiago" },
  { code: "PY", city: { en: "Asunción", zh: "亚松森" }, tz: "America/Asuncion" },
  { code: "VE", city: { en: "Caracas", zh: "加拉加斯" }, tz: "America/Caracas" },
  { code: "CO", city: { en: "Bogotá", zh: "波哥大" }, tz: "America/Bogota" },
  { code: "PE", city: { en: "Lima", zh: "利马" }, tz: "America/Lima" },
  { code: "MX", city: { en: "Mexico City", zh: "墨西哥城" }, tz: "America/Mexico_City" },
  { code: "HN", city: { en: "Tegucigalpa", zh: "特古西加尔巴" }, tz: "America/Tegucigalpa" }
] as const;
