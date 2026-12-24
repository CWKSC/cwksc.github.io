import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { checkLinks } from './src/lib/check-links.ts';
import { redirects } from './src/lib/redirects.ts';
import { rehypeMarginNotes } from './src/lib/rehype-margin-notes.ts';

const site = 'https://cwksc.github.io';

export default defineConfig({
  site,
  trailingSlash: 'always',
  redirects,
  integrations: [sitemap(), checkLinks(site)],
  markdown: {
    // 顏色在 src/styles/global.css 的 --astro-code-*，才能跟著深淺色換
    shikiConfig: { theme: 'css-variables' },
    processor: unified({
      remarkPlugins: [remarkMath],
      // strict: false 讓公式裡可以有中文
      rehypePlugins: [[rehypeKatex, { strict: false }], rehypeMarginNotes],
      smartypants: false,
    }),
  },
});
