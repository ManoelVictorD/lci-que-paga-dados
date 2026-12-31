
// ui.js - construcao do DOM so com createElement + textContent.
// Nenhum dado externo vira HTML (baseline A87).
function el(doc, tag, classe, texto) {
  const n = doc.createElement(tag);
  if (classe) n.className = classe;
  if (texto !== undefined) n.textContent = texto;
  return n;
}
export function montarVazio(doc) {
  const caixa = el(doc, 'div', 'estado-vazio');
  caixa.append(el(doc, 'p', 'estado-titulo', 'Nenhum resultado ainda'));
  caixa.append(el(doc, 'p', '', 'Preencha o formulário ou toque em ver exemplo. O resultado aparece aqui, com fonte e data em cada sinal.'));
  return caixa;
}
export function montarCarregando(doc, mensagem) {
  const caixa = el(doc, 'div', 'estado-carregando');
  caixa.setAttribute('role', 'status');
  caixa.append(el(doc, 'p', '', mensagem || 'Carregando...'));
  return caixa;
}
export function montarErro(doc, erros) {
  const caixa = el(doc, 'div', 'estado-erro');
  caixa.setAttribute('role', 'alert');
  caixa.append(el(doc, 'p', 'estado-titulo', 'Falta conferir o formulário'));
  const lista = el(doc, 'ul', 'lista-erros');
  for (const erro of erros) lista.append(el(doc, 'li', '', erro));
  caixa.append(lista);
  return caixa;
}
const ROTULO_NIVEL = { grave: 'Grave', impeditivo: 'Bloqueia', atencao: 'Conferir', ok: 'A favor' };
export function montarSinais(doc, sinais) {
  const lista = el(doc, 'ul', 'sinais');
  for (const s of sinais) {
    const item = el(doc, 'li', `sinal sinal-${s.nivel}`);
    const topo = el(doc, 'p', 'sinal-topo');
    topo.append(el(doc, 'span', 'sinal-nivel', ROTULO_NIVEL[s.nivel] || s.nivel));
    topo.append(el(doc, 'strong', '', s.titulo));
    item.append(topo, el(doc, 'p', '', s.detalhe),
      el(doc, 'p', 'sinal-fonte', `Fonte: ${s.fonte} (fonte de ${s.dataFonte.split('-').reverse().join('/')})`));
    lista.append(item);
  }
  return lista;
}
export function montarMetricas(doc, metricas) {
  const grade = el(doc, 'div', 'metricas');
  for (const m of metricas) {
    const cartao = el(doc, 'div', 'metrica');
    cartao.append(el(doc, 'p', 'metrica-rotulo', m.rotulo),
      el(doc, 'p', 'metrica-valor', String(m.valor)));
    if (m.contexto) cartao.append(el(doc, 'p', 'metrica-contexto', m.contexto));
    grade.append(cartao);
  }
  return grade;
}
export function montarLista(doc, titulo, itens, classe) {
  const secao = el(doc, 'section', classe || 'bloco-lista');
  secao.append(el(doc, 'h3', '', titulo));
  const lista = el(doc, 'ul', '');
  for (const item of itens) lista.append(el(doc, 'li', '', item));
  secao.append(lista);
  return secao;
}
export function montarAcoes(doc, acoes) {
  const barra = el(doc, 'div', 'acoes-resultado');
  for (const [rotulo, fn] of acoes) {
    const botao = el(doc, 'button', 'botao-secundario', rotulo);
    botao.type = 'button';
    botao.addEventListener('click', fn);
    barra.append(botao);
  }
  return barra;
}
export function montarResultado(doc, entrada, resultado, callbacks, extra) {
  const cartao = el(doc, 'article', `veredito-cartao veredito-${resultado.veredito}`);
  cartao.setAttribute('aria-live', 'polite');
  cartao.append(el(doc, 'p', 'veredito-kicker', resultado.rotulo));
  cartao.append(el(doc, 'h3', 'veredito-titulo', resultado.titulo));
  cartao.append(el(doc, 'p', 'veredito-resumo', resultado.resumo));
  if (resultado.metricas.length) cartao.append(montarMetricas(doc, resultado.metricas));
  if (extra) cartao.append(extra(doc, entrada, resultado));
  cartao.append(montarSinais(doc, resultado.sinais));
  if (resultado.listaConferencia.length) {
    cartao.append(montarLista(doc, 'Lista de conferência', resultado.listaConferencia));
  }
  if (resultado.roteiro.length) {
    const secao = el(doc, 'section', 'bloco-lista');
    secao.append(el(doc, 'h3', '', 'Roteiro passo a passo'));
    const lista = el(doc, 'ol', '');
    for (const passo of resultado.roteiro) lista.append(el(doc, 'li', '', passo));
    secao.append(lista);
    cartao.append(secao);
  }
  if (resultado.textoPronto) {
    const secao = el(doc, 'section', 'bloco-texto');
    secao.append(el(doc, 'h3', '', 'Texto pronto para usar'));
    secao.append(el(doc, 'p', 'texto-pronto', resultado.textoPronto));
    cartao.append(secao);
  }
  if (resultado.alertas.length) cartao.append(montarLista(doc, 'Alertas', resultado.alertas, 'bloco-alertas'));
  cartao.append(montarAcoes(doc, [
    ['Salvar esta conferência', callbacks.onSalvar],
    ['Copiar resumo', callbacks.onCopiar],
    ['Imprimir / PDF', callbacks.onImprimir],
  ]));
  return cartao;
}
export function montarSalvos(doc, casos, callbacks) {
  if (!casos.length) {
    const caixa = el(doc, 'div', 'estado-vazio');
    caixa.append(el(doc, 'p', '', 'Nada salvo neste aparelho ainda. Salve um resultado para reabrir depois, sem conta e sem nuvem.'));
    return caixa;
  }
  const lista = el(doc, 'ul', 'lista-salvos');
  for (const caso of casos) {
    const item = el(doc, 'li', 'salvo');
    item.append(el(doc, 'span', 'salvo-rotulo', caso.rotulo));
    const abrir = el(doc, 'button', 'botao-secundario', 'Abrir');
    abrir.type = 'button';
    abrir.addEventListener('click', () => callbacks.onAbrir(caso));
    const apagar = el(doc, 'button', 'botao-secundario', 'Apagar');
    apagar.type = 'button';
    apagar.addEventListener('click', () => callbacks.onApagar(caso));
    item.append(abrir, apagar);
    lista.append(item);
  }
  return lista;
}


