/** works 一開始是空的。空集合每次讀都會警告，所以先看有沒有檔案。 */
export const hasWorks = Object.keys(import.meta.glob('/src/content/works/*/README.md')).length > 0;
