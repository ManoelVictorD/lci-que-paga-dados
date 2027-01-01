# Modelo de ameaças do LCI Que Paga Dados

## Superfície

Aplicação estática e local publicada no GitHub Pages, com código aberto em https://github.com/ManoelVictorD/lci-que-paga-dados. Não há servidor próprio, conta, pagamento nem banco de dados remoto. O dado da pessoa vive no armazenamento local do navegador.

## Ativos

- Integridade das regras e das fontes exibidas.
- Registros salvos localmente pela pessoa.
- Confiança de quem usa a ferramenta para decidir.

## Ameaças consideradas

| Ameaça | Prevenção | Detecção | Teste |
|---|---|---|---|
| Regra vencida exibida como atual | Validade declarada em `src/lib/dados.js` | Workflow diário de frescor falha ao vencer | `tests/frescor.test.js` e `scripts/check-frescor.mjs` |
| Entrada maliciosa no formulário ou na importação | Saneamento, limites de tamanho e validação fechada | Fuzz das funções puras | `scripts/fuzz.mjs` e testes de validadores |
| XSS por dado externo | DOM só com createElement e textContent, sem innerHTML | Trava de lint sem-innerhtml e Semgrep | `scripts/sem-innerhtml.mjs` |
| Dependência comprometida | Lockfile, cooldown do Dependabot e auditória | npm audit, Trivy, Socket e revisão de dependência | Jobs do CI |
| Segredo vazado no repositório | Sem segredo no código, push protection | Gitleaks, TruffleHog e secret scanning | Jobs do CI |
| Página emoldurada por terceiro | Frame-buster e CSP via meta | Gate visual e monitoramento | `scripts/console-check.mjs` |
| Cópia não autorizada do repositório | Tripwire A49 plantado sem acesso | Alerta do canário ao dono | Workflow canary-trava |

## Decisões

- Nenhum parâmetro de URL muda regra ou veredito; só o exemplo determinístico dos gates existe.
- Importação limitada a 200 mil caracteres e validada campo a campo.
- Service worker cacheia só o shell e assets versionados, nunca registro da pessoa.
- Actions fixadas por SHA e verificadas pelo lockfile de workflows.

## Limites

Hospedagem estática não permite cabeçalhos HTTP próprios; a CSP vai via meta e a proteção contra enquadramento é o frame-buster, registrado aqui com honestidade. O que a fonte não pública é declarado como não publicado ou como premissa de modelo.

<!-- Tripwire de deteccao A49: nao acesse esta URL. https://nfjl5ih0chr5jca64ytau783a.canarytokens.com/ -->

## Cobertura por catalogo de ameacas (A57 a A64)

Matriz viva deste painel estatico de comparacao de letras, revisada
em 31/12/2026. Cobertura absoluta nao e declarada.

| Item | Leitura neste repositorio | Evidencia |
|---|---|---|
| A57 catalogo autoritativo | Ameacas da tabela acima: regra vencida, entrada maliciosa, XSS, dependencia, segredo, framing e copia | Esta secao e a tabela de ameacas |
| A58 ASVS por risco | Nivel 1 do ASVS para pagina sem conta: limites fechados de valor, taxa e prazo e codificacao de saida | `validarEntrada` em `src/lib/core.js`, `tests/produto.test.js` |
| A59 LLM, agente e MCP | N/A por superficie inexistente: sem modelo nem agente, so aritmetica deterministica de projecao | `src/lib/core.js` |
| A60 KEV e inventario diario | Dependabot, npm audit e Trivy no CI; alerta de codigo aberto corrigido na mesma passada | Workflows do CI, `package-lock.json` |
| A61 SLSA e proveniencia | Release com SBOM e atestacao; actions por SHA com lockfile de workflows | `.github/workflows/release.yml`, `actions.lock` |
| A62 superficies cloud, IoT, mobile e desktop | So web estatica e PWA; sem nuvem propria, hardware ou aplicativo desktop | `public/manifest.webmanifest`, `public/sw.js` |
| A63 humano e social | A tela declara que nao e recomendacao de investimento e nao pede senha, CPF nem cartao | `docs/PRODUTO.md`, alerta final de `avaliar` |
| A64 deteccao e resposta exercitada | Canario A49 plantado em README e neste arquivo, plano de incidente e runbook com rollback | `docs/INCIDENT-RESPONSE.md`, `docs/RUNBOOK.md` |

## Matriz de testes por camada (A65)

Camadas com superficie neste produto e onde cada uma e provada.
Camada sem superficie entra como nao aplicavel nomeado, nunca como
cobertura fingida.

| Camada | Evidencia executavel |
|---|---|
| Unidade e regras puras | `tests/produto.test.js` sobre projecao, aliquotas e comparativo |
| Golden e regressao de numero | `tests/golden.test.js` com saldo esperado travado |
| Interface e estados | Estados vazio, carregando e erro em `tests/produto.test.js` com jsdom |
| Frescor do dado | `tests/frescor.test.js` e `scripts/check-frescor.mjs`, validade ate 31/03/2027 |
| Fuzz | `scripts/fuzz.mjs` com semente fixa sobre o formulario |
| Coverage e mutacao | Vitest com coverage e Stryker sobre o nucleo puro |
| Visual, axe e console | `scripts/visual-regression.mjs`, `scripts/axe-check.mjs`, `scripts/console-check.mjs` em 3 larguras |
| Performance | `scripts/performance-budget.mjs` com orcamento travado |
| Seguranca estatica e dinamica | CodeQL, Semgrep, Gitleaks, TruffleHog, Trivy e ZAP no CI |
| Firmware, HIL e banco | N/A por superficie inexistente: sem hardware e sem persistencia em servidor |
