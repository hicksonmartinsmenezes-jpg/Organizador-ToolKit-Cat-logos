/**
 * ════════════════════════════════════════════════════
 * ui-history.js — Renderização e ações do histórico
 *
 * O histórico guarda um snapshot de cada busca:
 * quais códigos foram usados, em qual PDF, e os resultados.
 * O usuário pode reutilizar uma busca anterior com 1 clique.
 * ════════════════════════════════════════════════════
 */

/**
 * Renderiza a lista de buscas anteriores.
 * Chamada ao entrar na página de histórico.
 */
function renderHistory() {
  const container = document.getElementById('hist-list');

  if (!AppState.history.length) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="ti ti-history" aria-hidden="true"></i>
        <p>Nenhuma busca realizada ainda.</p>
        <small>Cada busca é salva automaticamente aqui.</small>
      </div>`;
    return;
  }

  container.innerHTML = AppState.history
    .map((entry, idx) => _buildHistoryItem(entry, idx))
    .join('');
}

/**
 * Constrói o HTML de um card de histórico.
 *
 * @param {object} entry - entrada do histórico
 * @param {number} idx   - índice no array
 * @returns {string} HTML do card
 */
function _buildHistoryItem(entry, idx) {
  const maxVisible = CONFIG.MAX_TAGS_VISIBLE;
  const visible    = entry.codes.slice(0, maxVisible);
  const extra      = entry.codes.length - maxVisible;

  const tags = visible
    .map(c => `<span class="history-tag">${escapeHtml(c)}</span>`)
    .join('');

  const extraTag = extra > 0
    ? `<span class="history-tag" style="color:var(--text-tertiary)">+${extra}</span>`
    : '';

  const foundCount = entry.results.filter(r => r.found).length;
  const nfCount    = entry.results.length - foundCount;

  return `
    <article class="history-item">
      <div class="history-icon" aria-hidden="true">
        <i class="ti ti-file-search"></i>
      </div>
      <div class="history-body">
        <p class="history-date">${entry.date}</p>
        <p class="history-filename" title="${escapeHtml(entry.pdfName)}">
          ${escapeHtml(entry.pdfName) || 'PDF não informado'}
        </p>
        <div class="history-tags">${tags}${extraTag}</div>
        <p class="history-summary">
          <span class="ok">${foundCount} encontrados</span>
          &nbsp;·&nbsp; ${nfCount} não encontrados
          &nbsp;·&nbsp; ${entry.results.length} total
        </p>
      </div>
      <div class="history-actions">
        <button class="btn btn-xs" onclick="reuseHistory(${idx})"
          title="Carregar estes códigos na busca">
          <i class="ti ti-refresh" aria-hidden="true"></i> Reutilizar
        </button>
        <button class="btn btn-xs btn-danger"
          onclick="deleteHistoryEntry(${idx})"
          aria-label="Remover esta entrada do histórico">
          <i class="ti ti-trash" aria-hidden="true"></i>
        </button>
      </div>
    </article>`;
}

/**
 * Carrega os códigos de uma entrada do histórico
 * no textarea da busca e navega para a página de busca.
 *
 * @param {number} idx - índice da entrada
 */
function reuseHistory(idx) {
  const entry = AppState.history[idx];
  if (!entry) return;

  // Preenche o textarea com os códigos separados por linha
  document.getElementById('codes-input').value = entry.codes.join('\n');
  navigate('busca');
}

/**
 * Remove uma entrada específica do histórico.
 * @param {number} idx
 */
function deleteHistoryEntry(idx) {
  AppState.history.splice(idx, 1);
  persistState();
  renderHistory();
}

/**
 * Limpa todo o histórico após confirmação do usuário.
 */
function clearHistory() {
  if (!confirm('Limpar todo o histórico de buscas? Esta ação não pode ser desfeita.')) return;
  AppState.history = [];
  persistState();
  renderHistory();
}