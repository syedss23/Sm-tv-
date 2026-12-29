(function () {
  var app = location.search.includes('app=1');
  try {
    if (app) localStorage.setItem('isApp', '1');
    app = app || localStorage.getItem('isApp') === '1';
  } catch (e) {}
  window.IS_APP = app;
  if (!app) return;

  // Block both pages
  if (/\/(premium|more)(\.html)?\/?$/i.test(location.pathname)) {
    location.replace('/');
  }

  // Hide their buttons, social links and marked items
  var s = document.createElement('style');
  s.textContent =
    '[data-feature],' +
    'a[href$="premium"],a[href$="premium.html"],' +
    'a[href$="more"],a[href$="more.html"],' +
    '.nav-item[data-name="premium" i],.nav-item[data-name="more" i],' +
    'a[href*="t.me/"],a[href*="whatsapp.com"],a[href*="wa.me"],a[href*="instagram.com"]' +
    '{display:none!important}';
  document.head.appendChild(s);
})();
