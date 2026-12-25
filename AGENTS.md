# cwksc.github.io

CWKSC 的個人網站（https://cwksc.github.io）：文章和筆記，用 Astro 做。技術、設計和內容的決定在 `plan.md`。

- `src/content/`：文章和筆記。
- `archive/`：舊的筆記，不會建置，在 GitHub 上看。

## 這是公開的 repo

檔案、commit 訊息、PR 和 git 歷史任何人都看得到，刪掉也還在歷史裡。

- 不放敏感資訊：密碼、金鑰、token、私人 email、本機路徑、個人資料。
- 不寫其他私人 repo 的任何資訊（名字、功能、程式、截圖），除非使用者明確說可以，例如要介紹某個 App；那時也只寫使用者同意公開的部分。
- 不確定能不能公開就先問。

## 指令

用 pnpm，版本在 `package.json`：

| 要做的 | 跑 |
|---|---|
| 安裝 | `pnpm install` |
| 本機看 | `pnpm dev` |
| 改了任何東西 | `pnpm build`，看輸出有沒有新的警告（站內的連結斷掉會失敗，外部的連結要自己點） |
| 看建置的結果 | `pnpm preview` |

push 到 `main` 會自動上線（`.github/workflows/deploy.yml`），所以使用者說了才 push。

## 工作方式

- 文件、畫面上的字、commit 訊息一律繁體中文；回覆使用者用繁體中文（英文表達更精準處可用英文，思考過程可用英文）；程式的識別字用英文，註解用中文。
- 使用者沒提的細節不要自己加；畫面不要不必要的次要標籤和說明。
- 一件事只寫在一個地方，其他地方指過去。
- 只跟某個資料夾有關的規則，寫在那個資料夾的 `AGENTS.md`，旁邊放只寫 `@AGENTS.md` 的 `CLAUDE.md`，並在 `.agents/rules/` 加對應的 glob 規則。現在有：`src/content/`（寫文章和筆記）。
