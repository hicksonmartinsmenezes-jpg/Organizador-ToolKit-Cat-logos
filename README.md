# ToolKit PDF — v3

Ferramenta de busca de códigos em PDFs com visualização realçada, catálogos e histórico.

---

## Como rodar

> O projeto precisa de um servidor HTTP local (não abre direto pelo arquivo por causa do PDF.js).

```bash
# Com Node.js
npx serve .

# Com Python
python -m http.server 8080

# Com VS Code
# Instale a extensão "Live Server" e clique em "Go Live"
```

Acesse `http://localhost:8080` (ou a porta indicada).

---

## Estrutura de pastas

```
toolkit-pdf-v3/
│
├── index.html                  # HTML principal — monta sidebar, topbar, páginas e overlay
│
├── css/
│   ├── tokens.css              # Variáveis CSS: cores, espaçamentos, tipografia, sombras
│   ├── reset.css               # Normalize + base global
│   ├── layout.css              # Shell do app: #app → aside + main + .page
│   ├── sidebar.css             # aside#sidebar: logo, nav-items, badges, footer
│   ├── topbar.css              # header.topbar: ícone contextual, título, hint
│   ├── components.css          # Átomos: botões, cards, badges, inputs, drop-zone
│   ├── pages.css               # Layouts de página: busca, catálogos, histórico
│   └── viewer.css              # Overlay do visualizador de PDF com realce
│
└── js/
    ├── config.js               # Constantes globais e configuração do PDF.js
    ├── state.js                # AppState centralizado (único ponto de verdade)
    ├── storage.js              # localStorage: leitura, escrita e badges da sidebar
    ├── utils.js                # Funções utilitárias: parseCodes, uid, downloadCSV...
    ├── pdf-loader.js           # Upload de arquivo, drag-drop, extração de texto
    ├── search.js               # Busca de códigos, filtros, exportação CSV, catálogo
    ├── viewer.js               # Visualizador de PDF: renderização + realce de código
    ├── ui-results.js           # Renderiza lista de resultados da busca
    ├── ui-catalogs.js          # Renderiza, cria, edita e remove catálogos
    ├── ui-history.js           # Renderiza e gerencia histórico de buscas
    ├── nav.js                  # Navegação entre páginas (navigate(pageId))
    └── main.js                 # Bootstrap: DOMContentLoaded → initStorage + navigate
```

---

## Fluxo de dados

```
Usuário faz upload do PDF
    └─▶ pdf-loader.js   → processFile()
            └─▶ extrai texto via PDF.js
            └─▶ salva em AppState.pdf

Usuário digita códigos e clica "Buscar"
    └─▶ search.js       → runSearch()
            └─▶ findCodePages() por código
            └─▶ salva em AppState.search.results
            └─▶ ui-results.js → renderResultsList()
            └─▶ storage.js    → _addToHistory() → persistState()

Usuário clica "Ver no PDF"
    └─▶ viewer.js       → openViewer(code)
            └─▶ _renderPage(pageNum) via PDF.js
            └─▶ _drawHighlights() no canvas de realce

Usuário clica "Salvar catálogo"
    └─▶ search.js       → saveCatalog()
            └─▶ AppState.catalogs.unshift(...)
            └─▶ storage.js    → persistState()
            └─▶ nav.js        → navigate('catalogos')
```

---

## Dependências externas (CDN)

| Biblioteca | Versão | Uso |
|---|---|---|
| [PDF.js](https://cdnjs.cloudflare.com/ajax/libs/pdf.js/) | 3.11.174 | Extração de texto e renderização de páginas PDF |
| [Tabler Icons](https://cdn.jsdelivr.net/npm/@tabler/icons-webfont/) | 3.19.0 | Ícones de interface |

Nenhum framework JS. Sem dependências de build. Vanilla HTML/CSS/JS puro.

---

## Responsabilidade de cada arquivo JS

| Arquivo | O que faz |
|---|---|
| `config.js` | Define `pdfjsLib`, `STORAGE`, `CONFIG` e `PAGES` — sem lógica |
| `state.js` | Define `AppState` — sem lógica, apenas estrutura de dados |
| `storage.js` | Lê/escreve localStorage; atualiza badges da sidebar |
| `utils.js` | `parseCodes`, `nowFormatted`, `uid`, `downloadCSV`, `escapeHtml` |
| `pdf-loader.js` | Drag-drop, leitura de arquivo, extração de texto página a página |
| `search.js` | `runSearch`, `findCodePages`, `setFilter`, `exportCSV`, `saveCatalog` |
| `viewer.js` | `openViewer`, `_renderPage`, `_drawHighlights`, `viewerStep`, `jumpToPage` |
| `ui-results.js` | `renderResultsList` — constrói `<li>` para cada resultado |
| `ui-catalogs.js` | `renderCatalogs`, `newCatalog`, `updateCatalogField`, `deleteCatalog` |
| `ui-history.js` | `renderHistory`, `reuseHistory`, `deleteHistoryEntry`, `clearHistory` |
| `nav.js` | `navigate(pageId)` — troca páginas, topbar e dispara callbacks |
| `main.js` | `DOMContentLoaded` → `initStorage()` + `navigate('busca')` |
