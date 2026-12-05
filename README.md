# Taverna dal Conte

Web app React e TypeScript per presentare al titolare un menù mobile ricercabile, una selezione da ritirare e una porta d’accesso alle prenotazioni. L’app usa file statici e il canale WhatsApp indicato sul sito ufficiale. Interfaccia in italiano, inglese e tedesco, con i nomi delle voci nella lingua della carta.

## Cosa ho rilevato

Il sito ufficiale usa fotografie delle carte per cucina, birre, vini, distillati e tisane. Le carte 2026 scaricate dal sito sono state confrontate con la navigazione e con la galleria. I piatti della galleria includono anche proposte passate. I nomi e i prezzi della sezione ricercabile provengono dalle carte pubblicate. La selezione è integrata dai collegamenti alle carte complete.

Il link di acquisto dalla cantina riporta alla home, dove il locale pubblica il numero WhatsApp e indica birre confezionate, bottiglie di vino e tè o infusi nelle confezioni da 50 e 100 g. Le richieste dell’app riprendono queste categorie. La conferma dei prezzi e della disponibilità avviene in chat. La prenotazione apre il modulo WordPress in uso.

La pagina dei contatti elenca due giorni di riposo nella tabella settimanale. La locandina delle festività e la pagina iniziale del listino pubblicano eccezioni separate per dicembre 2026. L’app mostra la tabella e gli avvisi stagionali con date esplicite.

| Evidenza | Fonte |
| --- | --- |
| Asporto, WhatsApp e locandina | [Home ed eventi](https://tavernadalconte.it/) |
| Destinazione del pulsante di acquisto | [Cantina aperta](https://tavernadalconte.it/cantina-aperta/) |
| Cucina, bibite e mescita | [Listino principale](https://tavernadalconte.it/menu/) |
| Birre confezionate | [Carta delle birre](https://tavernadalconte.it/birre-in-bottiglia/) |
| Vini | [Carta dei vini](https://tavernadalconte.it/carta-vini/) |
| Liquori e distillati | [Selezione dei distillati](https://tavernadalconte.it/liquori/) |
| Tè e formati da ritiro | [Tè, infusi e tisane](https://tavernadalconte.it/te-infusi-e-tisane/) |
| Percorso dei tavoli | [Modulo prenotazioni](https://tavernadalconte.it/prenotazioni/) |
| Orari, recapiti, indicazioni | [Info e contatti](https://tavernadalconte.it/dove-siamo/) |
| Foto per la proposta | [Galleria ufficiale](https://tavernadalconte.it/foto/) |

## Strategia per la proposta

Mostrare due percorsi al titolare. Una persona al tavolo trova un piatto o una birra usando il menù sul telefono. Una persona a casa sceglie una bottiglia e un tè da 100 g, poi prepara una richiesta WhatsApp con quantità e formato. Il locale continua a gestire tavoli e disponibilità con gli strumenti che usa oggi.

L’ipotesi da verificare è che una richiesta già completa riduca i messaggi necessari per concordare il ritiro. Per provarlo, chiedere allo staff di confrontare cinque richieste reali simili con cinque richieste dalla web app, contando i messaggi di chiarimento e le conferme. Se l’asporto è occasionale, la funzione con più valore potrebbe essere il menù al tavolo con un QR. Se prezzi e offerta ruotano spesso, conviene portare in digitale poche voci rappresentative e tenere le carte ufficiali come riferimento completo.

Prima di presentare l’indirizzo pubblico ai clienti, far validare dal titolare prezzi, disponibilità, calendario, foto e marchio. Le foto del sito sono state compresse per la proposta e sono attribuite alla Taverna. Il progetto include le licenze OFL dei due font. La proposta usa `noindex` per limitare la comparsa nei risultati dei motori di ricerca.

## Avvio in locale

Servono Node.js 22.12 o successivo e npm. Da PowerShell, nella cartella del progetto:

```powershell
npm ci
npm run dev
```

Per verificare la build:

```powershell
npm run build
npm run preview
npm run deploy -- --dry-run
```

## GitHub privato → Cloudflare Workers

Crea il repository privato `taverna-dal-conte` nel tuo account GitHub. Se usi GitHub CLI, autenticati con il flusso ufficiale `gh auth login`, quindi esegui questi comandi dalla cartella dei sorgenti. La riga `git init` serve quando la cartella arriva dallo ZIP.

```powershell
git init -b main
git add .
git commit -m "Prima versione Taverna dal Conte"
gh repo create taverna-dal-conte --private --source=. --remote=origin --push
```

In [Cloudflare Workers & Pages](https://dash.cloudflare.com/), scegli **Create application**, collega GitHub, seleziona il repository privato e imposta:

| Impostazione | Valore |
| --- | --- |
| Nome Worker | `taverna-dal-conte` |
| Branch | `main` |
| Cartella radice | radice del repository |
| Build command | `npm run build` |
| Deploy command | `npm run deploy` |
| Asset statici | `dist`, già impostato in `wrangler.jsonc` |

Dopo la prima build verifica l’URL `workers.dev` mostrato da Cloudflare. Da lì apri menù, ritiro, eventi e contatti. Controlla il messaggio WhatsApp fino alla schermata di anteprima senza inviarlo. Ogni successivo push su `main` può attivare il deploy tramite Workers Builds. Per correggere una pubblicazione, ripristina la versione precedente in Cloudflare o annulla il commit su GitHub e lascia eseguire un nuovo deploy. [Documentazione Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/)

## Aggiornamenti

- Le voci, i prezzi e i canali di contatto sono in `src/catalog.ts`.
- I testi e gli avvisi con date sono in `src/copy.ts`. Gli orari settimanali sono in `src/App.tsx`.
- Le foto ottimizzate sono in `public/media`. Le pagine ufficiali restano consultabili dall’app.
- La selezione del ritiro resta nel browser. Le note rimangono in memoria fino al cambio di pagina o al ricaricamento. La richiesta è preparata in italiano per lo staff.
