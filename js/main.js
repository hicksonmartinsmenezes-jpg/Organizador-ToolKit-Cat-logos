/**
 * ════════════════════════════════════════════════════
 * main.js — Ponto de entrada do aplicativo
 *
 * Este é o ÚLTIMO script a ser carregado.
 * Só é executado quando o HTML está totalmente pronto
 * (evento DOMContentLoaded), garantindo que todos os
 * elementos do DOM e os outros scripts já existam.
 *
 * Sequência de inicialização:
 *   1. DOM pronto
 *   2. Carrega dados do localStorage → AppState
 *   3. Navega para a página inicial (busca)
 *   4. Registra o evento de fechar o viewer no backdrop
 * ════════════════════════════════════════════════════
 */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. Inicializa dados persistidos ──────────────
  // Lê localStorage → preenche AppState.catalogs e .history
  // e atualiza os badges da sidebar
  initStorage();

  // ── 2. Abre a página inicial ──────────────────────
  navigate('busca');

  // ── 3. Fecha o viewer ao clicar no backdrop ───────
  // O overlay cobre toda a tela. Cliques fora do painel
  // (diretamente no overlay escuro) fecham o visualizador.
  document.getElementById('viewer-overlay')
    .addEventListener('click', closeViewer);

});