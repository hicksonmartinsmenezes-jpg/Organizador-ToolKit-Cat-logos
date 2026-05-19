/**
 * ════════════════════════════════════════════════════
 * search.js — Lógica de busca de códigos no PDF
 *
 * Responsabilidades:
 *   1. Receber os códigos do textarea
 *   2. Buscar cada código no texto extraído do PDF
 *   3. Salvar os resultados no AppState
 *   4. Atualizar métricas, lista e histórico
 * ════════════════════════════════════════════════════
 */

// ── Busca de páginas por código ───────────────────────
/**
 * Percorre todas as páginas do texto extraído e retorna
 * os números das páginas onde o código aparece.
 *
 * O texto extraído usa '---PAGE---' como separador entre
 * páginas (inserido em pdf-loader.js).
 *
 * A busca é case-insensitive (ignora maiúsculas/minúsculas).
 *
 * @param {string}   code     - código a buscar (ex: "ABC-001")
 * @param {string}   fullText - texto completo com marcadores
 * @returns {number[]}        - páginas onde foi encontrado (1-based)
 */

function escapeRegExp(str) {

  return String(str)
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

}

function codigoExatoNoTexto(texto, codigoDigitado) {

  const codigoLimpo = String(codigoDigitado)
    .trim()
    .replace(/[\s\-_.]+/g, '');

  if (!codigoLimpo) return false;

  const padraoCodigo = codigoLimpo
    .split('')
    .map(char => escapeRegExp(char))
    .join('[\\s\\-_.]*');

  const regex = new RegExp(
    `(^|[^A-Za-z0-9._-])${padraoCodigo}([^A-Za-z0-9._-]|$)`,
    'i'
  );

  return regex.test(String(texto));
}

function findCodeInPages(code, fullText) {

  const codigoBuscado = String(code)
    .trim()
    .replace(/[\s\-_.]+/g, '')
    .toLowerCase();

  const foundOn = [];

  if (AppState.pdf.index && AppState.pdf.index[codigoBuscado]) {
  return [...new Set(
    AppState.pdf.index[codigoBuscado].map(item => item.page)
  )];
}



  if (AppState.pdf.pagesText && AppState.pdf.pagesText.length) {

    AppState.pdf.pagesText.forEach(pageData => {

      let encontrou = false;

      pageData.groups.forEach(group => {

        const textoGrupo = String(group.text || '')
          .replace(/[\s\-_.]+/g, '')
          .toLowerCase();

        if (textoGrupo.includes(codigoBuscado)) {
          encontrou = true;
        }

      });

      if (encontrou) {
        foundOn.push(pageData.page);
      }

    });

    return foundOn;
  }

  return foundOn;
}

// ── Ação principal: executar busca ────────────────────
/**
 * Orquestra toda a busca:
 *   1. Valida pré-condições
 *   2. Processa cada código
 *   3. Atualiza UI (métricas + lista)
 *   4. Salva no histórico
 */
function runSearch() {
  // Pré-condição 1: PDF carregado
  if (!AppState.pdf.text) {
    alert('Carregue um PDF antes de buscar.');
    return;
  }

  // Pré-condição 2: pelo menos um código inserido
  const raw = document.getElementById('codes-input').value;
  if (!raw.trim()) {
    alert('Insira ao menos um código para buscar.');
    return;
  }

  // Converte a string bruta em array de códigos únicos
  const codes = parseCodes(raw);

  // Para cada código, busca em qual(is) página(s) aparece
  AppState.search.results = codes.map(code => {
    const pages    = findCodeInPages(code, AppState.pdf.text);
    const found    = pages.length > 0;
    const repeated = pages.length > 1;   // aparece em + de 1 página

    return { code, found, pages, repeated };
  });

  // Reseta o filtro para "todos"
  AppState.search.activeFilter = 'all';

  // Atualiza a interface
  _refreshStatsCards();
  _syncActiveTab('all');
  renderResultsList();

  // Revela a seção de resultados (estava oculta)
  document.getElementById('results-area').hidden = false;

  // Persiste no histórico
  _pushToHistory(codes);
}

