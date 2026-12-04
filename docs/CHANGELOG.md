# Changelog — Plataforma Educacional Porto Bank

Formato: Keep a Changelog. Versões: [Unreleased] / [x.y.z] - data.

## [Unreleased]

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
