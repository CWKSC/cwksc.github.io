# Redesign plan: cwksc.github.io

Status: steps 1 to 4 are built on the branch `redesign`, and so is the first part of step 5. What is left is the pull request, the merge and the live check. Versions checked on 2026-12-22.

Design: CWKSC site redesign canvas (private to the owner). The page 上線版 is what this plan builds, but the phone layout was reworked later: on phones, go by the site. The page 以後有作品時 is for later.

## Goal

A personal site for articles and notes, with a technical look, that takes less time to maintain than to write for.

- Replace Docusaurus with Astro.
- Launch with no apps. The site must look complete without them.
- Move the 5 published posts and 42 notes, and archive the rest. The list is in [Content](#content).
- Keep GitHub Pages, the current domain and Giscus.

Not in this plan: app pages, a CMS, multiple languages, full-text search.

## Tech stack

| Part | Choice | Why |
| --- | --- | --- |
| Site generator | Astro 7 (7.5.3) | Outputs plain HTML, reads Markdown folders directly, and doesn't impose a docs layout |
| Content | Astro content collections | Checks each file's title, date and tags at build time |
| Markdown | `.md`, with Astro's `unified` processor | Astro 7 defaults to a newer processor, Sätteri. `unified` keeps the `remark-math` and `rehype-katex` plugins the notes already use |
| Math | `remark-math` 6, `rehype-katex` 7 | Same syntax as today. KaTeX CSS loads only on pages with math |
| Code blocks | Shiki, included in Astro | Highlighted at build time, no browser script |
| Styling | Plain CSS with variables | About five page types, so Tailwind isn't needed |
| Browser scripts | Small plain TypeScript files | Only the `find` box, the theme button and Giscus need them. No React |
| Fonts | IBM Plex Sans and Mono, self-hosted with Fontsource | Chinese text uses system fonts (PingFang TC, Noto Sans TC, Microsoft JhengHei) to avoid a large download |
| Comments | Giscus script | Same repo and category as today, without the React package |
| Feeds | `@astrojs/rss`, `@astrojs/sitemap` | Official packages |
| Type checking | TypeScript 6 with `@astrojs/check` | `@astrojs/check` 0.9.12 doesn't accept TypeScript 7 yet |
| Tooling | Node 24, pnpm 12 | Node 24 is already used in CI. The pnpm version is set once, in `packageManager` |
| Hosting | GitHub Pages through GitHub Actions | No change of host |

Alternatives considered:

- **Next.js**: static export works, but it ships React for a site that is mostly text.
- **Hugo**: very fast, but its Go templates are a new language, and the math plugins would need replacing.
- **VitePress or Starlight**: both are docs tools, so they lead back to the layout we're leaving.

## Design

- **Home:** black band with the 朱 calligraphy and 「一個什麼都學，但什麼都不精通的人」, then a `find` box and the list of articles, newest first.
- **Notes page:** its own list with a `find` box, grouped by topic, because all launch notes share one date. The first tag of a note is its topic.
- **Article and note:** section links on the left, text in the middle, the author's own remarks in red in the right margin. On phones, the section links fold into 「目錄」 above the text, and remarks sit under the paragraph.
- **Colour:** white, near-black and one red from 朱 (`#c22f1a`; `#ff7a63` for text in dark mode).
- **Type:** IBM Plex Sans for text; IBM Plex Mono for dates, tags, code and `find`.
- **Theme:** follows the system setting, and the button remembers a manual choice.

### Apps later

`works` is a content collection that starts empty. While it is empty, there is no 作品 link, filter or section, and no placeholder. Adding the first file in `src/content/works/` turns them on.

## Repository layout

```text
/
├── archive/                 old notes, not built, readable on GitHub
├── public/                  favicon and other static files
├── src/
│   ├── content.config.ts    collections and their fields
│   ├── content/
│   │   ├── posts/           one folder per article: README.md, images beside it
│   │   ├── notes/           one folder per note
│   │   └── works/           empty at launch
│   ├── layouts/
│   ├── components/
│   ├── pages/
│   ├── lib/                 redirects, lists, margin remarks, link check
│   ├── scripts/             find.ts, theme.ts, comments.ts
│   └── styles/
├── astro.config.mjs
├── package.json
└── plan.md
```

The project moves from `docusaurus-plus/` to the repository root.

### Fields

| Field | Posts | Notes | Meaning |
| --- | --- | --- | --- |
| `title` | required | required | |
| `description` | required | optional | One line, shown in the list |
| `date` | required | required | Published. For posts, taken from the old filename |
| `updated` | optional | optional | |
| `tags` | required | required | At least one |
| `draft` | optional | optional | Visible in development, left out of the build |

A margin remark uses a plain Markdown footnote, so files stay readable on GitHub. A small rehype plugin moves footnotes into the margin.

## Content

Decided with the owner on 2026-12-22.

### Posts

Keep the 5 published posts: 又一次重開博客, 文字記錄的必要, 《原子習慣》讀後感, SekaiCTF 2024 Crack Me and 重構博客底層. The draft 《認知覺醒》讀後感 goes to `archive/`.

### Notes at launch

| Notes | Pages | Old files | How to move them |
| --- | --- | --- | --- |
| B+ Tree | 1 | 14 | Join the 3 pages into one |
| ODE | 3 | 3 | One page each |
| Chord (distributed hash table) | 1 | 1 | As is |
| LeetCode: all 14 problems | 14 | 14 | One page each |
| maimai | 7 | 11 | Keep today's pages |
| TFT | 6 | 14 | Keep today's pages |
| 太鼓の達人 | 1 | 1 | As is |
| Music | 8 | 8 | Keep today's pages |
| Anime | 1 | 1 | As is |
| **Total** | **42** | **67** | |

- **Dates:** use the earliest date in git, which is 2025-07-27 for every launch note. The original dates are lost.
- **Slugs:** note URLs have one level, so add the topic where names clash, such as `maimai-record` and `tft-record`.

### Archive

Everything else in `multidocs`, including CS5487, Confusion matrix, TF-IDF, Decision tree and Regex.

## URLs

| Page | New URL |
| --- | --- |
| Home | `/` |
| Article | `/posts/<slug>/` |
| Notes list | `/notes/` |
| Note | `/notes/<slug>/` |
| Tag | `/tags/<tag>/` |
| Feed | `/rss.xml` |

Redirects for the 5 published posts:

| Old | New |
| --- | --- |
| `/blog/2024/07/02/first-post` | `/posts/first-post/` |
| `/blog/2024/09/11/needs-of-text-record` | `/posts/needs-of-text-record/` |
| `/blog/2024/09/21/book-atomic-habits` | `/posts/book-atomic-habits/` |
| `/tech-blog/2024/08/27/sekai-ctf-2024-reverse-crack-me` | `/posts/sekai-ctf-2024-crack-me/` |
| `/tech-blog/2025/07/27/revamp-blog` | `/posts/revamp-blog/` |

Archived notes get no redirects. The 404 page says the old notes moved and links to `archive/` on GitHub. Launch notes, and any note brought back later, get a redirect from their old URL.

## Steps

Work on a branch, `redesign`. The live site stays on Docusaurus until step 5.

### 1. Prove the stack

- [x] Tag the current site `docusaurus-final`
- [x] Create the Astro project at the repository root
- [x] Set up `unified`, math, Shiki and the three collections
- [x] Build ODE 1 and the SekaiCTF post

Done when both pages render correctly, and `astro check` and `astro build` pass.

### 2. Build the design

- [x] Colours, type, header, footer, light and dark theme
- [x] Update the canvas: home page with articles only, and the notes page
- [x] Home page and notes page, each with a `find` box
- [x] Article and note page with section links and margin remarks
- [x] Tag page and 404 page

Done when the pages match the canvas at 390px and 1280px in both themes, the list is readable with JavaScript off, and everything works by keyboard.

### 3. Move the content

- [x] Move the 5 posts with their 10 images, and 《認知覺醒》 to `archive/`
- [x] Fill in dates, tags and descriptions
- [x] Fix the old `/docusaurus-plus/` link in the revamp post
- [x] Move the launch notes to `src/content/notes/`
- [x] Move the rest of `docusaurus-plus/content/multidocs/` to `archive/` with `git mv`

Done when all posts build, no image is missing, and `archive/` contains 476 files: 542, minus 67 for the launch notes, plus the draft post.

### 4. Add the site services

- [x] Redirects, RSS and sitemap
- [x] Giscus on articles and notes
- [x] Google Analytics, if kept (see Decisions)
- [x] New workflow using `withastro/action@v6` and `actions/deploy-pages@v5`
- [x] Deploy only from `main`

Done when a pull request builds without deploying, and the redirects for the 5 posts and the launch notes work in a local preview. The redirects work; the pull request is not checked yet.

### 5. Switch over

- [x] Remove `docusaurus-plus/` and rewrite `README.md`
- [ ] Merge `redesign` into `main`
- [ ] Check the home page, every article, the redirects, comments and the feed on the live site

To roll back, revert the merge commit and let the workflow run.

## Risks

- **Comments:** Giscus matches threads by URL and today appears only on notes, not blog posts. Threads on archived notes stay in GitHub Discussions but won't show on the site. Checked on 2026-12-22: there are two threads, and both are on archived notes. Matching is strict, so `maimai` and `maimai-record` don't share a thread.
- **Lost search traffic:** archived notes disappear from search engines. Bring back any that still get visits.
- **Search:** `find` covers titles, descriptions and tags, not full text. The site launches with 47 items. Past about 50, add Pagefind, which can split Chinese text into words.
- **Astro upgrades:** two major versions came out in 2026. Pin versions, and upgrade on purpose.

## Decisions for the owner

| Question | Default if not answered |
| --- | --- |
| Keep Google Analytics? | Yes, same ID |
| Should old notes stay public in `archive/`? | Yes |
| Site language | Traditional Chinese, with English technical terms |
