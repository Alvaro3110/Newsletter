# DATA_MODEL — Sheets (fonte operacional)

> IDs de Sheets são configurados em `config/env.json` (nunca commitado).
> Todas as tabelas abaixo usam dados sintéticos em DEV.

## Cursos
| Coluna | Tipo | Regra |
|---|---|---|
| id | string | PK, `CUR-001` |
| titulo | string | obrigatório |
| descricao | string | |
| trilha | string | |
| duracao_min | number | > 0 |
| ativo | boolean | |

## Matriculas
| Coluna | Tipo | Regra |
|---|---|---|
| id | string | PK |
| aluno_email | string | e-mail válido, domínio Porto em prod |
| curso_id | string | FK → Cursos.id |
| status | string | `ativa \| concluida \| cancelada` |
| criado_em | datetime | ISO 8601 |

Unicidade: um aluno não tem duas matrículas `ativa` no mesmo curso (garantido com LockService).

## Progresso
| Coluna | Tipo | Regra |
|---|---|---|
| matricula_id | string | FK |
| aula_id | string | |
| concluida | boolean | |
| concluida_em | datetime | |

## Avaliacoes
| Coluna | Tipo | Regra |
|---|---|---|
| matricula_id | string | FK |
| nota | number | 1–5 |
| comentario | string | sanitizado (prefixar `'` se começar com `= + - @`) |
