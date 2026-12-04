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

## Fora do escopo (v1)
Gamificação, mobile nativo, pagamento, certificado digital assinado, relatório avançado / BI.

## Requisitos não-funcionais
- Execução GAS ≤ 5 min planejada; job em lotes com checkpoint.
- Resposta de listar < 2 s com 500 linhas.
- Identidade Porto Bank em toda a UI (ver `specs/BRAND.md`).
- Exemplos e cursos são de educação financeira (Porto Bank), não de seguros.
- LGPD: só dados sintéticos em DEV; nenhum dado real em logs.
