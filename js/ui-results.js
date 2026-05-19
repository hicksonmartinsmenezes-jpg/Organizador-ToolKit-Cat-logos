/**
 * ════════════════════════════════════════════════════
 * ui-results.js — Renderiza a lista de resultados
 *
 * Lê AppState.search.results e o filtro ativo,
 * e monta os <li> correspondentes no DOM.
 * ════════════════════════════════════════════════════
 */

/**
 * Renderiza (ou re-renderiza) a lista de resultados
 * aplicando o filtro ativo do AppState.
 */
function renderResultsList() {
  const filter  = AppState.search.activeFilter;
  let   results = AppState.search.results;

  // Aplica o filtro selecionado
  if (filter === 'found')    results = results.filter(r => r.found);
  if (filter === 'notfound') results = results.filter(r => !r.found);
  if (filter === 'repeated') results = results.filter(r => r.repeated);

  const container = document.getElementById('results-list');

  if (!results.length) {
    container.innerHTML = `
      <li class="empty-state" style="padding:24px 0">
        <i class="ti ti-mood-empty" aria-hidden="true"></i>
        <p>Nenhum resultado para este filtro.</p>
      </li>`;
    return;
  }

  container.innerHTML = results.map(r => _buildResultItem(r)).join('');
}

/**
 * Constrói o HTML de um único item de resultado.
 * @param {{ code, found, pages, repeated }} r
 * @returns {string} HTML do <li>
 */
function _buildResultItem(r) {
  const safeCode = JSON.stringify(r.code);

  const statusBadge = r.found
    ? `<span class="badge badge-found">
         <i class="ti ti-circle-check" aria-hidden="true"></i> Encontrado
       </span>`
    : `<span class="badge badge-notfound">
         <i class="ti ti-circle-x" aria-hidden="true"></i> Não encontrado
       </span>`;

  const repeatedBadge = r.repeated
    ? `<span class="badge badge-repeated"
         title="${r.pages.length} ocorrências no PDF">
         <i class="ti ti-copy" aria-hidden="true"></i> ${r.pages.length}×
       </span>`
    : '';

  const pagesText = r.found
    ? `<span class="result-pages">Pág. ${r.pages.join(', ')}</span>`
    : '';

  const viewBtn = r.found
    ? `<button class="result-view-btn"
         onclick='openViewer(${safeCode})'
         aria-label="Visualizar ${escapeHtml(r.code)} no PDF">
         <i class="ti ti-eye" aria-hidden="true"></i> Ver no PDF
       </button>`
    : '';

  return `
    <li class="result-item">
      ${statusBadge}
      ${repeatedBadge}
      <span class="result-code">${escapeHtml(r.code)}</span>
      ${pagesText}
      ${viewBtn}
    </li>`;
}