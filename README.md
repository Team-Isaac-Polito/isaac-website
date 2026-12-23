# Sito Team ISAAC

This website uses Nextjs. Eventi, membri, progetti, sponsor e i relativi
media vengono letti da Directus; le modifiche editoriali non richiedono
modifiche al codice.

## Avvio in locale

Prerequisiti: Node.js e pnpm.

```bash
pnpm install
pnpm dev
```

Apri [http://localhost:3000](http://localhost:3000). Non servono variabili
`.env` per la connessione al CMS: il sito legge le API pubbliche di
`cms.teamisaac.it`.

## Gestire i contenuti senza scrivere codice

1. Apri il [pannello Directus](https://cms.teamisaac.it/admin) e accedi con un
   account autorizzato. Se non hai un account, chiedi l'accesso al team: non
   inserire credenziali nel repository.
2. Apri la raccolta corrispondente (`Event`, `Member`, `Projects` o `sponsor`),
   crea o modifica un elemento e salva.
3. Per immagini e video, carica o seleziona un file nel relativo campo media
   della raccolta. I file vengono serviti da Directus; non occorre copiarli
   dentro `public/`.

I nomi delle raccolte rispettano maiuscole e minuscole. Compila entrambe le
lingue quando sono disponibili; se manca una descrizione tradotta, alcune
sezioni mostrano quella dell'altra lingua.

### Eventi — `Event`

- Crea un elemento per ogni evento/edizione.
- Compila `title`, `date` (`YYYY-MM`), `description_ita` e
  `description_eng`.
- Collega le fotografie nel campo `gallery`. Le prime tre fotografie sono
  usate nella scheda dell'evento; tutte possono comparire nella pagina dei
  dettagli e nel collage.
- `order_by` è numerico e crescente: il valore più basso viene mostrato per
  primo nell'elenco.
- Il collegamento alla pagina di dettaglio viene generato dal titolo e
  dall'ID Directus: non è necessario creare uno slug.

### Membri — `Member`

- Compila `name`, `surname`, `role` e, se disponibili, `email` e `linkedin`.
- Seleziona la foto in `picture`.
- `field` determina in quale area appare il membro. Usa uno o più codici,
  separati da spazi: `sf` (Software), `mg` (Management), `mc` (Meccanica),
  `el` (Elettronica), `cm` (Comunicazione). Per esempio, `sf mg` assegna il
  membro a entrambe le aree.
- `priority` è numerico e crescente: i valori più bassi vengono mostrati
  prima all'interno dell'area.
- Attualmente il sito non applica un filtro basato su `is_active` o su uno
  stato del membro: modificare questi campi da solo non nasconde la scheda.
  Per escludere un ex membro conservandone i dati, serve aggiungere un filtro
  nel codice.

### Progetti e robot — `Projects`

- Mantieni i due elementi usati dal sito, uno con `MK1` e uno con `MK2` nel
  titolo: le pagine li identificano tramite questi testi.
- `description_ita` e `description_eng` contengono le descrizioni del progetto.
- `specs_ita` e `specs_eng` sono elenchi di sezioni tecniche. Ogni sezione
  contiene `category`, `title` e `items`; ciascun elemento di `items` contiene
  `label` e `value`. Mantieni questa struttura e traduci entrambi i campi
  quando aggiorni le specifiche. Attualmente la pagina mostra le specifiche
  del record MK1. Esempio:

  ```json
  [
    {
      "title": "MK1",
      "category": "Informatica",
      "items": [
        { "label": "Sistema operativo", "value": "Ubuntu" },
        { "label": "Middleware", "value": "ROS2" }
      ]
    }
  ]
  ```
- Collega le immagini in `gallery`. La prima immagine è usata come copertina;
  al momento il sito non mostra le altre immagini della raccolta.
- `video` è il video Directus del progetto; quello di MK2 viene usato come
  sfondo della pagina Progetti.
- Per mostrare il banner recruiting nella home, aggiungi alla raccolta
  `Projects` il campo booleano `recruitment_banner_enabled` e attivalo sul
  record MK2. Se il campo è assente o disattivato, il banner resta nascosto.
  Verifica che il ruolo pubblico possa leggere il nuovo campo.

### Sponsor — `sponsor`

- Compila `name`, `url` e `sorted`, quindi seleziona il logo in `logo`.
- `sorted` è numerico e crescente: il valore più basso viene mostrato per
  primo. Inserisci l'URL completo, incluso `https://`.

### Quando compare una modifica

Le API Directus devono essere leggibili pubblicamente dal sito e Directus deve
continuare a servire gli asset. Le richieste sono eseguite lato server e
memorizzate nella cache Next.js: le raccolte usano il profilo `hours`
(rivalidazione dopo un'ora), mentre `Projects` usa `minutes` per aggiornare
rapidamente il toggle recruiting. La rivalidazione server-side avviene entro
un minuto; la cache del browser può mantenere i dati per alcuni minuti. Non c'è
un comando di invalidazione editoriale nel pannello del sito.

Alcuni elementi grafici non appartengono alle raccolte CMS e restano nel
repository, per esempio la favicon e alcune immagini di presentazione. Eventi,
foto dei membri, progetti, video e loghi degli sponsor sono invece gestiti da
Directus.

## Sviluppare l'integrazione

- Gli endpoint, il controllo delle risposte, l'ordinamento e la cache sono in
  [`app/lib/directus.ts`](./app/lib/directus.ts).
- I tipi delle raccolte, la costruzione degli URL degli asset e gli slug degli
  eventi sono in [`app/lib/directus-types.ts`](./app/lib/directus-types.ts).
- Le chiamate alle collezioni sono server-side; i dati vengono passati ai
  componenti che li visualizzano. Mantieni questo confine: non aggiungere
  richieste CMS direttamente nei componenti client.
- Le raccolte usate e i relativi endpoint sono:
  - [`Member`](https://cms.teamisaac.it/items/Member)
  - [`Event`](https://cms.teamisaac.it/items/Event?fields=*,gallery.*)
  - [`Projects`](https://cms.teamisaac.it/items/Projects?fields=*,gallery.*)
  - [`sponsor`](https://cms.teamisaac.it/items/sponsor)
- Gli asset Directus si costruiscono con `directusAssetUrl()` e l'host CMS
  deve restare consentito in [`next.config.ts`](./next.config.ts) per
  l'ottimizzazione immagini.

Per aggiungere o modificare contenuti supportati:

1. Verifica nella raccolta Directus i nomi, i tipi e la forma dei campi
   restituiti dall'API; le relazioni a file possono avere strutture diverse.
2. Aggiorna i tipi in `app/lib/directus-types.ts` e la richiesta/validazione
   in `app/lib/directus.ts`. Mantieni errori espliciti in caso di risposta
   HTTP non valida o struttura inattesa.
3. Ordina i record esplicitamente se l'ordine editoriale è importante.
   Passa i dati dal Server Component alla pagina o al componente che li
   utilizza e gestisci gli asset con `directusAssetUrl()`.
4. Verifica la raccolta, la pagina e le relazioni media sia con dati reali
   sia in caso di contenuti mancanti; aggiorna questa guida se cambiano i
   campi redazionali.

Prima di consegnare una modifica, esegui:

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

L'ambiente di build e quello di produzione devono poter raggiungere
`cms.teamisaac.it`. Le API usate dal frontend sono pubbliche e non richiedono
un token applicativo: non aggiungere credenziali CMS al client o al repository.
