/**
 * ════════════════════════════════════════════════════
 * pdf-loader.js — Carregamento e extração do PDF
 *
 * Responsabilidades:
 *   1. Receber o arquivo (clique no input ou drag-drop)
 *   2. Ler o arquivo como ArrayBuffer (bytes brutos)
 *   3. Passar para o PDF.js para extrair o texto
 *   4. Guardar resultado no AppState
 *   5. Atualizar a UI (barra de progresso + pill)
 * ════════════════════════════════════════════════════
 */

// ── Handlers de Drag & Drop ───────────────────────────
// O drag-drop tem três eventos:
//   dragover  → arquivo está sobre a zona (visualmente indica)
//   dragleave → arquivo saiu da zona
//   drop      → arquivo foi solto

function handleDragOver(event) {
  // preventDefault() impede o browser de abrir o arquivo
  event.preventDefault();
  document.getElementById('dropzone')?.classList.add('dragover');
}

function handleDragLeave(event) {
  event.preventDefault();
  document.getElementById('dropzone')?.classList.remove('dragover');
}

function handleDrop(event) {
  event.preventDefault();
  document.getElementById('dropzone')?.classList.remove('dragover');

  // dataTransfer.files é a lista de arquivos arrastados
  const file = event.dataTransfer.files[0];

  // Valida que é realmente um PDF antes de processar
  if (file && file.type === 'application/pdf') {
    _processFile(file);
  } else {
    alert('Por favor, arraste um arquivo PDF.');
  }
}

// ── Handler do input de arquivo ──────────────────────
function onFileInputChange(input) {
  if (input.files[0]) {
    _processFile(input.files[0]);
  }
}

// ── Processamento principal do PDF ───────────────────
/**
 * Orquestra toda a pipeline de carregamento:
 * arquivo → bytes → PDF.js → texto → AppState → UI
 *
 * @param {File} file - objeto File do browser
 */
async function _processFile(file) {
  // Salva o nome do arquivo no estado
  AppState.pdf.name = file.name;

  _showProgressBar(true);
  _setProgress(10);

  // ── Passo 1: Leitura como bytes brutos ────────────
  // FileReader/arrayBuffer() lê o arquivo como
  // ArrayBuffer — sequência de bytes sem interpretação.
  // O PDF.js sabe o que fazer com esses bytes.
  const arrayBuffer = await file.arrayBuffer();
  _setProgress(25);

  // ── Passo 2: Carregar documento no PDF.js ─────────
  // getDocument() retorna uma "promise" (operação assíncrona).
  // O .promise final é necessário pela API do PDF.js.
  // Usamos .slice(0) para criar uma cópia do buffer,
  // pois o PDF.js consome o original.
  const pdfDocument = await pdfjsLib
    .getDocument({ data: arrayBuffer.slice(0) })
    .promise;

  // Guarda a referência ao documento (necessária para o viewer)
  AppState.pdf.doc = pdfDocument;
  _setProgress(35);

  // ── Passo 3: Extrair texto de cada página ─────────
  let fullText  = '';
  const total   = pdfDocument.numPages;


  AppState.pdf.pagesText = [];

  for (let pageNum = 1; pageNum <= total; pageNum++) {
    // getPage() é assíncrono — espera carregar a página
    const page = await pdfDocument.getPage(pageNum);

    // getTextContent() retorna os "itens" de texto da página.
    // Cada item tem: .str (o texto) e .transform (posição)
    const textContent = await page.getTextContent();


    const items = textContent.items
  .map(i => ({
    x: Math.round(i.transform[4]),
    y: Math.round(i.transform[5]),
    w: Math.round(i.width || 0),
    h: Math.round(Math.abs(i.transform[3]) || 10),
    text: i.str
  }))
  .filter(i => i.text.trim());

const groups = [];

items.forEach(item => {
  const group = groups.find(g => Math.abs(g.y - item.y) <= 4);

  if (group) {
    group.parts.push(item);
    group.y = (group.y + item.y) / 2;
  } else {
    groups.push({
      y: item.y,
      parts: [item]
    });
  }
});

groups.forEach(group => {
  group.parts.sort((a, b) => a.x - b.x);
  group.text = group.parts.map(p => p.text).join(' ').trim();
});

AppState.pdf.pagesText.push({
  page: pageNum,
  groups
});

    // Junta todos os fragmentos de texto em uma string
    const pageText = textContent.items
      .map(item => item.str)
      .join(' ');

    // Adiciona marcador de página para sabermos a fronteira
    // entre páginas ao buscar os códigos depois
    fullText += `---PAGE:${pageNum}---\n${pageText}\n`;

    // Atualiza a barra de progresso proporcionalmente
    const progress = 35 + Math.round((pageNum / total) * 60);
    _setProgress(progress);
  }


_buildPdfIndex();

  // Salva o texto completo no estado global
  AppState.pdf.text = fullText; 

  _setProgress(100);
  // Aguarda um momento antes de esconder (feedback visual)
  setTimeout(() => _showProgressBar(false), 500);

  // Substitui a drop-zone pela pill de confirmação
  _renderPdfPill(file.name);
}

