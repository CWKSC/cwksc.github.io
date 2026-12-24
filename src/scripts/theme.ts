const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('#theme');

button?.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = theme;
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // 瀏覽器不讓存，這次換了就好
  }
});

/** 沒有按過按鈕，就一直跟著系統。 */
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ({ matches }) => {
  let chosen: string | null = null;
  try {
    chosen = localStorage.getItem('theme');
  } catch {
    // 讀不到就當作沒有選過
  }
  if (!chosen) root.dataset.theme = matches ? 'dark' : 'light';
});
