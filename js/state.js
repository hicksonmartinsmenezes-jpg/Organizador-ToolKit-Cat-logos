const AppState = {

  pdf: {
    name: '',
    text: '',
    doc: null,
    pagesText: [],
    index: {}
    
  },

  search: {
    results: [],
    activeFilter: 'all',
  },

  viewer: {
    zoom: 1,
    code: '',
    pages: [],
    occIdx: 0,
  },

  catalogs: [],
  history: [],
};