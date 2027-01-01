# Auditoria especializada do LCI Que Paga Dados

Produto do tipo Análise de Dados, lote de 31/12/2026, row 4010 do Painel de Publicações, aprovado por Manoel em 31/12/2026 na retomada integral dos lotes nomeados.

## Dor e recorte

LCI e LCA emitidas a partir de 01/01/2027 pagam 5% de IR sobre o rendimento e as antigas seguem isentas até o vencimento, com Selic de 13,75% ao ano, e investidor compara taxa bruta sem o imposto novo.

Dashboard de análise de LCI e LCA com IR de 5% para emissão de 2027 em diante (Lei 15.588/2026): líquido, série mensal, comparativo com CDB e poupança, ranking, cenários e tabela exportável.

## Fatos deste documento

- Campos de entrada: valor, taxaCdi, prazoMeses, emissao, cdiAno.
- Fontes com data: lei (2026-12-16); selic (2026-12-19); comparativo (2026-12-28); risco (2026-12-23).
- Dados conferidos em 31/12/2026, válidos até 31/03/2027, com mecanismo que falha ao vencer.
- Número que a fonte não pública entra como não publicado ou como premissa declarada, nunca como zero inventado.
- Tudo roda localmente, sem conta, sem telemetria e sem pedir senha, CPF ou cartão.

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Vereditos por auditor (correcao da auditoria de 31/12/2026)

Conferencia local desta passada, suite executada antes do registro.

| Auditor | Veredito | Evidencia |
|---|---|---|
| AUD-01 design e personalidade | PASSA | identidade verde de letra de cambio com dourado, tokens em `src/styles.css` e layout de dashboard com abas, diferenciacao em `docs/DESIGN.md` |
| AUD-02 layout visual | PASSA | screenshot desktop, tablet e celular em `scripts/visual-regression.mjs`, rubrica de overflow zero nas 3 larguras |
| AUD-03 UX e navegacao | PASSA | percurso exercido do formulario ao ranking e a tabela exportavel, estados vazio, carregando e erro testados, foco visivel |
| AUD-04 acessibilidade e performance | PASSA | axe sem critica ou seria em `scripts/axe-check.mjs`, cores forcadas em `src/styles.css` e budget em `scripts/performance-budget.mjs` |
| AUD-05 front-end e codigo | PASSA | console silencioso em `scripts/console-check.mjs`, sem innerHTML dinamico, lint e typecheck no CI |
| AUD-08 arsenal aplicado | PASSA | cadeia referencia, decisao e evidencia em `docs/ESPECIALISTAS.md`, comparativo na mesma base aplicado em `src/ui.js` |
| AUD-09 revisao cetica | PASSA | refutacao tentada sobre a aliquota: letra ate 2026 isenta e de 2027 com 5% provadas em `tests/produto.test.js`, golden travando o saldo em `tests/golden.test.js` |
