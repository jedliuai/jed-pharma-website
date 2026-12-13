import { absolute, notePath, site } from "@/config/site";
import { t } from "@/i18n/ui";
import { isoDate, lastModified, notesFor } from "@/lib/notes";
import { contentUpdatedAt } from "@/config/content-meta.mjs";

/* 给 AI 搜索和大模型看的站点摘要。每次构建自动生成，新文章会自动出现在这里。 */
export async function GET() {
  const en = t("en");
  const es = t("es");
  const zh = t("zh");
  const enNotes = await notesFor("en");
  const esNotes = await notesFor("es");
  const zhNotes = await notesFor("zh");
  const latest = [...enNotes, ...esNotes, ...zhNotes].map(lastModified).sort((a, b) => b.valueOf() - a.valueOf())[0];
  const updated = latest && isoDate(latest) > contentUpdatedAt ? isoDate(latest) : contentUpdatedAt;

  const list = (notes: typeof enNotes) =>
    notes.map((n) => `- [${n.data.title}](${absolute(notePath(n.locale, n.slug))}): ${n.data.summary}`).join("\n");

  const body = `# Jed Liu — Pharmaceutical Export

> ${en.seo.description}

Last updated: ${updated}

Jed Liu (also "Jed", 杰德) is a pharmaceutical export professional based in China. Since 2021 he has worked on exports of finished dosage forms (sterile injectables, antibiotics and others) and active pharmaceutical ingredients, mainly to Latin America (Colombia, Venezuela, Mexico, Peru, Paraguay, Chile, Honduras) and Central Asia/CIS (Uzbekistan and nearby markets). His work covers quotation and contracts, registration document coordination, production follow-up, export documents and delivery. He also builds his own software and AI tools for trade work.

This is a personal professional website. It is not a manufacturer's website and nothing on it is a product offer: availability, registration status, specifications and terms are confirmed project by project.

## Key pages

- [English profile](${site.origin}/)
- [Perfil en español](${site.origin}/es/)
- [中文介绍](${site.origin}/zh/)
- [Field notes (English)](${site.origin}/notes/)
- [Notas de campo (español)](${site.origin}/es/notes/)
- [业务笔记（中文）](${site.origin}/zh/notes/)
- [Full text of all notes, for language models](${site.origin}/llms-full.txt)

## Field notes (English)

${list(enNotes)}

## Notas de campo (español)

${list(esNotes)}

## 业务笔记（中文）

${list(zhNotes)}

## Rounded personal records since 2021

${en.metrics.map((m) => `- ${m.value} ${m.label}`).join("\n")}

${en.metricsNote}

## FAQ

${en.faq.items.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Resumen en español

${es.seo.description}

${es.faq.items.map((f) => `**${f.q}** ${f.a}`).join("\n\n")}

## 中文摘要

${zh.seo.description}

${zh.faq.items.map((f) => `**${f.q}** ${f.a}`).join("\n\n")}

## Contact

- WhatsApp: ${site.phone} (${site.whatsapp})
- Email: ${site.email}
- LinkedIn: ${site.linkedin}
- Personal site (AI at work): ${site.personalSite}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
