# Remote Jobs - Redux

Applicazione web sviluppata in React per la ricerca di offerte di lavoro da remoto, con gestione centralizzata delle aziende preferite tramite **Redux Toolkit**.

## Funzionalità principali

- **Ricerca offerte di lavoro (`/`):** barra di ricerca collegata all'endpoint API che permette di filtrare le posizioni aperte per parola chiave (es. `react`, `angular`, `javascript`).
- **Dettaglio offerte per azienda (`/company/:company`):** cliccando sul nome di un'azienda si accede a una vista dedicata con tutte le posizioni aperte per quella specifica società.
- **Gestione aziende preferite (`/favourites`):**
  - Aggiunta e rimozione rapida delle aziende direttamente dalle schede annuncio tramite l'icona a stella.
  - Contatore dinamico dei preferiti nella barra di navigazione (`Preferiti (n)`).
  - Pagina dedicata con l'elenco delle aziende salvate e pulsante per rimuoverle singolarmente.

## Tecnologie utilizzate

- **React** (con Vite)
- **Redux Toolkit** (`createSlice`, `configureStore`) & **React Redux** (`Provider`, `useSelector`, `useDispatch`)
- **React Router DOM** per la navigazione multi-pagina
- **React Bootstrap** & **Bootstrap 5** per il layout responsive
- **React Icons** per le icone dell'interfaccia

## Struttura del progetto

```text
src/
├── components/
│   ├── MyNavbar.jsx
│   ├── MainSearch.jsx
│   ├── CompanySearchResults.jsx
│   ├── Favourites.jsx
│   └── Job.jsx
├── redux/
│   ├── favouritesSlice.js
│   └── store.js
├── api.js
├── App.css
├── App.jsx
└── main.jsx