# Meu Kit de IA

Desafio de Projeto da [DIO](https://dio.me): monte o seu kit de IA para o dia a dia e delegue uma tarefa real, com você no comando.

O kit foi criado pelo Expert Bruno Lima com os prompts, templates, checklists e skills usados nas Aulas. Ele não é uma apostila: abra a pasta que resolve o seu problema, copie o modelo, adapte e use.

**Copie → adapte → teste → confira → melhore**

## Como Fazer o Desafio

Você não precisa instalar nada nem saber programar. Tudo acontece no navegador.

1. Clique em **Use this template**, depois em **Create a new repository**. Dê um nome simples, como `meu-kit-de-ia`, deixe **Public** e confirme.
2. Siga os passos abaixo com uma tarefa real da sua semana.
3. Preencha a seção [Minha Entrega](#minha-entrega) da sua cópia e entregue o link dela na DIO.

## Os Passos

1. **Escolha uma tarefa real.** Comece pelo trabalho que se repete na sua semana, como preparar uma reunião ou montar um relatório, e não pela ferramenta.
2. **Pegue um modelo.** Abra a pasta do kit que combina com a sua tarefa. Cada modelo tem um botão de copiar no canto.
3. **Adapte.** Troque o que está entre colchetes pelo seu contexto, objetivo, dados, limites e formato.
4. **Teste.** A primeira resposta é um ponto de partida. Ajuste até funcionar para a sua realidade.
5. **Delegue.** Com o [template de delegação](02-templates/03-delegacao.md), entregue a tarefa à IA. Peça o plano antes de ela começar, acompanhe e valide o resultado.
6. **Confira.** Provável não é o mesmo que verdadeiro. Revise com o [Pare, Confira, Use](03-checklists/01-pare-confira-use.md) antes de usar.

## O Que Tem no Kit

| Pasta | Para que serve |
|---|---|
| [01-prompts](01-prompts) | Pedidos prontos para adaptar: escrita, comunicação, pesquisa, comparação e preparação de reuniões |
| [02-templates](02-templates) | Estruturas para preencher: bom pedido, pesquisa e decisão, e delegação |
| [03-checklists](03-checklists) | Revisão de respostas, de textos e de tarefas delegadas |
| [04-skills](04-skills) | Como criar uma skill, e a Skill Preparador de Reuniões usada nas Aulas |
| [05-delegacao-e-automacao](05-delegacao-e-automacao) | Gatilhos de automação, supervisão e checkpoints |

## Os Frameworks das Aulas

- **Bom pedido:** contexto + instrução + objetivo + formato. Quanto menos a IA precisa adivinhar, melhor você consegue avaliar a resposta.
- **Pesquisa e decisão:** pergunta → pesquisa → critérios → comparação → você. Peça fontes quando precisar de informação externa. A decisão final é sua.
- **Segurança:** pare → confira → use. Valide fatos, números, datas, fontes e contexto.
- **Atalhos reutilizáveis:** criar → testar → ajustar → salvar. Separe as instruções fixas das informações que mudam a cada uso.
- **Delegação:** objetivo + contexto + recursos + limites + sucesso. Autonomia funciona melhor quando o resultado esperado está claro.
- **Supervisão:** definir → delegar → acompanhar → validar. Em tarefas maiores, confira o plano, acompanhe os checkpoints e valide o resultado.

> A IA pode ajudar você a escrever, pesquisar, organizar e executar. A responsabilidade pelo resultado continua sendo sua.

---

## Minha Entrega

Na sua cópia, abra este README, clique no lápis (**Edit this file**) e role até aqui. Troque cada frase em itálico pelo que você fez e cole o texto dentro dos blocos já prontos. Para pôr um print, é só colar a imagem com Ctrl+V. No fim, clique em **Commit changes**.

Nada de e-mail, nome de cliente, dado da empresa, senha ou informação pessoal nos textos e nos prints.

### Minha Tarefa Real

Organizar o calendário de avaliações do 2º trimestre de uma escola por semana, segmento, turma, disciplina e data. O documento original é uma lista longa e cronológica, difícil de consultar e de conferir. Vale a pena porque se repete a cada trimestre e um erro de data ou de turma custa caro.

### Meus Atalhos

Adaptei o modelo de bom pedido (contexto + instrução + objetivo + formato) e o de delegação. Os atalhos completos estão em [01-prompts/06-organizar-calendario-de-avaliacoes.md](01-prompts/06-organizar-calendario-de-avaliacoes.md).

**Atalho 1: organizar o calendário.** Fica fixo: as regras (não inventar, preservar o original, ordem cronológica, destacar conflitos) e o formato. Muda a cada uso: o documento e o período.

```text
Analise o calendário anexado e organize as avaliações de [período] por semana, separando por segmento, turma, disciplina e data.
Apresente o plano antes de executar.
Não invente informações e preserve o texto original. Marque o que faltar como "não informado".
Destaque conflitos, inconsistências e semanas sem avaliações.
Ao final, entregue um relatório semanal fácil de consultar.
```

**Atalho 2: Relatório para a Equipe Pedagógica.** Fica fixo: usar só o relatório já conferido, incluir prazos e pontos a confirmar, e entregar apenas o rascunho. Muda: as datas da semana.

```text
Com base no relatório de avaliações conferido, escreva um aviso para a equipe pedagógica sobre as avaliações da semana de [datas].
Organize por segmento e, dentro de cada um, por data, turma e disciplina.
Inclua o prazo de entrega de cada avaliação e destaque conflitos ou pontos a confirmar.
Use apenas as informações do relatório, sem acrescentar nada. Se algo faltar, escreva "não informado".
Apresente em lista, uma linha por avaliação, no formato: data, turma, disciplina e prazo de entrega.
Agrupe na mesma linha as turmas da mesma série que tenham a mesma avaliação no mesmo dia (por exemplo, "3º Ano A e D").
Tom objetivo e cordial, em mensagem curta e pronta para revisão.
Entregue apenas o rascunho. Eu reviso e envio.
```

Também transformei o primeiro atalho em uma skill: [04-skills/03-skill-organizador-de-calendario.md](04-skills/03-skill-organizador-de-calendario.md).

### Minha Delegação

```text
OBJETIVO
Um relatório semanal das avaliações, fácil de consultar, e uma planilha para marcar o que já foi recebido.

CONTEXTO
Calendário do 2º trimestre de uma escola, com Fundamental I, Fundamental II e Ensino Médio. Cada avaliação tem prazo de entrega de 7 dias antes da data.

RECURSOS
Somente o documento anexado.

LIMITES
Não inventar datas, disciplinas ou turmas. Não enviar nem alterar nada sem a minha aprovação.

SUCESSO
Todas as avaliações presentes, em ordem cronológica, com conflitos e semanas vazias sinalizados.

Antes de começar, mostre como pretende realizar essa tarefa.
```

Depois evoluí a tarefa com uma automação: um relatório semanal de pendentes, enviado toda segunda-feira por e-mail ([05-delegacao-e-automacao/03-relatorio-semanal-de-pendentes.md](05-delegacao-e-automacao/03-relatorio-semanal-de-pendentes.md)).

### O Plano da IA

Antes de executar, a IA apresentou este plano:

1. **Leitura:** percorrer o documento inteiro, incluindo legendas e observações.
2. **Extração:** registrar cada avaliação com data, segmento, turma, disciplina e o texto original. O que não estiver informado aparece como "não informado".
3. **Organização:** agrupar por semana, em ordem cronológica, separando Fundamental I, Fundamental II e Ensino Médio.
4. **Verificação:** destacar conflitos (duas avaliações no mesmo dia para a mesma turma, avaliações em feriado, recesso ou fim de semana, datas inconsistentes).
5. **Relatório:** uma tabela por semana, semanas vazias indicadas claramente e alertas no final.

Aprovei o plano sem mudanças e enviei o calendário.

### O Resultado

O resultado foi um relatório de 14 semanas (25/05 a 28/08) com 290 avaliações (207 no Fundamental I, 38 no Fundamental II e 45 no Ensino Médio).

Alertas e conflitos apontados pela IA:

![Alertas e conflitos do relatório](imagens/relatorio-alertas.png)

Exemplo de uma semana (semana 3):

![Semana 3 do relatório](imagens/relatorio-semana-3.png)

Semanas sem avaliações, com o motivo informado pelo calendário:

![Semanas sem avaliações](imagens/relatorio-semanas-vazias.png)

Como conferi antes de usar: Conferi com o calendário oficial as datas das avaliações, as respectivas turmas e segmentos. Todas as datas fecharam de acordo com o esperado. 

### Como Foi para Você
Esta é uma tarefa que consome tempo. Embora seja simples, acompanhar o calendário manualmente enquanto atendo as demandas da semana faz com que, vez ou outra, o atraso de alguma avaliação passe despercebido. Com o relatório e a planilha de controle, consigo marcar o que já foi recebido e o que está pendente. Com a automação, na segunda-feira passarei a receber a lista de avaliações pendentes da semana e dos prazos que expiram na semana seguinte.
