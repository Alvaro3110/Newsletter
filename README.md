# Porto Bank — Plataforma Educacional

![Porto Bank — Plataforma Educacional](assets/brand/porto-bank-logo.svg)

> **Propósito da Porto Bank:** devolver e garantir a confiança financeira do
> brasileiro através de soluções sólidas, humanas e disruptivas.
> **Nesta plataforma:** educação financeira na prática — conta digital, cartão,
> Pix, investimentos, consórcio e financiamento, com o cuidado Porto.
>
> **Slogan da vertical:** “Nosso cuidado investido em você.”

## Abrir no Antigravity — 3 passos

1. Baixe e extraia o zip, ou clone este repositório.
2. No Antigravity, **File → Open Folder…** e escolha a pasta `porto-bank-edu`
   (ou no terminal: `antigravity .` na raiz do projeto).
3. Aguarde a indexação terminar, abra o Agent Manager e cole o prompt da
   **Fase 0** de `.antigravity/prompts/fase-00.md` — começando com `/swarm`.

Passo a passo completo: [`COMO_ABRIR_NO_ANTIGRAVITY.md`](COMO_ABRIR_NO_ANTIGRAVITY.md)

> O `/swarm` precisa de **Git** para criar worktrees isoladas por worker — sem Git,
> os workers colidem nos mesmos arquivos. Se extraiu do zip, rode `git init` na raiz
> (passo 1b em `COMO_ABRIR_NO_ANTIGRAVITY.md`) antes do primeiro swarm.

## Como funciona o Harness

1. Leia `.antigravity/HARNESS.md` — regras globais e Definition of Done.
2. Leia `.antigravity/SWARM.md` — como rodar cada fase com `/swarm`.
3. Leia `.antigravity/GUARDRAILS.md` — G01–G10, as regras que nunca podem ser quebradas.
4. Rode **uma fase por vez**, na ordem, com o prompt em `.antigravity/prompts/fase-XX.md`.
5. Só avance depois do humano escrever `APROVADO FASE X`.

```
Fase 0 → Setup do Harness e Specs
Fase 1 → Arquitetura e MVP
Fase 2 → Integrações Apps Script (Sheets / Drive / Forms / Gmail / Jobs)
Fase 3 → Interface e Fluxos Educacionais
Fase 4 → Testes, Validação e Deploy
```

## Telas (v0.3.0)

SPA em `src/web/index.html`, sem bibliotecas externas, navegação por hash:

| Rota | Tela |
|---|---|
| `#/` | Home — hero Porto Bank, curso em destaque, trilhas, progresso |
| `#/cursos` | Catálogo — busca e filtro por trilha |
| `#/curso/:id` | Detalhe do curso — módulos, aulas, progresso |
| `#/aula/:curso/:aula` | Aula — objetivos, conteúdo, prompts copiáveis, exercício, concluir |
| `#/progresso` | Meu progresso — geral e por curso |

O frontend chama o backend por `google.script.run` quando roda no Apps
Script e usa dados embutidos + `localStorage` como fallback fora do GAS
(modo demonstração). Layout responsivo e acessível (skip link, landmarks,
foco na troca de rota, `prefers-reduced-motion`).

## E-mail (v0.3.0)

E-mails transacionais passam pela fila `EmailQueue`: `POST /api/email/enqueue`
enfileira (templates `boas-vindas`, `lembrete-aula`, `certificado` ou corpo
explícito) e um trigger a cada 30 min chama `processEmailQueue()`, que envia
em lote respeitando a cota diária (100/dia consumer, 1500 Workspace).
Status em `GET /api/email/status`. Detalhes em `docs/RUNBOOK.md` e
`docs/TRIGGERS.md`.

## Cursos (v0.3.0)

Conta Digital, Cartão e Pix, Investimentos, Consórcio, Financiamento e o
novo **Documentos com IA — Microsoft Copilot** (6 módulos, 14 aulas):
prompts que funcionam, Word, Excel, PowerPoint, Outlook, atas, projeto
final e privacidade. Conteúdo em `content/courses/copilot-documentos-ia.json`,
desenho em `specs/COURSE_COPILOT.md`.

## Estrutura — pronta para o Antigravity

