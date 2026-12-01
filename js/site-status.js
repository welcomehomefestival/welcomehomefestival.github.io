/* ----------------------------------------------------------------
   STATO DEL SITO  (nessun elemento visibile sul sito: si cambia solo qui)
   Imposta STATO_SITO qui sotto su "disponibile" oppure "chiuso",
   poi fai commit e push.

   Nota GitHub Pages: i file sono in cache ~10 minuti, quindi dopo il push
   il cambio può impiegare fino a 10 minuti per essere visibile a tutti.

   "chiuso"      → ogni pagina reindirizza a eventsEnd.html
   "disponibile" → sito normale; chi apre eventsEnd.html viene rimandato alla home
   (qualsiasi altro valore viene trattato come "disponibile")

   Anteprima senza cambiare l'interruttore: aggiungi ?preview all'indirizzo
   (es. /index.html?preview oppure /eventsEnd.html?preview).

   Questo file è caricato in modo sincrono nell'<head> di ogni pagina,
   prima del contenuto: il redirect avviene senza mostrare la pagina.
------------------------------------------------------------------- */
(function () {
    'use strict';

    var STATO_SITO = "disponibile";   // "disponibile" | "chiuso"

    var SITO_CHIUSO = String(STATO_SITO).trim().toLowerCase() === "chiuso";

    // Percorsi assoluti dalla radice: il sito è servito da GitHub Pages su
    // welcomehomefestival.github.io (root). Funzionano anche dalla 404.html,
    // che GitHub Pages mostra a qualsiasi indirizzo, anche in sottocartelle.
    var PAGINA_CHIUSURA = '/eventsEnd.html';
    var HOME = '/';

    if (/[?&]preview\b/.test(window.location.search)) return;

    // GitHub Pages serve la stessa pagina con e senza ".html" (/eventsEnd e /eventsEnd.html)
    var pagina = window.location.pathname.split('/').pop().replace(/\.html$/i, '');
    var suPaginaChiusura = pagina.toLowerCase() === 'eventsend';

    if (SITO_CHIUSO && !suPaginaChiusura) {
        window.location.replace(PAGINA_CHIUSURA);
    } else if (!SITO_CHIUSO && suPaginaChiusura) {
        window.location.replace(HOME);
    }
})();
