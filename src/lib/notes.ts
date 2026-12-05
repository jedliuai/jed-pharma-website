import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "@/config/site";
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
    .filter((note) => note.locale === "en" || note.locale === "zh")
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return cache;
}

export const notesFor = async (locale: Locale) => (await allNotes()).filter((note) => note.locale === locale);

/** 同一个文件名放在另一个语言文件夹里，就自动算作译文 */
export async function translationOf(note: Note): Promise<Note | undefined> {
  const other: Locale = note.locale === "en" ? "zh" : "en";
  return (await allNotes()).find((item) => item.locale === other && item.slug === note.slug);
}

export const lastModified = (note: Note) => note.data.updated ?? note.data.date;

/** 阅读时间：英文按 230 词/分钟，中文按 400 字/分钟 */
export function readingMinutes(body: string | undefined, locale: Locale) {
  const text = (body ?? "").replace(/```[\s\S]*?```/g, "").replace(/[#>*_`\-\[\]()!]/g, " ");
  const count = locale === "zh" ? (text.match(/[一-鿿]/g)?.length ?? 0) + (text.match(/[A-Za-z]+/g)?.length ?? 0) : (text.match(/\S+/g)?.length ?? 0);
  return Math.max(1, Math.round(count / (locale === "zh" ? 400 : 230)));
}

export function formatDate(date: Date, locale: Locale) {
  return locale === "zh"
    ? `${date.getUTCFullYear()} 年 ${date.getUTCMonth() + 1} 月 ${date.getUTCDate()} 日`
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

/** 相关笔记：同主题优先，再按标签重合度、发布时间 */
export async function relatedNotes(note: Note, limit = 3) {
  const pool = (await notesFor(note.locale)).filter((item) => item.slug !== note.slug);
  const score = (item: Note) =>
    (item.data.topic === note.data.topic ? 10 : 0) + item.data.tags.filter((tag) => note.data.tags.includes(tag)).length;
  return pool.sort((a, b) => score(b) - score(a) || b.data.date.valueOf() - a.data.date.valueOf()).slice(0, limit);
}
