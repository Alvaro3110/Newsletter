# Como abrir no Antigravity — Porto Bank Educa

> Tempo: ~5 minutos. Não precisa converter nada: o Antigravity abre a pasta
> como um Projeto, do jeito que ela está.

## 1. Baixar e extrair

1. Baixe o zip `porto-bank-edu.zip` e extraia.
2. Você terá uma pasta `porto-bank-edu/` com `README.md` na raiz.
   Se a pasta extraída tiver outra pasta dentro, abra a pasta **interna**,
   a que contém o `README.md`.

## 1b. Git (obrigatório para o /swarm — 1 minuto)

O `/swarm` precisa de Git para criar worktrees isoladas por worker.
Se você extraiu do zip (que vem sem a pasta `.git`), rode na raiz do projeto:

```
git init
git add -A
git commit -m "v0.2.0: Porto Bank Educa — Harness"
```

Se clonou o repositório, pule este passo — o Git já vem junto.

## 2. Abrir como Projeto no Antigravity

**No app standalone (recomendado para /swarm):**
1. Abra o Google Antigravity.
2. Clique no ícone **New Project** → **Add Folder**.
3. Selecione a pasta `porto-bank-edu` → **Create**.

**Ou pelo menu / terminal:**
- `File → Open Folder…` → escolha `porto-bank-edu`
- ou no terminal, na raiz do projeto: `antigravity .`

**No VS Code com a extensão Antigravity:**
- Abra a pasta normalmente no VS Code. A extensão mantém seu perfil,
  extensões e atalhos — é o caminho mais seguro se você já vive no VS Code.

## 3. Esperar a indexação

- Aguarde o indicador de indexação na barra de status terminar.
- Não dispare tarefa antes disso: a qualidade do agente cai se ele
  trabalhar antes de indexar o código.

## 4. Rodar a primeira fase com /swarm

1. Abra o Agent Manager (`Cmd+Shift+A` / `Ctrl+Shift+A`).
2. Digite `/swarm`, pressione `Tab`.
3. Cole o prompt de `.antigravity/prompts/fase-00.md` (a partir de `/swarm`).
4. Clique em **Open the Swarm UI** na resposta do coordinator.
5. Acompanhe nas abas **Board / Members / Graph**.
6. Ao fim, o coordinator reporta o Gate. Você aprova com `APROVADO FASE 0`
   e só então roda a `fase-01.md`.

## 5. O que o Antigravity já encontra pronto neste projeto

| Arquivo | Para que serve no Antigravity |
|---|---|
| `AGENTS.md` | Instruções lidas pelo agente ao abrir o projeto |
| `.antigravity/rules.md` | Regras do projeto (Harness, guardrails, marca) |
| `.antigravity/subagents/*.md` | Subagentes customizados: coordinator, verifier, gas-implementer, docs |
| `.vscode/settings.json` | Editor: formatação, fim de linha, arquivos a esconder |
| `.vscode/extensions.json` | Extensões recomendadas |
| `.gitignore` / `.claspignore` | Nunca commitar `.clasprc.json` nem `env.json` |
| `.git/` | Repositório Git inicializado — o `/swarm` precisa dele para worktrees |

## 6. Se der erro

| Sintoma | O que fazer |
|---|---|
| Antigravity não acha o projeto | Confira se abriu a pasta que contém o `README.md`, não a pasta-mãe do zip |
| Agente não lê as regras | Confira se `.antigravity/rules.md` e `AGENTS.md` estão na raiz |
| Swarm não divide o trabalho | Cole o prompt inteiro da fase, com o mapa de workers — não resuma |
| `clasp` não encontrado | Fase 0 instala/configura; não rode `clasp push` antes do Gate da Fase 0 |
