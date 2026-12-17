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
