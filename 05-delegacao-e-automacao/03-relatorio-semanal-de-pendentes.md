# Automação: Relatório Semanal de Avaliações Pendentes

Uma rotina por **horário** (gatilho da referência anterior): toda segunda-feira, por volta das 7h30, a pessoa recebe por e-mail o que ainda está pendente.

## O que ela faz

O script [`relatorio_semanal.gs`](relatorio_semanal.gs) lê a aba **Controle** de uma planilha (veja o formato em [`controle_exemplo.csv`](controle_exemplo.csv), com dados fictícios) e envia um e-mail com três blocos:

1. **Atrasadas** de semanas anteriores.
2. **Pendentes desta semana**, com o prazo de entrega já vencido.
3. **Prazos que vencem nesta semana**, referentes às avaliações da semana seguinte.

Regra: cada avaliação tem prazo de entrega de 7 dias antes da data dela. A pessoa marca na planilha o que já foi recebido (Status = Recebido).

## O que a planilha registra

| Coluna | Para que serve |
|---|---|
| Status | Pendente, Recebido ou Não se aplica |
| Recebido em | Data em que a avaliação chegou |
| Situação | Calculada: No prazo, Em atraso, Recebido no prazo ou Recebido com atraso |
| Observações | Anotações livres |

Preenchimento automático (função `onEdit` do script): ao escrever a data em **Recebido em**, o Status vira "Recebido". Ao escolher "Recebido" sem data, a data de hoje é preenchida. Isso só funciona no Google Planilhas, com o script colado. A ordem das colunas A, C, D, E e F não deve mudar, porque o script depende delas.

## Como ativar

1. Envie a planilha para o Google Drive e abra com Planilhas Google.
2. Em **Extensões**, escolha **Apps Script** e cole o conteúdo de `relatorio_semanal.gs`.
3. Execute a função `agendar` uma vez e autorize o acesso.
4. Para testar, coloque uma data em `DATA_TESTE` (por exemplo `'2026-06-01'`), execute `enviarRelatorio` e depois deixe o campo vazio.

## Supervisão

A IA prepara, a pessoa decide. O envio semanal só lê a planilha e manda o e-mail para o dono da conta. Ele não escreve para ninguém e não muda compromissos. A única alteração que o script faz na planilha é o preenchimento automático de Status e data descrito acima, quando a própria pessoa edita uma linha.

## Limites

- O horário é aproximado, com margem de cerca de 15 minutos.
- O script teve a sintaxe validada e a lógica do preenchimento automático simulada, mas o envio de e-mail ainda precisa de teste real na conta de quem for usar.
