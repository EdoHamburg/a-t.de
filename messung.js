// automatische-treppenbeleuchtung.de – Google Tag nur mit Einwilligung.
// Vor der Zustimmung wird nichts von Google geladen. Die Wahl steht im Local Storage
// (Schlüssel „messung“) und gilt 12 Monate. Widerruf: „Cookie-Einstellungen“ in der Fußzeile.
(function () {
  'use strict';
  var ID = 'G-7HMYXT7HYM';
  var SCHLUESSEL = 'messung';
  var JAHR = 365 * 24 * 60 * 60;
  var geladen = false;
  var hinweis = null;

  function lesen() {
    try {
      var w = JSON.parse(localStorage.getItem(SCHLUESSEL));
      if (w && typeof w.ja === 'boolean' && Date.now() - w.zeit < JAHR * 1000) return w.ja;
    } catch (e) { /* Speicher gesperrt oder leer */ }
    return null;
  }
  function merken(ja) {
    try { localStorage.setItem(SCHLUESSEL, JSON.stringify({ ja: ja, zeit: Date.now() })); } catch (e) { /* gilt dann nur für diese Seite */ }
  }

  function laden() {
    if (geladen) return;
    geladen = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: JAHR,
      cookie_update: false
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function cookiesLoeschen() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      ['', '; domain=' + location.hostname, '; domain=.' + location.hostname].forEach(function (d) {
        document.cookie = name + '=; max-age=0; path=/' + d;
      });
    });
  }

  function waehlen(ja) {
    merken(ja);
    if (hinweis) { hinweis.remove(); hinweis = null; }
    if (ja) { laden(); return; }
    window['ga-disable-' + ID] = true;
    cookiesLoeschen();
    if (geladen) location.reload();
  }

  function element(name, klasse, text) {
    var e = document.createElement(name);
    if (klasse) e.className = klasse;
    if (text) e.textContent = text;
    return e;
  }
  function knopf(text, ja) {
    var b = element('button', 'knopf', text);
    b.type = 'button';
    b.addEventListener('click', function () { waehlen(ja); });
    return b;
  }

  function zeigen(fokus) {
    if (!hinweis) {
      hinweis = element('section', 'einwilligung');
      hinweis.setAttribute('aria-label', 'Cookie-Einstellungen');
      hinweis.tabIndex = -1;
      var innen = element('div', 'innen');
      var text = element('p', '', 'Dürfen wir mit Google Analytics messen, wie dieser Ratgeber genutzt wird? Dabei werden Cookies gesetzt und Daten an Google übertragen, auch in die USA. Sie können Ihre Wahl jederzeit in der Fußzeile ändern. ');
      var link = element('a', '', 'Mehr in der Datenschutzerklärung');
      link.href = '/datenschutz.html#google-analytics';
      text.appendChild(link);
      var knoepfe = element('div', 'einwilligung-knoepfe');
      knoepfe.appendChild(knopf('Ablehnen', false));
      knoepfe.appendChild(knopf('Zustimmen', true));
      innen.appendChild(text);
      innen.appendChild(knoepfe);
      hinweis.appendChild(innen);
      document.body.appendChild(hinweis);
    }
    if (fokus) hinweis.focus();
  }

  var fuss = document.querySelector('.fuss nav');
  if (fuss) {
    var b = element('button', 'fuss-knopf', 'Cookie-Einstellungen');
    b.type = 'button';
    b.addEventListener('click', function () { zeigen(true); });
    fuss.appendChild(b);
  }

  var wahl = lesen();
  if (wahl === true) laden();
  // Auf Impressum und Datenschutz nicht von selbst einblenden, damit die Rechtstexte frei lesbar sind
  else if (wahl === null && !document.querySelector('.recht')) zeigen(false);
})();
