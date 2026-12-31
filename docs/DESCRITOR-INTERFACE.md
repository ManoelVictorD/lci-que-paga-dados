# Descritor de interface do LCI Que Paga Dados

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

```json
{
  "nome": "lci-que-paga-dados",
  "tipo_interface": "Análise de Dados",
  "secoes": ["topo-bi", "filtros", "abas-bi", "ranking", "tabela", "metodologia"],
  "header_nav": "topo-fixo",
  "cards": {"geometria": "kpi-financeiro", "raio": "6px", "sombra": "suave", "colunas": 4},
  "tipografia": {"display": "Georgia, 'Times New Roman', serif", "corpo": "Liberation Sans", "escala": "1.2"},
  "espacamento": {"ritmo": "16px", "container": "980px"},
  "grafico": "serie-saldo",
  "rolagem": "abas-internas"
}
```

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
