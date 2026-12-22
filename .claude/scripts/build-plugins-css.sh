#!/usr/bin/env bash
# Genera css/plugins.min.css: un unico file al posto dei 10 @import di css/plugins.css.
# Contiene: Bootstrap RIDOTTO alle classi usate dal sito (purge-bootstrap.py) + da
# animate.css solo .animated, fadeIn, fadeInUp (le uniche animazioni usate da WOW).
# Owl Carousel NON è incluso: è caricato a parte solo in index.html.
#
# Uso: bash .claude/scripts/build-plugins-css.sh
# Da rilanciare se si aggiorna un plugin, se si usa una classe Bootstrap nuova in
# una pagina (es. d-flex, col-lg-4: altrimenti non ha stile) o un'altra animazione
# di animate.css (aggiungerla alla lista ANIMAZIONI qui sotto).
set -euo pipefail
cd "$(dirname "$0")/../.."

ANIMAZIONI="fadeIn fadeInUp"
OUT=css/plugins.min.css

{
  echo "/* plugins.min.css – GENERATO da .claude/scripts/build-plugins-css.sh: non modificare a mano */"
  echo "/* Bootstrap v5 (MIT), ridotto alle classi usate dal sito */"
  # commenti e source map vengono tolti dallo script
  python3 -I .claude/scripts/purge-bootstrap.py . css/plugins/bootstrap.min.css
  echo
  echo "/* Animate.css – Dan Eden (MIT): estratto con .animated + $ANIMAZIONI */"
  ANIMAZIONI="$ANIMAZIONI" perl -0ne '
    my $css = $_;
    my $block = qr/(\{(?:[^{}]++|(?-1))*\})/;           # blocco { } bilanciato
    my @out;
    push @out, $& if $css =~ /^\.animated\s*$block/m;
    for my $a (split " ", $ENV{ANIMAZIONI}) {
      for my $pre ("\@-webkit-keyframes", "\@keyframes") {
        push @out, $& if $css =~ /^\Q$pre\E\s+\Q$a\E\s*$block/m;
      }
      push @out, $& if $css =~ /^\.\Q$a\E\s*$block/m;
    }
    my $s = join("\n", @out);
    $s =~ s/\s*\n\s*/ /g; $s =~ s/\s*([{};:,])\s*/$1/g;   # minificazione leggera
    print $s, "\n";
  ' css/plugins/animate.css
} > "$OUT"

echo "Creato $OUT ($(wc -c < "$OUT" | tr -d " ") byte)"
for a in $ANIMAZIONI; do
  grep -q "@keyframes $a{" "$OUT" || { echo "ERRORE: keyframes $a non trovati" >&2; exit 1; }
done
