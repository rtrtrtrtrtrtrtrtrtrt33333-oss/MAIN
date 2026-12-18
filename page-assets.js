/* Shared asset loader for My Website's main page. Keep this script non-deferred. */
(() => {
  const current = document.currentScript;
  const base = current ? new URL('.', current.src).href : '';
  const stylesheet = name => `<link rel="stylesheet" href="${base}${name}">`;
  const script = name => `<script src="${base}${name}" defer></script>`;
  document.write([
    stylesheet('theme.css'),
    stylesheet('style.css'),
    script('navigation.js'),
    script('gallery.js'),
    script('music-data.js'),
    script('music.js'),
  ].join(''));
})();
