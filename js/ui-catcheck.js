/**
 * ════════════════════════════════════════════════════
 /**
 * Abre a página do CatCheck
 */
function openCatCheck() {

  // Garante que o DOM está pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => openCatCheck());
    return;
  }

  console.log('openCatCheck chamado!');

  // Esconde todas as páginas
  document.querySelectorAll('.page').forEach(page => {
    page.hidden = true;
    page.classList.remove('active');
  });

  // REMOVE ACTIVE DE TODOS OS MENUS
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.remove('active');
  });

  // ATIVA O BOTÃO DO CATCHECK
  const navCatcheck = document.getElementById('nav-catcheck');

  if (navCatcheck) {
    navCatcheck.classList.add('active');
  }




  
  // Mostra a página do CatCheck
  const catcheckPage = document.getElementById('page-catcheck');
  if (catcheckPage) {
    catcheckPage.hidden = false;
catcheckPage.classList.add('active');
    console.log('Página do CatCheck encontrada e exibida');
  } else {
    console.error('Página page-catcheck NÃO encontrada!');
    // Tenta buscar novamente após 100ms
    setTimeout(() => {
      const retryPage = document.getElementById('page-catcheck');
      if (retryPage) {
        retryPage.hidden = false;
        console.log('Página encontrada na segunda tentativa');
      }
    }, 100);
    return;
  }
  
  // Atualiza a topbar
  const tbIcon = document.getElementById('tb-icon');
  const tbTitle = document.getElementById('tb-title');
  const tbHint = document.getElementById('tb-hint');
  
  if (tbIcon) {
    const icon = tbIcon.querySelector('i');
    if (icon) icon.className = 'ti ti-category-2';
  }
  if (tbTitle) tbTitle.textContent = 'CatCheck';
  
  
  // Renderiza a ferramenta dentro do container
  renderCatCheckInContainer();
}

/**
 * Fecha a página do CatCheck
 */
function closeCatCheckSection() {

  const catcheckPage = document.getElementById('page-catcheck');

  if (catcheckPage) {
    catcheckPage.hidden = true;
    catcheckPage.classList.remove('active');
  }

  // LIMPA O CONTAINER
  const container = document.getElementById('catcheck-root');

  if (container) {
    container.innerHTML = '';
  }

  // RESETA A FLAG
  window.catcheckInitialized = false;

  // Esconde páginas
  document.querySelectorAll('.page').forEach(page => {
    page.hidden = true;
    page.classList.remove('active');
  });

  // Mostra busca
  const buscaPage = document.getElementById('page-busca');

  if (buscaPage) {
    buscaPage.hidden = false;
    buscaPage.classList.add('active');
  }

  // Topbar
  const tbIcon = document.getElementById('tb-icon');
  const tbTitle = document.getElementById('tb-title');
  const tbHint = document.getElementById('tb-hint');

  if (tbIcon) {
    const icon = tbIcon.querySelector('i');
    if (icon) icon.className = 'ti ti-search';
  }

  if (tbTitle) tbTitle.textContent = 'Busca em PDF';

  if (tbHint) {
    tbHint.textContent = 'Carregue um PDF e insira os códigos';
  }

  // Navegação
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.remove('active');
  });

  const navBusca = document.getElementById('nav-busca');

  if (navBusca) {
    navBusca.classList.add('active');
  }
}

/**
 * Renderiza o CatCheck dentro do container
 */


function renderCatCheckInContainer() {
  const container = document.getElementById('catcheck-root');

  if (!container) return;

  container.innerHTML = getCatCheckHTML();

  setTimeout(() => {
  if (window.App?.init) {
    window.App.init();
  }
}, 100);
}

/**
 * Retorna o HTML e CSS completo da ferramenta CatCheck
 */
