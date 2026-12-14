# Guida rapida – Welcome Home Festival

Operazioni che si fanno senza toccare l'HTML, modificando un solo file (anche direttamente dal sito di GitHub):

| Cosa vuoi fare | File | Sezione |
|---|---|---|
| Aggiungere / modificare / togliere eventi | `js/events-data.js` | [1](#1-aggiungere-modificare-o-togliere-un-evento) |
| Chiudere o riaprire il sito | `js/site-status.js` → `STATO_SITO` | [2](#2-chiudere-o-riaprire-il-sito) |
| Riaprire il sito da solo a una data, con conto alla rovescia | `js/site-status.js` → `DATA_APERTURA` | [2.1](#riapertura-automatica-con-conto-alla-rovescia) |

---

## Come modificare un file direttamente su GitHub

1. Apri il repository `welcomehomefestival/welcomehomefestival.github.io` su github.com.
2. Apri il file (es. `js/events-data.js`) e clicca sull'icona della **matita** ✏️.
3. Fai la modifica, poi clicca **Commit changes** (in basso o in alto a destra).
4. Dopo circa **1–10 minuti** la modifica è online (GitHub pubblica il sito e i browser tengono i file in cache per qualche minuto).

> Le modifiche sul sito pubblico partono dal branch `main`. Se stai lavorando su un altro branch, la modifica sarà visibile solo dopo il merge in `main`.

---

## 1. Aggiungere, modificare o togliere un evento

**File:** `js/events-data.js`

Ogni evento è un blocco tra parentesi graffe `{ ... }`, seguito da una virgola:

```js
{
    data: "2027-05-26",
    titolo: "Opening",
    luogo: "Circolo Sannitico, Piazza Pepe",
    ora: "19:00",
},
```

### Campi

| Campo | Obbligatorio | Esempio | Note |
|---|---|---|---|
| `data` | sì | `"2027-05-26"` | formato **AAAA-MM-GG** |
| `titolo` | sì | `"Opening"` | |
| `descrizione` | no | `"Talk con …"` | testo sotto il titolo |
| `luogo` | no | `"Circolo Sannitico, Piazza Pepe"` | |
| `ora` | no | `"19:00"` | testo libero, es. `"18:00 - 19:00 - 20:00"` |
| `nota` | no | `"Evento gratuito su registrazione"` | avviso in evidenza |
| `avviso` | no | `"Vietato l'ingresso ai minori di 18 anni"` | avviso in rosso |
| `iscrizione` | no | `"https://forms.gle/…"` | mostra il bottone **Iscriviti**; senza questo campo compare **Accesso libero** |

### Cosa fa la pagina da sola
- mette gli eventi **in ordine di data e ora** (l'ordine nel file non conta);
- **nasconde gli eventi passati** (non serve cancellarli: restano come archivio);
- se non ci sono eventi futuri mostra **"Programma in aggiornamento"**;
- scrive il mese in italiano partendo dalla data.

### Regole per non sbagliare
- I testi vanno tra **virgolette doppie** `"..."`. L'apostrofo si scrive normalmente: `"D'Ambrosio"`.
- Una **virgola** dopo ogni campo e dopo ogni blocco `}`.
- Per togliere un evento cancella tutto il suo blocco `{ ... },`.

### Anteprima
- `events.html?eventi=tutti` mostra anche gli eventi passati (utile per controllare il programma prima che inizi o dopo che è finito).

---

## 2. Chiudere o riaprire il sito

Quando il festival è finito si può "chiudere" il sito: chi lo visita viene portato alla pagina `eventsEnd.html` ("L'edizione è terminata").
Sul sito non c'è nessun interruttore visibile: si cambia solo un valore nel progetto.

**File:** `js/site-status.js` — cerca questa riga:

```js
var STATO_SITO = "disponibile";   // "disponibile" | "chiuso"
```

| Valore | Risultato |
|---|---|
| `"disponibile"` | sito normale; chi apre `eventsEnd.html` viene rimandato alla home |
| `"chiuso"` | **ogni pagina** porta a `eventsEnd.html` |

Qualsiasi altro valore (anche un errore di battitura) vale come `"disponibile"`, così il sito non si chiude per sbaglio.

### Riapertura automatica con conto alla rovescia
Nello stesso file, subito sotto, c'è:

```js
var DATA_APERTURA = "";           // es. "2027-05-20T18:00:00+02:00" oppure ""
```

Con il sito `"chiuso"`, se inserisci una data (es. `"2027-05-20T18:00:00+02:00"`):
- la pagina `eventsEnd.html` cambia testo: **"Torniamo presto"** e **"Il sito riapre tra"** con giorni, ore, minuti e secondi;
- **alla data indicata il sito si riapre da solo**: niente più redirect, e chi è sulla pagina di chiusura viene portato alla home. Non serve fare un altro commit.

Formato della data: `AAAA-MM-GGTHH:MM:SS` seguito dal fuso orario — **`+02:00`** con l'ora legale italiana (fine marzo–fine ottobre), **`+01:00`** con l'ora solare.
Con `""` il conto alla rovescia non compare e il sito resta chiuso finché non rimetti `"disponibile"`.

| Configurazione | Cosa vede il visitatore |
|---|---|
| `STATO_SITO = "disponibile"` (data ignorata) | sito normale |
| `STATO_SITO = "chiuso"`, `DATA_APERTURA = ""` | pagina di chiusura "L'edizione 2026 è terminata", senza conto alla rovescia |
| `STATO_SITO = "chiuso"`, data **futura** | pagina di chiusura "Torniamo presto" **con conto alla rovescia** |
| `STATO_SITO = "chiuso"`, data **passata** | sito normale (riaperto automaticamente) |
| `STATO_SITO = "chiuso"`, data scritta male | pagina di chiusura senza conto alla rovescia (per sicurezza il sito resta chiuso) |

#### Esempio completo: chiudere ora e riaprire il 20 maggio 2027 alle 18:00
1. Apri `js/site-status.js` (su GitHub: icona matita ✏️).
2. Modifica le due righe così:
   ```js
   var STATO_SITO = "chiuso";
   var DATA_APERTURA = "2027-05-20T18:00:00+02:00";   // maggio = ora legale → +02:00
   ```
3. **Commit changes**. Entro qualche minuto il sito mostra la pagina di chiusura con il conto alla rovescia.
4. Il 20 maggio 2027 alle 18:00 il sito si riapre da solo.
5. Quando ti è comodo, rimetti `STATO_SITO = "disponibile"` e `DATA_APERTURA = ""`, così il file descrive lo stato reale.

> Il conto alla rovescia usa l'orologio del dispositivo di chi visita: se è sbagliato di qualche minuto, per quella persona l'apertura avviene con lo stesso scarto.

### Vedere il sito pubblicato mentre è chiuso (anteprima)
Apri una volta questo indirizzo:
`https://welcomehomefestival.github.io/?anteprima=s9y7va6f5i`

- Da quel momento, **in quel browser**, il sito si vede normale anche se è chiuso: puoi cambiare pagina, chiudere la scheda e tornare.
- In basso a sinistra compare un bollino rosso "● ANTEPRIMA · sito chiuso · esci": lo vedi solo tu.
- Per uscire clicca il bollino oppure apri `https://welcomehomefestival.github.io/?anteprima=off`.
- Su ogni dispositivo (telefono, altro browser) va aperto il link una volta.
- Non è una protezione vera: la chiave è scritta in `js/site-status.js` (repository pubblico). Serve solo per controllare le modifiche. Per cambiarla modifica `CHIAVE_ANTEPRIMA` in quel file.

### Anteprima di una sola pagina
Aggiungi `?preview` all'indirizzo (vale solo per la pagina aperta):
- con il sito **chiuso**: `https://welcomehomefestival.github.io/index.html?preview` mostra il sito normale;
- con il sito **aperto**: `https://welcomehomefestival.github.io/eventsEnd.html?preview` mostra la pagina di chiusura (con il conto alla rovescia se `DATA_APERTURA` è già una data futura: utile per provarlo prima di chiudere).

### Prima di chiudere
Controlla il testo di `eventsEnd.html`: ci sono due versioni, e la pagina mostra da sola quella giusta.
- blocco `solo-terminato` → "L'edizione 2026 è terminata" + ringraziamenti (sito chiuso senza data): **aggiorna l'anno** a ogni edizione;
- blocco `solo-countdown` → "Torniamo presto" + conto alla rovescia (sito chiuso con `DATA_APERTURA`). Per mettere l'anno di riapertura nel testo scrivi `<span data-anno-apertura></span>`: si compila da solo con l'anno di `DATA_APERTURA`.

---

## Verifica prima del push (per chi lavora sul codice)

Dalla cartella del progetto:

```bash
bash .claude/scripts/check-site.sh
```

Controlla immagini e link mancanti e la correttezza di `js/events-data.js`
(segnala per esempio una virgola mancante o una data scritta male).
Per vedere il sito in locale: `python3 -m http.server` e apri `http://localhost:8000`.

**Simulare una data (solo in locale).** Se il sito è chiuso, in locale vieni portato anche tu alla pagina di chiusura. Per provarlo come sarà in un altro momento aggiungi `?simula-data=` all'indirizzo, una volta sola: resta attiva su localhost (anche in nuove schede) finché non la disattivi.
- `http://localhost:8000/?simula-data=2026-12-24` → sito come dopo la riapertura
- `http://localhost:8000/eventsEnd.html?simula-data=2026-12-22T23:59:30+01:00` → conto alla rovescia agli ultimi secondi
- `http://localhost:8000/?simula-data=off` → torna all'ora reale

> Se il link non funziona, controlla che nella barra degli indirizzi sia rimasta la parte `?simula-data=…` (alcuni terminali tagliano il link al carattere `+`: in quel caso usa la data semplice, es. `2026-12-24`).

Sul sito pubblico questo parametro viene ignorato.

## Se qualcosa non va

| Problema | Causa probabile |
|---|---|
| La pagina Events mostra sempre "Programma in aggiornamento" | errore di sintassi in `js/events-data.js` (virgola o virgolette), oppure tutti gli eventi sono passati |
| Un evento non compare | data nel formato sbagliato o già passata |
| Il cambio non si vede | attendi qualche minuto e ricarica la pagina (cache di GitHub Pages) |
| Il sito è chiuso ma il conto alla rovescia non compare | `DATA_APERTURA` vuota o scritta male (serve es. `"2027-05-20T18:00:00+02:00"`); `check-site.sh` lo segnala |
| Il sito si è riaperto un'ora prima/dopo | fuso sbagliato: `+02:00` con l'ora legale (fine marzo–fine ottobre), `+01:00` con l'ora solare |
| Il sito non si chiude | `STATO_SITO` scritto male (deve essere esattamente `"chiuso"`), oppure `DATA_APERTURA` è già passata |
