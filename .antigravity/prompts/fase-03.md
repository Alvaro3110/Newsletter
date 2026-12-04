# Prompt /swarm — Fase 3 — Interface e Fluxos Educacionais

> Copie tudo abaixo (a partir de `/swarm`) e cole no Antigravity.
> Pré-requisito: `APROVADO FASE 2`.

```
/swarm Fase 3 — Interface e Fluxos Educacionais — Plataforma Educacional Porto Bank Bank.

Use apenas a API da Fase 2. Não crie endpoint novo sem atualizar specs/API_CONTRACT.md.
Leia .antigravity/HARNESS.md, GUARDRAILS.md e specs/BRAND.md (identidade Porto obrigatória na UI: logo, tokens em assets/brand/brand-tokens.css, Porto Roobert / sistema arredondado, tom simples e leve).

Divida em lanes sem colisão de arquivo:
- @web-catalogo — possui catálogo e detalhe do curso em src/web/ (não toca trilha nem progresso).
- @web-trilha — possui trilha de aprendizagem e progresso do aluno em src/web/ (não toca catálogo nem avaliação).
- @progresso-avaliacao — possui src/gas/services/ProgressService.gs e AvaliacaoService.gs, com LockService e validação no servidor.
- @guides — possui docs/guides/ALUNO.md, INSTRUTOR.md e specs/UX_FLOWS.md.
- @docs — possui README.md (como usar) e docs/CHANGELOG.md.

Frontend em HtmlService com google.script.run, estados de loading/erro e mensagem amigável em todo erro de API (nunca stack trace). Responsivo e acessível (contraste, foco, texto alternativo no logo).

Adicione um @verifier em modelo diferente dos workers. O verifier lê os diffs e só aprova se: (1) fluxo fim-a-fim funciona sem recarregar — listar > detalhar > matricular > ver progresso > concluir aula > avaliar, (2) checklist de 3 personas (aluno, instrutor, admin) sem erro bloqueador, (3) erro de rede/API mostra mensagem amigável, (4) logo e tokens Porto aplicados conforme specs/BRAND.md. O verifier NÃO edita código.

Só UM worker faz clasp push em dev nesta fase. Os demais NÃO rodam push/deploy.
Ao final, o coordinator reporta: prints/vídeo do fluxo, checklist das personas e docs atualizadas.
Pare e aguarde aprovação humana. NÃO avance para a Fase 4.
```
