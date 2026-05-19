/**
 * ════════════════════════════════════════════════════
 * storage.js — Persistência de dados (localStorage)
 *
 * localStorage é um banco de chave-valor do navegador:
 *   localStorage.setItem('chave', 'valor string')
 *   localStorage.getItem('chave')  → 'valor string'
 *
 * Como só suporta strings, usamos JSON para converter
 * objetos JS para string (JSON.stringify) e de volta
 * (JSON.parse).
 *
 * Este módulo também atualiza os badges numéricos
 * na barra lateral sempre que os dados mudam.
 * ════════════════════════════════════════════════════
 */

/**
 * Lê um valor do localStorage com segurança.
 * O try/catch evita que erros de JSON inválido
 * (dados corrompidos) quebrem o aplicativo.
 *
 * @param {string} key      - chave do localStorage
 * @param {any}    fallback - valor padrão se a chave não existir
 * @returns {any}
 */
function storageRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    // Se a chave não existe, getItem retorna null
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.warn(`[storage] Erro ao ler "${key}":`, error);
    return fallback;
  }
}

/**
 * Inicializa os dados persistidos no AppState.
 * Chamada uma única vez ao iniciar o app (em main.js).
 */
function initStorage() {
  AppState.catalogs = storageRead(STORAGE_KEYS.CATALOGS, []);
  AppState.history  = storageRead(STORAGE_KEYS.HISTORY,  []);

  // Atualiza os badges com as contagens iniciais
  refreshBadges();
}

/**
 * Salva o estado atual no localStorage e atualiza badges.
 * Chamada sempre que catalogs ou history mudam.
 */
function persistState() {
  try {
    const catalogsClean = AppState.catalogs.map(cat => ({
      id: cat.id,
      name: cat.name,
      date: cat.date,
      pdfName: cat.pdfName,
      total: cat.total,
      found: cat.found,
      notFound: cat.notFound,
      inactive: cat.inactive,
      presentCount: cat.presentCount,
      results: (cat.results || []).map(r => ({
        code: r.code,
        found: r.found,
        pages: Array.isArray(r.pages) ? r.pages : [],
        repeated: r.repeated
      }))
    }));

    const historyClean = AppState.history.slice(0, 10).map(h => ({
      id: h.id,
      date: h.date,
      pdfName: h.pdfName,
      codes: h.codes || [],
      results: (h.results || []).map(r => ({
        code: r.code,
        found: r.found,
        pages: Array.isArray(r.pages) ? r.pages : [],
        repeated: r.repeated
      }))
    }));

    localStorage.setItem(
      STORAGE_KEYS.CATALOGS,
      JSON.stringify(catalogsClean)
    );

    localStorage.setItem(
      STORAGE_KEYS.HISTORY,
      JSON.stringify(historyClean)
    );

    AppState.catalogs = catalogsClean;
    AppState.history = historyClean;

  }catch (error) {
  console.error('[storage] Erro real ao salvar:', error);
  alert(error.name + ': ' + error.message);
}

  refreshBadges();
}

/**
 * Atualiza os badges numéricos nos itens da sidebar.
 * Mostra a contagem apenas se > 0.
 */
function refreshBadges() {
  _setBadge('badge-cat',  AppState.catalogs.length);
  _setBadge('badge-hist', AppState.history.length);
}

/**
 * Auxiliar: aplica contagem em um badge específico.
 * @param {string} id    - ID do elemento badge
 * @param {number} count - quantidade a exibir
 */
function _setBadge(id, count) {
  const el = document.getElementById(id);
  if (!el) return;

  el.textContent = count;
  // Adiciona/remove .visible (controla display via CSS)
  el.classList.toggle('visible', count > 0);
}