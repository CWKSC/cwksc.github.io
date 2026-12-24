import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { hasWorks } from './lib/has-works';

/** 一個資料夾一篇，內容在 README.md；資料夾名字就是網址。 */
const folders = (name: string) =>
  glob({
    base: `./src/content/${name}`,
    pattern: '*/README.md',
    generateId: ({ entry }) => entry.split('/')[0],
  });

/** strictObject：欄位打錯字會讓建置失敗，不會默默忽略。 */
const fields = z.strictObject({
  title: z.string(),
  description: z.string(),
  date: z.date(),
  updated: z.date().optional(),
  tags: z.array(z.string().regex(/^[^/#?]+$/, '標籤會變成網址，不能有 / # ?')).min(1),
  draft: z.boolean().default(false),
});

export const collections = {
  posts: defineCollection({ loader: folders('posts'), schema: fields }),
  notes: defineCollection({
    loader: folders('notes'),
    schema: fields.extend({ description: z.string().optional() }),
  }),
  works: defineCollection({ loader: hasWorks ? folders('works') : () => [], schema: fields }),
};
