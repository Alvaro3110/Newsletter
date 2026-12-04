# PRD — Plataforma Educacional Porto Bank (v1 — Fase 0)

## Visão
Plataforma educacional da **Porto Bank** para clientes, colaboradores e parceiros:
educação financeira na prática — conta digital, cartão, Pix, investimentos,
consórcio e financiamento — com catálogo de cursos, trilhas, progresso e
avaliação, dados em Google Sheets, arquivos no Drive e notificações por Gmail,
tudo em Google Apps Script.

Propósito da vertical: devolver e garantir a confiança financeira do brasileiro.
Slogan: “Nosso cuidado investido em você.”

## Personas
- **Aluno:** navega no catálogo, matricula-se, acompanha progresso, avalia o curso.
- **Instrutor:** publica material (Drive), acompanha progresso da turma.
- **Admin:** gerencia cursos, matrículas, triggers e relatórios.

## Fluxos (v1)
1. Aluno lista cursos → detalha → matricula-se (com Lock, sem duplicar).
2. Aluno conclui aulas → progresso atualizado → avaliação ao fim da trilha.
3. Admin recebe resumo diário por e-mail (job) e acompanha em Sheet.
4. E-mails transacionais passam pela fila `EmailQueue` (boas-vindas,
   lembrete de aula, certificado) — envio em lote por trigger, nunca
   direto no request do aluno (ver `src/gas/EmailService.gs`).

## Catálogo (v0.3.0)
| ID | Curso | Trilha | Duração |
|---|---|---|---|
| CUR-001 | Conta Digital Porto Bank — Primeiros Passos | Conta Digital | 60 min |
| CUR-002 | Cartão e Pix com Segurança | Pagamentos | 45 min |
| CUR-003 | Investimentos para Começar | Investimentos | 90 min |
| CUR-004 | Consórcio: Planejar a Conquista | Consórcio | 60 min |
| CUR-005 | Financiamento sem Susto | Crédito | 75 min |
| CUR-006 | Documentos com IA — Microsoft Copilot | Produtividade | 300 min |

O curso CUR-006 ensina a criar documentos com o Microsoft Copilot
(Word, Excel, PowerPoint, Outlook e Copilot Chat): prompts que funcionam,
documentos, planilhas, apresentações, e-mails e atas, projeto final e
boas práticas de privacidade. Desenho completo em `specs/COURSE_COPILOT.md`
e conteúdo em `content/courses/copilot-documentos-ia.json`.

## Fora do escopo (v1)
Gamificação, mobile nativo, pagamento, certificado digital assinado, relatório avançado / BI.

## Requisitos não-funcionais
- Execução GAS ≤ 5 min planejada; job em lotes com checkpoint.
- Resposta de listar < 2 s com 500 linhas.
- Identidade Porto Bank em toda a UI (ver `specs/BRAND.md`).
- Exemplos e cursos são de educação financeira (Porto Bank), não de seguros.
- LGPD: só dados sintéticos em DEV; nenhum dado real em logs.
