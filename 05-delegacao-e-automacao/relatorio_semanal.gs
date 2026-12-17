// Deixe DATA_TESTE vazia no uso normal. Para testar, use por exemplo '2026-06-01'.
const DATA_TESTE = '';
const FUSO = 'America/Sao_Paulo';

function enviarRelatorio() {
  const planilha = SpreadsheetApp.getActive();
  const fusoPlanilha = planilha.getSpreadsheetTimeZone();
  const linhas = planilha.getSheetByName('Controle').getDataRange().getValues().slice(1);
  const iso = (d, f) => Utilities.formatDate(d, f, 'yyyy-MM-dd');
  const somar = (s, n) => {
    const d = new Date(s + 'T12:00:00Z');
    d.setUTCDate(d.getUTCDate() + n);
    return iso(d, 'UTC');
  };
  const br = s => s.split('-').reverse().join('/');

  const hoje = DATA_TESTE || iso(new Date(), FUSO);
  const segunda = somar(hoje, -((new Date(hoje + 'T12:00:00Z').getUTCDay() + 6) % 7));

  const pendentes = linhas
    .filter(l => l[0] instanceof Date && l[5] === 'Pendente')
    .map(l => ({ data: iso(l[0], fusoPlanilha), texto: l[2] + ' | ' + l[3] + ' | ' + l[4] }))
    .sort((a, b) => a.data.localeCompare(b.data));

  const bloco = (titulo, inicio, fim) => {
    const itens = pendentes.filter(p => p.data >= inicio && p.data < fim);
    return titulo + ' (' + itens.length + ')\n' + (itens.length
      ? itens.map(p => '- Avaliação ' + br(p.data) + ', prazo ' + br(somar(p.data, -7)) + ': ' + p.texto).join('\n')
      : 'Nada pendente.');
  };

  const corpo = [
    bloco('ATRASADAS DE SEMANAS ANTERIORES', '0000', segunda),
    bloco('PENDENTES DESTA SEMANA (prazo já vencido)', segunda, somar(segunda, 7)),
    bloco('PRAZOS QUE VENCEM NESTA SEMANA (avaliações da próxima)', somar(segunda, 7), somar(segunda, 14))
  ].join('\n\n');

  MailApp.sendEmail(Session.getEffectiveUser().getEmail(),
    'Avaliações pendentes: semana de ' + br(segunda), corpo);
}

// Execute uma única vez para agendar o envio.
function agendar() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'enviarRelatorio')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('enviarRelatorio').timeBased()
    .onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(7).nearMinute(30)
    .inTimezone(FUSO).create();
}

// Roda sozinha sempre que alguém edita a planilha (não precisa agendar).
// Coluna G (Recebido em) preenchida -> Status vira "Recebido".
// Coluna F (Status) = "Recebido" sem data -> preenche a data de hoje na coluna G.
function onEdit(e) {
  if (!e || !e.range) return;
  const aba = e.range.getSheet();
  if (aba.getName() !== 'Controle') return;
  const inicio = Math.max(e.range.getRow(), 2);
  const fim = e.range.getLastRow();
  const col = e.range.getColumn();
  const ultima = e.range.getLastColumn();
  for (let linha = inicio; linha <= fim; linha++) {
    const status = aba.getRange(linha, 6);
    const recebido = aba.getRange(linha, 7);
    if (col <= 7 && ultima >= 7) {
      if (recebido.getValue() !== '') status.setValue('Recebido');
      else if (status.getValue() === 'Recebido') status.setValue('Pendente');
    } else if (col <= 6 && ultima >= 6) {
      if (status.getValue() === 'Recebido' && recebido.getValue() === '') {
        recebido.setValue(new Date()).setNumberFormat('dd/mm/yyyy');
      }
    }
  }
}
