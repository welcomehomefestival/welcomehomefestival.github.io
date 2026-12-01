#!/usr/bin/env bash
# Verifica rapida del sito: riferimenti locali mancanti (src/href/data-background/url())
# nelle pagine attive, nel CSS e nel JS. Esclude unusedPages/ e URL esterni.
# Uso: bash .claude/scripts/check-site.sh  → stampa solo i problemi, oppure "OK".
cd "$(dirname "$0")/../.." || exit 1

refs() {
  # HTML senza commenti <!-- ... --> (contenuti disattivati ed esempi non contano)
  for f in ./*.html; do
    perl -0pe 's/<!--.*?-->//gs' "$f" \
      | grep -oE '(src|href|data-background)="[^"]+"|url\(['\''"]?[^)'\''"]+' \
      | sed -E "s/^[a-z-]+=\"(.*)\"$/\1/; s/^url\(['\"]?//; s#^#$f:#"
  done
  grep -HoE "url\(['\"]?[^)'\"]+" css/style.css \
    | sed -E "s/^([^:]+):url\(['\"]?/\1:/"
  grep -HoE "['\"]images/[^'\"]+['\"]" js/custom.js \
    | sed -E "s/^([^:]+):['\"](.*)['\"]$/\1:\2/"
}

missing=0
while IFS= read -r line; do
  file=${line%%:*}
  ref=${line#*:}
  ref=${ref%%[?#]*}
  [ -z "$ref" ] && continue
  # percorsi assoluti "/..." = radice del sito (GitHub Pages)
  case $ref in /*) ref=${ref#/}; [ -z "$ref" ] && continue;; esac
  # i percorsi in css/style.css sono relativi a css/, quelli nell'HTML/JS alla root
  if [ -e "$(dirname "$file")/$ref" ] || [ -e "$ref" ]; then continue; fi
  echo "MANCANTE: $ref  (in ${file#./})"
  missing=1
done < <(refs | grep -vE ':(https?:|mailto:|tel:|#|javascript:|data:|//)|\$\(|:[[:space:]]' | sort -u)

[ "$missing" -eq 0 ] && echo "OK: nessun riferimento locale mancante"

# Verifica di js/events-data.js (sintassi e campi), se node è disponibile
if [ -f js/events-data.js ] && command -v node >/dev/null 2>&1; then
  node -e '
    const vm = require("vm"), fs = require("fs"), ctx = {};
    try { vm.runInNewContext(fs.readFileSync("js/events-data.js", "utf8"), ctx); }
    catch (e) { console.log("ERRORE in js/events-data.js: " + e.message + " (virgola o virgolette mancanti?)"); process.exit(0); }
    if (!Array.isArray(ctx.EVENTI)) { console.log("ERRORE: js/events-data.js non definisce la lista EVENTI"); process.exit(0); }
    let err = 0;
    ctx.EVENTI.forEach((e, i) => {
      const n = "evento n." + (i + 1) + (e && e.titolo ? " (" + e.titolo + ")" : "");
      if (!e || typeof e.titolo !== "string" || !e.titolo.trim()) { console.log("EVENTI: " + n + " senza titolo"); err++; }
      if (!e || !/^\d{4}-\d{2}-\d{2}$/.test(e.data || "") || isNaN(Date.parse(e.data))) { console.log("EVENTI: " + n + " data non valida (usa AAAA-MM-GG)"); err++; }
      if (e && e.iscrizione && !/^https?:\/\//i.test(e.iscrizione)) { console.log("EVENTI: " + n + " link di iscrizione non valido"); err++; }
    });
    const oggi = new Date().toISOString().slice(0, 10);
    const futuri = ctx.EVENTI.filter(e => e && e.data >= oggi).length;
    const st = fs.readFileSync("js/site-status.js", "utf8");
    const stato = (st.match(/var STATO_SITO = "([^"]*)"/) || [])[1];
    const apertura = (st.match(/var DATA_APERTURA = "([^"]*)"/) || [])[1];
    if (apertura && !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/.test(apertura) || apertura && isNaN(Date.parse(apertura)))
      console.log("STATO SITO: DATA_APERTURA non valida (\"" + apertura + "\"), usa es. \"2027-05-20T18:00:00+02:00\"");
    else console.log("OK: stato sito \"" + stato + "\"" + (apertura ? ", riapertura automatica il " + new Date(apertura).toLocaleString("it-IT") : ""));
    if (!err) console.log("OK: js/events-data.js valido (" + ctx.EVENTI.length + " eventi, " + futuri + " da oggi in poi)");
  '
fi
exit 0
