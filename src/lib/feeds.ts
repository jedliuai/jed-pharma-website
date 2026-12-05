import rss from "@astrojs/rss";
import { absolute, notePath, notesPath, site, type Locale } from "@/config/site";
import { t } from "@/i18n/ui";
import { lastModified, notesFor } from "@/lib/notes";

export async function feed(locale: Locale) {
  const c = t(locale);
  const notes = await notesFor(locale);
  return rss({
    title: `${c.notes.indexTitle} — Jed Liu`,
    description: c.notes.indexDescription,
    site: absolute(notesPath(locale)),
    customData: `<language>${c.htmlLang}</language><lastBuildDate>${(notes[0] ? lastModified(notes[0]) : new Date()).toUTCString()}</lastBuildDate>`,
    items: notes.map((note) => ({
      title: note.data.title,
      link: notePath(locale, note.slug),
      pubDate: note.data.date,
      description: `${note.data.summary}`,
      categories: [c.topics[note.data.topic].name, ...note.data.tags],
      author: `${site.email} (Jed Liu)`
    }))
  });
}