function barra(doc, rotulo, valor, maximo, texto) {
  const linha = el(doc, 'div', 'barra-linha');
  linha.append(el(doc, 'span', 'barra-rotulo', rotulo));
  const trilha = el(doc, 'span', 'barra-trilha');
  const preenchimento = el(doc, 'span', 'barra-preenchimento');
  preenchimento.style.width = `${Math.max(2, Math.round(valor / Math.max(maximo, 1) * 100))}%`;
  trilha.append(preenchimento);
  linha.append(trilha, el(doc, 'span', 'barra-valor', texto));
  return linha;
}

function baixarCsv(doc, nome, conteudo) {
  const blob = new Blob([conteudo], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = doc.createElement('a');
  link.href = url; link.download = nome; link.click();
  URL.revokeObjectURL(url);
}

import { serieMensal, comparativo, exportarCsv, moeda, numero } from './lib/core.js';
export function montarExtra(doc, entrada, resultado) {
  const raiz = el(doc, 'section', 'dashboard');
  raiz.append(el(doc, 'h3', '', 'Painel completo do líquido'));
  const estado = { produto: 'todos', detalhe: null, ordem: 'liquido' };
  const filtros = el(doc, 'div', 'filtros-bi');
  const rotulo = el(doc, 'label', '', 'Comparativo ');
  const sel = doc.createElement('select');
  sel.setAttribute('aria-label', 'Filtro do comparativo');
  for (const [valor, texto] of [['todos', 'Todos os produtos'], ['letras', 'Só letras'], ['cdb', 'Só CDB'], ['poupanca', 'Só poupança']]) {
    const opcao = doc.createElement('option');
    opcao.value = valor; opcao.textContent = texto;
    sel.append(opcao);
  }
  rotulo.append(sel);
  filtros.append(rotulo);
  raiz.append(filtros);
  const abas = el(doc, 'div', 'abas-bi');
  abas.setAttribute('role', 'tablist');
  const painel = el(doc, 'div', 'painel-bi');
  const nomes = ['Visão geral', 'Série mensal', 'Ranking comparativo', 'Distribuição e cenários', 'Tabela e fontes'];
  const botoes = nomes.map((nome, i) => {
    const botao = el(doc, 'button', i === 0 ? 'aba ativa' : 'aba', nome);
    botao.type = 'button';
    botao.setAttribute('role', 'tab');
    botao.addEventListener('click', () => desenhar(i));
    abas.append(botao);
    return botao;
  });
  raiz.append(abas, painel);
  function produtos() {
    const todos = comparativo(entrada);
    if (estado.produto === 'letras') return todos.filter((p) => p.nome.startsWith('Letra'));
    if (estado.produto === 'cdb') return todos.filter((p) => p.nome.startsWith('CDB'));
    if (estado.produto === 'poupanca') return todos.filter((p) => p.nome.startsWith('Poupanca') || p.nome.startsWith('Poupança'));
    return todos;
  }
  function desenhar(aba) {
    botoes.forEach((b, i) => { b.className = i === aba ? 'aba ativa' : 'aba'; });
    painel.replaceChildren();
    const serie = serieMensal(entrada);
    const ranking = produtos();
    if (aba === 0) {
      painel.append(el(doc, 'p', 'narrativa-bi', `Aplicação de ${moeda(entrada.valor)} por ${entrada.prazoMeses} meses. A comparação que importa é o líquido depois do imposto, no mesmo prazo e com a mesma premissa de CDI.`));
      const kpis = el(doc, 'div', 'metricas');
      for (const [rotuloKpi, valor, contexto] of [
        ['Saldo líquido', moeda(resultado.detalhe.projecao.liquido), 'no vencimento simulado'],
        ['Imposto', moeda(resultado.detalhe.projecao.imposto), entrada.emissao === 'de-2027' ? '5% sobre o rendimento' : 'isento neste caso'],
        ['Líder do comparativo', ranking[0].nome, moeda(ranking[0].liquido)],
        ['Taxa efetiva', `${numero(resultado.detalhe.taxaEfetiva, 2)}% ao ano`, 'líquida, anualizada'],
      ]) {
        const cartao = el(doc, 'div', 'metrica');
        cartao.append(el(doc, 'p', 'metrica-rotulo', rotuloKpi), el(doc, 'p', 'metrica-valor', valor), el(doc, 'p', 'metrica-contexto', contexto));
        kpis.append(cartao);
      }
      painel.append(kpis);
      painel.append(el(doc, 'h4', '', 'Bruto, imposto e líquido'));
      const bruto = entrada.valor + resultado.detalhe.projecao.bruto;
      painel.append(barra(doc, 'Saldo bruto', bruto, bruto, moeda(bruto)));
      painel.append(barra(doc, 'Saldo líquido', resultado.detalhe.projecao.liquido, bruto, moeda(resultado.detalhe.projecao.liquido)));
      painel.append(barra(doc, 'Imposto', resultado.detalhe.projecao.imposto, bruto, moeda(resultado.detalhe.projecao.imposto)));
    } else if (aba === 1) {
      painel.append(el(doc, 'p', 'narrativa-bi', 'Evolução mês a mês do saldo líquido. Clique num mês para detalhar bruto, imposto e líquido.'));
      const maximo = Math.max(...serie.map((s) => s.saldoLiquido));
      for (const item of serie.filter((s) => s.mes % Math.max(1, Math.floor(serie.length / 12)) === 0 || s.mes === serie.length - 1)) {
        const botao = el(doc, 'button', 'barra-botao');
        botao.type = 'button';
        botao.append(barra(doc, `Mês ${item.mes}`, item.saldoLiquido, maximo, moeda(item.saldoLiquido)));
        botao.addEventListener('click', () => { estado.detalhe = item; desenhar(1); });
        painel.append(botao);
      }
      if (estado.detalhe) {
        painel.append(el(doc, 'p', 'detalhe-bi', `Mês ${estado.detalhe.mes}: bruto de ${moeda(estado.detalhe.saldoBruto)}, imposto acumulado de ${moeda(estado.detalhe.imposto)} e líquido de ${moeda(estado.detalhe.saldoLiquido)}.`));
      }
    } else if (aba === 2) {
      painel.append(el(doc, 'h4', '', 'Ranking pelo saldo líquido'));
      ranking.forEach((p, i) => {
        painel.append(barra(doc, `${i + 1}. ${p.nome}`, p.liquido, ranking[0].liquido, moeda(p.liquido)));
      });
      painel.append(el(doc, 'p', 'narrativa-bi', 'CDB entra com IR regressivo conforme o prazo. Poupança entra pela referência de 0,67% ao mês da fonte de dezembro de 2026.'));
    } else if (aba === 3) {
      painel.append(el(doc, 'h4', '', 'Cenários de CDI para a mesma letra'));
      for (const delta of [-2, -1, 0, 1, 2]) {
        const cenario = { ...entrada, cdiAno: Math.max(0.1, entrada.cdiAno + delta) };
        const fim = serieMensal(cenario).at(-1);
        painel.append(barra(doc, `CDI ${delta >= 0 ? '+' : ''}${delta} p.p.`, fim.saldoLiquido, serieMensal({ ...entrada, cdiAno: entrada.cdiAno + 2 }).at(-1).saldoLiquido, moeda(fim.saldoLiquido)));
      }
      painel.append(el(doc, 'h4', '', 'Distribuição do rendimento'));
      const rend = resultado.detalhe.projecao.bruto;
      painel.append(barra(doc, 'Fica com você', resultado.detalhe.projecao.rendimentoLiquido, rend, moeda(resultado.detalhe.projecao.rendimentoLiquido)));
      painel.append(barra(doc, 'Vai de imposto', resultado.detalhe.projecao.imposto, rend, moeda(resultado.detalhe.projecao.imposto)));
    } else {
      painel.append(el(doc, 'p', 'narrativa-bi', 'Tabela mês a mês, ordenável pelo cabeçalho e exportável em CSV.'));
      const tabela = doc.createElement('table');
      tabela.className = 'tabela-bi';
      const cab = doc.createElement('tr');
      for (const [chave, texto] of [['mes', 'Mês'], ['saldoBruto', 'Saldo bruto'], ['imposto', 'Imposto'], ['saldoLiquido', 'Saldo líquido']]) {
        const th = doc.createElement('th');
        const botao = el(doc, 'button', 'ordenar', texto);
        botao.type = 'button';
        botao.addEventListener('click', () => { estado.ordem = chave; desenhar(4); });
        th.append(botao);
        cab.append(th);
      }
      tabela.append(cab);
      const linhas = [...serie].sort((a, b) => estado.ordem === 'mes' ? a.mes - b.mes : b[estado.ordem] - a[estado.ordem]);
      for (const item of linhas) {
        const tr = doc.createElement('tr');
        for (const valor of [item.mes, moeda(item.saldoBruto), moeda(item.imposto), moeda(item.saldoLiquido)]) {
          tr.append(el(doc, 'td', '', String(valor)));
        }
        tabela.append(tr);
      }
      painel.append(tabela);
      const exportar = el(doc, 'button', 'botao-secundario', 'Exportar CSV');
      exportar.type = 'button';
      exportar.addEventListener('click', () => baixarCsv(doc, 'lci-serie-mensal.csv', exportarCsv(entrada)));
      painel.append(exportar);
      painel.append(el(doc, 'p', 'metodologia-bi', 'Fontes: Lei 15.588/2026 para o IR de 5% e a isenção da letra antiga; Selic de 13,75% e CDI de referência de 13,65% em dezembro de 2026. Qualidade: cálculo determinístico sobre premissa declarada, sem taxa de banco inventada.'));
    }
  }
  sel.addEventListener('change', () => { estado.produto = sel.value || estado.produto; desenhar(2); });
  desenhar(0);
  return raiz;
}
