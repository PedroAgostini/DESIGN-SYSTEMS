# Meridian Design System — Especificação completa

> **Meridian** é uma marca fictícia e original de infraestrutura de Internet (CDN, segurança, edge computing e IA na borda), criada como exercício de design. Nenhum ativo de marca de terceiros é utilizado.
>
> **Versão 2.0 · Julho 2026**
> Arquivo visual navegável: [`design-system.html`](design-system.html) · Homepage demo: [`ui_kits/website/index.html`](ui_kits/website/index.html) · Tokens: [`styles.css`](styles.css) + [`tokens/`](tokens/)

**Tagline:** *A rede que move a Internet.*

---

## Sumário

1. [Direção criativa](#1-direção-criativa)
2. [Identidade visual digital (cores)](#2-identidade-visual-digital)
3. [Tipografia](#3-tipografia)
4. [Grid e estrutura](#4-grid-e-estrutura)
5. [Componentes (especificação individual)](#5-componentes)
6. [Elementos gráficos do nicho](#6-elementos-gráficos-do-nicho)
7. [Motion design](#7-motion-design)
8. [Homepage](#8-homepage)
9. [Experiências interativas](#9-experiências-interativas)
10. [Iconografia](#10-iconografia)
11. [Fotografia e imagens](#11-fotografia-e-imagens)
12. [Acessibilidade e performance](#12-acessibilidade-e-performance)
13. [Tom de voz](#13-tom-de-voz)
14. [Tokens de design](#14-tokens-de-design)
15. [Implementação](#15-implementação)

---

## A marca

### Por que "Meridian"

Meridianos são as linhas invisíveis que organizam o planeta — referência universal de navegação, tempo e distância. É a metáfora exata do produto: uma malha invisível que organiza, roteia e protege o tráfego da Internet. O nome soa global, técnico e atemporal, sem recorrer aos clichês do setor ("cloud", "net", "fast").

### Logotipo

Globo em contorno com meridianos e **um nó Signal** (o ponto de presença) marcado sobre a linha — a rede inteira resumida a um gesto. Duas versões em `assets/`:

| Arquivo | Uso |
|---|---|
| `meridian-mark.svg` | sobre fundos escuros (traço Fog, nó Signal) |
| `meridian-mark-ink.svg` | sobre fundos claros (traço Ink, nó Signal) |

Wordmark: "meridian" em Space Grotesk 600, caixa baixa, tracking −0.02em. Área de proteção: a altura do "m" em todos os lados. Nunca esticar, rotacionar, recolorir o nó, ou aplicar sobre fotografia sem scrim.

### Produtos (fictícios)

| Produto | Domínio | Descrição |
|---|---|---|
| Meridian Edge | Entrega | CDN global, cache inteligente, roteamento por menor latência |
| Meridian Shield | Segurança | Mitigação de DDoS, WAF gerenciado, inteligência de ameaças |
| Meridian Gate | Acesso | Zero Trust, acesso corporativo sem VPN |
| Meridian Run | Compute | Funções serverless na borda, sem cold start |
| Meridian Store | Dados | Armazenamento distribuído sem taxas de egresso |
| Meridian Cortex | IA | Inferência de modelos na borda, agentes na malha |
| Meridian Pulse | Observabilidade | Analytics e logs em tempo real |

A nomenclatura segue o padrão **Meridian + substantivo concreto de uma sílaba forte** — fácil de falar, fácil de abreviar em CLI (`meridian run deploy`).

---

## 1. Direção criativa

### Conceito central: "A infraestrutura invisível, tornada visível."

A Internet funciona porque uma malha planetária de rotas, nós e proteções opera em silêncio absoluto. Ninguém vê o pacote atravessar o oceano; ninguém percebe o ataque absorvido. O redesign parte dessa tensão: **tornar visível — com elegância e precisão — aquilo que só funciona porque é invisível.** Pontos de presença, linhas de tráfego e pulsos de dados atravessam o layout como protagonistas, nunca como decoração.

### Personalidade visual

| Atributo | O que significa na prática |
|---|---|
| **Precisa** | alinhamentos exatos, escala 4px, mono para dados, tabular-nums em métricas |
| **Calma** | fundos profundos, movimento contido, uma cor de acento dominante |
| **Global** | globo e mapas como motivos recorrentes, cidades reais nos exemplos |
| **Técnica-premium** | terminais e código tratados como material editorial nobre, não como "easter egg de dev" |

A sofisticação está na **contenção**: o sistema nunca "grita tecnologia" (sem glitch, sem neon saturado, sem partículas gratuitas). Quem opera a Internet não precisa provar que é tecnológico.

### Sensações-alvo

- **Velocidade sem pressa** — feedback em 120ms, transições curtas e decisivas; nada de animações longas "cinematográficas".
- **Segurança sem medo** — ameaças são dados visualizados (pontos Ember absorvidos por anéis), nunca dramatização (caveiras, alarmes vermelhos piscando).
- **Escala sem frieza** — o escuro Void representa a máquina; o claro Paper (quente, levemente creme) representa a camada humana. A página institucional alterna os dois.

### Os três materiais do sistema

1. **Void** (escuro profundo, azulado) — a infraestrutura: heros, terminais, dashboards, mapas, footer.
2. **Paper** (claro quente) — a camada editorial: explicações, planos, documentação, formulários.
3. **Signal** (âmbar) — o dado em movimento: energia, conexão, destaque. É **tinta de caneta, não tinta de parede** — marca o que importa, nunca preenche áreas (exceção única: §2, Signal Flood).

### Audiências e registro

| Audiência | O que precisa ver | Como o sistema responde |
|---|---|---|
| Líderes de tecnologia | clareza executiva, evidência de escala | métricas grandes, headlines curtas, zero jargão |
| Desenvolvedores | caminho até o código | terminais reais, tabs de linguagem, `meridian deploy` em 3 linhas |
| Times de segurança | evidência, não promessa | mapas de ameaças, números por dia, visualização do bloqueio |

---

## 2. Identidade visual digital

Fonte da verdade: [`tokens/colors.css`](tokens/colors.css). Todas as cores cromáticas em **oklch** — o croma e a luminosidade percebidos ficam uniformes entre matizes, o que mantém funcionais e dataviz visualmente equilibrados (um verde e um vermelho "pesam" o mesmo).

### 2.1 Primária — Signal (âmbar)

O âmbar foi escolhido no lugar de laranjas saturados de mercado: é mais quente que amarelo (energia) e menos agressivo que vermelho-laranja (urgência). Lê-se como **luz de dado atravessando fibra**.

| Token | Valor | Uso |
|---|---|---|
| `--signal-300` | `oklch(0.88 0.10 80)` | fundos suaves de destaque, hover de link no escuro |
| `--signal-400` | `oklch(0.82 0.14 72)` | acento sobre escuro: links, eyebrows, ícones focais, hover do CTA |
| `--signal-500` | `oklch(0.76 0.16 64)` | **primária** — CTAs, nós de rede, dado em movimento |
| `--signal-600` | `oklch(0.66 0.15 58)` | texto/ícone de acento sobre claro (o 500 reprova em corpo) |
| `--signal-700` | `oklch(0.56 0.13 52)` | links e eyebrows sobre claro |

**Regra do âmbar:** ≤ 10% da área de qualquer tela; nunca fundo de seção (exceção: Signal Flood, abaixo). Texto sobre Signal é **sempre** `--void-950`. Racional: quando tudo destaca, nada destaca — o valor do âmbar é ser raro.

### 2.2 Secundária — Pulse (ciano)

| Token | Valor | Uso |
|---|---|---|
| `--pulse-300` | `oklch(0.85 0.09 215)` | fundos suaves informativos |
| `--pulse-400` | `oklch(0.78 0.12 215)` | dataviz sobre escuro, anel de foco no escuro, anéis de proteção |
| `--pulse-500` | `oklch(0.70 0.12 220)` | dataviz geral, informação |
| `--pulse-600` | `oklch(0.58 0.11 225)` | anel de foco no claro, informação sobre claro |

Papel semântico fixo em mapas e gráficos: **Pulse = tráfego legítimo/dado**, em contraste com **Ember = ameaça** e **Signal = acelerado/destaque**. O usuário aprende o código de cores uma vez e ele nunca muda.

### 2.3 Neutros

**Void — escuros azulados (a infraestrutura):**

| Token | Valor | Uso |
|---|---|---|
| `--void-950` | `#07090D` | fundo mais profundo: terminais, código, seções de contraste |
| `--void-900` | `#0B0E14` | fundo padrão escuro de página/seção |
| `--void-850` | `#10141C` | cards e painéis sobre escuro |
| `--void-800` | `#161B24` | superfícies elevadas, hover de painéis |
| `--void-700` | `#202734` | bordas fortes, controles inativos no escuro |
| `--void-600` | `#2C3543` | detalhes, divisores acentuados |

**Fog — texto/linhas sobre escuro:**

| Token | Valor | Uso |
|---|---|---|
| `--fog-100` | `#F2F4F8` | texto primário sobre escuro |
| `--fog-300` | `#B9C1CE` | texto secundário |
| `--fog-500` | `#8B95A7` | texto de apoio, legendas mono |
| `--fog-700` | `#4A5261` | texto mínimo, copyright, grades |

**Paper — claros quentes (a camada humana):**

| Token | Valor | Uso |
|---|---|---|
| `--paper-0` | `#FFFFFF` | cards sobre claro |
| `--paper-50` | `#FAF9F7` | fundo de página claro |
| `--paper-100` | `#F3F1ED` | seções alternadas, insets |
| `--paper-200` | `#E7E4DE` | bordas suaves, divisores |
| `--paper-300` | `#D5D1C9` | bordas fortes no claro |

**Ink — texto sobre claro:** `--ink-900 #14181F` (primário) · `--ink-600 #4A5261` (secundário) · `--ink-400 #7C8494` (apoio).

O Paper é levemente **creme** (não branco-azulado) de propósito: cria o contraste térmico com o Void frio — máquina fria, humano quente.

### 2.4 Funcionais

Mesma luminosidade/croma percebidos (oklch) para nenhum estado "gritar" mais que outro:

| Papel | Tokens | Valores (500) | Exemplo de uso |
|---|---|---|---|
| Sucesso | `--ok-500/600` | `oklch(0.72 0.14 155)` | "Pronto. Suas alterações já estão na borda." |
| Alerta | `--warn-500/600` | `oklch(0.76 0.14 78)` | tráfego incomum, degradação parcial |
| Erro | `--error-500/600` | `oklch(0.64 0.19 27)` | falhas de ação, validação de formulário |
| Informação | `--info-500/600` (= Pulse) | — | propagação em andamento, dicas |
| Ameaça | `--ember-500` | `oklch(0.64 0.19 35)` | ataques em mapas/gráficos (distinto de "erro do usuário") |

**Ember ≠ Error de propósito:** o erro do usuário (formulário) e a ameaça externa (ataque) são conceitos diferentes; compartilham a família vermelha mas têm tokens distintos para nunca se contaminarem semanticamente.

### 2.5 Dataviz

| Token | Matiz | Papel |
|---|---|---|
| `--viz-1` | âmbar (= Signal) | série principal |
| `--viz-2` | ciano (= Pulse) | segunda série |
| `--viz-3` | verde | terceira série |
| `--viz-4` | violeta | quarta série |
| `--viz-5` | magenta | quinta série |
| `--viz-grid` | Fog 25% | linhas de grade |

Todos com croma uniforme — nenhuma série parece "mais importante" por saturação. Sequências de intensidade (heatmaps) derivam do Signal (300→700). Máximo 5 séries categóricas; acima disso, agrupar em "outros".

### 2.6 Gradientes (apenas dois)

| Token | Definição | Uso |
|---|---|---|
| `--grad-ember` | `linear-gradient(135deg, oklch(0.80 0.15 78), oklch(0.66 0.18 40))` | texto de destaque (background-clip), detalhes pequenos. Nunca em áreas grandes |
| `--grad-horizon` | `radial-gradient(120% 90% at 50% 0%, #131926, #0B0E14 55%, #07090D)` | profundidade de heros escuros — luz vinda "do horizonte da rede" |

Gradientes azul-violeta genéricos de SaaS são explicitamente proibidos — são o atalho visual mais gasto do setor.

### 2.7 Signal Flood — a exceção controlada

O âmbar pode ocupar uma seção inteira (`--surface-flood` + `--text-on-flood`) em **no máximo 1 momento por página**: o CTA final ou um hero de campanha. Nunca em UI de produto, docs ou dashboards — o flood é um gesto de campanha, não um tema.

**Anatomia do momento flood** (demonstrada no CTA final de `design-system.html` e da homepage):

1. **Container arredondado** (`--radius-xl`) flutuando sobre Void — o flood nunca encosta nas bordas da viewport; a moldura escura reforça que é um objeto especial, não um tema;
2. **Textura dot-matrix** sutil (pontos Void a ~14% sobre o âmbar) — conecta com a linguagem de mapas do sistema;
3. **Tiles de ícones flutuantes:** quadrados 52–64px, borda tracejada Paper translúcida, rotações de −12° a +10°, flutuação lenta (7s alternate). Ocultos no mobile (< 900px) e parados em reduced-motion;
4. **Badge-pílula outline** (mono, borda Void translúcida) para anúncio/evento acima do título;
5. **Glow de luz quente na base** (radial, como nascer do sol) — profundidade sem usar os gradientes de marca;
6. **`Ticker tone="flood"`** colado à base, separado por borda tracejada;
7. **Texto sempre Void-950** (garante AA — branco sobre âmbar reprova); **botão primário em Paper** com texto Ink, formato pílula.

### 2.8 Aliases semânticos e temas

Os componentes nunca usam tokens base diretamente para superfícies/texto — usam aliases que trocam com o tema:

| Alias | Claro (`:root`) | Escuro (`[data-theme="dark"]`) |
|---|---|---|
| `--surface-page` | paper-50 | void-900 |
| `--surface-card` | paper-0 | void-850 |
| `--surface-raised` | paper-0 | void-800 |
| `--surface-inset` | paper-100 | void-950 |
| `--border-subtle` | `#E4E1DA` | fog 12% |
| `--border-strong` | `#C9C5BC` | fog 24% |
| `--text-primary` | ink-900 | fog-100 |
| `--text-secondary` | ink-600 | fog-300 |
| `--text-muted` | ink-400 | fog-500 |
| `--accent` | signal-500 | signal-500 |
| `--accent-text` | signal-700 | signal-400 |
| `--focus-ring` | pulse-600 | pulse-400 |
| `--link` / `--link-hover` | signal-700/600 | signal-400/300 |

**Aplicar `data-theme="dark"` por seção** (no wrapper), não no `<html>` — é isso que permite a alternância claro/escuro dentro da mesma página institucional.

### 2.9 Contraste (WCAG 2.2 AA)

- Texto corpo ≥ 4.5:1 · texto grande (≥ 24px ou 19px bold) ≥ 3:1 · componentes de UI e estados ≥ 3:1.
- Sobre claro: acento em texto usa `--signal-600`+ (o 500 reprova em corpo).
- Sobre Signal (botões, flood): texto `--void-950` (≈ 8:1).
- O anel de foco é ciano (`--focus-ring`) justamente para nunca se confundir com o acento âmbar nem desaparecer sobre ele.

---

## 3. Tipografia

### 3.1 Famílias e papéis

| Papel | Família | Pesos | Racional |
|---|---|---|---|
| Display | **Space Grotesk** | 500–700 | geometria técnica com personalidade; ótima em tamanhos grandes e números |
| Corpo | **IBM Plex Sans** | 400–600 | neutra, industrial, excelente legibilidade em UI e texto longo |
| Mono | **IBM Plex Mono** | 400–500 | mesma família Plex (harmonia métrica com o corpo); código, métricas, labels |

Plex Sans + Plex Mono compartilham DNA — trocas entre corpo e mono no mesmo bloco não criam ruído de ritmo. Space Grotesk entra só onde precisa de voz (títulos, números), evitando o efeito "tudo é display".

Carregamento: Google Fonts CDN com `display=swap` (self-host em produção — §15).

### 3.2 Escala responsiva

Definida com `clamp()` em [`tokens/typography.css`](tokens/typography.css) — flui entre mobile e desktop sem breakpoints de texto:

| Token | Tamanho | Peso / LH / tracking | Uso |
|---|---|---|---|
| `--text-hero` | 44→84px | display 700 · lh 1.02 · ls −0.02em | headline de hero |
| `--text-h1` | 36→60px | display 600 · lh 1.06 | título de página |
| `--text-h2` | 28→40px | display 600 · lh 1.12 | título de seção |
| `--text-h3` | 22→28px | display 500 · lh 1.2 | subtítulo, card grande |
| `--text-h4` | 20px | corpo 600 · lh 1.3 | título de card |
| `--text-lead` | 18→21px | corpo 400 · lh 1.55 | parágrafo de abertura |
| `--text-body` | 16px | corpo 400 · lh 1.6 | texto padrão |
| `--text-small` | 14px | corpo 400 · lh 1.55 | apoio, formulários |
| `--text-caption` | 12px | corpo/mono 400 · lh 1.4 | legendas |
| `--text-metric` | 40→64px | display 600 · `tabular-nums` | números de impacto |
| `--text-eyebrow` | 13px | mono 500 · uppercase · ls 0.12em | eyebrow de seção |
| `--text-code` | 14px | mono 400 · lh 1.6 | blocos de código |

### 3.3 Hierarquia e regras

- **O eyebrow é a assinatura da marca:** mono, uppercase, tracking 0.12em, em Signal (400 no escuro, 700 no claro), precedido de um traço de 22px. Abre **toda** seção. É o que faz a página "parecer Meridian" mesmo sem logo.
- **Números de impacto:** Space Grotesk 600 + `font-variant-numeric: tabular-nums` (números alinham em colunas e não "dançam" em count-up); unidade em mono menor e cor secundária (`247` grande + `bi/dia` pequeno).
- Nunca bold em parágrafos longos; ênfase pontual com peso 600 ou cor de acento.
- Títulos display recebem tracking negativo (−0.02em); mono nunca recebe tracking negativo.
- Texto corrido: máx. 720px (`--container-prose`), ~75 caracteres por linha.
- **Tipografia gigante (campanhas):** palavra-âncora em display 700 com "ecos" acima/abaixo em stroke de 1px `signal-700` translúcido (opacidades .5/.3). Só sobre Void, só em campanhas — nunca em páginas de produto.

---

## 4. Grid e estrutura

### 4.1 Grid

| Contexto | Colunas | Gutter | Margem lateral |
|---|---|---|---|
| Desktop ≥ 1200px | 12 | 24px | 64px |
| Tablet ≥ 900px | 8 | 20px | 32px |
| Mobile < 900px | 4 | 16px | 20px |

**Breakpoints:** `--bp-sm` 640 · `--bp-md` 900 · `--bp-lg` 1200 · `--bp-xl` 1440.

### 4.2 Containers

| Token | Largura | Uso |
|---|---|---|
| `--container-max` | 1200px | conteúdo padrão |
| `--container-wide` | 1440px | heros, mapas, full-bleed controlado |
| `--container-prose` | 720px | texto corrido, docs |

### 4.3 Espaçamento

Escala 4px em [`tokens/spacing.css`](tokens/spacing.css): `--space-1` (4) · 2 (8) · 3 (12) · 4 (16) · 5 (20) · 6 (24) · 8 (32) · 10 (40) · 12 (48) · 16 (64) · 20 (80) · 24 (96) · 32 (128) · 40 (160).

Padrões de uso: gap interno de componente 8–16 · entre elementos relacionados 16–24 · entre blocos 32–48 · padding vertical de seção institucional **96–160px** (`--space-24`→`--space-40`).

### 4.4 Ritmo de página

O layout alterna deliberadamente **seções densas** (grids de cards, tabelas) com **momentos de impacto** (uma frase + uma visualização full-bleed). Regras:

- Full screen (100svh) apenas em heros e experiências interativas;
- Nunca scroll horizontal;
- A alternância Void/Paper por seção cria o ritmo escuro→claro→escuro da jornada (§8).

### 4.5 Modelos de página

| Modelo | Estrutura |
|---|---|
| Institucional | hero escuro (grad-horizon) → seções editoriais claras → CTA flood/escuro → footer void-950 |
| Produto | hero escuro com demo interativa → benefícios claros → specs em mono → planos → CTA |
| Preços | Paper dominante, tabela comparativa, cards de plano com featured em borda Signal |
| Docs | 3 colunas: nav esquerda (sticky) / conteúdo 720px / TOC direita; mono para paths e endpoints |

---

## 5. Componentes

Primitivos React em [`components/`](components/), estilizados **somente com tokens**. Cada componente tem um `.prompt.md` (uso) e um `.d.ts` (props tipadas) ao lado do `.jsx`. Os `.jsx` são a **referência de comportamento**: portar para o framework do time mantendo tokens, estados e ARIA.

### 5.0 Estados obrigatórios (contrato de todos os componentes)

| Estado | Comportamento | Duração |
|---|---|---|
| Hover | fundo/borda sobe um degrau; cards: borda acende para Signal 40% + translateY(−2px) + halo suave | 200ms `--ease-out` |
| Focus (teclado) | anel 2px `--focus-ring` com offset 2px (`box-shadow` dupla com a cor da página) — **sempre visível** | imediato |
| Active | translateY(1px) ou fundo um degrau abaixo | 120ms |
| Disabled | `opacity: 0.45` + `cursor: not-allowed`; nunca remover do fluxo de leitura | — |
| Loading | spinner mono 0.7s linear ou shimmer; manter largura do controle (sem "pulo") | — |

### 5.1 Button — `components/actions/Button.jsx`

**Anatomia:** container (altura fixa por tamanho) + label 600 + ícone opcional 16px + spinner em loading.

**Variantes:**

| Variante | Aparência | Uso |
|---|---|---|
| `primary` | fundo Signal, texto Void, brilho interno (`inset 0 1px 0` branco 22%); hover: Signal 400/600 + glow âmbar | ação principal — **máx. 1 por seção** |
| `secondary` | outline `--border-strong`, texto primário; hover: fundo inset | ação alternativa ao lado do primário |
| `ghost` | sem borda, texto secundário; hover: fundo inset + texto primário | ações terciárias, navegação |

**Tamanhos:** `sm` 34px/14px · `md` 42px/15px (padrão) · `lg` 50px/16px. Padding horizontal 14/20/26px.

**Props:** `variant`, `size`, `disabled`, `loading`, `onClick`, `style`.

**Comportamento:** loading troca o label por spinner + texto de progresso ("Propagando…") mantendo a largura; disabled não dispara handlers. Mobile: altura mínima 44px efetiva (`md`+).

**A11y:** `<button>` nativo; foco visível; em loading, `aria-busy="true"`; texto do botão descreve a ação ("Começar grátis", nunca "Clique aqui").

### 5.2 TextLink — `components/actions/TextLink.jsx`

**Anatomia:** link + seta `→` opcional que desloca 3px no hover. **Props:** `href`, `muted` (cor secundária, para rodapés/termos), `arrow` (default true). Sublinhado aparece no hover; cor via `--link`/`--link-hover`. **A11y:** distinguível sem cor (seta/sublinhado).

### 5.3 Input — `components/forms/Input.jsx`

**Anatomia:** label (sempre visível, acima) + prefixo opcional (ex.: `https://`) + campo + hint **ou** erro abaixo (nunca os dois).

**Estados:** default (borda subtle) · hover (borda strong) · focus (borda Signal + anel) · erro (borda `--error-500` + mensagem com ícone) · disabled.

**Props:** `label`, `hint`, `error`, `prefix`, `mono` (valor em Plex Mono — domínios, tokens, IPs), `type`, `placeholder`, `defaultValue`.

**Regras de UX:** placeholder é exemplo, nunca label; mensagem de erro é específica e preserva o valor digitado ("Informe um e-mail válido", não "Erro").

**A11y:** `<label for>` associado; erro em `aria-describedby` + `aria-invalid="true"`.

### 5.4 Select — `components/forms/Select.jsx`

Mesma anatomia de estados do Input, com chevron 1.5px à direita. **Props:** `label`, `options[]`, `defaultValue`. Nativo (`<select>`) para acessibilidade e comportamento mobile corretos de graça.

### 5.5 Checkbox / Radio / Switch — `components/forms/`

| Componente | Forma | Uso |
|---|---|---|
| Checkbox | quadrado 18px, radius xs, check branco sobre Signal | múltipla escolha, consentimento |
| Radio | círculo 18px, dot interno Signal | escolha única (planos, região) |
| Switch | trilho 36×20px, thumb 16px, Signal quando ativo | liga/desliga com efeito imediato |

**Props comuns:** `label`, `defaultChecked`, `disabled`; Radio soma `name`/`value`.
**Regra:** Switch para ações de efeito imediato ("Mitigação automática"); Checkbox quando há um submit depois.
**A11y:** Switch usa `role="switch"` + `aria-checked`; alvo de toque ≥ 44px incluindo o label; foco visível no controle.

### 5.6 Card — `components/display/Card.jsx`

**Anatomia:** superfície `--surface-card` + borda subtle + radius md (12px) + sombra sm + padding 24 (configurável).

**Variantes:** default (estático) · `interactive` (hover: borda âmbar 40%, translateY(−2px), sombra md + halo Signal 8% — sinaliza clicável) · `inset` (fundo `--surface-inset`, sem sombra — agrupamentos secundários).

**Uso:** produtos, recursos, planos. Card de plano destacado: borda 1.5px `--signal-500` + badge "Mais popular". **A11y:** se todo o card é clicável, o link envolve o título e o card recebe o clique estendido — nunca `div` com `onClick` sem role.

### 5.7 Badge / Tag — `components/display/`

**Badge** (status, radius xs): tons `default`, `signal` (novidade), `ok`/`warn`/`error` com `dot` opcional (status operacional). Mono 11px uppercase.
**Tag** (categorização, radius full): neutra, com `onRemove` opcional (×). Corpo 12px.
Badge **informa estado**, Tag **classifica** — não intercambiáveis.

### 5.8 Metric — `components/display/Metric.jsx`

**Anatomia:** valor display 600 `tabular-nums` + unidade mono menor em Signal + label secundário abaixo.
**Comportamento:** count-up 600ms `--ease-out` ao entrar no viewport (IntersectionObserver), **uma vez**; reduced-motion mostra o valor final direto.
**Props:** `value`, `unit`, `label`, `decimals`, `size` (`sm`/`md`).
**A11y:** o valor final está no DOM desde o início (`aria-label` com o valor completo); o count-up é só visual.

### 5.9 Alert — `components/feedback/Alert.jsx`

**Anatomia:** ícone do tom + título 600 + corpo opcional; fundo = tom a 10% sobre a superfície, borda = tom a 35%.
**Tons:** `info` (propagação), `ok` (confirmação), `warn` (degradação), `error` (falha + saída clara).
**A11y:** `role="status"` (info/ok) ou `role="alert"` (warn/error) para leitores de tela; nunca só cor — sempre ícone + texto.

### 5.10 Tooltip — `components/feedback/Tooltip.jsx`

Aparece em hover **e** focus (200ms delay); fundo void-800, texto fog-100, radius sm, máx. 240px. Para definições curtas (TTFB, Anycast) — nunca para conteúdo essencial. **A11y:** `aria-describedby` no trigger; fecha com Esc.

### 5.11 Tabs — `components/content/Tabs.jsx`

**Anatomia:** lista de abas com sublinhado 2px Signal na ativa + painel. Hover em aba inativa: pill sutil de fundo.
**Uso:** linguagens de código, vistas de dashboard, planos mensal/anual.
**A11y:** `role="tablist"/"tab"/"tabpanel"`, `aria-selected`, navegação por setas ←→, foco visível.

### 5.12 Accordion — `components/content/Accordion.jsx`

**Anatomia:** itens com título + chevron rotativo (200ms) + conteúdo expansível. Um aberto por vez (padrão FAQ).
**A11y:** `<button aria-expanded>` no cabeçalho; conteúdo com `role="region"`; Enter/Espaço alternam.

### 5.13 CodeBlock — `components/content/CodeBlock.jsx`

**Anatomia:** janela void-950 + barra de título (3 dots **neutros** — nunca vermelho/amarelo/verde do macOS) + título mono + linhas.
**Props:** `title`, `lang`, `lines[]`, `cursor` (cursor piscando `ds-blink` na última linha — modo terminal).
**Convenções:** prompt `❯` em Signal · comentários em fog-500 · sucesso `✓` em ok-500 · saída em fog-300.
**A11y:** `<pre><code>`, contraste AA das cores de sintaxe, scroll horizontal com `tabindex="0"`.

### 5.14 NetworkMap — `components/dataviz/NetworkMap.jsx`

Mapa-múndi **dot-matrix estilizado** (abstração proprietária, não geografia precisa) em canvas: nós Signal com glow pulsando, rotas em arco com pacotes Pulse percorrendo, labels mono opcionais.
**Props:** `height`, `showLabels`.
**Comportamento:** RAF com cleanup; reduced-motion congela um frame legível; `role="img"` + `aria-label` descritivo.
**Uso:** seções de malha, dashboards, fundos de dados. Para heros, preferir o Globe.

### 5.15 Globe — `components/dataviz/Globe.jsx`

Globo 3D pontilhado (projeção ortográfica em canvas): continentes em pontos âmbar (frente acesa, verso fantasma), graticule sutil, PoPs pulsando com glow, labels mono opcionais, rotação lenta contínua.
**Props:** `height`, `animated`, `markers`, `showLabels`, `speed`.
**Uso:** o hero de "malha global" — sobre Void, ao lado do headline (split) ou como pano de fundo. Reduced-motion congela em ângulo fixo.

### 5.16 Ticker — `components/marketing/Ticker.jsx`

Marquee horizontal de capacidades: mono 12.5px uppercase, itens separados por ◆, loop contínuo (duplicação `aria-hidden` para o loop perfeito).
**Props:** `items[]`, `tone` (`dark`/`flood`/`light`), `duration` (s).
**Uso:** rodapé de hero, faixa de campanha, base do flood. Para com reduced-motion (o conteúdo completo está no `aria-label`).

### 5.17 Testimonial — `components/marketing/Testimonial.jsx`

Carrossel de depoimentos com **abas de wordmarks** (empresas fictícias em Space Grotesk — sem logos de terceiros): citação display 500, autor/cargo, wordmark grande à direita, painel com borda tracejada.
**Props:** `items[{quote, author, role, company}]`, `interval` (7s), `autoPlay`.
**Comportamento:** auto-avança; **pausa em hover** e desliga em reduced-motion.
**A11y:** `role="tablist"` nos seletores, `aria-live="polite"` no painel.

### 5.18 TierCard — `components/marketing/TierCard.jsx`

Card de tier para programas (créditos de startup, estágios): nome mono uppercase + **valor gigante âmbar** (display 700, tabular-nums) + listas "Critérios" (✓ âmbar) e "Benefícios" (✓ verde) separadas por divisores.
**Props:** `name`, `value`, `desc`, `criteria[]`, `benefits[]`, `featured` (borda Signal permanente).
**Uso:** sempre sobre Void; 2–4 cards por linha.

### 5.19 Padrões compostos (demonstrados na homepage)

| Padrão | Anatomia resumida |
|---|---|
| **Header global** | sticky, fundo void-900 a 82% + blur 12px, borda inferior sutil; logo + nav + ações; colapsa em menu hambúrguer < 1100px |
| **Mega menu** | painel void-850 radius lg + sombra lg, grid 2 colunas de produtos (ícone + nome + descrição); abre em hover/focus, `aria-expanded` |
| **Barra de anúncio** | faixa void-950, mono 12.5px, dot Signal + link; fecha o ciclo de campanha com o flood do fim da página |
| **Seção de planos** | 3 Cards claros; featured com borda Signal + badge; lista com ✓ verdes; linha Enterprise abaixo |
| **Footer** | void-950, 5 colunas (marca + 4 navs), badge de status operacional, linha legal mono |

---

## 6. Elementos gráficos do nicho

Biblioteca proprietária — **nunca** ilustração genérica de banco de imagem. Código de cores fixo: **Signal = PoP/acelerado · Pulse = dado legítimo · Ember = ameaça.**

| Elemento | Especificação | Onde |
|---|---|---|
| Globo 3D (`Globe`) | esfera dot-matrix, PoPs pulsando, rotação lenta | heros de malha global |
| Mapa plano (`NetworkMap`) | dot-matrix + rotas em arco + pacotes | seções, dashboards |
| Nós de presença | círculos 3–6px Signal/Pulse + `--shadow-glow` | mapas, diagramas |
| Linhas de tráfego | arcos 1px, dash 4-6 animado | mapas, diagramas de fluxo |
| Camadas de proteção | anéis concêntricos Pulse, opacidade decrescente (0.9/0.5/0.25) | segurança; ataques Ember somem ao tocar o anel externo |
| Pacotes de dados | pontos percorrendo rotas — sempre em movimento | qualquer visualização de fluxo |
| Terminais | void-950, dots neutros, prompt `❯` Signal, cursor `ds-blink` | dev, demos |
| Ticker | marquee mono ◆ | heros, campanhas |
| Tipografia gigante | palavra-âncora + ecos stroke | campanhas sobre Void |
| Antes/depois | split: caos (void-950, chips de alerta, P0 Ember) vs. calma (flood, uma confirmação) | páginas de migração/campanha |
| Dot-matrix de fundo | `radial-gradient` 1px, célula 16–24px | texturas de hero e flood |

**Proibido:** pessoas flutuando com laptops, escudos 3D, cadeados clipart, gradientes azul-roxo, partículas gratuitas, emoji.

---

## 7. Motion design

**Princípio: movimento = latência visível.** Cada animação comunica que o sistema é rápido e estável — movimento curto, decidido, nunca decorativo.

### 7.1 Durações

| Token | Duração | Uso |
|---|---|---|
| `--dur-fast` | 120ms | feedback de clique, active |
| `--dur-base` | 200ms | hover, troca de estado, chevrons |
| `--dur-slow` | 320ms | entradas de elementos, modais |
| `--dur-story` | 600ms | narrativa de scroll, count-up |

Teto: **nada acima de 800ms**, exceto loops ambientais (rotação do globo, pacotes, ticker, flutuação dos tiles).

### 7.2 Curvas

| Token | Curva | Uso |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | entradas — chega rápido, assenta suave |
| `--ease-inout` | `cubic-bezier(0.65, 0, 0.35, 1)` | transições de layout |
| linear | — | **apenas** loops de dados (pacotes, ticker) |

### 7.3 Coreografias definidas

- **Entrada de hero:** título revela por linhas (stagger 60ms, `ds-rise`: fade + translateY 8px); globo/rede conecta progressivamente (~1.2s, uma vez por sessão).
- **Números:** count-up 600ms ao entrar no viewport, uma vez; tabular-nums evita "dança" horizontal.
- **Scroll storytelling:** seções revelam com fade + translateY(8px); parallax máx. 24px; **zero parallax no mobile**.
- **Cards:** hover translateY(−2px) + borda acende; nunca `scale` > 1.02.
- **Terminal:** linhas aparecem em sequência com cursor piscando (`ds-blink` 1s step).
- **Flood tiles:** flutuação ±5px, 7s ease-in-out alternate, delays defasados.

### 7.4 Keyframes utilitários (em `tokens/motion.css`)

`ds-spin` (spinner) · `ds-blink` (cursor) · `ds-rise` (entrada) · `ds-ticker` (marquee).

### 7.5 Regras de implementação

- Animar **apenas** `transform` e `opacity` (compositor; nunca layout/paint).
- Loops pausam fora do viewport (IntersectionObserver) — economia de bateria no mobile.
- `prefers-reduced-motion: reduce`: loops param, entradas viram fade simples, count-up mostra o valor final, globo congela em ângulo fixo — já implementado nos tokens (kill-switch global) e nos componentes canvas.

---

## 8. Homepage

Demo: [`ui_kits/website/index.html`](ui_kits/website/index.html). Funciona como **jornada narrativa**: *uma requisição sai do usuário → entra na malha → é protegida → processada na borda → entregue em ms.*

| # | Seção | Tema | Conteúdo |
|---|---|---|---|
| 1 | Barra de anúncio | escuro | Cortex beta + link |
| 2 | Header sticky | escuro | blur, mega menu de produtos, CTAs |
| 3 | Hero split | escuro | headline + globo 3D + ticker de capacidades |
| 4 | Métricas | escuro | 4 Metrics count-up (340 cidades, 247 bi, 28ms, 99.99%) |
| 5 | Clientes | claro | wordmarks fictícios |
| 6 | Produtos | claro | 6 Cards com ícone/tag/link |
| 7 | Segurança | escuro | anéis de proteção absorvendo ataques Ember + métricas |
| 8 | Desenvolvedores | escuro | Tabs terminal/worker.js, `meridian deploy` |
| 9 | IA na borda | claro | rota de inferência passo a passo |
| 10 | Cases | escuro | Testimonial carrossel |
| 11 | Planos | claro | 3 Cards + linha Enterprise |
| 12 | CTA final | flood | anatomia Signal Flood completa (§2.7) |
| 13 | Footer | escuro | 5 colunas + status |

A alternância escuro→claro→escuro é o ritmo da narrativa: infraestrutura (Void) explica, camada humana (Paper) convence, campanha (Flood) converte.

---

## 9. Experiências interativas (roadmap)

Educativas e comerciais — tornar produtos complexos visíveis:

1. **Mapa global clicável** — selecionar região → latências e PoPs.
2. **Simulador de latência** — origem única vs. malha, medidor antes/depois.
3. **Ataque bloqueado** — linhas Ember absorvidas pelos anéis (versão simples já na homepage §7).
4. **Terminal interativo** — `meridian deploy` digitável com respostas fictícias.
5. **Fluxo de deploy** — do commit à borda, passo a passo no scroll.
6. **Agentes de IA na malha** — requisições de agentes roteando pelos nós.
7. **Camadas da infraestrutura** — cards que revelam DNS → CDN → WAF → compute.
8. **Antes/depois** — split interativo caos vs. calma (padrão do §6).

Base técnica: `NetworkMap`/`Globe` (canvas + RAF com cleanup) são o esqueleto para 1, 2, 3 e 6.

---

## 10. Iconografia

- **Estilo:** outline **1.5px**, joins arredondados, grid 24px, sem preenchimento (fill só para estado ativo).
- **Fonte:** [Lucide](https://lucide.dev) — traço consistente com a marca; via CDN nos demos, pacote npm em produção. Nunca desenhar ícones à mão, nunca emoji.
- **Tamanhos:** 16 (inline em texto/botões) · 20 (UI, menus) · 24 (cards) · 32 (destaque).
- **Cor:** `--text-secondary` por padrão; Signal **apenas** quando o ícone é o ponto focal da composição.
- **Mapeamento canônico:** globe → rede/Edge · shield → Shield · lock → Gate/Zero Trust · terminal → Run/dev · database → Store · cpu → Cortex/IA · activity → Pulse/métricas · zap → performance · server → infraestrutura · waypoints → rotas.

---

## 11. Fotografia e imagens

- **Infraestrutura real** (data centers, fibra, racks): luz baixa, tons frios, composição geométrica.
- **Pessoas reais** em contexto de trabalho: luz natural quente, sem poses de banco de imagem.
- O contraste **máquina-fria / humano-quente** espelha Void/Paper — é a mesma tese em fotografia.
- Tratamento: leve grade escura para compor com Void; **nunca** filtro laranja global (o âmbar pertence aos dados, não às fotos).
- Abstrações digitais derivam da biblioteca do §6; nunca stock 3D genérico.
- Neste repositório, imagens são placeholders listrados com legenda mono descrevendo o asset real necessário (ex.: `foto: rack de borda, luz fria, 3:2`).

---

## 12. Acessibilidade e performance

### WCAG 2.2 AA

- Contraste: §2.9. Foco visível universal (anel ciano). Navegação completa por teclado com ordem lógica; skip-link no header.
- ARIA por componente (§5); alerts dinâmicos com `role="status"`/`"alert"`; carrosséis com `aria-live="polite"`.
- Alvos de toque ≥ 44px no mobile (botões `md`+, labels clicáveis em checkbox/radio/switch).
- `prefers-reduced-motion` respeitado em CSS (kill-switch nos tokens) e JS (canvas, count-up, carrossel, ticker).

### Performance percebida (é marca — §1)

- Skeleton > spinner sempre que a estrutura é conhecida.
- Imagens lazy com `aspect-ratio` reservado (CLS ≈ 0); fontes `display=swap`.
- Hero renderiza sem depender de JS pesado: headline é HTML/CSS; canvas entra depois.
- Animações só em transform/opacity; loops pausam fora do viewport.

### Core Web Vitals (alvos)

| Métrica | Alvo | Como o sistema garante |
|---|---|---|
| LCP | < 2.0s | hero tipográfico (texto, não imagem) |
| CLS | ≈ 0 | espaços reservados para canvas, imagens e fontes |
| INP | < 200ms | feedback visual em 120ms, handlers leves |

---

## 13. Tom de voz

Confiante · direto · técnico sem jargão · humano · orientado a ação.

**Regras:** sempre "você" · sem exclamações · sem emoji · números concretos > adjetivos ("deploy em 1.2s", nunca "ultra-rápido") · verbo no infinitivo em CTAs · a explicação técnica sempre aterrissa no benefício humano.

| Contexto | Exemplo canônico |
|---|---|
| Headline | Construa na borda. Entregue em qualquer lugar. |
| Subheadline | Uma malha global de 340 cidades protege, processa e entrega suas aplicações a menos de 50 ms de 95% da população conectada. |
| CTA | Começar grátis · Falar com vendas · Ver documentação |
| Produto | Do commit à borda em 1.2 segundos. |
| Segurança | 247 bilhões de ameaças bloqueadas por dia. Automaticamente. |
| IA | IA que responde de perto, não de longe. |
| Explicação técnica | A inferência acontece na cidade do usuário, não em um data center a um oceano de distância. |
| Erro | Não conseguimos salvar as alterações. Suas edições continuam aqui — tente novamente. |
| Estado vazio | Nenhum domínio ainda. Adicione o primeiro para ativar a malha. |
| Confirmação | Pronto. Suas alterações já estão na borda. |
| Carregamento | Propagando para 340 cidades… |
| Depoimento (fictício) | Migramos 40 serviços em um fim de semana. A latência caiu 60%. — Ana Duarte, CTO, Nordwind |

**Anti-padrões:** "Clique aqui" · "Erro inesperado" sem saída · "revolucionário/disruptivo" · jargão sem tradução ("mitigação L3/L4" sozinho) · voz passiva em erros ("houve um problema" → "não conseguimos salvar").

---

## 14. Tokens de design

### 14.1 Arquitetura

**Base** (valor bruto: `--signal-500`, `--void-900`) → **alias semântico** (intenção: `--accent`, `--surface-card`, `--text-primary`). Componentes consomem aliases; páginas podem usar base para efeitos específicos (mapas, glows). Tema claro em `:root`, escuro via `[data-theme="dark"]` (§2.8).

| Arquivo | Conteúdo |
|---|---|
| `tokens/fonts.css` | @import das famílias (CDN) |
| `tokens/colors.css` | base + funcionais + dataviz + gradientes + aliases + tema escuro + flood |
| `tokens/typography.css` | famílias, escala clamp, leading, tracking |
| `tokens/spacing.css` | escala 4px (1→40) |
| `tokens/effects.css` | radius, bordas, sombras, glows, opacidade, blur, z-index |
| `tokens/motion.css` | durações, curvas, keyframes utilitários, kill-switch reduced-motion |
| `tokens/layout.css` | containers, gutters, breakpoints |

### 14.2 Efeitos

| Grupo | Tokens |
|---|---|
| Radius | xs 4 (badges) · sm 8 (botões/inputs) · md 12 (cards) · lg 16 (modais) · xl 24 (heros/flood) · full 999 |
| Sombras | sm/md/lg discretas (profundidade vem mais de borda+fundo) + `--shadow-glow` (âmbar) e `--shadow-glow-pulse` (ciano) para nós de rede |
| Opacidade | disabled 0.45 · overlay 0.6 |
| Blur | overlay 12px (header sticky, painéis) |
| Z-index | base 0 · raised 10 · sticky 100 (header) · dropdown 200 (mega menu) · overlay 300 · modal 400 · tooltip 500 · toast 600 |

### 14.3 Mapeamento Tailwind

```js
// tailwind.config.js — os var() mantêm o tema por seção funcionando
theme: {
  extend: {
    colors: {
      signal: { 300: 'var(--signal-300)', 400: 'var(--signal-400)', 500: 'var(--signal-500)', 600: 'var(--signal-600)', 700: 'var(--signal-700)' },
      pulse:  { 300: 'var(--pulse-300)', 400: 'var(--pulse-400)', 500: 'var(--pulse-500)', 600: 'var(--pulse-600)' },
      void:   { 600: 'var(--void-600)', 700: 'var(--void-700)', 800: 'var(--void-800)', 850: 'var(--void-850)', 900: 'var(--void-900)', 950: 'var(--void-950)' },
      fog:    { 100: 'var(--fog-100)', 300: 'var(--fog-300)', 500: 'var(--fog-500)', 700: 'var(--fog-700)' },
      paper:  { 0: 'var(--paper-0)', 50: 'var(--paper-50)', 100: 'var(--paper-100)', 200: 'var(--paper-200)', 300: 'var(--paper-300)' },
      ink:    { 400: 'var(--ink-400)', 600: 'var(--ink-600)', 900: 'var(--ink-900)' },
      ok: 'var(--ok-500)', warn: 'var(--warn-500)', error: 'var(--error-500)', ember: 'var(--ember-500)',
      surface: { page: 'var(--surface-page)', card: 'var(--surface-card)', raised: 'var(--surface-raised)', inset: 'var(--surface-inset)' },
      accent: 'var(--accent)', flood: 'var(--surface-flood)',
    },
    fontFamily: {
      display: ['Space Grotesk', 'sans-serif'],
      body: ['IBM Plex Sans', 'sans-serif'],
      mono: ['IBM Plex Mono', 'monospace'],
    },
    borderRadius: { xs: 'var(--radius-xs)', sm: 'var(--radius-sm)', md: 'var(--radius-md)', lg: 'var(--radius-lg)', xl: 'var(--radius-xl)' },
    boxShadow: { glow: 'var(--shadow-glow)', 'glow-pulse': 'var(--shadow-glow-pulse)' },
    transitionDuration: { fast: '120ms', base: '200ms', slow: '320ms', story: '600ms' },
    transitionTimingFunction: { out: 'cubic-bezier(0.16,1,0.3,1)', inout: 'cubic-bezier(0.65,0,0.35,1)' },
    screens: { sm: '640px', md: '900px', lg: '1200px', xl: '1440px' },
  },
}
```

---

## 15. Implementação

### 15.1 Estrutura do repositório

```
├── DESIGN-SYSTEM.md          ← este arquivo
├── design-system.html        ← apresentação navegável (v2)
├── design-system-v1.html     ← versão anterior preservada
├── readme.md                 ← guia resumido / entrada do skill
├── SKILL.md                  ← uso como Agent Skill
├── styles.css                ← única entrada de CSS (importa tokens/)
├── ds-loader.js              ← loader dos componentes p/ demos estáticos
├── tokens/                   ← 7 arquivos de tokens
├── assets/                   ← logos SVG originais
├── guidelines/               ← cards de especificação (aba Design System)
├── components/               ← primitivos React (.jsx + .d.ts + .prompt.md)
│   ├── actions/  forms/  display/  feedback/  content/  dataviz/  marketing/
└── ui_kits/website/          ← homepage demo responsiva
```

### 15.2 Regras de ouro

1. **Nunca hardcode** cores/tamanhos/durações — sempre tokens; consumir `styles.css` como entrada única.
2. **Temas por seção:** `data-theme="dark"` no wrapper da seção, nunca no `<html>`.
3. **Fontes:** self-host em produção (woff2 + `font-display: swap`), mantendo os nomes de família.
4. **Ícones:** Lucide via npm, `stroke-width: 1.5` fixo em toda a aplicação.
5. **Componentes:** portar os `.jsx` mantendo tokens, os 5 estados obrigatórios (§5.0) e o ARIA descrito por componente.
6. **Canvas** (`Globe`, `NetworkMap`): manter cleanup de RAF, `ResizeObserver` e reduced-motion — base para as experiências do §9.
7. **Novas páginas:** seguir os modelos do §4.5 e o ritmo narrativo do §8; eyebrow mono abre toda seção.
8. **Âmbar:** ≤ 10% da tela; flood no máximo 1× por página; texto sobre âmbar sempre Void.
9. **Motion:** teto 800ms; só transform/opacity; reduced-motion em tudo.
10. **Nunca:** gradientes fora dos dois oficiais, emoji, ilustração stock, dois CTAs primários lado a lado, placeholder como label.

### 15.3 Checklist de QA visual (por página)

- [ ] Eyebrow mono abre cada seção; hierarquia display→lead→body correta
- [ ] Âmbar ≤ 10%; no máximo 1 momento flood
- [ ] Alternância Void/Paper cria ritmo (nunca 2 seções idênticas consecutivas)
- [ ] Foco visível em 100% dos controles interativos (tab pela página inteira)
- [ ] Contraste AA em texto e componentes (§2.9)
- [ ] Count-up, loops e carrosséis param com reduced-motion
- [ ] Mobile: alvos ≥ 44px, sem parallax, tiles do flood ocultos
- [ ] Nenhum scroll horizontal em nenhum breakpoint
