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

   ANTEPRIMA a sito chiuso (per vedere le modifiche sul sito pubblicato):
   aggiungi ?anteprima=s9y7va6f5i a un indirizzo, es.
   https://www.welcomehomefestival.it/?anteprima=s9y7va6f5i
   Resta attiva in quel browser (anche cambiando pagina o chiudendo la scheda)
   con un bollino rosso "ANTEPRIMA · esci" in basso a sinistra;
   ?anteprima=off (o il bollino) la toglie. Non è una protezione vera:
   la chiave è nel repository pubblico, serve solo per fare prove.
   ?preview vale invece solo per la pagina aperta
   (es. /index.html?preview oppure /eventsEnd.html?preview).

   Questo file è caricato in modo sincrono nell'<head> di ogni pagina,
   prima del contenuto: il redirect avviene senza mostrare la pagina.
------------------------------------------------------------------- */
(function () {
    'use strict';

    // classe js: il CSS nasconde gli elementi .wow finché WOW non li anima (vedi style.css); senza JS restano visibili
    document.documentElement.classList.add('js');

    var STATO_SITO = "chiuso";        // "disponibile" | "chiuso"
    var DATA_APERTURA = "2026-12-23T19:00:00+01:00";  // es. "2027-05-20T18:00:00+02:00" oppure ""

    var apertura = DATA_APERTURA ? new Date(DATA_APERTURA) : null;
    if (apertura && isNaN(apertura.getTime())) {
        console.error('[stato sito] DATA_APERTURA non valida: usa il formato "2027-05-20T18:00:00+02:00"');
        apertura = null;
    }
    // SOLO IN LOCALE (localhost / 127.0.0.1): simulazione della data per provare il sito.
    //   ?simula-data=2026-12-24                  → il sito si comporta come in quel giorno
    //   ?simula-data=2026-12-22T23:59:30+01:00   → … o in quel preciso momento
    //   ?simula-data=off                         → torna all'ora reale
    // La data resta attiva su localhost (anche in nuove schede) finché non la disattivi.
    // Sul sito pubblico questo blocco non ha alcun effetto.
    var spostamento = 0;
    if (/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)) {
        try {
            var richiesta = (window.location.search.match(/[?&]simula-data=([^&]+)/) || [])[1];
            if (richiesta) {
                richiesta = decodeURIComponent(richiesta.replace(/\+/g, '%2B'));
                if (richiesta === 'off') localStorage.removeItem('wh-simula-data');
                else localStorage.setItem('wh-simula-data', richiesta);
            }
            var simulata = localStorage.getItem('wh-simula-data');
            if (simulata && !isNaN(new Date(simulata).getTime())) {
                spostamento = new Date(simulata).getTime() - Date.now();
                console.info('[stato sito] DATA SIMULATA (solo locale): ' + new Date(simulata).toString());
            }
        } catch (e) { /* localStorage non disponibile: nessuna simulazione */ }
    }
    var adesso = Date.now() + spostamento;

    var aperturaRaggiunta = !!apertura && adesso >= apertura.getTime();
    var SITO_CHIUSO = String(STATO_SITO).trim().toLowerCase() === "chiuso" && !aperturaRaggiunta;
    // anteprima persistente (?anteprima=CHIAVE, vedi in alto) o della sola pagina (?preview)
    var CHIAVE_ANTEPRIMA = "s9y7va6f5i";
    var anteprimaSalvata = false;
    try {
        var richiestaAnteprima = (window.location.search.match(/[?&]anteprima=([^&]+)/) || [])[1];
        if (richiestaAnteprima === 'off') localStorage.removeItem('wh-anteprima');
        else if (richiestaAnteprima === CHIAVE_ANTEPRIMA) localStorage.setItem('wh-anteprima', '1');
        anteprimaSalvata = localStorage.getItem('wh-anteprima') === '1';
    } catch (e) { /* localStorage non disponibile: vale solo ?preview */ }
    var ANTEPRIMA = anteprimaSalvata || /[?&]preview\b/.test(window.location.search);
    window.WH_ANTEPRIMA = ANTEPRIMA;

    // bollino visibile solo a chi ha attivato l'anteprima persistente
    if (anteprimaSalvata) {
        document.addEventListener('DOMContentLoaded', function () {
            var b = document.createElement('a');
            b.href = '?anteprima=off';
            b.textContent = '● ANTEPRIMA' + (SITO_CHIUSO ? ' · sito chiuso' : '') + ' · esci';
            b.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:99999;padding:8px 14px;border-radius:999px;' +
                'background:#ff3b30;color:#fff;font:600 11px/1.2 Urbanist,system-ui,sans-serif;letter-spacing:.08em;' +
                'text-decoration:none;box-shadow:0 4px 16px rgba(0,0,0,.4)';
            document.body.appendChild(b);
        });
    }

    // configurazione letta da eventsEnd.html per il conto alla rovescia
    // (in anteprima il conto compare anche a sito aperto, se la data è futura)
    var contoAttivo = !!apertura && !aperturaRaggiunta && (SITO_CHIUSO || ANTEPRIMA);
    window.WH_STATO_SITO = {
        chiuso: SITO_CHIUSO,
        apertura: contoAttivo ? apertura.getTime() : null,
        spostamento: spostamento   // ms da aggiungere a Date.now() (≠ 0 solo con la simulazione locale)
    };
    // eventsEnd.html mostra il testo "prossima edizione" invece di "edizione terminata"
    if (contoAttivo) document.documentElement.classList.add('wh-countdown');

    // Percorsi assoluti dalla radice: il sito è servito da GitHub Pages alla radice
    // di www.welcomehomefestival.it (dominio personalizzato, file CNAME). Funzionano anche dalla 404.html,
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
