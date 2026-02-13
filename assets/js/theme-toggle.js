(function () {
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;

  function getTheme() {
    return document.documentElement.getAttribute('data-theme');
  }

  function update() {
    var t = getTheme();
    btn.textContent = t === 'dark' ? '[ light ]' : '[ dark ]';
    btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    btn.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false');
  }

  function syncGiscus(theme) {
    var giscusTheme = theme === 'dark' ? 'dark' : 'light';
    var s = document.querySelector('script[src*="giscus.app/client.js"]');
    if (s) s.setAttribute('data-theme', giscusTheme);
    var iframe = document.querySelector('iframe.giscus-frame');
    if (iframe) {
      iframe.contentWindow.postMessage(
        { giscus: { setConfig: { theme: giscusTheme } } },
        'https://giscus.app'
      );
    }
  }

  update();
  syncGiscus(getTheme());

  btn.addEventListener('click', function () {
    var next = getTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    update();
    syncGiscus(next);
  });
})();
