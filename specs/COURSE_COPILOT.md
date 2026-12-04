# COURSE_COPILOT — Documentos com IA: Microsoft Copilot (CUR-006)

## Visão
Curso de produtividade para qualquer pessoa que cria documentos no
Microsoft 365: aprender a usar o Copilot para ganhar tempo sem perder
qualidade — e sem expor dados sensíveis. O aluno termina o curso com um
kit de documentos real (Word + Excel + PowerPoint + Outlook) e um
checklist pessoal de boas práticas.

- **Público:** qualquer pessoa que cria documentos, planilhas,
  apresentações e e-mails no Microsoft 365. Sem pré-requisito técnico.
- **Nível:** iniciante. **Duração:** 300 min (5 h), 6 módulos, 14 aulas.
- **Regra de ouro:** a IA rascunha, você revisa. Todo conteúdo gerado
  passa por revisão humana antes de ir para fora.

## Fonte de verdade
`content/courses/copilot-documentos-ia.json` — módulos, aulas, objetivos,
conteúdo, exemplos de prompt e exercícios. O frontend (`src/web/index.html`)
embute esse JSON (o `clasp` só envia `.gs`/`.html`; ver `docs/ARCHITECTURE.md`)
e o catálogo do backend (`src/gas/CourseCatalog.gs`) espelha metadados,
resumo e exercício de cada aula. Ao editar o curso, atualize o JSON
primeiro e sincronize os dois espelhos — os ids de aula (`COP-1-1` …)
são o contrato entre eles.

## Módulos
| Módulo | Título | Aulas | Foco |
|---|---|---|---|
| 1 | O que é o Copilot e onde ele vive | 2 | Conceito, limites, Word/Excel/PowerPoint/Outlook/Copilot Chat |
| 2 | Prompts que funcionam | 3 | Objetivo + contexto + formato; insumos; iteração |
| 3 | Documentos no Word com Copilot | 3 | Criar, resumir, reescrever, formatar e revisar |
| 4 | Planilhas e apresentações | 2 | Excel (fórmulas, análise, gráficos) e PowerPoint (slides) |
| 5 | E-mails e atas | 2 | Outlook (rascunhos, resumos) e atas de reunião |
| 6 | Projeto final e boas práticas | 2 | Kit de 4 peças; privacidade, revisão humana, checklist |

## Estrutura de cada aula
Título, duração estimada, 2–3 objetivos, conteúdo (3–5 parágrafos),
2–3 exemplos de prompt prontos para copiar, 1 exercício prático.

## Avaliação
- Progresso por aula concluída (aba `Progresso`, como os demais cursos).
- Projeto final (Módulo 6, aula 1): kit de 4 documentos sobre um tema
  real, revisado e apresentado a outra pessoa para retorno.
- Certificado: ao concluir as 14 aulas, o aluno recebe o e-mail de
  certificado (template `certificado` da fila `EmailQueue`).

## Fora do escopo
Copilot Studio, agentes personalizados, automações com Power Automate,
conteúdo avançado de fórmulas do Excel e uso de IA em dados reais de
clientes (só dados sintéticos em DEV — G07).
