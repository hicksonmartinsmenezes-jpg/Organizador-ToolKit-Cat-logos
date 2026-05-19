/**
 * ════════════════════════════════════════════════════
 * utils.js — Funções utilitárias puras
 *
 * "Puras" significa: recebem entradas, retornam saídas,
 * sem modificar variáveis externas ou o DOM.
 * São as mais fáceis de testar e de reutilizar.
 * ════════════════════════════════════════════════════
 */

/**
 * Converte o texto bruto do textarea em um array de
 * códigos únicos, eliminando duplicatas e espaços.
 *
 * Aceita separadores: nova linha, vírgula, ponto e vírgula,
 * e espaços simples.
 *
 * Exemplo:
 *   "ABC-001, XYZ\nPROD-001" → ["ABC-001", "XYZ", "PROD-001"]
 *
 * @param {string} raw - texto cru do textarea
 * @returns {string[]} - array de códigos sem duplicatas
 */
function parseCodes(raw) {

  return String(raw)
    .split(/\n|,|;/)
    .map(code => code.trim())
    .filter(Boolean)
    .filter((code, index, arr) =>
      arr.findIndex(c =>
        c.replace(/[\s\-_.]+/g, '').toLowerCase() ===
        code.replace(/[\s\-_.]+/g, '').toLowerCase()
      ) === index
    );

}
/**
 * Retorna a data/hora atual formatada em pt-BR.
 * Ex: "08/05/2026, 14:32"
 *
 * @returns {string}
 */
function nowFormatted() {
  return new Date().toLocaleString('pt-BR');
}

/**
 * Gera um ID único baseado em timestamp (milissegundos).
 * Suficiente para identificar catálogos e entradas
 * do histórico dentro de uma mesma sessão.
 *
 * @returns {number}
 */
function uid() {
  return Date.now();
}

/**
 * Faz download de conteúdo como arquivo CSV.
 *
 * Como funciona:
 *   1. Cria um Blob (arquivo em memória) com o texto
 *   2. Gera uma URL temporária para esse Blob
 *   3. Cria um link <a> invisível e clica nele
 *   4. Revoga a URL para liberar memória
 *
 * @param {string[]} lines - linhas do CSV
 * @param {string}   name  - nome do arquivo (sem extensão)
 */
function downloadCSV(lines, name = 'export') {
  const content = lines.join('\n');
  const blob    = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url     = URL.createObjectURL(blob);

  const link      = document.createElement('a');
  link.href       = url;
  link.download   = `${name}_${Date.now()}.csv`;
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Libera a memória da URL temporária
  URL.revokeObjectURL(url);
}

/**
 * Escapa caracteres especiais de HTML para evitar
 * injeção de código (XSS) quando inserimos dados do
 * usuário em innerHTML.
 *
 * Exemplo: "<script>" → "&lt;script&gt;"
 *
 * @param {string} str - string a escapar
 * @returns {string}
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;')
    .replace(/'/g,  '&#39;');
}