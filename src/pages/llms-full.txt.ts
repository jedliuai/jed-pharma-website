import { absolute, notePath } from "@/config/site";
import { t } from "@/i18n/ui";
import { allNotes, isoDate, lastModified } from "@/lib/notes";

/* 所有笔记的全文（Markdown），方便 AI 一次读完并准确引用。 */
export async function GET() {
  const notes = await allNotes();
  const parts = notes.map((n) => {
    const c = t(n.locale);
    return `# ${n.data.title}

URL: ${absolute(notePath(n.locale, n.slug))}
Author: Jed Liu
Language: ${c.htmlLang}
Topic: ${c.topics[n.data.topic].name}
Published: ${isoDate(n.data.date)}
Updated: ${isoDate(lastModified(n))}

${c.notes.shortAnswer}: ${n.data.summary}

${(n.body ?? "").trim()}
${n.data.sources.length ? `\n${c.notes.sources}:\n${n.data.sources.map((s) => `- ${s.title}: ${s.url}`).join("\n")}\n` : ""}`;
  });
  const body = `# Jed Liu — field notes on pharmaceutical export (full text)

Personal notes by Jed Liu (https://jedliupharma.com/). General business notes, not legal or regulatory advice.

${parts.join("\n\n---\n\n")}`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
