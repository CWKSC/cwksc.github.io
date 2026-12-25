const input = document.querySelector<HTMLInputElement>('#find')!;
const status = document.querySelector<HTMLElement>('#find-status')!;
const rows = [...document.querySelectorAll<HTMLElement>('[data-find]')];
const groups = [...document.querySelectorAll<HTMLElement>('[data-group]')];
const kinds = [...document.querySelectorAll<HTMLButtonElement>('[data-pick]')];
let kind = '';

/** 每個字都要出現在標題、摘要或標籤裡。 */
function find() {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  for (const row of rows) {
    const { find = '', kind: rowKind } = row.dataset;
    row.hidden = (kind !== '' && kind !== rowKind) || !words.every((word) => find.includes(word));
  }
  for (const group of groups) {
    group.hidden = !group.querySelector('[data-find]:not([hidden])');
  }
  status.textContent = rows.some((row) => !row.hidden) ? '' : '找不到符合的項目，換個字試試。';
}

// 用輸入法打字時，選好字才找，不然打到一半會閃「找不到」
input.addEventListener('input', (event) => {
  if (!(event as InputEvent).isComposing) find();
});
input.addEventListener('compositionend', find);

// 手機上打完字按「搜尋」就收起鍵盤，不然結果會被鍵盤蓋住
input.addEventListener('keydown', ({ key, isComposing }) => {
  if (key === 'Enter' && !isComposing && matchMedia('(pointer: coarse)').matches) input.blur();
});

for (const button of kinds) {
  button.addEventListener('click', () => {
    kind = button.dataset.pick ?? '';
    for (const other of kinds) other.setAttribute('aria-pressed', String(other === button));
    find();
  });
}

// 按上一頁回來時，瀏覽器會留著打過的字
window.addEventListener('pageshow', find);
