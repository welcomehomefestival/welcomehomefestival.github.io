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
exit 0
