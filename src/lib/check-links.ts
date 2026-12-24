import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';

/**
 * 建置完檢查站內的連結和錨點，有斷掉的就讓建置失敗。
 * 轉址的頁面裡也有連結，所以打錯的轉址也抓得到。站外的連結不檢查。
 */
export const checkLinks = (site: string): AstroIntegration => ({
  name: 'check-links',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      const broken: string[] = [];

      for (const file of readdirSync(root, { recursive: true, encoding: 'utf8' })) {
        if (!file.endsWith('.html')) continue;
        const page = new URL(file.replace(/index\.html$/, ''), site);
        for (const [, href] of readFileSync(root + file, 'utf8').matchAll(/<a [^>]*?href="([^"]*)"/g)) {
          const url = URL.parse(href, page);
          if (!url || (url.origin === page.origin && isMissing(url, root))) broken.push(`${file} → ${href}`);
        }
      }

      if (broken.length > 0) throw new Error(`斷掉的連結：\n${broken.join('\n')}`);
    },
  },
});

/** 沒有這一頁，或是那一頁沒有這個錨點。 */
function isMissing({ pathname, hash }: URL, root: string) {
  try {
    const file = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
    const html = readFileSync(root + decodeURIComponent(file), 'utf8');
    return hash !== '' && !html.includes(`id="${decodeURIComponent(hash.slice(1))}"`);
  } catch {
    return true;
  }
}
