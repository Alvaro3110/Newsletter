# BRAND — Porto Bank · Identidade visual aplicada à plataforma educacional

> Fonte oficial: https://blog.portoseguro.com.br/brand
> Pesquisa feita em 03/12/2026. O manual oficial de marca da Porto não publica
> os códigos hex neste blog — os tokens abaixo são **provisórios, de trabalho**,
> e devem ser validados no manual oficial antes de produção.

## 1. A marca — Porto Bank dentro do ecossistema Porto

- Em **12 de abril de 2022**, a Porto Seguro passou a ser chamada apenas **Porto**
  (a holding), assumindo o apelido que já tinha.
- A casa ficou com três verticais claras: **Porto Seguro, Porto Saúde e Porto Bank**.
- As marcas derivam diretamente da Holding: são compostas pelo **símbolo da vela**,
  pelo **logotipo Porto**, complementado com o **descritivo da atuação da vertical**.
  Cada uma delas recebe uma cor específica, mas todas derivam do azul da Porto.
- **Porto Bank** é a vertical financeira: conta digital, cartão de crédito,
  investimentos, consórcio, financiamento e Pix — com a Conta Protegida.
- **Propósito da Porto Bank:** “Devolver e garantir a confiança financeira do
  brasileiro através de soluções sólidas, humanas e disruptivas.”
- **Slogan da vertical:** “Nosso cuidado investido em você.”
- Propósito da holding: “Ser cada vez mais um porto seguro para as pessoas
  e para os seus sonhos.”

## 2. Logo Porto Bank — como é formado

```
[vela 3 listras]  Porto
                  Bank
```

- **Vela:** o elemento mais reconhecível da marca. Na mudança de 2022 ela ganha
  ainda mais protagonismo, passando a anteceder a marca e performando melhor
  nos ambientes digitais. Mesmo aplicada só como símbolo, é possível reconhecer a Porto.
- **Versão 2022: a vela tem 3 listras** (antes 4), desenho simplificado, traços minimalistas.
- **Palavra:** “Porto” em destaque + “Bank” como descritivo da vertical, abaixo
  ou ao lado, sem competir com “Porto”.
- Regra de uso: a vela **sempre antecede** a palavra “Porto”. Nunca rotacione,
  estique, recoloque ou redesenhe a vela. Nunca use a vela sozinha como botão
  sem rótulo acessível. Nunca escreva “PortoBank” grudado no logo oficial —
  no texto corrido use **Porto Bank**.

## 3. Cores

- **Base: o azul tradicional da Porto**, com o tom levemente ajustado em 2022.
- **Paleta de apoio:** mais colorida e diversa, para expandir o universo e conectar
  com o mundo digital.
- **Cada sub-marca tem cor própria**, mas todas derivam do azul da Porto.
  A cor específica da Porto Bank deve ser confirmada no manual oficial —
  neste projeto ela é tratada como **azul Porto Bank, derivado do azul Porto**,
  com acento turquesa/verde-água de apoio (cartão e app usam tons de azul).
- Azul transmite confiança, responsabilidade e segurança — por isso é a cor-base.

### Tokens de trabalho (PROVISÓRIO — validar no manual oficial)

| Token | Valor | Uso |
|---|---|---|
| `--porto-bank-blue` | `#0057A8` | Cor primária, botões, links, header |
| `--porto-bank-blue-dark` | `#003E7E` | Header escuro, footer |
| `--porto-bank-blue-light` | `#2E86D6` | Hover, destaques |
| `--porto-bank-accent` | `#00A9A5` | Acento Porto Bank (apoio), progresso, ícones |
| `--porto-bank-sky` | `#7FC4F0` | Fundos suaves |
| `--porto-bank-ink` | `#12263A` | Texto principal |
| `--porto-bank-bg` | `#F4F7FB` | Fundo da aplicação |
| `--porto-bank-success` | `#1B9E6B` | Concluído / aprovado |
| `--porto-bank-warning` | `#F2A900` | Atenção |
| `--porto-bank-danger` | `#D64545` | Erro |

Compatibilidade: os tokens antigos `--porto-blue` etc. continuam definidos em
`assets/brand/brand-tokens.css` como apelidos dos tokens `--porto-bank-*`.
Nenhum worker pode inventar um azul novo no CSS.

## 4. Tipografia

- **Porto Roobert** — customizada especialmente para a Porto, de **formas arredondadas**,
  traduzindo carisma e empatia.
- Neste projeto (sem a fonte licenciada instalada): usar sistema arredondado
  (`system-ui, "Segoe UI", Roboto, sans-serif`) com pesos 400 / 600 / 700 e
  nunca usar fonte serifada ou condensada na UI.
- Hierarquia: título 24–28px bold · subtítulo 16px · corpo 15px · legenda 13px.

## 5. Tom e ilustração — Porto Bank

- **Tom:** simples, leve, humano, direto — finanças sem jargão de banco.
  Celebrar progresso (“Você concluiu mais uma aula — nosso cuidado investido em você.”);
  erro sempre com próximo passo claro.
- **Ilustrações:** inspiradas em carisma e simplicidade, situações cotidianas
  (conta, cartão, Pix, planejamento) traduzidas de forma leve.
- Na plataforma educacional: os exemplos são financeiros — conta digital, cartão,
  Pix, investimentos, consórcio, financiamento — nunca exemplos de seguro auto/residencial.

## 6. Logo — arquivos e regras

| Arquivo | Uso |
|---|---|
| `assets/brand/porto-bank-logo.svg` | **Principal — placeholder recriado** (vela 3 listras + “Porto” + “Bank”). Uso interno / protótipo. |
| `assets/brand/porto-bank-logo-white.svg` | Versão branca para fundo azul escuro. |
| `assets/brand/porto-logo.svg` | Alias do principal, para compatibilidade com arquivos antigos. |
| `assets/brand/README.md` | Como substituir pelo oficial + checklist de verificação. |

**Regras:**
1. Substituir os placeholders pelo arquivo oficial **antes de qualquer uso externo
   ou produção**. O logo é marca registrada da Porto Seguro S.A. / Porto Bank S.A.
2. Área de respiro mínima: altura da vela ao redor do logo. Nada encosta no logo.
3. Nunca mudar as cores do logo, nunca aplicar gradiente, sombra ou contorno.
4. Versão mínima legível: 160px de largura (web, com “Bank”) / 32px (símbolo isolado).
5. Fundo: branco ou azul Porto Bank escuro. Nunca sobre foto sem véu de contraste.
6. `alt="Porto Bank"` em todo `<img>` do logo.

## 7. Aplicação na plataforma (checklist do @verifier, Fase 3)

- [ ] Header com logo Porto Bank + “Porto Bank Educa”
- [ ] Botão primário = `--porto-bank-blue`, hover = `--porto-bank-blue-light`
- [ ] Fundo = `--porto-bank-bg`, texto = `--porto-bank-ink`
- [ ] Nenhuma cor fora de `brand-tokens.css`
- [ ] Logo com `alt="Porto Bank"`, respiro e tamanho mínimo respeitados
- [ ] Exemplos e cursos são de educação financeira (Porto Bank), não de seguros
