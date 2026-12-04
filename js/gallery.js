/* ----------------------------------------------------------------
   Gallery masonry + modale dettaglio (gallery.html)
   - click su una foto → modale Bootstrap con immagine grande e testo
   - la foto grande (data-full) si scarica solo all'apertura;
     precedente e successiva vengono pre-caricate
   - click sull'immagine → zoom sul punto cliccato; il mouse sposta il dettaglio
   - frecce ← → (pulsanti o tastiera) per navigare
------------------------------------------------------------------- */
(function () {
    'use strict';

    var triggers = Array.prototype.slice.call(document.querySelectorAll('.masonry-trigger'));
    var modalEl = document.getElementById('galleryModal');
    if (!triggers.length || !modalEl || typeof bootstrap === 'undefined') return;

    var modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    var media = modalEl.querySelector('.gallery-modal-media');
    var img = document.getElementById('galleryModalImg');
    var titleEl = document.getElementById('galleryModalTitle');
    var textEl = document.getElementById('galleryModalText');
    var infoEl = document.getElementById('galleryModalInfo');
    var indexEl = modalEl.querySelector('.gallery-modal-index');
    var current = 0;
    var total = triggers.length;

    function pad(n) {
        return n < 10 ? '0' + n : String(n);
    }

    function preload(i) {
        var t = triggers[(i + total) % total];
        if (t && !t._preloaded) {
            new Image().src = t.getAttribute('data-full');
            t._preloaded = true;
        }
    }

    function setZoom(on) {
        media.classList.toggle('is-zoomed', on);
        if (!on) {
            media.style.removeProperty('--zx');
            media.style.removeProperty('--zy');
        }
    }

    function show(i) {
        current = (i + total) % total;
        var t = triggers[current];
        var title = t.getAttribute('data-title') || '';
        setZoom(false);
        img.alt = 'Mino Pasqualone, ' + title;
        img.src = t.getAttribute('data-full');
        titleEl.textContent = title;
        textEl.textContent = t.getAttribute('data-text') || '';
        if (infoEl) {
            infoEl.textContent = t.getAttribute('data-info') || '';
            infoEl.hidden = !infoEl.textContent;
        }
        indexEl.textContent = pad(current + 1) + ' / ' + pad(total);
        preload(current + 1);
        preload(current - 1);
    }

    // apertura
    // apertura da tastiera (Invio/Spazio → click con detail 0) o da mouse/touch
    var apertaDaTastiera = false;
    triggers.forEach(function (t, i) {
        t.setAttribute('data-index', i);
        t.addEventListener('click', function (e) {
            apertaDaTastiera = e.detail === 0;
            show(i);
            modal.show();
        });
    });

    // navigazione
    modalEl.querySelector('.gallery-prev').addEventListener('click', function () { show(current - 1); });
    modalEl.querySelector('.gallery-next').addEventListener('click', function () { show(current + 1); });
    document.addEventListener('keydown', function (e) {
        if (!modalEl.classList.contains('show')) return;
        if (e.key === 'ArrowLeft') show(current - 1);
        if (e.key === 'ArrowRight') show(current + 1);
    });

    // zoom sul dettaglio: origine = punto del mouse sull'immagine
    function setOrigin(e) {
        // l'immagine è centrata nel contenitore: usa le misure non scalate (offsetWidth/Height),
        // così il calcolo resta corretto anche mentre lo zoom è attivo
        var w = img.offsetWidth, h = img.offsetHeight;
        var box = media.getBoundingClientRect();
        var x = (e.clientX - (box.left + (box.width - w) / 2)) / w * 100;
        var y = (e.clientY - (box.top + (box.height - h) / 2)) / h * 100;
        media.style.setProperty('--zx', Math.max(0, Math.min(100, x)) + '%');
        media.style.setProperty('--zy', Math.max(0, Math.min(100, y)) + '%');
    }
    var swiped = false;
    media.addEventListener('click', function (e) {
        if (swiped) return; // evita lo zoom dopo uno swipe
        if (media.classList.contains('is-zoomed')) {
            setZoom(false);
        } else {
            setOrigin(e);
            setZoom(true);
        }
    });
    media.addEventListener('mousemove', function (e) {
        if (media.classList.contains('is-zoomed')) setOrigin(e);
    });

    // touch: pan quando e' zoomato (passive, non blocca lo scroll se non zoomato);
    // swipe orizzontale (>= 50px) per prev/next solo se non zoomato
    var touchX = 0, touchY = 0, touchOn = false;
    media.addEventListener('touchstart', function (e) {
        if (e.touches.length !== 1) { touchOn = false; return; }
        touchOn = true;
        touchX = e.touches[0].clientX;
        touchY = e.touches[0].clientY;
    }, { passive: true });
    media.addEventListener('touchmove', function (e) {
        if (touchOn && e.touches.length === 1 && media.classList.contains('is-zoomed')) {
            setOrigin(e.touches[0]);
        }
    }, { passive: true });
    media.addEventListener('touchend', function (e) {
        if (!touchOn || media.classList.contains('is-zoomed')) { touchOn = false; return; }
        touchOn = false;
        var t = e.changedTouches[0];
        var dx = t.clientX - touchX, dy = t.clientY - touchY;
        if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            swiped = true;
            setTimeout(function () { swiped = false; }, 400);
            show(current + (dx < 0 ? 1 : -1));
        }
    }, { passive: true });

    // chiusura: azzera zoom. Il focus torna sulla foto (con il suo bordo) solo se la
    // modale era stata aperta da tastiera; aperta con mouse/touch non resta nessun bordo.
    modalEl.addEventListener('hidden.bs.modal', function () {
        setZoom(false);
        if (apertaDaTastiera && triggers[current]) {
            triggers[current].focus();
        } else if (document.activeElement && document.activeElement !== document.body) {
            document.activeElement.blur();
        }
        apertaDaTastiera = false;
    });

    // link diretto a un'opera: gallery.html#NOME-FILE (es. dal carosello della home)
    // apre subito la modale su quell'opera
    var slug = decodeURIComponent(window.location.hash.slice(1));
    if (slug) {
        for (var k = 0; k < total; k++) {
            if (triggers[k].getAttribute('data-full') === 'images/gallery/' + slug + '.webp') {
                triggers[k].scrollIntoView({ block: 'center' });
                show(k);
                modal.show();
                break;
            }
        }
    }
})();