// ── Atualizar cards de métricas ───────────────────────
function _refreshStatsCards() {
  const results   = AppState.search.results;
  const total     = results.length;
  const found     = results.filter(r => r.found).length;
  const notFound  = total - found;
  const repeated  = results.filter(r => r.repeated).length;

  document.getElementById('st-total').textContent    = total;
  document.getElementById('st-found').textContent    = found;
  document.getElementById('st-notfound').textContent = notFound;
  document.getElementById('st-repeated').textContent = repeated;
}

// ── Filtro de abas ────────────────────────────────────
/**
 * Ativado ao clicar nas abas "Todos / Encontrados / ...".
 * Salva o filtro no estado e re-renderiza a lista.
 *
 * @param {'all'|'found'|'notfound'|'repeated'} filter
 */
function setFilter(filter) {
  AppState.search.activeFilter = filter;
  _syncActiveTab(filter);
  renderResultsList();
}

/**
 * Marca a aba correta como ativa no DOM.
 * As abas têm IDs no formato "tab-{filter}".
 */
function _syncActiveTab(filter) {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.classList.remove('active');
  });

  const activeTab = document.getElementById(`tab-${filter}`);
  if (activeTab) activeTab.classList.add('active');
}

// ── Limpar busca ──────────────────────────────────────
function clearSearch() {
  document.getElementById('codes-input').value = '';
  document.getElementById('results-area').hidden = true;

  AppState.search.results      = [];
  AppState.search.activeFilter = 'all';
}

// ── Exportar CSV ──────────────────────────────────────
function exportCSV() {
  if (!AppState.search.results.length) return;

  // Cabeçalho + uma linha por resultado
  const lines = [
    'Código,Status,Repetições,Páginas',
    ...AppState.search.results.map(r => [
      r.code,
      r.found ? 'Encontrado' : 'Não encontrado',
      r.pages.length,
      `"${r.pages.join(' ')}"`,   // aspas para o CSV não quebrar
    ].join(',')),
  ];

  downloadCSV(lines, 'resultados');
}

// ── Salvar como catálogo ──────────────────────────────
function saveCatalog() {
  if (!AppState.search.results.length) {
    alert('Realize uma busca antes de salvar um catálogo.');
    return;
  }

  const name = prompt('Nome para o catálogo:');
  if (!name || !name.trim()) return;

  const found    = AppState.search.results.filter(r => r.found).length;
  const notFound = AppState.search.results.length - found;

  // Cria o objeto catálogo com snapshot dos resultados
  const catalog = {
    id:           uid(),
    name:         name.trim(),
    date:         nowFormatted(),
    pdfName:      AppState.pdf.name,
    total:        AppState.search.results.length,
    found,
    notFound,
    inactive:     0,          // preenchido manualmente pelo usuário
    presentCount: found,      // preenchido manualmente pelo usuário
    // Cópia profunda dos resultados (para não compartilhar referência)
    results: AppState.search.results.map(r => ({
    code: r.code,
    found: r.found,
    pages: [...r.pages],
    repeated: r.repeated
})),
  };

  // Adiciona no início da lista (mais recente primeiro)
 AppState.catalogs.unshift(catalog);

  persistState();

  navigate('catalogos');


}

// ── Adicionar ao histórico ────────────────────────────
function _pushToHistory(codes) {
  const entry = {
    id:      uid(),
    date:    nowFormatted(),
    pdfName: AppState.pdf.name,
    codes,
    // Cópia dos resultados para o histórico não ser afetado
    // por buscas futuras
    results: AppState.search.results.map(r => ({
    code: r.code,
    found: r.found,
    pages: [...r.pages],
    repeated: r.repeated
})),
  };

  // Insere no início (mais recente primeiro)
  AppState.history.unshift(entry);

  // Limita o tamanho para não lotar o localStorage
  if (AppState.history.length > CONFIG.MAX_HISTORY) {
    AppState.history = AppState.history.slice(0, CONFIG.MAX_HISTORY);
  }

  persistState();
}


