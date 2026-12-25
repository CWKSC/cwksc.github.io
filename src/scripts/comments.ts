const box = document.querySelector<HTMLElement>('#comments')!;
const root = document.documentElement;
const theme = () => root.dataset.theme ?? 'preferred_color_scheme';

const script = document.createElement('script');
script.src = 'https://giscus.app/client.js';
script.async = true;
script.crossOrigin = 'anonymous';
Object.assign(script.dataset, box.dataset, { theme: theme() });
box.append(script);

/** 留言在 iframe 裡，換深淺色要另外通知它。 */
new MutationObserver(() => {
  const frame = document.querySelector<HTMLIFrameElement>('iframe.giscus-frame');
  frame?.contentWindow?.postMessage({ giscus: { setConfig: { theme: theme() } } }, 'https://giscus.app');
}).observe(root, { attributeFilter: ['data-theme'] });
