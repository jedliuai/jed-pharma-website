// 新建一篇笔记：
//   pnpm note zh incoterms-for-pharma "医药出口怎么选贸易术语"
//   pnpm note en incoterms-for-pharma "Choosing Incoterms for pharma exports"
//   pnpm note es incoterms-for-pharma "Cómo elegir Incoterms para exportar productos farmacéuticos"
// 同一个网址名放在不同语言文件夹里，就自动算作互为译文。
// 会在 src/content/notes/<语言>/<网址名>.md 生成一个带好 frontmatter 的草稿（draft: true）。
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const [lang, slug, ...titleParts] = process.argv.slice(2);
const title = titleParts.join(" ");
if (!["en", "es", "zh"].includes(lang) || !slug || !title) {
  console.error('用法：pnpm note <en|es|zh> <english-slug> "标题"');
  process.exit(1);
}
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error("网址名只能用小写英文、数字和短横线，比如 incoterms-for-pharma");
  process.exit(1);
}
const dir = resolve("src/content/notes", lang);
const file = resolve(dir, `${slug}.md`);
if (existsSync(file)) {
  console.error(`已经存在：${file}`);
  process.exit(1);
}
const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Shanghai" });
const zh = lang === "zh";
const body = `---
title: "${title}"
description: "${zh ? "一句话说清这篇讲什么、对谁有用（搜索结果里显示，40–80 个字）。" : "One sentence on what this note covers and who it helps (shown in search results, 120–160 characters)."}"
summary: "${zh ? "先说结论：用两三句话直接回答标题里的问题。AI 搜索最爱引用这一段。" : "Answer the question in the title in two or three plain sentences. AI search engines quote this part most."}"
date: ${today}
topic: commercial # commercial 报价与合同 | registration 注册资料 | logistics 发运与单证 | markets 市场观察 | tools AI 与工具
tags: []
draft: true # 写完改成 false（或删掉这一行）才会发布
# sources:
#   - title: "WHO — Good manufacturing practices"
#     url: "https://www.who.int/"
#     note: "${zh ? "一句话说明为什么引用它" : "Why this source matters"}"
# faq:
#   - q: "${zh ? "读者可能会搜的问题？" : "A question readers might search?"}"
#     a: "${zh ? "直接回答。" : "A direct answer."}"
---

${zh ? "开头一两段：这件事为什么重要，你遇到过什么情况。用“我”来写。" : "Open with why this matters and what you've seen. Write in the first person."}

## ${zh ? "用一个读者会搜的问题当小标题" : "Use a question readers would search as a heading"}

${zh ? "正文。" : "Body."}

## ${zh ? "一句话总结" : "The short version"}

${zh ? "结尾再收一下。" : "Close it out."}
`;
mkdirSync(dir, { recursive: true });
writeFileSync(file, body);
console.log(`已创建 ${file}\n本地预览：pnpm dev，然后打开 http://localhost:4321${lang === "en" ? "" : `/${lang}`}/notes/${slug}/`);