```
porto-bank-edu/
  AGENTS.md                     Instruções que o agente lê ao abrir o projeto
  GEMINI.md                     Resumo executivo lido pelo Antigravity em toda sessão
  COMO_ABRIR_NO_ANTIGRAVITY.md  Passo a passo de importação + primeiro /swarm
  .antigravity/
    rules.md                    Regras do projeto (lidas pelo Antigravity)
    HARNESS.md  GUARDRAILS.md  SWARM.md
    prompts/fase-00.md … fase-04.md   Prompts /swarm prontos, um por fase
    subagents/                  coordinator, verifier, gas-implementer, docs
  .vscode/
    settings.json  extensions.json
  specs/                        PRD, arquitetura, dados, API, segurança, marca, curso Copilot
  src/gas/                      Backend Apps Script (Code.gs, Router.gs, EmailService.gs, ProgressService.gs, CourseCatalog.gs, SheetsUtil.gs)
  src/web/                      Frontend SPA HtmlService (Home, catálogo, aula, progresso)
  content/courses/              Conteúdo de cursos em JSON (fonte de verdade)
  assets/brand/                 Logo Porto Bank + tokens
  docs/                         Documentação viva — atualizada em toda fase (DoD)
  tests/                        Dados sintéticos + checklists de Gate
  config/                       env.example.json — nunca commitar IDs/segredos reais
```

## Marca Porto Bank — resumo

- **Holding:** Porto (desde 12/04/2022). Verticais: Porto Seguro, Porto Saúde e **Porto Bank**.
- **Como a marca é formada:** símbolo da vela + logotipo Porto, complementado com o
  descritivo da vertical — no nosso caso, **Bank**. Cada vertical recebe uma cor
  própria, mas todas derivam do azul da Porto.
- **Símbolo:** a **vela**, com 3 listras na versão 2022, sempre antecedendo a palavra Porto.
- **Cor-base:** o **azul tradicional da Porto**, com paleta de apoio colorida e diversa.
- **Tipografia:** **Porto Roobert**, customizada, de formas arredondadas.
- **Tom:** simples, leve, humano, confiável. “Nosso cuidado investido em você.”

Detalhes, tokens e regras de uso em `specs/BRAND.md` e `assets/brand/README.md`.

> ⚠️ **Logo:** `assets/brand/porto-bank-logo.svg` é um **placeholder recriado**
> (vela de 3 listras + “Porto” + “Bank”) para protótipo interno. **Antes de qualquer
> uso externo ou produção, substitua pelo arquivo oficial** do portal de marca da Porto.
> Fonte oficial da identidade: https://blog.portoseguro.com.br/brand

## Stack

| Camada | Tecnologia |
|---|---|
| Backend | Google Apps Script (V8), `doGet` / `doPost`, HtmlService / ContentService |
| Dados | Google Sheets (operacional) + Drive (arquivos) |
| Entrada / e-mail | Google Forms + GmailApp (fila `EmailQueue` + lote por trigger) |
| Versionamento | clasp + Git — `push` ≠ `deploy` |
| Orquestração | Google Antigravity — `/swarm` por fase, `@verifier` obrigatório |
| Frontend | SPA HtmlService + `google.script.run` (fallback mock/localStorage), tokens Porto Bank em `assets/brand/brand-tokens.css` |
| Conteúdo | JSON em `content/courses/` (fonte de verdade, embutido no frontend) |

## Regras de ouro (resumo)

- Nenhuma execução planejada > 5 min (limite GAS: 6 min).
- Nenhuma escrita em Sheet dentro de loop — batch `getValues()` / `setValues()`.
- Toda escrita concorrente usa `LockService`.
- Todo endpoint retorna `{success, data, error:{code,message}}`.
- `clasp push` sem `clasp deploy` não conta como entregue.
- Nenhum dado real de aluno/cliente em DEV. Só dados sintéticos.
- Documentação atualizada é parte do Gate — sem docs, a fase não fecha.

## Status

| Fase | Status |
|---|---|
| 0 — Setup | ✅ Concluída — harness, specs e esqueleto |
| 1 — MVP | 🟡 Em andamento — Router, catálogo, progresso e SPA (v0.3.0) |
| 2 — Integrações | 🟡 Em andamento — fila de e-mail via GmailApp (v0.3.0) |
| 3 — Interface | 🟡 Em andamento — telas Home/Cursos/Aula/Progresso (v0.3.0) |
| 4 — Deploy | ⬜ Não iniciada |

Ver `docs/CHANGELOG.md` para o histórico.
