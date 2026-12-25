import { getCollection, type CollectionEntry } from 'astro:content';
import { hasWorks } from './has-works';

export type Entry = CollectionEntry<'posts' | 'notes'>;
export type Work = CollectionEntry<'works'>;

/** 草稿只在開發時看得到。 */
const visible = ({ data }: Entry | Work) => import.meta.env.DEV || !data.draft;

export const newestFirst = (a: Entry | Work, b: Entry | Work) =>
  b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id);

export const getPosts = async () => (await getCollection('posts', visible)).sort(newestFirst);

export const getNotes = async () =>
  (await getCollection('notes', visible)).sort((a, b) => a.id.localeCompare(b.id));

export const getWorks = async () => (hasWorks ? (await getCollection('works', visible)).sort(newestFirst) : []);

/** 標籤 → 有這個標籤的文章和筆記，新的在前。 */
export async function getEntriesByTag() {
  const byTag = new Map<string, Entry[]>();
  for (const entry of [...(await getPosts()), ...(await getNotes())].sort(newestFirst)) {
    for (const tag of entry.data.tags) byTag.set(tag, [...(byTag.get(tag) ?? []), entry]);
  }
  return byTag;
}

/** 筆記的第一個標籤是主題。有新筆記的主題排前面，日期一樣就筆記多的在前。 */
export async function getTopics() {
  const topics = Map.groupBy(await getNotes(), (note) => note.data.tags[0]);
  const latest = (notes: Entry[]) => Math.max(...notes.map((note) => note.data.date.valueOf()));
  return [...topics].sort(([, a], [, b]) => latest(b) - latest(a) || b.length - a.length);
}

/** 作品沒有自己的頁面，連到首頁的作品區。 */
export const entryUrl = (entry: Entry | Work) =>
  entry.collection === 'works' ? `/#${entry.id}` : `/${entry.collection}/${entry.id}/`;

export const tagUrl = (tag: string) => `/tags/${encodeURIComponent(tag)}/`;

/** 2025-07-27。YAML 的日期是 UTC，所以用 UTC 印出來才不會差一天。 */
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
