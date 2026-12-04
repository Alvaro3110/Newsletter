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

## EmailQueue
| Coluna | Tipo | Regra |
|---|---|---|
| id | string | PK, `EML-<timestamp>-<rand>` |
| to | string | e-mail válido (validado no servidor, G05) |
| subject | string | obrigatório, ≤ 200 caracteres |
| bodyHtml | string | obrigatório, ≤ 100000 caracteres |
| template | string | `boas-vindas \| lembrete-aula \| certificado \| ''` (vazio = corpo explícito) |
| status | string | `pending \| sent \| failed` |
| attempts | number | 0–3 (máx. 3 tentativas de envio) |
| createdAt | datetime | ISO 8601 |
| sentAt | datetime | ISO 8601, vazio até o envio |
| error | string | última mensagem de erro (≤ 200 caracteres, sem stack) |

Regras: só `processEmailQueue()` escreve `status`/`attempts`/`sentAt`/`error`
(em lote, com LockService); `enqueueEmail()` só insere itens `pending`.
Cota diária guardada em `PropertiesService` (`EMAIL_SENT_AAAA-MM-DD`;
limite em `EMAIL_DAILY_QUOTA`, padrão 100/dia consumer, 1500 Workspace).
