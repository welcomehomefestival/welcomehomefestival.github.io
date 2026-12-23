# Welcome Home Festival – sito

Sito statico del festival di fotografia contemporanea Welcome Home (Campobasso), pubblicato su GitHub Pages dal branch `main`. Testi in italiano (alcuni titoli in inglese): mantieni la lingua esistente.

## Stack e struttura
- Template "Gloom" (DuruThemes): Bootstrap 5, jQuery 3.7, Owl Carousel, Isotope, Magnific Popup, WOW, Splitting. Nessun build step.
- Pagine attive: `index`, `about`, `events`, `eventsEnd`, `portfolio` (Artists), `gallery` (masonry a colonne CSS di opere di Mino; miniature in `images/gallery/thumbs/`, foto grandi in `images/gallery/`; modale Bootstrap con zoom gestita da `js/gallery.js`; titoli/datazione-luogo/testi negli attributi `data-title`/`data-info`/`data-text`; istruzioni nel commento HTML), `team`, `partner` (loghi in `images/partner/`, risorse UE in `.resource-list`), `contact`, `404`, `temporary`. `unusedPages/` = demo del template: non toccare.
- `navbar.html`, `footer.html`, `testimonials.html` sono frammenti caricati con jQuery `.load()` in ogni pagina → menu/footer si modificano solo lì. In locale serve un server: `python3 -m http.server`.
- Stile: `css/style.css` (~4.400 righe, sezioni con intestazione `/* ======= Nome style ======= */`; media query in fondo nella sezione "Media Query style"). CSS dei plugin: `css/plugins.min.css` è GENERATO (Bootstrap ridotto alle sole classi usate in pagine/frammenti/JS da `.claude/scripts/purge-bootstrap.py` + solo fadeIn/fadeInUp di animate) con `bash .claude/scripts/build-plugins-css.sh` dai sorgenti in `css/plugins/`: non modificarlo a mano. **Se usi in una pagina una classe Bootstrap nuova (es. `d-flex`, `col-lg-3`), rilancia lo script**, altrimenti resta senza stile. Owl CSS/JS solo in `index.html`.
- JS: `js/custom.js` (template, sezioni numerate nell'indice iniziale); `js/plugins/` librerie. Le chiamate ai plugin in custom.js sono protette (`if ($.fn.X)`). Icone: SVG inline `.icon-svg .icon-NOME` (niente font di icone). La voce di menu della pagina corrente riceve `.active` + `aria-current` da `markActiveNav()` in custom.js. Titolo hero home e banner testimonials = logo `images/caravaggio-2020.webp` (classe `.brand-logo`).
- Immagini: WebP, max 2000 px lato lungo. Nuove immagini: `cwebp -q 80 -m 6 -metadata none -resize <w> 0` (ImageMagick qui non ha i decoder; per le dimensioni usa `sips -g pixelWidth -g pixelHeight`).

## Vincoli
- GitHub Pages: niente codice lato server (`mail.php` non funziona).
- Interruttore "sito chiuso": `js/site-status.js` (parametro `STATO_SITO` = "disponibile" | "chiuso"; `DATA_APERTURA` facoltativa = riapertura automatica con conto alla rovescia in eventsEnd.html), incluso in modo sincrono come `/js/site-status.js` nell'`<head>` di ogni pagina, prima degli altri script. Bypass: `?anteprima=s9y7va6f5i` (`CHIAVE_ANTEPRIMA`) attiva un'anteprima persistente (localStorage `wh-anteprima`, bollino rosso "ANTEPRIMA · esci", `window.WH_ANTEPRIMA`), `?anteprima=off` la toglie; `?preview` bypassa solo la pagina aperta. Hosting: GitHub Pages con dominio personalizzato `www.welcomehomefestival.it` (file `CNAME`, gestito da GitHub → Settings → Pages; DNS su OVH; HTTPS obbligatorio). `welcomehomefestival.it` e `welcomehomefestival.github.io` rimandano lì. Sito alla radice → percorsi assoluti `/` validi; cache ~10 min. L'anteprima in localStorage vale per singolo indirizzo.
- `portfolio.html` (Artists): blocco `.artist-featured` per Mino Pasqualone + griglia `.artists-grid` di card generiche `.artist-card` (segnaposto con `.is-placeholder`). Istruzioni per aggiungere un artista nel commento HTML sopra la griglia. Nessuna Isotope su questa pagina.
- `events.html`: gli eventi stanno in `js/events-data.js` (lista `EVENTI`, istruzioni in testa al file) e li disegna `js/events.js` dentro `<ol class="events-list">` (ordinati, solo da oggi in poi; `?eventi=tutti` per vederli tutti). Senza eventi futuri compare da sola `.events-empty` (CSS `:has`). `check-site.sh` valida anche il file eventi.
- `index.html` (carosello Owl `.portfolio-slider`): slide Mino `.is-featured` con badge + slide segnaposto minimal `.slide-placeholder` (istruzioni nel commento HTML). Fade-in WOW sul contenitore del carosello, non sulle slide (Owl le clona). Le immagini `images/portfolio/1-11,13.webp` non sono più usate.

## Lettura efficiente dei file grandi
Non leggere per intero `css/style.css`, `js/custom.js` o `events.html`: trova la sezione con Grep (`-n`) e leggi solo l'intervallo di righe necessario.

## SEO
- Ogni pagina ha title, description, canonical e Open Graph propri (immagine `images/og-caravaggio-2020.jpg`, 1200×630). `sitemap.xml` (pagine pubbliche: aggiornala se ne aggiungi una) e `robots.txt` (esclude `unusedPages/` e `temporary.html`).

## Verifica
`bash .claude/scripts/check-site.sh` → riferimenti locali mancanti (immagini, CSS, JS, link). Eseguilo dopo ogni modifica a percorsi o markup.

## Orchestrazione (sessione principale)
Claude è l'orchestratore; due subagent in `.claude/agents/`: `web-developer` (HTML, JS, contenuti, immagini, SEO, accessibilità) e `css-expert` (`css/style.css` e blocchi `<style>`).
- **Fai da solo** i compiti piccoli (≤ ~3 modifiche puntuali, un file, nessuna esplorazione): costa meno di avviare un agente.
- **Delega** i compiti più ampi. Nel prompt passa ciò che sai già (file, righe, classi, decisioni prese dall'utente) così l'agente non riesplora.
- **Parallelo** solo se i file non si sovrappongono; se servono entrambi sullo stesso markup: prima `web-developer` (classi/markup), poi `css-expert` con le classi ricevute.
- **Follow-up** a un agente già usato: SendMessage, non un nuovo avvio (conserva il contesto).
- **Ambiguità**: le domande all'utente le fa l'orchestratore; gli agenti si fermano e propongono opzioni.
- **Chiusura**: esegui `check-site.sh`, controlla il diff (`git diff --stat`), riassumi all'utente. Nessun commit/push senza richiesta.
