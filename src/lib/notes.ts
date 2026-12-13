import { getCollection, type CollectionEntry } from "astro:content";
import { locales, type Locale } from "@/config/site";
import { topics } from "@/content.config";

export type Note = CollectionEntry<"notes"> & { locale: Locale; slug: string };
export type Topic = (typeof topics)[number];
export { topics };

const split = (id: string) => {
  const [lang, ...rest] = id.split("/");
  return { locale: lang as Locale, slug: rest.join("/") };
};

let cache: Note[] | undefined;

/** 所有已发布的笔记（不含 draft），按发布时间从新到旧 */
export async function allNotes(): Promise<Note[]> {
  if (cache) return cache;
  const entries = await getCollection("notes", ({ data }) => import.meta.env.DEV || !data.draft);
  cache = entries
    .map((entry) => ({ ...entry, ...split(entry.id) }))
    .filter((note) => locales.includes(note.locale))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return cache;
}

export const notesFor = async (locale: Locale) => (await allNotes()).filter((note) => note.locale === locale);

/** 同一个文件名放在其他语言文件夹里，就自动算作译文。按 locales 的顺序返回 */
export async function translationsOf(note: Note): Promise<Note[]> {
  const all = await allNotes();
  return locales
    .filter((locale) => locale !== note.locale)
    .flatMap((locale) => all.find((item) => item.locale === locale && item.slug === note.slug) ?? []);
}

export const lastModified = (note: Note) => note.data.updated ?? note.data.date;

/** 阅读时间：英文按 230 词/分钟，西语按 200 词/分钟，中文按 400 字/分钟 */
export function readingMinutes(body: string | undefined, locale: Locale) {
  const text = (body ?? "").replace(/```[\s\S]*?```/g, "").replace(/[#>*_`\-\[\]()!]/g, " ");
  const count = locale === "zh" ? (text.match(/[一-鿿]/g)?.length ?? 0) + (text.match(/[A-Za-z]+/g)?.length ?? 0) : (text.match(/\S+/g)?.length ?? 0);
  return Math.max(1, Math.round(count / { en: 230, es: 200, zh: 400 }[locale]));
}

export function formatDate(date: Date, locale: Locale) {
  if (locale === "zh") return `${date.getUTCFullYear()} 年 ${date.getUTCMonth() + 1} 月 ${date.getUTCDate()} 日`;
  return date.toLocaleDateString(locale === "es" ? "es" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

/** 相关笔记：同主题优先，再按标签重合度、发布时间 */
export async function relatedNotes(note: Note, limit = 3) {
  const pool = (await notesFor(note.locale)).filter((item) => item.slug !== note.slug);
  const score = (item: Note) =>
    (item.data.topic === note.data.topic ? 10 : 0) + item.data.tags.filter((tag) => note.data.tags.includes(tag)).length;
  return pool.sort((a, b) => score(b) - score(a) || b.data.date.valueOf() - a.data.date.valueOf()).slice(0, limit);
}
