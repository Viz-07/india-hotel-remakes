export function esc(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
export function image(name, alt, className = '', eager = false) {
  const loading = eager ? 'eager' : 'lazy';
  const fetchpriority = eager ? 'high' : 'low';
  const decoding = eager ? 'sync' : 'async';
  const src = `/media/${name}-1600.webp`;
  const srcset = `/media/${name}-800.webp 800w, /media/${name}-1600.webp 1600w`;
  const cls = className ? ` class="${esc(className)}"` : '';
  return `<img${cls} src="${esc(src)}" srcset="${esc(srcset)}" sizes="(max-width: 700px) 100vw, 70vw" width="1600" height="1067" alt="${esc(alt)}" loading="${loading}" decoding="${decoding}"${eager ? ' fetchpriority="high"' : ''}>`;
}
export function link(href, text, className = '') {
  const cls = className ? ` class="${esc(className)}"` : '';
  return `<a${cls} href="${esc(href)}">${esc(text)}</a>`;
}
export function crest() {
  return `<svg viewBox="0 0 80 64" fill="none" aria-hidden="true"><path d="M10 58h60M15 53V29h12v24M53 53V29h12v24M27 53V23l13-13 13 13v30M8 29h22M50 29h22M12 29V20l9-9 9 9v9M50 29v-9l9-9 9 9v9M35 53V34a5 5 0 0 1 10 0v19M40 10V3M20 44h2M58 44h2M36 24h8" stroke="currentColor" stroke-width="1.5"/><path d="M40 3l-3 4h6l-3-4Z" fill="currentColor"/></svg>`;
}