function getCatCheckHTML() {
  return `
  

<div class="catcheck-app">

  <!-- TOPBAR -->

 

  <!-- BODY -->
  <div class="catcheck-body">

    <!-- SIDEBAR -->
    <aside class="catcheck-sidebar">

      <div class="catcheck-section-head">
        Localização do Produto
      </div>

      <!-- SEÇÃO -->
      <div class="catcheck-box">

        <label class="catcheck-label">
          Seção
        </label>

        <select
          class="catcheck-select"
          id="sel-secao"
          onchange="App.onSecaoChange()"
        >

          <option value="">
            — Selecione —
          </option>
          <option>ACESSÓRIOS/FERRAMENTAS</option>
        <option>ALTERNADOR</option>
        <option>BUZINAS</option>
        <option>CABOS, FIOS E ESPAGUETES</option>
        <option>CHAVE DE IGNIÇÃO E TRAVA</option>
        <option>CHAVE DE LUZ, SETA, LIMPADOR</option>
        <option>COMPONENTES ELÉTRICOS</option>
        <option>CONSUMO</option>
        <option>DISTRIBUIDOR</option>
        <option>ENGATES E REBOQUES</option>
        <option>FARÓIS</option>
        <option>FILTROS</option>
        <option>GERADOR</option>
        <option>IMOBILIZADO</option>
        <option>INJEÇÃO ELETRÔNICA</option>
        <option>INSTRUMENTO DE PAINEL</option>
        <option>INTERRUPTORES DE ACIONAMENTO</option>
        <option>INTERRUPTORES, SENSORES E VÁLVULAS</option>
        <option>LÂMPADAS</option>
        <option>LENTES E LANTERNAS</option>
        <option>MECÂNICA</option>
        <option>MOTOR DE PARTIDA</option>
        <option>MOTORES E RESISTÊNCIAS</option>
        <option>PADRÃO</option>
        <option>QUÍMICA</option>
        <option>RELÉS E MÓDULOS ELETRÔNICOS</option>
        <option>SISTEMA DE IGNIÇÃO</option>
        <option>SOQUETES/CONECTORES</option>
        <option>TERMINAIS E LUVAS</option>

        </select>

      </div>

      <!-- LINHA -->
      <div class="catcheck-box">

        <label class="catcheck-label">
          Linha
        </label>

        <select
          class="catcheck-select"
          id="sel-linha"
          onchange="App.onLinhaChange()"
        >

          <option value="">
            — Selecione —
          </option>

        </select>

      </div>

      <!-- SUBLINHA -->
      <div class="catcheck-box">

        <label class="catcheck-label">
          Sub-linha
        </label>

        <select
          class="catcheck-select"
          id="sel-sublinha"
        >

          <option value="">
            Todas
          </option>

        </select>

      </div>

      <!-- ADD LINHA -->
      <div class="catcheck-box">

        <label class="catcheck-label">
          Nova Linha
        </label>

        <div class="catcheck-add-row">

          <input
            id="new-line-inp"
            class="catcheck-input"
            placeholder="Nome da linha..."
          >

          <button
            class="catcheck-add-btn"
            onclick="App.addLine()"
          >
            +
          </button>

        </div>

      </div>

      <!-- LISTA -->
      <div class="catcheck-box">

        <label class="catcheck-label">
          Linhas
        </label>

        <div id="lines-list"></div>

      </div>

     

      <!-- STATS -->
      <div
        class="catcheck-box"
        id="sb-stats"
        style="display:none"
      >

        <label class="catcheck-label">
          Estatísticas
        </label>

        <div style="font-size:13px;color:black;line-height:2">

          ✅ OK:
          <span id="sb-ok">0</span>

          <br>

          ❌ ERRO:
          <span id="sb-err">0</span>

          <br>

           ⚠ AVISO:
          <span id="sb-warn">0</span>

        </div>

      </div>

      

    </aside>

    <!-- MAIN -->
    <main class="catcheck-main">

      <!-- TOOLBAR -->
      <div
        class="catcheck-toolbar"
        id="toolbar"
      >

        <span
          class="catcheck-toolbar-info"
          id="tb-info"
        >
          Nenhum PDF
        </span>

        <div class="catcheck-toolbar-actions">

          <button
            class="catcheck-btn"
            onclick="App.exportCSV()"
          >
            CSV
          </button>

          <button
            class="catcheck-btn"
            onclick="App.exportXLSX()"
          >
            Excel
          </button>

          <button
            class="catcheck-btn catcheck-btn-primary"
            onclick="App.trocarPDF()"
          >
            Trocar PDF
          </button>

        </div>

      </div>





      <!-- LISTA MANUAL -->
<div class="catcheck-manual-box">

  <h3 class="catcheck-manual-title">
    Lista Manual
  </h3>

  <p class="catcheck-manual-sub">
    Cole no formato: código | descrição
  </p>

  <textarea
  id="manual-list"
  class="catcheck-textarea"
  placeholder=""
></textarea>

<button
  class="catcheck-search-btn"
  onclick="App.verificarListaManualNoPDF()"
>
  Verificar Lista no Catálogo
</button>

 

</div>





      <!-- CONTENT -->
      <div class="catcheck-content">

        <!-- UPLOAD -->
        <div id="upload-zone">

          <div
            class="catcheck-dropzone"
            id="drop-area"
            ondragover="App.onDragOver(event)"
            ondragleave="App.onDragLeave(event)"
            ondrop="App.onDrop(event)"
          >

            <input
              type="file"
              id="pdf-input"
              accept="application/pdf"
              hidden
              onchange="App.loadPDF(event)"
            >

            <div onclick="document.getElementById('pdf-input').click()">

              <div class="catcheck-drop-icon">
                📋
              </div>

              <div class="catcheck-drop-title">
                Carregar PDF
              </div>

              <div class="catcheck-drop-sub">
                Arraste o PDF aqui
              </div>

              <div class="catcheck-drop-hint">
                Selecionar Arquivo
              </div>

            </div>

          </div>

        </div>

        <!-- PROGRESS -->
        <div
          id="progress-wrap"
          style="display:none"
        >

          <h3 id="progress-title">
            Lendo PDF...
          </h3>

          <div style="height:10px;background:#ddd;border-radius:999px">

            <div
              id="progress-bar"
              style="height:100%;width:0%;background:#2563eb;border-radius:999px"
            ></div>

          </div>

          <div id="progress-label">
            0%
          </div>

        </div>

        <!-- EMPTY -->
        <div id="empty-state">

          <div class="catcheck-drop-icon">
            🔎
          </div>

          <p>
            Nenhuma busca realizada.
          </p>

        </div>

        <!-- RESULTS -->
        <div
          id="results-content"
          style="display:none"
        >

          <h2 id="results-title"></h2>
          <p id="results-sub"></p>

          <!-- STATS -->
          <div class="catcheck-stats">

            <div class="catcheck-stat">
              <div class="catcheck-stat-number ok" id="stat-ok">0</div>
              <div class="catcheck-stat-label">Corretos</div>
            </div>

            <div class="catcheck-stat">
              <div class="catcheck-stat-number err" id="stat-err">0</div>
              <div class="catcheck-stat-label">Incorretos</div>
            </div>

            <div class="catcheck-stat">
              <div class="catcheck-stat-number warn" id="stat-warn">0</div>
             <div class="catcheck-stat-label">Não Encontrado</div>
            </div>

            <div class="catcheck-stat">
              <div class="catcheck-stat-number" id="stat-total">0</div>
              <div class="catcheck-stat-label">Total</div>
            </div>

          </div>

          <!-- FILTROS -->
          <div class="catcheck-filters">

            <input
              id="filter-q"
              class="catcheck-filter-input"
              placeholder="Filtrar..."
              oninput="App.renderTable()"
            >

            <select
              id="filter-status"
              class="catcheck-filter-select"
              onchange="App.renderTable()"
            >

              <option value="all">
                Todos
              </option>

              <option value="ok">
                OK
              </option>

              <option value="err">
                Erro
              </option>

              <option value="warn">
                Aviso
              </option>

            </select>

          </div>

          

          <div id="count-label"></div>

          <!-- TABLE -->
          <div class="catcheck-table-wrap">

            <table class="catcheck-table">

              <thead>

                

                <tr>

               

                  <th>Código</th>
                  <th>Descrição</th>
                   <th>Linha Detectada</th>
                 
                  <th>Página</th>
                  <th>PDF</th>
                  <th>Status</th>

                </tr>

              </thead>

              <tbody id="results-tbody"></tbody>

            </table>

          </div>

        </div>

      </div>

    </main>

  </div>

</div>

<!-- SCRIPT -->

<script>
pdfjsLib.GlobalWorkerOptions.workerSrc = ...
</script>
  `;
}



  

