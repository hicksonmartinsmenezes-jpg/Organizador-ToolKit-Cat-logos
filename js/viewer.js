/**
 * ════════════════════════════════════════════════════
 * viewer.js — Visualizador de PDF com realce aprimorado
 *
 * Como funciona o realce?
 *   O PDF.js renderiza a página num <canvas> (pdf-canvas).
 *   Sobre ele, há um segundo <canvas> transparente (hl-canvas).
 *   Desenhamos retângulos amarelos no hl-canvas nas posições
 *   exatas onde o código aparece no texto.
 *
 *   A posição de cada fragmento de texto é dada pelo campo
 *   "transform" do item — uma matriz de transformação 2D:
 *   [scaleX, skewY, skewX, scaleY, translateX, translateY]
 *
 *   Usando pdfjsLib.Util.transform() combinamos essa matriz
 *   com o viewport para obter coordenadas em pixels do canvas.
 *
 * Melhorias desta versão:
 *   - Busca palavra a palavra (não apenas no item inteiro)
 *   - Realce com cantos arredondados
 *   - Sombra suave para destaque sem poluição visual
 *   - Scroll automático para a primeira ocorrência
 *   - Loading spinner durante renderização
 * ════════════════════════════════════════════════════
 */

// ── Abrir o visualizador ──────────────────────────────
/**
 * Abre o overlay e renderiza a primeira ocorrência do código.
 *
 * @param {string} code - código a visualizar
 */
async function openViewer(code) {

  console.log('Abrindo viewer para:', code);
  console.log('PDF DOC:', AppState.pdf.doc);
  console.log('Resultados:', AppState.search.results);

  if (!AppState.viewer) {
   AppState.viewer = {
  code: '',
  pages: [],
  occIdx: 0,
  zoom: 1
  };
  }

const codeNorm = String(code)
  .trim()
  .replace(/[\s\-_.]+/g, '')
  .toLowerCase();

const result = AppState.search.results.find(r =>
  String(r.code)
    .trim()
    .replace(/[\s\-_.]+/g, '')
    .toLowerCase() === codeNorm
);
  if (!result) {
    alert('Resultado não encontrado para: ' + code);
    return;
  }

  if (!result.found) {
    alert('Este código não foi encontrado no PDF.');
    return;
  }

  if (!AppState.pdf.doc) {
    alert('PDF carregado, mas o documento não está disponível no viewer.');
    return;
  }

  AppState.viewer.code = result.code;
  AppState.viewer.pages = result.pages;
  AppState.viewer.occIdx = 0;

  document.getElementById('viewer-badge').textContent = code;
  document.getElementById('viewer-filename').textContent = AppState.pdf.name || 'PDF';

  const overlay = document.getElementById('viewer-overlay');

  if (!overlay) {
    alert('Overlay do viewer não encontrado no HTML.');
    return;
  }

  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  overlay.style.display = 'flex';

  await _renderPage(result.pages[0]);

  _refreshViewerNav();
}

// ── Fechar o visualizador ─────────────────────────────
/**
 * Fecha o overlay. Aceita evento de clique (fecha só
 * se clicou no backdrop, não no painel interno).
 *
 * @param {Event|null} event
 */
function closeViewer(event) {

  if (event && event.target !== document.getElementById('viewer-overlay')) {
    return;
  }

  const overlay = document.getElementById('viewer-overlay');

  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.style.display = 'none';

}

// Tecla ESC fecha o viewer
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    const overlay = document.getElementById('viewer-overlay');
    if (overlay.classList.contains('open')) {
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
      overlay.style.display = 'none';
    }
  }
});

// ── Navegação entre ocorrências ───────────────────────
/**
 * Avança ou recua entre as ocorrências do código.
 *
 * @param {number} direction - +1 (próxima) ou -1 (anterior)
 */
async function viewerStep(direction) {
  const next = AppState.viewer.occIdx + direction;
  const max  = AppState.viewer.pages.length - 1;

  // Garante que não ultrapassa os limites
  if (next < 0 || next > max) return;

  AppState.viewer.occIdx = next;
  await _renderPage(AppState.viewer.pages[next]);
  _refreshViewerNav();
}

/**
 * Pula direto para uma ocorrência específica.
 * Chamada pelos pills de página no footer.
 *
 * @param {number} index - índice da ocorrência (0-based)
 */
async function jumpToPage(index) {
  AppState.viewer.occIdx = index;
  await _renderPage(AppState.viewer.pages[index]);
  _refreshViewerNav();
}

// ── Renderização de página ────────────────────────────
/**
 * Renderiza uma página do PDF e desenha os realces.
 * Esta é a função central do viewer.
 *
 * @param {number} pageNum - número da página (1-based)
 */
