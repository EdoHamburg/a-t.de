# automatische-treppenbeleuchtung.de

Statischer Onepager (Ratgeber), Herausgeber SEQUA Lichttechnik GmbH. Kein Build. Google Analytics nur mit Einwilligung, ohne Zustimmung keine Cookies und keine Drittanbieter.

## Dateien

| Datei | Zweck |
|---|---|
| `style.css` | gemeinsame Gestaltung aller Seiten; bei Änderungen die Versionsnummer `?v=` in den HTML-Dateien erhöhen |
| `index.html` | Ratgeber und strukturierten Daten (schema.org: Organization, WebSite, Article, FAQPage) |
| `impressum.html`, `datenschutz.html` | Rechtstexte (noindex) |
| `messung.js` | Einwilligungshinweis und Google Tag (GA4, Mess-ID G-7HMYXT7HYM); lädt Google erst nach „Zustimmen“. Bei Änderungen `?v=` in den HTML-Dateien erhöhen |
| `llms.txt` | Kurzfassung für KI-Suchen |
| `robots.txt`, `sitemap.xml` | für Suchmaschinen |
| `CNAME` | eigene Domain für GitHub Pages |
| `.nojekyll` | GitHub Pages liefert die Dateien unverändert aus |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Symbole für Browser, Google und Homescreen |
| `bilder/vorschau.jpg` | Vorschaubild für geteilte Links (1200 × 630) |

## Veröffentlichen mit GitHub Pages

1. Auf GitHub ein öffentliches Repository anlegen, z. B. `EdoHamburg/automatische-treppenbeleuchtung` (GitHub Pages ist im kostenlosen Tarif nur für öffentliche Repositories verfügbar).
2. Alle Dateien in den Branch `main` hochladen, auch `.nojekyll` und `CNAME`.
3. Unter **Settings → Pages**: Source „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
4. Beim Domain-Anbieter folgende DNS-Einträge setzen:
   - `@` als A-Records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` als CNAME auf `edohamburg.github.io`
5. Wenn die Domain erkannt ist, unter **Settings → Pages** „Enforce HTTPS“ aktivieren.
6. Empfehlung: Domain unter **Settings → Pages → Verified domains** bestätigen (TXT-Eintrag), damit niemand anderes sie auf GitHub verwenden kann.

## Nach dem Livegang

1. Domain in der Google Search Console und den Bing Webmaster Tools anmelden, `sitemap.xml` einreichen.
2. Verlinken: aus dem Ratgeber von sequa-licht.de und von lauflicht-treppe.de. Links von beiden Shops geben der neuen Domain das nötige Gewicht.
3. Inhalte pflegen: Preise, Stufenzahlen und Datum (`dateModified` im JSON-LD, `lastmod` in der Sitemap, „Stand“ im Kopf) bei Änderungen anpassen.

## Umbau am 2.12.2026 (Shop-Umstellung sequa-licht.de auf Shopify) – erledigt am 3.12.2026

Bis zur Umstellung verlinkt die Seite nur auf die Startseiten, weil die Shopware-Adressen danach nicht mehr gelten. Nach dem Livegang des neuen Shops:

1. SEQUA-Karte (`#empfehlungen`): Knopf „Zum Treppenlicht-Planer“ auf `https://sequa-licht.de/pages/treppenlicht-planer`, daneben `sequa-licht.de` als Rand-Knopf (`knopf knopf--rand`).
2. SEQUA-Karte: Funktionen der Firmware v3.6 ergänzen (Lernmodus, adaptive Wartezeit, Nachtabsenkung). Sie werden ab Dezember 2026 ausgeliefert.
3. `llms.txt`: Zeile für den Treppenlicht-Planer wieder aufnehmen.
4. Lauflicht-Treppe.de: Links prüfen (zieht gleichzeitig auf Shopify/Hydrogen um), ggf. auf passende Kollektionen zeigen.
5. `dateModified` im JSON-LD, `lastmod` in `sitemap.xml` und „Stand“ im Kopf aktualisieren.

## Ergänzung 15.12.2026 (KI- und Suchmaschinen-Optimierung)

- Abschnitt „Im Neubau: vor dem Verputzen planen“ (`#neubau`, in der Checkliste) mit Aufgaben für Elektriker und Treppenbauer, Link auf den SEQUA-Ratgeber „Treppenbeleuchtung im Neubau planen“. Grund: Suchanfragen wie „treppen mit stufenbeleuchtung im neubau“ (Search Console von sequa-licht.de, über 2.500 Impressionen).
- Neue FAQ-Frage zum Neubau (sichtbar und im JSON-LD), Datum auf Dezember 2026, `llms.txt` ergänzt.

## Überarbeitung 29.12.2026 (Technik und Gestaltung)

- Ein gemeinsames `style.css` statt vier Kopien im HTML, Dunkelmodus, Foto im Kopf, Tabellen auf dem Handy als Blöcke.
- Überschriften, Texte der FAQ und strukturierte Daten inhaltlich unverändert.

## Google Tag 30.12.2026

- GA4-Property „automatische-treppenbeleuchtung.de“ (572069159) im Analytics-Konto „SEQUA Lichttechnik GmbH“, Mess-ID G-7HMYXT7HYM.
- `messung.js` zeigt den Hinweis mit zwei gleichwertigen Knöpfen. Widerruf über „Cookie-Einstellungen“ in der Fußzeile, die `_ga`-Cookies werden dann gelöscht.
- Die Content-Security-Policy in allen vier HTML-Dateien erlaubt dafür googletagmanager.com, google-analytics.com und analytics.google.com. Weitere Dienste (z. B. Google Ads) brauchen dort einen Eintrag, einen neuen Text im Hinweis und in der Datenschutzerklärung.
- `noindex` steht absichtlich auf Impressum, Datenschutz und 404. Die Search-Console-Meldung „Durch noindex-Tag ausgeschlossen“ dazu ist kein Fehler.