// Inicializa quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', function() {
  // Garante que o botão do menu tenha o evento correto
  const catcheckNavBtn = document.querySelector('#nav-catcheck');
  if (catcheckNavBtn) {
    catcheckNavBtn.setAttribute('onclick', 'openCatCheck()');
  }
});


'use strict';
 
/* ══════════════════════════════════════════════
   ESTADO + CONSTANTS
══════════════════════════════════════════════ */
const LS_LINES  = 'catcheck2_lines';   // {secao: [linhas]}

 
window.App = (() => {
 
  let state = {
    pdfDoc:    null,      // pdfjsLib document
    pdfName:   '',
    pdfPages:  0,
    pdfText:   [],        // [{page, text, lines: string[]}] — extraído uma vez
    parsed:    false,
    secao:     '',
    linha:     '',
    results:   [],     // [{code,desc,pos,page,status,_id}]
    linesBySecao: {},     // {secao: [{name,sublinha:[]}]}

    modalCb:   null,
  };
 
  /* ── persist ── */
  function saveLS() {
    localStorage.setItem(LS_LINES, JSON.stringify(state.linesBySecao));
  
  }
  function loadLS() {
    try { state.linesBySecao = JSON.parse(localStorage.getItem(LS_LINES)) || {}; } catch(e) { state.linesBySecao = {}; }
    
  }
 
  /* ── uid ── */
  function uid() { return Math.random().toString(36).slice(2); }
 
  /* ── esc HTML ── */
  function esc(s) {
    return String(s||'')
      .replace(/&/g,'&amp;').replace(/</g,'&lt;')
      .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
 
  /* ══ SIDEBAR: Seção/Linha ══ */
 
  function onSecaoChange() {
    state.secao = document.getElementById('sel-secao').value;
    state.linha = '';
    renderLinhasSelect();
    renderLinesList();
    updateSearchBtn();
   
  }
 
  function onLinhaChange() {
    state.linha = document.getElementById('sel-linha').value;
    updateSearchBtn();
   
    // popular sub-linhas se existir
    renderSublinhas();
  }
 
  function renderLinhasSelect() {
    const sel = document.getElementById('sel-linha');
    const linhas = (state.linesBySecao[state.secao] || []);
    sel.innerHTML = '<option value="">— Selecione a Linha —</option>'
      + linhas.map(l => `<option value="${esc(l.name)}">${esc(l.name)}</option>`).join('');
    sel.value = '';
    state.linha = '';
    document.getElementById('sel-sublinha').innerHTML = '<option value="">Todos</option>';
  }
 
  function renderSublinhas() {
    const linhas = (state.linesBySecao[state.secao] || []);
    const obj = linhas.find(l => l.name === state.linha);
    const sub = obj?.sublinha || [];
    const sel = document.getElementById('sel-sublinha');
    sel.innerHTML = '<option value="">Todos</option>'
      + sub.map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join('');
  }
 
  function renderLinesList() {
    const list = document.getElementById('lines-list');
    const linhas = state.linesBySecao[state.secao] || [];
    if (!linhas.length) {
      list.innerHTML = '<div style="font-size:11px;color:#475569;padding:4px 0">Nenhuma linha cadastrada.</div>';
      return;
    }
    list.innerHTML = linhas.map((l,i) => `
      <div class="line-chip ${l.name===state.linha?'active':''}" onclick="App.selectLinha('${esc(l.name)}')">
        <span>${esc(l.name)}</span>
        <span class="line-chip-remove" onclick="event.stopPropagation();App.removeLinha(${i})" title="Remover">×</span>
      </div>
    `).join('');
  }
 
  function selectLinha(name) {
    document.getElementById('sel-linha').value = name;
    state.linha = name;
    updateSearchBtn();
   
    renderLinesList();
    renderSublinhas();
  }
 
  function addLine() {
    if (!state.secao) { alert('Selecione uma seção primeiro.'); return; }
    const inp = document.getElementById('new-line-inp');
    const v = inp.value.trim();
    if (!v) return;
    if (!state.linesBySecao[state.secao]) state.linesBySecao[state.secao] = [];
    if (state.linesBySecao[state.secao].find(l => l.name === v)) { inp.value=''; return; }
    state.linesBySecao[state.secao].push({ name: v, sublinha: [] });
    saveLS();
    renderLinhasSelect();
    renderLinesList();
    inp.value = '';
  }
 
  function removeLinha(idx) {
    if (!state.secao) return;
    state.linesBySecao[state.secao].splice(idx, 1);
    saveLS();
    renderLinhasSelect();
    renderLinesList();
  }
 
  function updateSearchBtn() {
  return;
}
 
 
 
  /* ══ PDF LOADING ══ */
 
  function onDragOver(ev) {
    ev.preventDefault();
    document.getElementById('drop-area').classList.add('drag-over');
  }
  function onDragLeave(ev) {
    document.getElementById('drop-area').classList.remove('drag-over');
  }
  function onDrop(ev) {
    ev.preventDefault();
    document.getElementById('drop-area').classList.remove('drag-over');
    const f = ev.dataTransfer.files[0];
    if (f && f.type === 'application/pdf') processFile(f);
    else alert('Por favor, envie um arquivo PDF.');
  }
  function loadPDF(ev) {
    const f = ev.target.files[0];
    if (f) processFile(f);
    ev.target.value = '';
  }
 
  async function processFile(file) {
    state.pdfName = file.name;
    state.pdfText = [];
    state.results = [];
    state.parsed  = false;
 
    // Mostrar progress
    document.getElementById('upload-zone').style.display    = 'none';
    document.getElementById('results-content').style.display   = 'none';
    document.getElementById('toolbar').classList.remove('visible');
    const pw = document.getElementById('progress-wrap');
    pw.classList.add('visible');
    document.getElementById('progress-title').textContent = 'Lendo PDF...';
    document.getElementById('progress-bar').style.width = '0%';
 
    try {
      const ab  = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: ab }).promise;
      state.pdfDoc  = pdf;
      state.pdfPages = pdf.numPages;
 
     const pillPdf = document.getElementById('pill-pdf');

    if (pillPdf) {
      pillPdf.textContent =
      `📄 ${file.name} (${pdf.numPages} pág.)`;
    }
 
      // Extrair texto de todas as páginas
      for (let p = 1; p <= pdf.numPages; p++) {
        const pct = Math.round((p / pdf.numPages) * 100);
        document.getElementById('progress-bar').style.width = pct + '%';
        document.getElementById('progress-label').textContent = `${p} / ${pdf.numPages} páginas`;
 
        const page    = await pdf.getPage(p);
        const content = await page.getTextContent();
 
        // Agrupar itens por posição Y (linha visual)
       const items = content.items.map(i => ({
        x: Math.round(i.transform[4]),
        y: Math.round(i.transform[5]),
        w: Math.round(i.width || 0),
        text: i.str,
        h: Math.round(Math.abs(i.transform[3])),
        })).filter(i => i.text.trim());
 
        // Agrupar por Y próximo (±4px = mesma linha visual)
        const groups = [];
        items.forEach(item => {
          const g = groups.find(g => Math.abs(g.y - item.y) <= 4);
          if (g) { g.parts.push(item); g.y = (g.y + item.y) / 2; }
          else groups.push({ y: item.y, parts: [item], maxH: item.h });
        });
        groups.forEach(g => {
          g.parts.sort((a,b) => a.x - b.x);
          g.text = g.parts.map(p => p.text).join(' ').trim();
          g.maxH = Math.max(...g.parts.map(p => p.h));
        });
        groups.sort((a,b) => b.y - a.y); // top → bottom
 
        state.pdfText.push({ page: p, groups });
      }
 
      state.parsed = true;

pw.classList.remove('visible');

document.getElementById('toolbar').classList.add('visible');

document.getElementById('tb-info').innerHTML =
  `<strong>${file.name}</strong> · ${pdf.numPages} páginas extraídas`;

document.getElementById('empty-state').style.display = '';

document.getElementById('results-content').style.display = 'none';

updateSearchBtn();
 
    } catch(err) {
      pw.classList.remove('visible');
      document.getElementById('upload-zone').style.display = '';
      alert('Erro ao ler o PDF: ' + err.message);
    }
  }
 
  function trocarPDF() {
    state.pdfDoc   = null;
    state.pdfText  = [];
    state.results  = [];
    state.parsed   = false;
    document.getElementById('upload-zone').style.display   = '';
    document.getElementById('results-content').style.display  = 'none';
    document.getElementById('toolbar').classList.remove('visible');
   const pillPdf = document.getElementById('pill-pdf');
const pillOk  = document.getElementById('pill-ok');
const pillErr = document.getElementById('pill-err');

if (pillPdf) {
  pillPdf.textContent = 'Nenhum PDF';
}

if (pillOk) {
  pillOk.style.display = 'none';
}

if (pillErr) {
  pillErr.style.display = 'none';
}
    document.getElementById('sb-stats').style.display = 'none';
    updateSearchBtn();
  }
 


function verificarListaManualNoPDF() {

  const textarea = document.getElementById('manual-list');
  const texto = textarea?.value.trim();

  if (!texto) {
    alert('Cole a lista manual de códigos.');
    return;
  }

  if (!state.pdfDoc || !state.parsed) {
    alert('Carregue um PDF primeiro.');
    return;
  }

  if (!state.secao || !state.linha) {
    alert('Selecione a linha onde os itens devem estar.');
    return;
  }

  const codigosManuais = texto
    .split(/\r?\n/)
    .map(l => l.trim())
    .filter(Boolean)
    .map(l => {

      const partes = l.split('|').map(p => p.trim());

      return {
        code: partes[0].toUpperCase(),
        desc: partes[1] || ''
      };

    });

  const linhaSelecionada = normalizeStr(state.linha);

  state.results = codigosManuais.map(item => {

    let encontradoNaLinha = null;
    let encontradoEmOutraLinha = null;

   state.pdfText.forEach(({ page, groups }) => {

  const codigoNorm = normalizeStr(item.code);

    groups.forEach((g, idx) => {

      const temCodigo =
        codigoExatoNoTexto(
          g.text,
          item.code
        );

        if (!temCodigo) return;

        // contexto próximo do código
        const contexto = groups
          .slice(Math.max(0, idx - 4), idx + 4)
          .map(x => normalizeStr(x.text))
          .join(' ');

        const temLinha =
        contexto.includes(
        normalizeStr(state.linha)
      );

        if (temLinha && !encontradoNaLinha) {

          encontradoNaLinha = {
            page,
            pos: state.linha
          };

        }

        if (!temLinha && !encontradoEmOutraLinha) {

          encontradoEmOutraLinha = {
            page,
            pos: 'Outra linha'
          };

        }

      });

    });

    if (encontradoNaLinha) {

      return {
       _id: uid(),
        code: item.code,
        desc: item.desc,
        pos: encontradoNaLinha.pos,
        page: encontradoNaLinha.page,
        status: 'ok'
      };

    }

    if (encontradoEmOutraLinha) {

      return {
        _id: uid(),
        code: item.code,
        desc: item.desc,
        pos: encontradoEmOutraLinha.pos,
        page: encontradoEmOutraLinha.page,
        status: 'err'
      };

    }

    return {
       _id: uid(),
        code: item.code,
        desc: item.desc,
        pos: 'Não encontrado',
        page: '-',
        status: 'warn'
    };

  });

 

  renderResults();
}



















  /* ══ BUSCA NO PDF ══ */
 
    function buscarNoPDF() {
    if (!state.pdfDoc || !state.secao || !state.linha) return;
    state.results = [];
   

    const linhaQuery = normalizeStr(state.linha);
    const found = [];
 
    // Percorrer todas as páginas
    state.pdfText.forEach(({ page, groups }) => {
 
      // Procurar onde a linha aparece como título (texto grande/destaque)
      let linhaPage = false;
      groups.forEach(g => {
        if (normalizeStr(g.text).includes(linhaQuery)) {
          linhaPage = true;
        }
      });
 
      // Se a linha não aparece como título EXATO mas pode estar parcial — tentamos relevância
      // Capturar todos os grupos da página e extrair produtos
      if (linhaPage) {
        const prods = extractProducts(groups, page);
        found.push(...prods);
      }
    });
 
    if (!found.length) {
      // Tentar busca mais ampla (qualquer página com pelo menos 1 palavra)
      const words = linhaQuery.split(/\s+/).filter(w => w.length > 3);
      if (words.length) {
        state.pdfText.forEach(({ page, groups }) => {
          const pageText = groups.map(g => normalizeStr(g.text)).join(' ');
          const hits = words.filter(w => pageText.includes(w));
          if (hits.length >= Math.ceil(words.length * 0.6)) {
            const prods = extractProducts(groups, page);
            found.push(...prods.map(p => ({ ...p, _partial: true })));
          }
        });
      }
    }
 
    // Deduplicar por código
    const seen = new Set();
    state.results = found.filter(p => {
      if (seen.has(p.code)) return false;
      seen.add(p.code);
      return true;
    });
 
  
    renderResults();
  }
 
  /* ── Extrai produtos de uma página ── */
  function extractProducts(groups, page) {
    const products = [];
    // Detectar posição (P.BCL, PRINCIPAL, etc.) — texto pequeno que repete
    // Detectar código: padrão alfanumérico ≥ 5 chars (PL70060122, 30070, etc.)
    const codeRe = /^[A-Z]{1,4}\d{4,}$|^\d{5,}$|^[A-Z0-9]{6,}$/i;
 
    for (let i = 0; i < groups.length; i++) {
      const g = groups[i];
      const txt = g.text.trim();
 
      // Código de produto?
      if (codeRe.test(txt.replace(/\s/g,''))) {
        const code = txt.replace(/\s/g,'').toUpperCase();
        // Descrição: próximas linhas não-código
        let desc = '';
        let pos  = '';
        for (let j = i + 1; j < Math.min(i + 6, groups.length); j++) {
          const t = groups[j].text.trim();
          if (!t) continue;
          if (codeRe.test(t.replace(/\s/g,''))) break; // novo código
          // Posição: costuma ser maiúsculas curtas como P.BCL PRINCIPAL
          if (/^[A-Z]{1,2}\.[A-Z]+/i.test(t) || /PRINCIPAL|LATERAL|TRASEIRO|DIANTEIRO|AUXILIAR|FAROL|PLACA/i.test(t)) {
            pos = pos || t;
          } else if (!desc) {
            desc = t;
          }
        }
        if (code.length >= 4) {
          products.push({ code, desc, pos, page, _id: uid() });
        }
      }
    }
    return products;
  }
 
  /* ── normaliza string para busca ── */
  function normalizeStr(s) {
    return (s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  }
 

function escapeRegExp(str) {

  return String(str)
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

}

function codigoExatoNoTexto(texto, codigoDigitado) {

  const codigo =
    String(codigoDigitado)
      .trim();

  if (!codigo) {
    return false;
  }

  const codigoRegex =
    escapeRegExp(codigo)
      .replace(/\s+/g, '\\s+');

  const regex = new RegExp(
    `(^|[^A-Za-z0-9.])${codigoRegex}([^A-Za-z0-9.]|$)`,
    'i'
  );

  return regex.test(String(texto));

}



function encontrarPartesExatasDoCodigo(group, codigoDigitado) {

  const codigoLimpo = String(codigoDigitado).trim();

  if (!codigoLimpo) return null;

  const alvo = codigoLimpo.replace(/\s+/g, '');

  const parts = group.parts || [];

  for (let inicio = 0; inicio < parts.length; inicio++) {

    let textoMontado = '';
    let selecionadas = [];

    for (let fim = inicio; fim < parts.length; fim++) {

      textoMontado += String(parts[fim].text || '').replace(/\s+/g, '');

      selecionadas.push(parts[fim]);

      if (textoMontado === alvo) {
        return selecionadas;
      }

      if (textoMontado.length > alvo.length) {
        break;
      }

    }

  }

  return null;
}





















  
 
  /* ══ RENDER RESULTADOS ══ */
 
  function renderResults() {
    const content = document.getElementById('results-content');
    const empty   = document.getElementById('empty-state');
 
    if (!state.results.length) {
      content.style.display = 'none';
      empty.style.display = '';
      empty.innerHTML = `<div class="ei">🔎</div><p>Nenhum produto encontrado para a linha <strong>${esc(state.linha)}</strong> no PDF.<br><br>Verifique se o nome da linha está correto conforme aparece no catálogo.</p>`;
      return;
    }
 
    empty.style.display  = 'none';
    content.style.display = '';
 
    // Título
    document.getElementById('results-title').textContent =
      `${state.secao} › ${state.linha}`;
    document.getElementById('results-sub').textContent =
      `${state.results.length} produto(s) encontrado(s) no PDF`;
 
    renderTable();
    updateStats();
   
  }
 
  function renderTable() {
  const q  = (document.getElementById('filter-q')?.value || '').toLowerCase();
  const fs = document.getElementById('filter-status')?.value || 'all';

  let rows = state.results;

  if (fs !== 'all') {
    rows = rows.filter(r => r.status === fs);
  }

  if (q) {
    rows = rows.filter(r =>
      r.code.toLowerCase().includes(q) ||
      r.desc.toLowerCase().includes(q) ||
      (r.pos || '').toLowerCase().includes(q)
    );
  }

  const tbody = document.getElementById('results-tbody');

  tbody.innerHTML = rows.map(r => {
  

   const badge = r.status === 'ok'
  ? `<span class="badge badge-ok">✅ Correto</span>`
  : r.status === 'err'
  ? `<span class="badge badge-err">❌ Incorreto</span>`
  : `<span class="badge badge-warn">⚠ Não encontrado</span>`;

    const posAtualHTML = r.corrigido
      ? `
        <span style="color:#f87171;text-decoration:line-through">
          ${esc(r.posOriginal || 'não informado')}
        </span>
        <br>
        <strong style="color:#4ade80">
          ${esc(r.pos)}
        </strong>
      `
      : esc(r.pos) || '<span style="color:var(--text3)">não detectada</span>';

    return `
      <tr class="${r.status === 'err' ? 'row-err' : ''}">

       

        <td class="td-code">
          ${esc(r.code)}
        </td>

        <td class="td-desc">
          ${esc(r.desc) || '<span style="color:var(--text3)">—</span>'}
        </td>

        

        <td class="td-pos">
          ${esc(r.pos) || '—'}
        </td>

        <td class="td-page">
          ${esc(r.page)}
        </td>



        <td>
          <button
            class="catcheck-btn"
            onclick="App.verNoPDF('${esc(r.code)}', ${Number(r.page) || 0})"
          >
            Ver
          </button>
        </td>

        <td>
          ${badge}
        </td>

      </tr>
    `;
  }).join('');

  document.getElementById('count-label').textContent =
    `Exibindo ${rows.length} de ${state.results.length} produto(s)`;
}


 
  function updateStats() {
    const ok   = state.results.filter(r=>r.status==='ok').length;
    const err  = state.results.filter(r=>r.status==='err').length;
    const warn = state.results.filter(r=>r.status==='warn').length;
    const total = state.results.length;
    document.getElementById('stat-ok').textContent    = ok;
    document.getElementById('stat-err').textContent   = err;
    document.getElementById('stat-warn').textContent  = warn;
    document.getElementById('stat-total').textContent = total;
    // sidebar
    document.getElementById('sb-ok').textContent   = ok;
    document.getElementById('sb-err').textContent  = err;
    document.getElementById('sb-warn').textContent = warn;
    document.getElementById('sb-stats').style.display = '';
    // pills
   const pillOk  = document.getElementById('pill-ok');
    const pillErr = document.getElementById('pill-err');

    if (pillOk) {
      pillOk.textContent = `✅ ${ok} OK`;
      pillOk.style.display = '';
    }

    if (pillErr) {
      pillErr.textContent = `❌ ${err} Erro`;
      pillErr.style.display = '';
    }
      }
 
 
 
  /* ── Exports ── */
  function exportCSV() {
    if (!state.results.length) return;
    const rows = state.results;
    const header = 'Codigo;Descricao;Pos_Atual;Pagina;Status';
    const lines = rows.map(r =>
    [r.code, r.desc, r.pos, r.page, r.status]
        .map(v => `"${String(v||'').replace(/"/g,'""')}"`).join(';')
    );
    download(`catcheck-${state.linha||'resultado'}.csv`, 'text/csv;charset=utf-8',
      '\uFEFF' + header + '\n' + lines.join('\n'));
  }
 
  function exportXLSX() {
    if (!state.results.length) return;
    const data = [
      ['Codigo','Descricao','Pos_Atual','Pagina','Status'],
      ...state.results.map(r => [r.code,r.desc,r.pos,r.page,r.status])
    ];
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(data);
    XLSX.utils.book_append_sheet(wb, ws, 'CatCheck');
    XLSX.writeFile(wb, `catcheck-${state.linha||'resultado'}.xlsx`);
  }
 
  function exportErros() {
    const errs = state.results.filter(r => r.status === 'err');
    if (!errs.length) { alert('Nenhum erro para exportar.'); return; }
    const header = 'Codigo;Descricao;Pos_Atual;Pagina';
    const lines = errs.map(r =>
      [r.code, r.desc, r.pos, r.page]
        .map(v => `"${String(v||'').replace(/"/g,'""')}"`).join(';')
    );
    download('catcheck-erros.csv', 'text/csv;charset=utf-8', '\uFEFF' + header + '\n' + lines.join('\n'));
  }
 
  function download(name, mime, data) {
    const b = new Blob([data], { type: mime });
    const u = URL.createObjectURL(b);
    const a = document.createElement('a');
    a.href = u; a.download = name;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(u);
  }
 
  /* ── Modal ── */
  function closeModal() {

  const modal = document.getElementById('confirm-modal');

  if (modal) {
    modal.classList.remove('open');
  }

}
 
  /* ── INIT ── */
  function init() {
    loadLS();
    // sidebar estado inicial
    document.getElementById('empty-state').style.display = '';
    document.getElementById('results-content').style.display = 'none';
    document.getElementById('results-content').style.display = 'none';
    document.getElementById('toolbar').classList.remove('visible');
  }





  async function verNoPDF(code, pageNumber) {

  if (!state.pdfDoc || !pageNumber) {
    alert('PDF ou página inválida.');
    return;
  }

  const page = await state.pdfDoc.getPage(pageNumber);

  const scale = 1.7;

  const viewport = page.getViewport({
    scale
  });

  let modal = document.getElementById('catcheck-pdf-preview');

  if (!modal) {

    modal = document.createElement('div');

    modal.id = 'catcheck-pdf-preview';

    modal.innerHTML = `

      <div class="catcheck-pdf-modal">

        <button
          class="catcheck-pdf-close"
          onclick="document.getElementById('catcheck-pdf-preview').remove()"
        >
          Fechar
        </button>

        <div class="catcheck-pdf-wrap">

          <canvas id="catcheck-pdf-canvas"></canvas>

          <canvas id="catcheck-hl-canvas"></canvas>

        </div>

      </div>

    `;

    document.body.appendChild(modal);

    const style = document.createElement('style');

    style.innerHTML = `

      #catcheck-pdf-preview{
        position:fixed;
        inset:0;
        background:rgba(0,0,0,.82);
        z-index:999999;
        display:flex;
        align-items:center;
        justify-content:center;
      }

      .catcheck-pdf-modal{
        width:92vw;
        height:92vh;
        background:#0f172a;
        border-radius:20px;
        padding:20px;
        overflow:auto;
        position:relative;
      }

      .catcheck-pdf-close{
        position:sticky;
        top:0;
        z-index:50;
        float:right;
        border:0;
        border-radius:10px;
        background:#ef4444;
        color:#fff;
        padding:10px 16px;
        cursor:pointer;
      }

      .catcheck-pdf-wrap{
      overflow:auto;
        max-width:100%;   
        position:relative;
        width:max-content;
        margin:50px auto 0;
      }

      #catcheck-pdf-canvas,
      #catcheck-hl-canvas{
        display:block;
      }

      #catcheck-hl-canvas{
        position:absolute;
        inset:0;
        pointer-events:none;
      }

    `;

    document.head.appendChild(style);
  }

  const canvas = document.getElementById('catcheck-pdf-canvas');
  const hlCanvas = document.getElementById('catcheck-hl-canvas');

  const ctx = canvas.getContext('2d');
  const hl = hlCanvas.getContext('2d');

  canvas.width = viewport.width;
  canvas.height = viewport.height;

  hlCanvas.width = viewport.width;
  hlCanvas.height = viewport.height;

  await page.render({
    canvasContext: ctx,
    viewport
  }).promise;

  hl.clearRect(
    0,
    0,
    hlCanvas.width,
    hlCanvas.height
  );

  const pageData = state.pdfText.find(
    p => p.page === pageNumber
  );

  if (!pageData) {
    alert('Página não encontrada.');
    return;
  }

  
  const group = pageData.groups.find(g =>
  codigoExatoNoTexto(g.text, code)
);
  if (!group) {
    alert('Código não localizado visualmente.');
    return;
  }

 const partesCodigo =
  encontrarPartesExatasDoCodigo(group, code) || group.parts;

const xs = partesCodigo.map(p => p.x);
const ys = partesCodigo.map(p => p.y);

const ws = partesCodigo.map(
  p => p.x + (p.w || 40)
);

const hs = partesCodigo.map(
  p => p.h || 14
);

  const x1 = Math.min(...xs);
  const y1 = Math.min(...ys);

  const x2 = Math.max(...ws);

  const h = Math.max(...hs);

 const left =
  (x1 * scale) - 4;

const top =
  viewport.height - ((y1 + h) * scale) - 2;

const width =
  ((x2 - x1) * scale) + 8;

const height =
  (h * scale) + 4;

 hl.fillStyle = 'rgba(37, 99, 235, .18)';
 
hl.fillRect(
  left,
  top,
  width,
  height
);

 
}
 
 return {

  init,

  onSecaoChange,
  onLinhaChange,

  addLine,
  removeLinha,
  selectLinha,

 

  onDragOver,
  onDragLeave,
  onDrop,
  loadPDF,

  buscarNoPDF,
  verificarListaManualNoPDF,

  verNoPDF,

  renderTable,
  


 

  exportCSV,
  exportXLSX,
  exportErros,

  trocarPDF,
  closeModal,
};
})();
 
