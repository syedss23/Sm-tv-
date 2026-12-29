(function () {
  var app = location.search.includes('app=1');
  try {
    if (app) localStorage.setItem('isApp', '1');
    app = app || localStorage.getItem('isApp') === '1';
  } catch (e) {}
  window.IS_APP = app;
  if (!app) return;

  if (location.pathname.includes('premium')) location.replace('/');

  var s = document.createElement('style');
  s.textContent = '[data-feature],a[href*="premium"],a[href*="t.me/"],' +
    'a[href*="whatsapp.com"],a[href*="wa.me"],a[href*="instagram.com"]' +
    '{display:none!important}';
  document.head.appendChild(s);
})();
