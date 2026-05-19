// ── Estado global do CatCheck ────────────────────────
window.catcheckState = {
  rules: [],
  catalog: [],
  validation: []
};

// ── Configurações das páginas de navegação ────────────
const PAGES = {
  busca: {
    title:   'Busca em PDF',
    hint:    'Carregue um PDF e insira os códigos',
    icon:    'ti-search',
  },

  catalogos: {
     title: 'Catálogos',
    hint: 'Gerencie seus catálogos salvos',
    icon: 'ti-layout-list',
    onEnter: 'renderCatalogs'
  },

  historico: {
    title:   'Histórico de buscas',
    hint:    'Reutilize buscas anteriores',
    icon:    'ti-history',
    onEnter: 'renderHistory',
  },

  catcheck: {
    title: 'CatCheck',
    hint: 'Curador de Catálogos - Validação por Regras',
    icon: 'ti-category-2',
    onEnter: null
  }
};

const STORAGE_KEYS = {
  CATALOGS: 'toolkit_pdf_catalogs',
  HISTORY: 'toolkit_pdf_history'
};