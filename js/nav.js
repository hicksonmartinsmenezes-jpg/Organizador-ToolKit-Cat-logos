/**
 * ════════════════════════════════════════════════════
 * nav.js — Navegação entre páginas
 *
 * O app tem 4 páginas (seções): busca, catalogos, historico, catcheck.
 * Apenas uma fica visível por vez.
 * ════════════════════════════════════════════════════
 */

/**
 * Navega para a página indicada.
 * @param {'busca'|'catalogos'|'historico'|'catcheck'} pageId
 */
function navigate(pageId) {
  // ⬇️ TRATAMENTO ESPECIAL PARA CATCHECK ⬇️
  if (pageId === 'catcheck') {
    if (typeof openCatCheck === 'function') {
      openCatCheck();
    } else {
      console.warn('[nav] Função openCatCheck não encontrada. Verifique se ui-catcheck.js foi carregado.');
    }
    return;
  }
  
  const cfg = PAGES[pageId];
  if (!cfg) {
    console.warn(`[nav] Página desconhecida: "${pageId}"`);
    return;
  }

  // ── 1. Esconde todas as páginas ──────────────────
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
    p.hidden = true;
  });

  // ── 2. Mostra a página alvo ───────────────────────
  const targetPage = document.getElementById(`page-${pageId}`);
  if (targetPage) {
    targetPage.classList.add('active');
    targetPage.hidden = false;
  }

  // ── 3. Atualiza nav items da sidebar ─────────────
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.remove('active');
    n.removeAttribute('aria-current');
  });

  const activeNav = document.getElementById(`nav-${pageId}`);
  if (activeNav) {
    activeNav.classList.add('active');
    activeNav.setAttribute('aria-current', 'page');
  }

  // ── 4. Atualiza a topbar ──────────────────────────
  document.getElementById('tb-title').textContent = cfg.title;
  document.getElementById('tb-hint').textContent  = cfg.hint;
  document.getElementById('tb-icon').innerHTML    =
    `<i class="ti ${cfg.icon}" aria-hidden="true"></i>`;

  // ── 5. Chama callback de entrada ──────────────────
  if (cfg.onEnter && typeof window[cfg.onEnter] === 'function') {
    window[cfg.onEnter]();
  }
}