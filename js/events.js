/* ----------------------------------------------------------------
   Lista eventi (events.html) generata da js/events-data.js
   - ordina per data e ora
   - mostra solo gli eventi da oggi in poi (?eventi=tutti per vederli tutti)
   - senza eventi futuri la lista resta vuota e il CSS mostra .events-empty
   I testi sono inseriti con textContent: niente HTML dai dati.
   Gli eventi NON vanno modificati qui ma in js/events-data.js.
------------------------------------------------------------------- */
(function () {
    'use strict';

    var list = document.querySelector('.events-list');
    if (!list) return;

    if (typeof EVENTI === 'undefined' || !Array.isArray(EVENTI)) {
        console.error('[eventi] js/events-data.js non è stato caricato o contiene un errore di sintassi ' +
            '(virgola o virgolette mancanti?). Controlla con: bash .claude/scripts/check-site.sh');
        return;
    }

    var MESI = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
        'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
    var mostraTutti = /[?&]eventi=tutti\b/.test(window.location.search);

    function oggiISO() {
        var d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' +
            String(d.getDate()).padStart(2, '0');
    }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text != null && text !== '') node.textContent = String(text);
        return node;
    }

    function linkSicuro(url) {
        return typeof url === 'string' && /^https?:\/\//i.test(url.trim()) ? url.trim() : null;
    }

    var oggi = oggiISO();
    var eventi = EVENTI.filter(function (e, i) {
        var ok = e && typeof e.titolo === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.data || '');
        if (!ok) console.warn('[eventi] evento n.' + (i + 1) + ' ignorato: servono "data" (AAAA-MM-GG) e "titolo"', e);
        return ok && (mostraTutti || e.data >= oggi);
    }).sort(function (a, b) {
        return (a.data + ' ' + (a.ora || '')).localeCompare(b.data + ' ' + (b.ora || ''));
    });

    eventi.forEach(function (e) {
        var parti = e.data.split('-');
        var li = el('li', 'event-row wow fadeInUp' + (e.evidenza === true ? ' is-highlight' : ''));

        var time = el('time', 'event-row-date');
        time.setAttribute('datetime', e.data);
        time.appendChild(el('span', 'event-row-day', String(parseInt(parti[2], 10))));
        time.appendChild(el('span', 'event-row-month', MESI[parseInt(parti[1], 10) - 1] || ''));
        li.appendChild(time);

        var body = el('div', 'event-row-body');
        body.appendChild(el('h3', 'event-row-title', e.titolo));
        if (e.descrizione) body.appendChild(el('p', 'event-row-desc', e.descrizione));
        if (e.luogo || e.ora) {
            var meta = el('p', 'event-row-meta');
            if (e.luogo) meta.appendChild(el('span', 'event-row-place', e.luogo));
            if (e.ora) meta.appendChild(el('span', 'event-row-time', e.ora));
            body.appendChild(meta);
        }
        if (e.avviso) body.appendChild(el('p', 'event-row-note event-row-note-warning', e.avviso));
        if (e.nota) body.appendChild(el('p', 'event-row-note', e.nota));
        li.appendChild(body);

        var action = el('div', 'event-row-action');
        var url = linkSicuro(e.iscrizione);
        if (url) {
            var a = el('a', 'event-cta', e.testoIscrizione || 'Iscriviti');
            a.href = url;
            a.target = '_blank';
            a.rel = 'noopener';
            action.appendChild(a);
        } else {
            if (e.iscrizione) console.warn('[eventi] link di iscrizione non valido (deve iniziare con https://):', e.iscrizione);
            action.appendChild(el('span', 'event-badge', e.etichetta || 'Accesso libero'));
        }
        li.appendChild(action);

        list.appendChild(li);
    });
})();
