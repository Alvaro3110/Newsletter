# Changelog — Plataforma Educacional Porto Bank

Formato: Keep a Changelog. Versões: [Unreleased] / [x.y.z] - data.

## [Unreleased]

## [0.3.1] - 2026-12-04
### Added
- `GEMINI.md` na raiz — resumo executivo lido automaticamente pelo
  Antigravity em toda sessão (sem frontmatter, always-on): o que é o
  projeto, mapa de arquivos, método `/swarm` por fase e as regras que
  nunca podem ser quebradas. Aponta para `.antigravity/HARNESS.md`,
  `GUARDRAILS.md` e `SWARM.md` como fontes completas.

## [0.3.0] - 2026-12-04
### Added
- E-mail via Apps Script: `src/gas/EmailService.gs` — fila em Sheet
  `EmailQueue`, `processEmailQueue()` em lote com LockService, guarda de
  cota diária (100/dia consumer, 1500 Workspace, configurável) e templates
  `boas-vindas`, `lembrete-aula`, `certificado` e genérico; endpoints
  `POST /api/email/enqueue` e `GET /api/email/status`; trigger a cada
  30 min documentado em `docs/TRIGGERS.md` (1 de 20)
- Frontend SPA em `src/web/index.html`: Home (hero, curso em destaque,
  trilhas, progresso), catálogo com busca e filtro por trilha, detalhe do
  curso, tela de aula (objetivos, conteúdo, prompts copiáveis, exercício,
  marcar como concluída) e tela de progresso; navegação por hash;
  `google.script.run` com fallback para dados mock e `localStorage`
- Progresso: `src/gas/ProgressService.gs` — `POST /api/progress/complete`
  (`concluirAula`, idempotente, com Lock) e `getProgresso`, na aba
  `Progresso` (ADR 0001)
- Novo curso **Documentos com IA — Microsoft Copilot** (CUR-006, 6 módulos,
  14 aulas, 300 min) em `content/courses/copilot-documentos-ia.json` e
  `specs/COURSE_COPILOT.md`; catálogo ampliado com Consórcio (CUR-004) e
  Financiamento (CUR-005)
- `src/gas/CourseCatalog.gs` (catálogo servido pelo backend) e
  `src/gas/SheetsUtil.gs` (config, Sheets, validação); `Router.gs` com
  roteamento por `action` e `Code.gs` servindo o SPA no `doGet`
### Changed
- `appsscript.json`: sem alteração — o escopo `gmail.send` já estava
  presente desde a v0.1; nenhum escopo novo foi necessário
- Specs atualizadas: `API_CONTRACT.md` (novas actions e rotas),
  `DATA_MODEL.md` (aba `EmailQueue`), `PRD.md` (catálogo e fluxo de
  e-mail), `ARCHITECTURE.md` (SPA, fila de e-mail, JSON de conteúdo)

## [0.2.0] - 2026-12-03
### Changed
- Marca trocada de Porto Seguro para **Porto Bank**: logo (vela + “Porto” + “Bank”),
  tokens `--porto-bank-*`, PRD e frontend agora com educação financeira
  (conta digital, cartão, Pix, investimentos, consórcio, financiamento)
### Added
- Estrutura pronta para Antigravity: `AGENTS.md`, `.antigravity/rules.md`,
  `.antigravity/subagents/`, `.vscode/settings.json` + `extensions.json`,
  `COMO_ABRIR_NO_ANTIGRAVITY.md`, repositório Git inicializado
- Logo Porto Bank em `assets/brand/porto-bank-logo.svg` (+ versão branca)

## [0.1.0] - 2026-12-03
### Added
- Harness completo: HARNESS.md, GUARDRAILS.md (G01–G10), SWARM.md com pesquisa oficial /swarm
- Prompts /swarm prontos por fase (fase-00 a fase-04)
- Specs v1: PRD, ARCHITECTURE, DATA_MODEL, API_CONTRACT, SECURITY, BRAND
- Marca Porto aplicada: logo placeholder (vela 3 listras), tokens em assets/brand/brand-tokens.css
- Esqueleto GAS: Code.gs (doGet/doPost + envelope), Router.gs, appsscript.json (escopos mínimos)
- Casca do frontend em src/web/index.html com logo Porto
