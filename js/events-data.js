/* ================================================================
   EVENTI DEL FESTIVAL – modifica solo questo file
   ================================================================
   Ogni evento è un blocco { ... } separato da una virgola.
   La pagina events.html li mostra da sola:
     - in ordine di data e ora (l'ordine qui non conta);
     - SOLO gli eventi di oggi e futuri: quelli passati spariscono da soli;
     - se non ci sono eventi futuri compare "Programma in aggiornamento".

   Campi (solo "data" e "titolo" sono obbligatori):
     data:        "AAAA-MM-GG"  es. "2027-05-26"
     titolo:      "Opening"
     descrizione: testo sotto il titolo (curatela, relatori, ...);
                  \n = va a capo, es. "Prima riga\nSeconda riga"
     evidenza:    true → titolo in rosso (es. l'inaugurazione)
     luogo:       "Circolo Sannitico, Piazza Pepe"
     ora:         "19:00"  (testo libero, es. "18:00 - 19:00 - 20:00")
     nota:        avviso in evidenza, es. "Evento gratuito su registrazione"
     avviso:      avviso importante in rosso, es. "Vietato l'ingresso ai minori di 18 anni"
     iscrizione:  link di iscrizione → mostra il bottone "Iscriviti";
                  senza questo campo compare l'etichetta "Accesso libero"
     testoIscrizione / etichetta: per cambiare il testo di bottone / etichetta

   Attenzione alla sintassi: testi tra virgolette doppie "...",
   una virgola dopo ogni campo e dopo ogni blocco }.
   Per un apostrofo basta scriverlo normalmente: "D'Ambrosio".
   Anteprima di tutti gli eventi, anche passati: events.html?eventi=tutti
   Verifica prima del push: bash .claude/scripts/check-site.sh
   ================================================================ */
var EVENTI = [

    /* ---------- Edizione maggio - giugno 2026 ---------- */
    {
        data: "2026-05-26",
        titolo: "Opening",
        luogo: "Circolo Sannitico, Piazza Pepe",
        ora: "19:00",
    },
    {
        data: "2026-05-28",
        titolo: "If You Wanna Be My Lover Podcast",
        luogo: "Circolo Sannitico, Piazza Pepe",
        ora: "17:00",
    },
    {
        data: "2026-05-29",
        titolo: "Now Is Not The Right Time",
        descrizione: "Talk con il fotografo Peter Pflügler in dialogo con la dottoressa Mariangela D'Ambrosio, Mino Pasqualone. Interpreta la dott.ssa Valeria del Cioppo.",
        luogo: "Circolo Sannitico, Piazza Pepe",
        ora: "18:30",
    },
    {
        data: "2026-05-30",
        titolo: "Letture Portfolio",
        descrizione: "A cura di Laura Tota",
        ora: "10:30",
        nota: "Evento gratuito a numero limitato con registrazione e selezione",
        iscrizione: "https://forms.gle/72feYr28mijtVBqd9",
    },
    {
        data: "2026-05-30",
        titolo: "Anima Dentro",
        descrizione: "One Night Exhibit a cura di Gianluca d'Ottavio",
        luogo: "Circolo Sannitico, Piazza Pepe",
        ora: "22:30",
    },
    {
        data: "2026-05-31",
        titolo: "Un Cuore tra le Nuvole",
        descrizione: "Atelier esperienziale per grandi e piccini a cura di Ki-lab e Sara Fatticcio",
        luogo: "Circolo Sannitico, Piazza Pepe",
        ora: "10:30",
        nota: "Evento gratuito su registrazione",
        iscrizione: "https://www.eventbrite.com/e/un-cuore-tra-le-nuvole-workshop-tickets-1989775586342?aff=oddtdtcreator",
    },
    {
        data: "2026-05-31",
        titolo: "Nel Tuo Mare",
        descrizione: "Talk con gli autori della mostra in dialogo con la curatrice Rosanna Fanzo",
        luogo: "Spazio Sfuso, Piazza Pepe",
        ora: "11:00",
    },
    {
        data: "2026-05-31",
        titolo: "Occhi di Velo",
        descrizione: "Performance site specific di Alisia Ialicicco",
        luogo: "Circolo Sannitico, Piazza Pepe",
        ora: "18:00 - 19:00 - 20:00",
    },
    {
        data: "2026-06-02",
        titolo: "Breakfast in Villa",
        descrizione: "Colazione e dj-set con Donpero",
        luogo: "Spazio Sfuso, Piazza Pepe",
        ora: "11:00",
        nota: "Evento gratuito su registrazione",
        iscrizione: "https://www.eventbrite.it/e/breakfast-in-villa-tickets-1989775701687?aff=oddtdtcreator",
    },
    {
        data: "2026-06-03",
        titolo: "Maritaci",
        descrizione: "Performance di Danza Contemporanea di ANAM in collaborazione con Raffaello Lombardi",
        luogo: "Circolo Sannitico, Piazza Pepe",
        ora: "19:00",
    },
    {
        data: "2026-06-04",
        titolo: "La Moto",
        descrizione: "Proiezione del corto e talk con il regista Matteo Giampetruzzi in dialogo con Monica Bucci",
        luogo: "Cinema Alphaville, Via Muricchio, 1",
        ora: "19:00",
        nota: "Evento gratuito su registrazione",
        avviso: "Vietato l'ingresso ai minori di 18 anni",
        iscrizione: "https://www.eventbrite.com/e/la-moto-tickets-1989775420847?aff=oddtdtcreator",
    },

    /* ---------- Edizione dicembre 2026 ---------- */
    {
        data: "2026-12-23",
        titolo: "The Great Opening",
        evidenza: true,
        luogo: "Circolo Sannitico, Piazza Gabriele Pepe, 30",
        ora: "19:00",
    },
    {
        data: "2026-12-24",
        titolo: "Silent Night, Holy Night",
        descrizione: "Visita notturna della mostra",
        luogo: "Circolo Sannitico, Piazza Gabriele Pepe, 30",
        ora: "23:59",
    },
    {
        data: "2026-12-26",
        titolo: "Musica Vincit Omnia",
        descrizione: "DJ set con DONPERO + Colazione in mostra",
        luogo: "Circolo Sannitico, Piazza Gabriele Pepe, 30",
        ora: "11:00",
    },
    {
        data: "2026-12-27",
        titolo: "Francesca Donatone - Violinista",
        descrizione: "Live performance",
        luogo: "Circolo Sannitico, Piazza Gabriele Pepe, 30",
        ora: "19:00",
    },
    {
        data: "2026-12-28",
        titolo: "È andato tutto bene?",
        descrizione: "Talk con la Dott.ssa Mariangela D'Ambrosio in dialogo con Mino Pasqualone",
        luogo: "Circolo Sannitico, Piazza Gabriele Pepe, 30",
        ora: "19:00",
    },
    {
        data: "2026-12-29",
        titolo: "A lezione di Storia della Danza",
        descrizione: "Martha Graham: tecnica, mito e scena con dimostrazione dal vivo\nClaudia Celi dialoga con Alisia Ialicicco e ANAM II",
        luogo: "Circolo Sannitico, Piazza Gabriele Pepe, 30",
        ora: "19:00",
    }

];