// ── Remover PDF carregado ─────────────────────────────
/**
 * Limpa o estado do PDF e restaura a drop-zone.
 * Chamada pelo botão X na pill do PDF.
 */
function removePDF() {
  AppState.pdf.name = '';
  AppState.pdf.text = '';
  AppState.pdf.doc  = null;
  AppState.pdf.pagesText = [];
  AppState.pdf.index = {};

  document.getElementById('drop-area').innerHTML = `
    <div class="drop-zone" id="dropzone"
      role="button" tabindex="0"
      aria-label="Clique ou arraste um PDF aqui"
      onclick="document.getElementById('finput').click()"
      ondragover="handleDragOver(event)"
      ondragleave="handleDragLeave(event)"
      ondrop="handleDrop(event)">
      <span class="dz-icon"><i class="ti ti-file-type-pdf" aria-hidden="true"></i></span>
      <p class="dz-label">Clique ou arraste um PDF aqui</p>
      <small class="dz-hint">Suporta PDFs com texto selecionável</small>
    </div>`;
}
// ── Helpers de UI ─────────────────────────────────────
/**
 * Substitui a drop-zone por uma pill mostrando
 * o nome do arquivo carregado com sucesso.
 */
function _renderPdfPill(name) {
  document.getElementById('drop-area').innerHTML = `
    <div class="pdf-pill">
      <i class="ti ti-file-type-pdf pdf-pill-icon" aria-hidden="true"></i>
      <span class="pdf-pill-name" title="${escapeHtml(name)}">${escapeHtml(name)}</span>
      <span class="pdf-pill-remove"
        onclick="removePDF()"
        role="button"
        aria-label="Remover arquivo PDF">
        <i class="ti ti-x" aria-hidden="true"></i>
      </span>
    </div>`;
}

function _showProgressBar(show) {
  const el = document.getElementById('progress-wrap');
  if (el) el.style.display = show ? 'block' : 'none';
}

function _setProgress(percent) {
  const el = document.getElementById('progress-bar');
  if (el) el.style.width = percent + '%';
}


function normalizeCodeText(value) {
  return String(value || '')
    .trim()
    .replace(/[\s\-_.]+/g, '')
    .toLowerCase();
}

function _buildPdfIndex() {
  AppState.pdf.index = {};

  AppState.pdf.pagesText.forEach(pageData => {
    pageData.groups.forEach((group, groupIndex) => {
      const text = normalizeCodeText(group.text);

      if (!text) return;

      group.parts.forEach(part => {
        const code = normalizeCodeText(part.text);

        if (!code) return;

        if (!AppState.pdf.index[code]) {
          AppState.pdf.index[code] = [];
        }

        AppState.pdf.index[code].push({
          page: pageData.page,
          groupIndex
        });
      });
    });
  });
}