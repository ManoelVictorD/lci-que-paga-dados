# Especialistas e vereditos do LCI Que Paga Dados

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

## Arsenal aplicado: referencia, decisão e evidência

Arsenal e para aplicar, não para colecionar. Cada referência abaixo foi
estudada no arsenal de referências GitHub, incluindo a varredura de
31/12/2026 com 35 referências novas e a fila A108, e sustentou uma
decisão visível neste produto. Referência pertinente sem aplicação
reprova e corrige na mesma passada; superfície inexistente entra como
não aplicável nomeado, nunca por improbabilidade.

| Referencia estudada | Decisao que ela sustentou | Evidencia no produto |
|---|---|---|
| d3/d3 (Visualizacao de dados) | Serie mensal, comparativo e distribuição do rendimento com leitura direta, sem gráfico decorativo | dashboard em src/ui.js com abas, filtro de comparativo e drill-down por mês |
| c3js/c3 (A108, 2026-12-31) | Comparativo justo na mesma base: letra antiga, letra nova, CDB e poupanca com bruto, imposto e líquido | ranking e tabela ordenável/exportavel em src/ui.js; metodologia em docs/DASHBOARD.md |
| bruin-data/dac (A108, 2026-12-31) | Qualidade e frescor do dado declarados: Selic, CDI e poupanca com fonte, data e validade | REGRAS e FRESCOR em src/lib/dados.js; teste de frescor falha ao vencer |
| Zipstack/unstract (A108, 2026-12-31) | Extracao estruturada antes da conta: premissa declarada e número não publicado nunca vira zero inventado | premissas nomeadas no resultado e em docs/DASHBOARD.md |

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Vereditos por disciplina (correcao da auditoria de 31/12/2026)

Referencia, decisao e evidencia por disciplina. N/A somente por
superficie inexistente.

| Codigo | Disciplina | Veredito | Evidencia |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | dor da virada do IR e aceite em `docs/PRODUTO.md`, Lei 15.588/2026 como fato ancora |
| ESP-02 | Arquitetura de software | PASSA | nucleo puro de projecao em `src/lib/core.js`, premissas isoladas em `src/lib/dados.js` |
| ESP-03 | UX, UI e design system | PASSA | dashboard com abas, ranking e drill-down por mes em `src/ui.js`, estados completos |
| ESP-04 | Front-end | PASSA | DOM so com createElement e textContent, CSP via meta, console silencioso |
| ESP-05 | Back-end e API | N/A | superficie inexistente: pagina estatica sem servidor nem API propria |
| ESP-06 | Dados e BI | PASSA | serie mensal, comparativo de 6 produtos, ranking e tabela exportavel com fonte e data |
| ESP-07 | Mobile e PWA | PASSA | manifesto e service worker em `public/`, tabela com rolagem propria no celular |
| ESP-08 | Desktop | N/A | superficie inexistente: sem aplicativo desktop empacotado |
| ESP-09 | IoT e embarcados | N/A | superficie inexistente: sem firmware nem hardware |
| ESP-10 | Cloud, DevOps e SRE | PASSA | Pages pelo CI, actions por SHA, frescor diario e rollback em `docs/RUNBOOK.md` |
| ESP-11 | Seguranca ofensiva | PASSA | entrada hostil e importacao limitada a 200 mil caracteres, fuzz em `scripts/fuzz.mjs` |
| ESP-12 | Seguranca defensiva e AppSec | PASSA | CodeQL, Semgrep, Gitleaks, TruffleHog, Trivy e ZAP no CI |
| ESP-13 | Privacidade e LGPD | PASSA | nenhum dado financeiro sai do aparelho, registros so no armazenamento local |
| ESP-14 | QA e testes | PASSA | unidade, golden, frescor, fuzz, mutacao e visual executaveis em `tests/` e `scripts/` |
| ESP-15 | Performance | PASSA | budget em `scripts/performance-budget.mjs` reprovando estouro |
| ESP-16 | Acessibilidade | PASSA | axe em 3 larguras, foco visivel e bloco de cores forcadas em `src/styles.css` |
| ESP-17 | Codigo limpo e higiene | PASSA | lint real, format check, knip e typecheck nos scripts do `package.json` |
| ESP-18 | Documentacao e DX | PASSA | README, THREAT-MODEL com catalogo A57 a A64 e matriz A65, limites honestos |
| ESP-19 | Release e supply chain | PASSA | SBOM e atestacao no workflow de release, Dependabot com cooldown |
| ESP-20 | Observabilidade e incidente | PASSA | runbook especifico, plano de incidente e canario A49 plantado em https |
| ESP-21 | Dados, ML e IA Aplicada | PASSA | governanca da premissa com fonte, data e validade; sem modelo treinado, conta deterministica |