async function _renderPage(pageNum) {
  const body = document.getElementById('viewer-body');

  _setLoading(true);

  try {
    // Obtém o objeto de página do PDF.js
    const page = await AppState.pdf.doc.getPage(pageNum);

    // Calcula a escala ideal para a área disponível
   const scale = _computeScale(page, body) * (AppState.viewer.zoom || 1);
    const viewport = page.getViewport({ scale });

    // ── Dimensiona os dois canvas ─────────────────────
    const pdfCanvas = document.getElementById('pdf-canvas');
    const hlCanvas  = document.getElementById('hl-canvas');

    pdfCanvas.width  = viewport.width;
    pdfCanvas.height = viewport.height;
    hlCanvas.width   = viewport.width;
    hlCanvas.height  = viewport.height;

    // Garante que o CSS também reflete o tamanho
    pdfCanvas.style.width  = viewport.width  + 'px';
    pdfCanvas.style.height = viewport.height + 'px';
    hlCanvas.style.width   = viewport.width  + 'px';
    hlCanvas.style.height  = viewport.height + 'px';

    // ── Renderiza o PDF no canvas principal ───────────
    const pdfCtx = pdfCanvas.getContext('2d');
    await page.render({ canvasContext: pdfCtx, viewport }).promise;

    // ── Extrai texto com posições ─────────────────────
    // O segundo argumento {normalizeWhitespace: true} normaliza espaços
    const textContent = await page.getTextContent({
      normalizeWhitespace: true,
      disableCombineTextItems: true
    });

    // ── Desenha os realces ────────────────────────────
    _drawHighlights(hlCanvas, viewport, textContent, AppState.viewer.code);

    // Rola para o topo após troca de página
    body.scrollTop = 0;

  } catch (error) {
    console.error('[viewer] Erro ao renderizar página:', error);
    alert('Erro ao renderizar o PDF: ' + error.message);  
  } finally {
    // Sempre esconde o loading, mesmo em caso de erro
    _setLoading(false);
  }
}

// ── Cálculo de escala ─────────────────────────────────
/**
 * Calcula a escala para que o PDF caiba na área visível
 * sem distorção, respeitando um tamanho mínimo de qualidade.
 *
 * @param {PDFPageProxy} page      - objeto de página do PDF.js
 * @param {HTMLElement}  container - elemento container
 * @returns {number} escala calculada
 */
function _computeScale(page, container) {

  const nativeViewport = page.getViewport({ scale: 1 });

  const availableWidth =
    Math.max(container.clientWidth - 56, 400);

  const availableHeight =
    Math.max(container.clientHeight - 56, 400);

  const scaleByWidth =
    availableWidth / nativeViewport.width;

  const scaleByHeight =
    availableHeight / nativeViewport.height;

  const fitScale =
    Math.min(scaleByWidth, scaleByHeight);

  const minScale =
    typeof CONFIG !== 'undefined' && CONFIG.PDF_SCALE_MIN
      ? Number(CONFIG.PDF_SCALE_MIN)
      : 1;

  return Math.max(fitScale, minScale);

}

// ── Algoritmo de realce aprimorado ───────────────────
/**
 * Percorre os itens de texto da página e desenha
 * retângulos amarelos nas posições onde o código aparece.
 *
 * Melhoria principal desta versão:
 *   - Divide cada item em palavras e calcula a posição
 *     aproximada de cada palavra individualmente,
 *     gerando realces menores e mais precisos.
 *
 * @param {HTMLCanvasElement} canvas      - canvas de realce
 * @param {PageViewport}      viewport    - viewport do PDF.js
 * @param {TextContent}       textContent - itens de texto da página
 * @param {string}            searchCode  - código a realçar
 */

function escapeRegExp(str) {

  return String(str)
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

}

function codigoExatoNoTexto(texto, codigoDigitado) {

  const codigo = String(codigoDigitado)
    .trim()
    .replace(/\s+/g, '');

  if (!codigo) return false;

  const textoNormalizado = String(texto)
    .replace(/\s+/g, '');

  const codigoRegex = escapeRegExp(codigo);

  const regex = new RegExp(
    `(^|[^A-Za-z0-9.])${codigoRegex}([^A-Za-z0-9.]|$)`,
    'i'
  );

  return regex.test(textoNormalizado);
}

