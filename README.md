# Il Giardino

Erbario interattivo di forme e significati, con un atelier per comporre il proprio mazzo di fiori.

## Struttura

```
il-giardino/
├── index.html          pagina unica: home, erbario e atelier
├── css/
│   └── style.css       tutti gli stili
├── js/
│   └── main.js         interazioni, effetto acqua (WebGL), scorrimento, atelier
└── assets/
    ├── img/            fiori scontornati (.webp) e sfondo della home (home.jpg)
    │                   i file "-s.webp" sono le miniature
    └── fonts/          LINE Seed JP (testi) e Archivo (titoli), già inclusi
```

Il sito è statico: niente da installare né da compilare.

## Aprirlo in VS Code

1. File → Apri cartella… → scegli `il-giardino`.
2. Installa l'estensione **Live Server** (di Ritwick Dey).
3. Clic destro su `index.html` → **Open with Live Server**.

Con Live Server funziona tutto, compreso l'effetto acqua sui fiori dell'erbario e il salvataggio
delle composizioni. Se invece apri `index.html` con un doppio clic, il sito funziona ma, per una regola
di sicurezza dei browser sui file locali, l'effetto acqua diventa una semplice dissolvenza e
"Salva la composizione" è disattivato. Sul dominio funziona tutto normalmente.

## Pubblicarlo su un dominio

Carica il **contenuto** della cartella (index.html, css, js, assets) nella cartella principale
dell'hosting (di solito `public_html` o `www`), mantenendo la stessa struttura.

Servizi semplici e gratuiti che si collegano a un dominio tuo:
- **Netlify**: trascina la cartella su app.netlify.com/drop, poi Domain settings → aggiungi il dominio.
- **Vercel** o **GitHub Pages**: carica la cartella in un repository e collega il dominio dalle impostazioni.
- Hosting tradizionale (Aruba, Register, SiteGround…): carica i file via FTP o dal file manager.

Dal pannello del dominio servirà poi impostare i record DNS che ti indica il servizio scelto.

## Modificare i contenuti

- **Testi dei fiori**: in `js/main.js`, l'elenco `FL` all'inizio del file (nome, nome latino,
  parola chiave, caratteristiche, simbologia, colore d'accento `acc`).
- **Domande nei riquadri colorati**: oggetto `Q`, subito sotto.
- **Aggiungere un fiore**: metti `nomefiore.webp` e `nomefiore-s.webp` in `assets/img/`
  e aggiungi una voce a `FL` con `id:'nomefiore'`.
- **Colori e font**: variabili all'inizio di `css/style.css` (`--bg`, `--ink`, `--wine`, `--disp`, `--sans`).

## Crediti

Font: LINE Seed JP (LY Corporation) e Archivo (Omnibus-Type), entrambi con licenza SIL Open Font License.
