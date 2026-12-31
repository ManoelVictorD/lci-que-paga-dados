// dados.js - fatos, fontes e validade do LCI Que Paga Dados.
// Cada regra carrega fonte e data. O campo validoAte e a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: entra como não publicado ou como premissa declarada.

export const APP = 'lci-que-paga-dados';
export const NOME = "LCI Que Paga Dados";
export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};
export const CAMPOS = [
  {
    "nome": "valor",
    "rotulo": "Valor aplicado em reais",
    "tipo": "numero",
    "passo": "0.01"
  },
  {
    "nome": "taxaCdi",
    "rotulo": "Taxa da letra em percentual do CDI",
    "tipo": "numero",
    "passo": "0.1"
  },
  {
    "nome": "prazoMeses",
    "rotulo": "Prazo em meses",
    "tipo": "numero"
  },
  {
    "nome": "emissao",
    "rotulo": "Emissão e integralização",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "ate-2026",
        "rotulo": "Até 31/12/2026, isenta"
      },
      {
        "valor": "de-2027",
        "rotulo": "De 01/01/2027 em diante, IR de 5%"
      }
    ]
  },
  {
    "nome": "cdiAno",
    "rotulo": "CDI anual de referência em percentual",
    "tipo": "numero",
    "passo": "0.01"
  }
];
export const EXEMPLO = {
  "valor": 50000,
  "taxaCdi": 90,
  "prazoMeses": 24,
  "emissao": "de-2027",
  "cdiAno": 13.65
};
export const REGRAS = {
  "lei": {
    "fonte": "Lei 15.588/2026, arts. 36, 38 e 40, publicada em 16/12/2026: IR de 5% na fonte sobre rendimento de LCI, LCA, CRI, CRA e LIG de pessoa física a partir de 01/01/2027; título emitido e integralizado até 31/12/2026 segue isento até o vencimento, inclusive em mercado secundário",
    "dataFonte": "2026-12-16"
  },
  "selic": {
    "fonte": "Copom de dezembro de 2026 via fontes financeiras de 19 a 28/12/2026: Selic mantida em 13,75% ao ano e Selic diária anualizada de referência do CDI em 13,65% ao ano",
    "dataFonte": "2026-12-19"
  },
  "comparativo": {
    "fonte": "Regras de IR de renda fixa para pessoa física e referência de poupança de 0,67% ao mês em 28/12/2026, conforme fontes financeiras de dezembro de 2026; CDB com alíquota regressiva de 22,5% a 15% conforme o prazo",
    "dataFonte": "2026-12-28"
  },
  "risco": {
    "fonte": "LCI e LCA com cobertura do FGC até o limite por CPF e instituição e carência comum do produto, conforme fontes financeiras de dezembro de 2026",
    "dataFonte": "2026-12-23"
  }
};
