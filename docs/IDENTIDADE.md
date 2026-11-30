# Identidade visual · fullstack≡

<img src="marca/simbolo.svg" width="72" alt="Símbolo f com três barras">

## Conceito

Full-stack é atravessar camadas: navegador, API e banco. A marca nasce dessa **pilha**.

- As **três barras azul-céu** (`≡`) são a assinatura: front, API e dados, empilhados. No site, elas
  se esticam de leve quando o mouse passa sobre o logo.
- O **símbolo `f≡`** é a versão compacta: a inicial com a pilha, para favicon e ícone de app.
- O **wordmark `fullstack≡`** aparece no topo do site, nos cards e no `curl`.

### Parentesco com a família os.eti.br

Mesma construção do portfólio [marc.os.eti.br](https://marc.os.eti.br) e dos outros sites:
quadrado escuro de cantos arredondados, letra desenhada com traços e um sinal de cor. No `m·` o
sinal é um ponto dourado; no `v_` do vibecoding, um cursor âmbar; no `a/` do Aprenda Angular, uma
barra rosa; no `f≡`, três barras azul-céu.

## Símbolo

Arquivo: [`marca/simbolo.svg`](marca/simbolo.svg) (igual a `public/favicon.svg`).

Construção, numa grade de 32 × 32:

| Elemento | Medida |
|---|---|
| Quadrado | 32 × 32, cantos com raio 7, preenchido `#0a0a0a` |
| "f" | haste de (10; 24,6) até a curva de raio 3,6 no topo, terminando em (15,2; 7,4); travessão de 6,8 a 14,2 na altura 14,2; espessura 2,6, pontas arredondadas, `#e2e2e2` |
| Barras | três retângulos 8 × 2,6 em x = 18,2 e y = 12,6 / 17,4 / 22,2, cantos com raio 1, `#38bdf8` |

**Regras de uso**
- Margem livre de pelo menos ¼ da largura do símbolo em volta.
- Não troque a cor das barras, não gire, não aplique sombra nem contorno.
- Tamanho mínimo: 16 px (aba do navegador).

## Wordmark

`fullstack` em **Inter Semibold**, espaçamento −0,02 em, seguido das três barras (no código:
`.camadas` em `src/app/app.css`).

## Cores

Os nomes são os das variáveis CSS em `src/styles.css`. Contrastes pela WCAG 2.1
(texto normal precisa de pelo menos 4,5:1).

### Tema escuro (padrão)

| Uso | Variável | Cor | Contraste com o fundo |
|---|---|---|---|
| Fundo | `--cor-fundo` | `#0a0a0a` | — |
| Cartões | `--cor-fundo-card` | `#111111` | — |
| Texto | `--cor-texto` | `#ededed` | 16,9:1 |
| Texto secundário | `--cor-texto-secundario` | `#8a8a8a` | 5,7:1 |
| Destaque (azul-céu) | `--cor-destaque` | `#38bdf8` | 9,2:1 |
| Concluído | `--cor-sucesso` | `#4ade80` | 11,4:1 |

### Tema claro

| Uso | Variável | Cor | Contraste com o fundo |
|---|---|---|---|
| Fundo (papel) | `--cor-fundo` | `#f7f6f2` | — |
| Cartões | `--cor-fundo-card` | `#ffffff` | — |
| Texto | `--cor-texto` | `#1a1a1a` | 16,1:1 |
| Texto secundário | `--cor-texto-secundario` | `#5c5b55` | 6,3:1 |
| Destaque em texto (azul escuro) | `--cor-destaque` | `#0369a1` | 5,5:1 |
| Concluído | `--cor-sucesso` | `#15803d` | 4,6:1 |

O azul-céu `#38bdf8` não tem contraste suficiente sobre o papel, por isso **texto e links** usam
`#0369a1` no tema claro. **Superfícies preenchidas** (botão principal, barras) continuam
`#38bdf8`, sempre com texto `#0a0a0a` por cima (9,2:1). A separação é feita por duas variáveis:
`--cor-destaque` (texto) e `--cor-destaque-fundo` (preenchimento).

### Alto contraste

| Tema | Fundo | Texto | Destaque |
|---|---|---|---|
| Escuro | `#000000` | `#ffffff` | `#7dd3fc` (12,6:1) |
| Claro | `#ffffff` | `#000000` | `#0c4a6e` (9,5:1) |

## Tipografia

- **Inter** para textos e títulos: 600 nos títulos e no wordmark, 400 no corpo.
- **JetBrains Mono** para tudo que é "de máquina": rótulos `// assim`, números, código, o
  rastro da página inicial e os ADRs.

## Linguagem visual

- **Rastro (trace):** a página inicial mostra o caminho de uma requisição como uma ferramenta de
  observabilidade, com barras proporcionais ao tempo de cada camada.
- **ADR:** as decisões têm numeração `ADR 001` e borda azul à esquerda.
- **Rótulos de comentário** (`// registro de decisões`) acima dos títulos, em mono e azul.
- Sem emojis como ícones: ícones em SVG de traço, herdando a cor do texto.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `public/favicon.svg` | Favicon em navegadores modernos |
| `public/favicon.ico` | Favicon de reserva (16, 32 e 48 px) |
| `public/apple-touch-icon.png` | Ícone ao salvar o site na tela inicial do celular (180 px) |
| `public/og-cover.png` | Card de compartilhamento (LinkedIn, WhatsApp), 1200 × 630 |
| `docs/marca/banner-escuro.png` · `banner-claro.png` | Banner do README do GitHub |
| `docs/marca/simbolo.svg` | Símbolo para avatar e outros usos |

Os PNGs foram gerados a partir do SVG e de um layout HTML renderizado no Chromium (Playwright).