function _drawHighlights(canvas, viewport, textContent, searchCode) {

  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const pageNumber = AppState.viewer.pages[AppState.viewer.occIdx];

  const pageData = AppState.pdf.pagesText.find(p =>
    p.page === pageNumber
  );

  if (!pageData) {
    return;
  }

  const codigoBuscado = String(searchCode)
  .trim()
  .replace(/[\s\-_.]+/g, '')
  .toLowerCase();

  console.log('Código para realce:', codigoBuscado);
  console.log('Página usada:', pageNumber);
  console.log('Grupos da página:', pageData.groups);

  for (const group of pageData.groups) {

    const parts = group.parts || [];

    for (let inicio = 0; inicio < parts.length; inicio++) {

      let textoMontado = '';
      let selecionadas = [];

      for (let fim = inicio; fim < parts.length; fim++) {

        const parteAtual = String(parts[fim].text || '')
        .replace(/[\s\-_.]+/g, '')
        .toLowerCase();

textoMontado += parteAtual;

        selecionadas.push(parts[fim]);

        if (textoMontado === codigoBuscado) {

          const xs = selecionadas.map(p => p.x);
          const ys = selecionadas.map(p => p.y);

          const ws = selecionadas.map(p => p.x + (p.w || 40));
          const hs = selecionadas.map(p => p.h || 14);

          const x1 = Math.min(...xs);
          const y1 = Math.min(...ys);
          const x2 = Math.max(...ws);
          const h = Math.max(...hs);

          const scale = viewport.scale;

          const left = (x1 * scale) - 4;
          const top = viewport.height - ((y1 + h) * scale) - 2;
          const width = ((x2 - x1) * scale) + 8;
          const height = (h * scale) + 4;

          ctx.fillStyle = 'rgba(37, 99, 235, .18)';

          ctx.fillRect(
            left,
            top,
            width,
            height
          );

          return;
        }

        if (textoMontado.length > codigoBuscado.length) {
          break;
        }
      }
    }
  }
}






// ── Desenhar um retângulo de realce ──────────────────
/**
 * Desenha um retângulo arredondado com preenchimento
 * amarelo semitransparente e borda âmbar.
 *
 * Inclui sombra suave para se destacar sobre o texto.
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {number} x, y, w, h - posição e dimensões
 */



// ── Atualizar controles de navegação ─────────────────
/**
 * Sincroniza todos os elementos de navegação do viewer
 * com o estado atual (AppState.viewer).
 */
function _refreshViewerNav() {
  const { pages, occIdx } = AppState.viewer;
  const total = pages.length;
  const currentPage = pages[occIdx];

  // Contador "X / Y"
  document.getElementById('viewer-occ-counter').textContent =
    `${occIdx + 1} / ${total}`;

  // Info no footer
  document.getElementById('viewer-footer-info').textContent =
    `Página ${currentPage} · Ocorrência ${occIdx + 1} de ${total}`;

  // Habilita/desabilita botões de navegação
  document.getElementById('btn-prev').disabled = (occIdx === 0);
  document.getElementById('btn-next').disabled = (occIdx === total - 1);

  // Pills de páginas no footer
  const pillsContainer = document.getElementById('viewer-page-pills');
  pillsContainer.innerHTML =
    `<span class="viewer-page-pills-label">
       ${total} ocorrência${total !== 1 ? 's' : ''} — ir para:
     </span>` +
    pages.map((pg, i) => `
      <button class="page-pill ${i === occIdx ? 'active' : ''}"
        onclick="jumpToPage(${i})"
        aria-label="Ir para ocorrência na página ${pg}"
        aria-pressed="${i === occIdx}">
        Pág. ${pg}
      </button>`
    ).join('');
}

// ── Spinner de carregamento ───────────────────────────
function _setLoading(show) {
  const existing = document.getElementById('viewer-loading-el');

  if (show && !existing) {
    const div = document.createElement('div');
    div.id        = 'viewer-loading-el';
    div.className = 'viewer-loading';
    div.innerHTML = `
      <div class="viewer-spinner" aria-hidden="true"></div>
      <span>Carregando página…</span>`;
    document.getElementById('viewer-body').appendChild(div);
  } else if (!show && existing) {
    existing.remove();
  }
}

async function viewerZoomIn() {
  AppState.viewer.zoom = Math.min((AppState.viewer.zoom || 1) + 0.2, 3);
  await _renderPage(AppState.viewer.pages[AppState.viewer.occIdx]);
}

async function viewerZoomOut() {
  AppState.viewer.zoom = Math.max((AppState.viewer.zoom || 1) - 0.2, 0.6);
  await _renderPage(AppState.viewer.pages[AppState.viewer.occIdx]);
}

async function viewerZoomReset() {
  AppState.viewer.zoom = 1;
  await _renderPage(AppState.viewer.pages[AppState.viewer.occIdx]);
}