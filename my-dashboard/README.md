Descrizione
-----------
Progetto demo di e‑commerce sviluppato come esercitazione tecnica (mock). 
Simula un negozio online: autenticazione fittizia, profilo, lista prodotti con ricerca, carrello, preferiti, ordini.

Utente mock preconfigurato
--------------------------
Email:    federica.diganci@giglio.com
Password: 091PA
Nota: l’utente ha impostazioni salvate (profilo/ordini/preferiti) per navigazione immediata.

Aderenza alla consegna
----------------------
Requisiti principali
- Repository con codice + README + breve nota architetturale
- Stack obbligatorio: Next.js (App Router), React, Tailwind CSS, stato globale (Zustand)
- Autenticazione mock: form login (email + password opzionale), persistenza stato autenticato (in memoria)
- Pagine: Home (benvenuto), Lista prodotti (nome, prezzo, immagine, ricerca per nome), Profilo (lettura/modifica mock)
- Architettura: layout riutilizzabile; componenti riutilizzabili; stato globale per utente e carrello
- UX/UI: responsive con Tailwind; feedback visivi (empty states)
- SEO base: head/semantica essenziale

Bonus (facoltativi)
- Sorgente prodotti da API pubblica (es. Fake Store API) o mock tramite lib/getProducts.ts
- Performance: memoizzazione selettiva con useMemo sul filtro ricerca
- (Altri bonus come test/i18n/dark mode non inclusi in questa base, se non diversamente indicato)

Funzionalità principali
-----------------------
- Autenticazione mock (nessuna sicurezza reale)
- Home di benvenuto per utente autenticato
- Lista prodotti con card (immagine, nome, prezzo) e ricerca client-side
- Dettaglio prodotto (link dalla card)
- Profilo utente: lettura e modifica mock
- Carrello: aggiunta/quantità (mock)
- Preferiti: salvataggio prodotti (mock)
- Ordini: sezione mock

Stack & strumenti
-----------------
- Next.js (App Router)
- React 18
- Tailwind CSS
- Zustand (stato globale)
- TypeScript
- (Opzionale) Fake Store API per i prodotti

Struttura del progetto (principale)
-----------------------------------
/ (root del repo)
├─ public/
│   └─ placeholder.png                      (placeholder immagini prodotto, facoltativo)
├─ src/
│  ├─ app/                                  (App Router)
│  │  ├─ layout.tsx                         (layout globale: Navbar + Footer)
│  │  ├─ page.tsx                           (Home)
│  │  └─ products/
│  │     └─ page.tsx                        (Lista prodotti → getProducts → ProductList)
│  ├─ components/
│  │  ├─ layout/
│  │  │  ├─ Navbar.tsx
│  │  │  ├─ SideMenu.tsx
│  │  │  └─ Footer.tsx
│  │  ├─ products/
│  │  │  ├─ ProductCard.tsx
│  │  │  └─ ProductList.tsx
│  │  └─ ui/
│  │     ├─ Button.tsx
│  │     └─ SearchInput.tsx
│  ├─ lib/
│  │  └─ getProducts.ts                     (sorgente prodotti: API pubblica o mock)
│  ├─ state/
│  │  └─ useStore.ts                        (Zustand: utente, carrello, preferiti, ordini)
│  ├─ types/
│  │  ├─ user.ts
│  │  ├─ product.ts
│  │  ├─ cart.ts
│  │  └─ order.ts
│  └─ styles/ (se presente)
│     └─ globals.css                        (Tailwind + variabili CSS)
└─ assets/
   └─ OrganizzazioneGiglio.png              (immagine organizzativa, facoltativa)

Avvio progetto (localhost:3000)
-------------------------------
1) Installazione dipendenze
   npm install

2) Dev server
   npm run dev
   → Apri il browser su http://localhost:3000

3) Build produzione
   npm run build

4) Avvio produzione
   npm start
   → Di default su http://localhost:3000 (se non modificato da config)

Script utili (se presenti)
--------------------------
- npm run lint         (linting)
- npm run format       (formattazione, se configurata)

Performance
-----------
- Memoizzazione selettiva con useMemo nel componente ProductList per evitare ricalcoli del filtro ad ogni render.
- Componenti presentazionali separati (card, input) per ridurre render inutili.

Accessibilità & UX
------------------
- SideMenu: focus management al primo elemento; chiusura con ESC; overlay cliccabile.
- Empty state per ricerca prodotti.
- Layout responsive mobile-first (Tailwind).

SEO di base
-----------
- Head/semantica essenziale. Ulteriori meta/OG tags consigliati in fase di deploy.

Limitazioni note
----------------
- Autenticazione MOCK: nessuna sicurezza reale (solo stato in memoria).
- Dati prodotti: demo (API pubblica o mock); non garantita affidabilità.
- Persistenza: se non abilitata, lo stato si resetta al refresh.

Nota architetturale (scelte & trade‑off)
----------------------------------------
- App Router: layout annidati e routing moderno in Next.js.
- Zustand: API minimale, leggera e performante (trade‑off: meno “opinioni”).
- Tailwind CSS: velocità e consistenza (trade‑off: classi verbose; mitigato da componenti riutilizzabili).
- getProducts: flessibilità API/mock; non include caching avanzato per semplicità della demo.
- Ottimizzazioni mirate (useMemo) solo dove servono realmente.

Roadmap suggerita
-----------------
- Persistenza store (zustand/middleware con localStorage).
- Schermate complete Ordini/Preferiti (CRUD mock).
- Loading/Error states avanzati (skeleton, retry).
- Test (Vitest + React Testing Library) su ProductList/SideMenu.
- SEO avanzata (Open Graph, sitemap, robots).
- Dark mode (Tailwind) e/o i18n (next-intl/next-translate).
- React Query per dati reali/caching.

Credenziali & sicurezza
-----------------------
Le credenziali sopra sono SOLO per test. Non usarle in produzione.

Licenza
-------
Progetto a scopo didattico/dimostrativo.