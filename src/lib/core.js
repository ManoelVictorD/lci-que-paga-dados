
// core.js - regras puras e testaveis do produto. Sem DOM, sem rede,
// sem relogio escondido: a data de referência entra por parametro.
import { REGRAS } from './dados.js';

export function sinal(nivel, titulo, detalhe, regra) {
  const r = REGRAS[regra] || { fonte: 'Fonte não declarada', dataFonte: '2026-12-31' };
  return { nivel, titulo, detalhe, fonte: r.fonte, dataFonte: r.dataFonte };
}
export function parseData(v) {
  if (typeof v !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return d;
}
export function isoData(d) { return d.toISOString().slice(0, 10); }
export function somarDias(iso, dias) {
  const d = parseData(iso); if (!d) return '';
  d.setUTCDate(d.getUTCDate() + dias); return isoData(d);
}
export function somarMeses(iso, meses) {
  const d = parseData(iso); if (!d) return '';
  const dia = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + meses);
  const ultimo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(dia, ultimo)); return isoData(d);
}
export function diffDias(a, b) {
  const da = parseData(a); const db = parseData(b);
  if (!da || !db) return null;
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}
export function formatarData(iso) {
  const d = parseData(iso); if (!d) return 'data não informada';
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}
export function moeda(v) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
export function numero(v, casas = 0) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}
export function pct(v, casas = 1) { return `${numero(v, casas)}%`; }
export function limitar(v, min, max) { return Math.min(max, Math.max(min, v)); }
export function arredondar(v, casas = 2) {
  const f = 10 ** casas; return Math.round((Number.isFinite(v) ? v : 0) * f) / f;
}
export function resultadoBase(veredito, rotulo, titulo, resumo) {
  return { ok: true, veredito, rotulo, titulo, resumo, sinais: [], acoes: [],
    listaConferencia: [], roteiro: [], alertas: [], metricas: [], textoPronto: '' };
}
export function fechar(r) {
  r.contadores = {
    graves: r.sinais.filter((s) => s.nivel === 'grave').length,
    impeditivos: r.sinais.filter((s) => s.nivel === 'impeditivo').length,
    atencoes: r.sinais.filter((s) => s.nivel === 'atencao').length,
    ok: r.sinais.filter((s) => s.nivel === 'ok').length,
  };
  return r;
}


