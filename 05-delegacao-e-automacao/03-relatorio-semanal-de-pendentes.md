# Automação: Relatório Semanal de Avaliações Pendentes

Uma rotina por **horário** (gatilho da referência anterior): toda segunda-feira, por volta das 7h30, a pessoa recebe por e-mail o que ainda está pendente.

## O que ela faz

O script [`relatorio_semanal.gs`](relatorio_semanal.gs) lê a aba **Controle** de uma planilha (veja o formato em [`controle_exemplo.csv`](controle_exemplo.csv), com dados fictícios) e envia um e-mail com três blocos:

1. **Atrasadas** de semanas anteriores.
2. **Pendentes desta semana**, com o prazo de entrega já vencido.
3. **Prazos que vencem nesta semana**, referentes às avaliações da semana seguinte.

Regra: cada avaliação tem prazo de entrega de 7 dias antes da data dela. A pessoa marca na planilha o que já foi recebido (Status = Recebido).

## Como ativar

1. Envie a planilha para o Google Drive e abra com Planilhas Google.
2. Em **Extensões**, escolha **Apps Script** e cole o conteúdo de `relatorio_semanal.gs`.
3. Execute a função `agendar` uma vez e autorize o acesso.
4. Para testar, coloque uma data em `DATA_TESTE` (por exemplo `'2026-06-01'`), execute `enviarRelatorio` e depois deixe o campo vazio.

## Supervisão

A IA prepara, a pessoa decide. O script só lê a planilha e envia o e-mail para o dono da conta. Ele não altera nada, não escreve para ninguém e não muda compromissos.

## Limites

- O horário é aproximado, com margem de cerca de 15 minutos.
- Este script foi escrito e a sintaxe foi validada, mas ainda precisa de teste real na conta de quem for usar.
