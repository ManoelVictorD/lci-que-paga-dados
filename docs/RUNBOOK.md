# Operacao do LCI Que Paga Dados

Painel estatico que compara o liquido de LCI e LCA antes e depois do
IR de 5% da Lei 15.588/2026. Operar e manter Selic, CDI de referencia
e aliquotas fieis as fontes datadas, porque um numero velho aqui vira
decisao de investimento errada.

## Subida de uma versao nova

Premissa nova entra em `src/lib/dados.js`, nos blocos de regras e
frescor, sempre com fonte e data; a conta em si mora em
`src/lib/core.js` e nao muda por troca de premissa. Rode `npm test`
na raiz, incluindo `tests/golden.test.js`, que trava o saldo esperado
e reprova se a projecao mudar sem intencao. Publique pela branch
main e confira na pagina ao vivo o exemplo deterministico: letra de
2027 pagando 5% sobre o rendimento e letra ate 2026 isenta.

## Saude das premissas e do frescor

Saude aqui e premissa dentro da validade: `npm run check:frescor`
verde, com dados validos ate 31/03/2027, e o workflow diario de
frescor sem falha. Selic nova do Banco Central ou mudanca na aliquota
do CDB sem atualizacao de `src/lib/dados.js` e sintoma operacional,
mesmo com a pagina no ar, porque o comparativo passa a mentir com
numero velho. O indicador e a data da fonte exibida em cada sinal.

## Diagnostico quando o liquido nao bate

Confira nesta ordem: a emissao escolhida, porque `aliquotaIr` so
cobra 5% de 2027 em diante; a taxa em percentual do CDI e o CDI anual
de referencia, que sao entradas separadas; e a faixa do CDB em
`aliquotaCdb`, que muda em 6, 12 e 24 meses. Divergencia depois disso
se reproduz com `tests/golden.test.js` e com o caso exato do
formulario registrado na issue, sem dado pessoal. Erro de importacao
de registros salvos aparece no estado de erro e nao apaga os salvos.

## Rollback da publicacao

Numero errado publicado volta republicando o commit anterior
conhecido bom pelo workflow de Pages, sem reescrever historico.
Depois do retorno, rode `npm test`, confira o exemplo na pagina ao
vivo e o sinal da lei com fonte e data. Premissa corrigida so volta
com fonte nova conferida e validade nova em `src/lib/dados.js`,
nunca com a validade apenas esticada. O motivo fica no CHANGELOG.

## Escalacao e contatos

Premissa contestada vai para issue citando a fonte oficial e a data,
nunca o anuncio do banco. Falha de seguranca segue o relato privado
do SECURITY.md e o plano em `docs/INCIDENT-RESPONSE.md`. Alerta do
canario A49 e incidente: preserve o alerta, nao acesse a URL e trate
como copia nao autorizada. O mantenedor e o dono do repositorio e
decide republicar, corrigir a premissa ou tirar o painel do ar.