export function validarEntrada(e) {
  const erros = [];
  if (!e || typeof e !== 'object') return ['Entrada ausente.'];
  if (!Number.isFinite(e.valor) || e.valor <= 0 || e.valor > 100000000) erros.push('Informe o valor aplicado.');
  if (!Number.isFinite(e.taxaCdi) || e.taxaCdi <= 0 || e.taxaCdi > 300) erros.push('Informe a taxa em percentual do CDI.');
  if (!Number.isFinite(e.prazoMeses) || e.prazoMeses < 1 || e.prazoMeses > 120) erros.push('Informe o prazo em meses, de 1 a 120.');
  if (!['ate-2026', 'de-2027'].includes(e.emissao)) erros.push('Informe se a emissão e até 2026 ou de 2027 em diante.');
  if (!Number.isFinite(e.cdiAno) || e.cdiAno <= 0 || e.cdiAno > 40) erros.push('Informe o CDI anual de referencia.');
  return erros;
}
export function aliquotaIr(e) { return e.emissao === 'de-2027' ? 0.05 : 0; }
export function aliquotaCdb(prazoMeses) {
  const dias = prazoMeses * 30;
  if (dias <= 180) return 0.225;
  if (dias <= 360) return 0.20;
  if (dias <= 720) return 0.175;
  return 0.15;
}
export function projetar(valor, taxaAno, meses, aliquota) {
  const bruto = valor * ((1 + taxaAno) ** (meses / 12) - 1);
  const imposto = bruto * aliquota;
  return { bruto: arredondar(bruto), imposto: arredondar(imposto),
    liquido: arredondar(valor + bruto - imposto), rendimentoLiquido: arredondar(bruto - imposto) };
}
export function serieMensal(e) {
  const taxaAno = e.cdiAno / 100 * e.taxaCdi / 100;
  const aliq = aliquotaIr(e);
  const serie = [];
  for (let mes = 0; mes <= e.prazoMeses; mes++) {
    const p = projetar(e.valor, taxaAno, mes, aliq);
    serie.push({ mes, saldoBruto: arredondar(e.valor + p.bruto), imposto: p.imposto, saldoLiquido: p.liquido });
  }
  return serie;
}
export function comparativo(e) {
  const taxaLetra = e.cdiAno / 100 * e.taxaCdi / 100;
  const produtos = [
    { nome: 'Letra emitida até 2026', taxaAno: taxaLetra, aliquota: 0 },
    { nome: 'Letra emitida de 2027', taxaAno: taxaLetra, aliquota: 0.05 },
    { nome: 'CDB 100% do CDI', taxaAno: e.cdiAno / 100, aliquota: aliquotaCdb(e.prazoMeses) },
    { nome: 'CDB 105% do CDI', taxaAno: e.cdiAno / 100 * 1.05, aliquota: aliquotaCdb(e.prazoMeses) },
    { nome: 'CDB 110% do CDI', taxaAno: e.cdiAno / 100 * 1.10, aliquota: aliquotaCdb(e.prazoMeses) },
    { nome: 'Poupanca 0,67% ao mês', taxaAno: (1.0067 ** 12) - 1, aliquota: 0 },
  ];
  return produtos.map((p) => ({ nome: p.nome, aliquota: p.aliquota,
    ...projetar(e.valor, p.taxaAno, e.prazoMeses, p.aliquota) }))
    .sort((a, b) => b.liquido - a.liquido);
}
export function exportarCsv(e) {
  const linhas = ['mês;saldo_bruto;imposto;saldo_líquido'];
  for (const item of serieMensal(e)) {
    linhas.push(`${item.mes};${String(item.saldoBruto).replace('.', ',')};${String(item.imposto).replace('.', ',')};${String(item.saldoLiquido).replace('.', ',')}`);
  }
  return linhas.join('\n');
}
export function avaliar(e, hoje) {
  const erros = validarEntrada(e);
  if (erros.length) return { ok: false, erros };
  const taxaAno = e.cdiAno / 100 * e.taxaCdi / 100;
  const aliq = aliquotaIr(e);
  const p = projetar(e.valor, taxaAno, e.prazoMeses, aliq);
  const semImposto = projetar(e.valor, taxaAno, e.prazoMeses, 0);
  const ranking = comparativo(e);
  const posicao = ranking.findIndex((item) => item.nome.includes(e.emissao === 'de-2027' ? 'de 2027' : 'até 2026')) + 1;
  const taxaEfetiva = arredondar(((p.liquido / e.valor) ** (12 / e.prazoMeses) - 1) * 100, 2);
  const equivalenteIsento = arredondar(e.taxaCdi * (1 - aliq), 2);
  const r = resultadoBase(aliq > 0 ? 'atencao' : 'ok',
    aliq > 0 ? 'Letra nova paga 5% de IR' : 'Letra antiga segue isenta',
    'LÍQUIDO DEPOIS DO IMPOSTO NOVO',
    `Dashboard de ${moeda(e.valor)} a ${pct(e.taxaCdi, 0)} do CDI por ${e.prazoMeses} meses, CDI de referência de ${pct(e.cdiAno, 2)} ao ano. ${aliq > 0 ? 'Emitida de 2027 em diante, a letra paga 5% de IR sobre o rendimento.' : 'Emitida e integralizada até 31/12/2026, a letra segue isenta até o vencimento, inclusive se revendida.'} Rendimento bruto de ${moeda(p.bruto)}, imposto de ${moeda(p.imposto)} e saldo líquido de ${moeda(p.liquido)}. Comparar taxa bruta sem o imposto novo e comparar errado.`);
  r.metricas = [
    { rotulo: 'Saldo líquido', valor: moeda(p.liquido), contexto: `rendimento líquido de ${moeda(p.rendimentoLiquido)}` },
    { rotulo: 'Imposto de renda', valor: moeda(p.imposto), contexto: aliq > 0 ? '5% sobre o rendimento' : 'isento neste caso' },
    { rotulo: 'Custo da virada', valor: moeda(semImposto.liquido - p.liquido), contexto: 'diferença contra a letra isenta' },
    { rotulo: 'Taxa efetiva líquida', valor: `${pct(taxaEfetiva, 2)} ao ano`, contexto: `bruta de ${pct(taxaAno * 100, 2)} ao ano` },
    { rotulo: 'Equivalente isento', valor: `${pct(equivalenteIsento, 2)} do CDI`, contexto: 'taxa isenta que empata com esta' },
    { rotulo: 'Posicao no comparativo', valor: `${posicao} de ${ranking.length}`, contexto: `lider: ${ranking[0].nome}` },
  ];
  r.sinais.push(sinal(aliq > 0 ? 'atencao' : 'ok', aliq > 0 ? 'IR de 5% na letra nova' : 'Isenção preservada na letra antiga',
    'A Lei 15.588/2026 cobra 5% de IR na fonte sobre o rendimento de LCI, LCA, CRI, CRA e LIG de pessoa física a partir de 01/01/2027. Título emitido e integralizado até 31/12/2026 segue isento até o vencimento, inclusive em mercado secundario. As duas condições contam: emissao e integralizacao.', 'lei'));
  r.sinais.push(sinal('atencao', 'Selic e CDI são referência, não promessa', 'A Selic estava em 13,75% ao ano em dezembro de 2026 e o CDI de referência usado aqui e o informado no formulario. Taxa futura muda: o painel mostra cenario, não garantia de rendimento.', 'selic'));
  r.sinais.push(sinal('ok', 'Comparar liquido, não bruto', `No comparativo deste caso, ${ranking[0].nome} lidera com ${moeda(ranking[0].liquido)} liquidos. CDB paga IR regressivo de 22,5% a 15% conforme o prazo; a poupanca de referência rende 0,67% ao mês na fonte consultada.`, 'comparativo'));
  r.sinais.push(sinal('atencao', 'Isenção não elimina risco nem carência', 'LCI e LCA tem cobertura do FGC até o limite por CPF e instituição e costumam ter carencia. Liquidez e risco do emissor entram na decisão junto da taxa.', 'risco'));
  r.listaConferencia = [
    'Confirmar data de emissão e de integralização do titulo, não so a data da compra.',
    'Comparar sempre o líquido depois do imposto, no mesmo prazo.',
    'Conferir carência, vencimento e cobertura do FGC antes de aplicar.',
    'Guardar a nota de aplicação com taxa, emissão e integralizacao.',
    'Revisar a comparação quando Selic ou CDI mudarem.',
  ];
  r.roteiro = [
    'Simular a letra antiga e a nova com a mesma taxa e prazo.',
    'Colocar CDB e poupanca no mesmo comparativo liquido.',
    'Decidir por liquido, liquidez e risco, não pela taxa bruta do anuncio.',
    'Registrar a premissa de CDI usada na decisao.',
  ];
  r.alertas = ['Painel educativo de comparacao. Não é recomendação de investimento. Rendimento passado e taxa de referência não garantem rendimento futuro.'];
  r.textoPronto = `${moeda(e.valor)} a ${pct(e.taxaCdi, 0)} do CDI por ${e.prazoMeses} meses: bruto de ${moeda(p.bruto)}, IR de ${moeda(p.imposto)} e líquido de ${moeda(p.liquido)}. ${aliq > 0 ? 'Letra de 2027 paga 5% sobre o rendimento.' : 'Letra até 2026 segue isenta até o vencimento.'}`;
  r.detalhe = { projecao: p, ranking, serie: serieMensal(e), taxaEfetiva, equivalenteIsento };
  return fechar(r);
}
