/* ----------------------------------------------------------------
   STATO DEL SITO  (nessun elemento visibile sul sito: si cambia solo qui)
   Imposta STATO_SITO qui sotto su "disponibile" oppure "chiuso",
   poi fai commit e push.

   Nota GitHub Pages: i file sono in cache ~10 minuti, quindi dopo il push
   il cambio può impiegare fino a 10 minuti per essere visibile a tutti.

   "chiuso"      → ogni pagina reindirizza a eventsEnd.html
   "disponibile" → sito normale; chi apre eventsEnd.html viene rimandato alla home
   (qualsiasi altro valore viene trattato come "disponibile")

   APERTURA AUTOMATICA (facoltativa)
   Con STATO_SITO = "chiuso" puoi indicare in DATA_APERTURA quando il sito
   deve riaprirsi da solo, es. "2027-05-20T18:00:00+02:00"
   (formato AAAA-MM-GGTHH:MM:SS seguito dal fuso: +02:00 = ora legale italiana,
   +01:00 = ora solare). Fino a quella data eventsEnd.html mostra il conto alla
   rovescia; da quel momento il sito è disponibile senza toccare nulla.
   Lascia "" per non usare il conto alla rovescia.

   Anteprima senza cambiare l'interruttore: aggiungi ?preview all'indirizzo
   (es. /index.html?preview oppure /eventsEnd.html?preview).

   Questo file è caricato in modo sincrono nell'<head> di ogni pagina,
   prima del contenuto: il redirect avviene senza mostrare la pagina.
------------------------------------------------------------------- */
(function () {
    'use strict';

    var STATO_SITO = "chiuso";        // "disponibile" | "chiuso"
    var DATA_APERTURA = "2026-12-23T00:00:00+01:00";  // es. "2027-05-20T18:00:00+02:00" oppure ""

    var apertura = DATA_APERTURA ? new Date(DATA_APERTURA) : null;
    if (apertura && isNaN(apertura.getTime())) {
        console.error('[stato sito] DATA_APERTURA non valida: usa il formato "2027-05-20T18:00:00+02:00"');
        apertura = null;
    }
    var aperturaRaggiunta = !!apertura && Date.now() >= apertura.getTime();
    var SITO_CHIUSO = String(STATO_SITO).trim().toLowerCase() === "chiuso" && !aperturaRaggiunta;
    var ANTEPRIMA = /[?&]preview\b/.test(window.location.search);

    // configurazione letta da eventsEnd.html per il conto alla rovescia
    // (in anteprima il conto compare anche a sito aperto, se la data è futura)
    var contoAttivo = !!apertura && !aperturaRaggiunta && (SITO_CHIUSO || ANTEPRIMA);
    window.WH_STATO_SITO = {
        chiuso: SITO_CHIUSO,
        apertura: contoAttivo ? apertura.getTime() : null
    };
    // eventsEnd.html mostra il testo "prossima edizione" invece di "edizione terminata"
    if (contoAttivo) document.documentElement.classList.add('wh-countdown');

    // Percorsi assoluti dalla radice: il sito è servito da GitHub Pages su
    // welcomehomefestival.github.io (root). Funzionano anche dalla 404.html,
    // che GitHub Pages mostra a qualsiasi indirizzo, anche in sottocartelle.
    var PAGINA_CHIUSURA = '/eventsEnd.html';
    var HOME = '/';

    if (ANTEPRIMA) return;

    // GitHub Pages serve la stessa pagina con e senza ".html" (/eventsEnd e /eventsEnd.html)
    var pagina = window.location.pathname.split('/').pop().replace(/\.html$/i, '');
    var suPaginaChiusura = pagina.toLowerCase() === 'eventsend';

    if (SITO_CHIUSO && !suPaginaChiusura) {
        window.location.replace(PAGINA_CHIUSURA);
    } else if (!SITO_CHIUSO && suPaginaChiusura) {
        window.location.replace(HOME);
    }
})();
