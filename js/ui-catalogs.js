/**
 * ════════════════════════════════════════════════════
 * ui-catalogs.js — Renderização e CRUD de catálogos
 *
 * CRUD = Create (criar), Read (listar),
 *        Update (editar campos), Delete (remover)
 *
 * Os catálogos ficam em AppState.catalogs (array).
 * Cada catálogo é um objeto com:
 *   id, name, date, pdfName, total, found, notFound,
 *   inactive, presentCount, results[]
 * ════════════════════════════════════════════════════
 */

// ── Listar catálogos ──────────────────────────────────
/**
 * Renderiza todos os catálogos salvos.
 * Chamada ao entrar na página de catálogos.
 */
function renderCatalogs() {
  const container = document.getElementById('cat-list');

  if (!AppState.catalogs.length) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="ti ti-layout-list" aria-hidden="true"></i>
        <p>Nenhum catálogo salvo ainda.</p>
        <small>Faça uma busca e clique em "Salvar catálogo".</small>
      </div>`;
    return;
  }

  // Mapeia cada catálogo para seu HTML de card
  container.innerHTML = AppState.catalogs
    .map((cat, idx) => _buildCatalogCard(cat, idx))
    .join('');
}

/**
 * Constrói o HTML completo do card de um catálogo.
 * Inclui: cabeçalho, tabela editável e seção expandível.
 *
 * @param {object} cat - objeto do catálogo
 * @param {number} idx - índice no array AppState.catalogs
 * @returns {string} HTML do card
 */
function _buildCatalogCard(cat, idx) {

  const percent = cat.total
  ? Math.round((cat.found / cat.total) * 100)
  : 0;

  const aproveitamentoClass =
  percent >= 90 ? 'good' :
  percent >= 70 ? 'medium' :
  'bad';



  // Linhas de itens na seção expandível
  const detailRows = cat.results.length
    ? cat.results.map(r => `
        <li class="result-item">
          <span class="badge ${r.found ? 'badge-found' : 'badge-notfound'}">
            ${r.found ? '✓' : '✗'}
          </span>
          <span class="result-code">${escapeHtml(r.code)}</span>
          <span class="result-pages">
            ${r.found ? 'Pág. ' + r.pages.join(', ') : '—'}
          </span>
        </li>`).join('')
    : `<li style="padding:8px 0;font-size:12px;color:var(--text-tertiary)">
         Nenhum item registrado.
       </li>`;

  return `
    <div class="catalog-card">

      <!-- Cabeçalho com nome, meta e ações -->
      <div class="catalog-card-head">
        <span class="catalog-head-dot" aria-hidden="true"></span>

        <div class="catalog-head-info">
          <div class="catalog-head-name">${escapeHtml(cat.name)}</div>
          <div class="catalog-head-meta">
            ${cat.date}
            &nbsp;·&nbsp;
            <i class="ti ti-file-type-pdf"
               style="font-size:11px;vertical-align:-1px"
               aria-hidden="true"></i>
            ${escapeHtml(cat.pdfName)}
          </div>
        </div>

        <div class="catalog-head-actions">
          <button class="btn btn-xs"
            id="btn-det-${idx}"
            onclick="toggleCatalogDetail(${idx})"
            aria-expanded="false">
            <i class="ti ti-chevron-down" aria-hidden="true"></i> Itens
          </button>
          <button class="btn btn-xs btn-danger"
            onclick="deleteCatalog(${idx})"
            aria-label="Remover catálogo ${escapeHtml(cat.name)}">
            <i class="ti ti-trash" aria-hidden="true"></i>
          </button>
            </div>
          </div>

        <div class="catalog-summary">
         <div>
          <span>Total</span>
          <strong>${cat.total}</strong>
        </div>

        <div>
          <span>Encontrados</span>
          <strong>${cat.found}</strong>
        </div>

        <div>
          <span>Não encontrados</span>
          <strong>${cat.notFound}</strong>
        </div>

        <div>
          <span>Aproveitamento</span>
        <strong class="${aproveitamentoClass}">
            ${percent}%
          </strong>
        </div>
      </div>

























      <!-- Tabela com campos editáveis -->
      <div class="catalog-table-wrap">
        <table class="catalog-table">
          <thead>
            <tr>
              <th style="width:32%">Nome</th>
              <th style="width:22%">Data</th>
              <th style="width:15%;text-align:center">Encontrados</th>
              <th style="width:15%;text-align:center">Inativos</th>
              <th style="width:16%;text-align:center">Presentes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <input class="table-input wide" type="text"
                  value="${escapeHtml(cat.name)}"
                  aria-label="Nome do catálogo"
                  onchange="updateCatalogField(${idx}, 'name', this.value)" />
              </td>
              <td style="font-size:11px;color:var(--text-tertiary)">
                ${cat.date}
              </td>
              <td style="text-align:center">
                <span class="badge badge-found">${cat.found} / ${cat.total}</span>
              </td>
              <td style="text-align:center">
                <input class="table-input narrow" type="number" min="0"
                  value="${cat.inactive}"
                  aria-label="Inativos"
                  onchange="updateCatalogField(${idx}, 'inactive', +this.value)" />
              </td>
              <td style="text-align:center">
                <input class="table-input narrow" type="number" min="0"
                  value="${cat.presentCount}"
                  aria-label="Presentes"
                  onchange="updateCatalogField(${idx}, 'presentCount', +this.value)" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Seção expandível com itens detalhados -->
      <div class="catalog-detail" id="det-${idx}">
        <ul class="results-list">${detailRows}</ul>
      </div>

    </div>`;
}

// ── Criar catálogo vazio manualmente ─────────────────
function newCatalog() {
  const name = prompt('Nome do catálogo:');
  if (!name?.trim()) return;

  AppState.catalogs.unshift({
    id:           uid(),
    name:         name.trim(),
    date:         nowFormatted(),
    pdfName:      '—',
    total:        0,
    found:        0,
    notFound:     0,
    inactive:     0,
    presentCount: 0,
    results:      [],
  });

  persistState();
  renderCatalogs();
}

// ── Editar campo de um catálogo ───────────────────────
/**
 * Atualiza um campo específico de um catálogo
 * diretamente no estado e persiste.
 *
 * Chamada pelos inputs onchange na tabela.
 *
 * @param {number} idx   - índice do catálogo
 * @param {string} field - nome do campo
 * @param {any}    value - novo valor
 */
function updateCatalogField(idx, field, value) {
  AppState.catalogs[idx][field] = value;
  persistState();
}

// ── Remover catálogo ──────────────────────────────────
function deleteCatalog(idx) {
  const name = AppState.catalogs[idx]?.name || 'este catálogo';
  if (!confirm(`Remover "${name}"? Esta ação não pode ser desfeita.`)) return;

  AppState.catalogs.splice(idx, 1);
  persistState();
  renderCatalogs();
}

// ── Expandir / recolher detalhes ──────────────────────
function toggleCatalogDetail(idx) {
  const detail = document.getElementById(`det-${idx}`);
  const btn    = document.getElementById(`btn-det-${idx}`);

  if (!detail || !btn) return;

  const isOpen = detail.classList.contains('open');

  // Toggle da classe que controla display via CSS
  detail.classList.toggle('open', !isOpen);
  btn.setAttribute('aria-expanded', String(!isOpen));

  // Atualiza ícone da seta
  btn.innerHTML = `
    <i class="ti ti-chevron-${isOpen ? 'down' : 'up'}"
       aria-hidden="true"></i> Itens`;
}