# AMBRA — Design System
### Rebrand conceitual · Website institucional de cervejaria brasileira
Versão 1.0 · Julho 2026

> **Nota:** "AMBRA" é um wordmark conceitual original criado para este rebrand. Marcas, logos e fotos de produtos reais devem ser inseridos apenas com material autorizado pela empresa.

---

## 1. Fundamentos da marca

**Conceito:** *O calor do encontro.* Cerveja no Brasil é ritual coletivo — mesa de bar, churrasco, carnaval. O sistema traduz isso em cores de malte e âmbar sobre creme quente, tipografia expressiva e movimento constante (carbonatação, ondas, fitas em marquee).

**Personalidade:** vibrante · artesanal · generosa · brasileira sem clichê.

**Tom de voz:** direto, caloroso, em primeira pessoa do plural. Frases curtas. Sem jargão corporativo.

### Wordmark
- Composição: arco superior "CERVEJARIA BRASILEIRA" (mono, tracking largo) + wordmark "ambra" em minúsculas, peso 800, com ponto-bolha âmbar sobre o "a" final.
- Área de proteção: altura do "a" em todos os lados.
- Tamanho mínimo: 96px de largura (digital).
- Nunca: distorcer, aplicar gradiente, usar sobre foto sem véu de contraste.

---

## 2. Cor

Todas as cores definidas em hex + oklch. Acentos compartilham lightness/chroma próximos, variando o matiz.

### Tema claro (padrão)
| Token | Hex | oklch | Uso |
|---|---|---|---|
| `--creme` | `#F6EEDF` | oklch(0.95 0.025 85) | Fundo de página |
| `--creme-alto` | `#FFF9ED` | oklch(0.98 0.02 90) | Superfícies, cards |
| `--malte` | `#2A1B10` | oklch(0.25 0.04 55) | Texto principal, footer |
| `--malte-suave` | `#6B5540` | oklch(0.48 0.05 60) | Texto secundário |
| `--ambar` | `#D97E1F` | oklch(0.68 0.15 65) | Ação primária, destaques |
| `--cobre` | `#B4551F` | oklch(0.55 0.14 45) | Acento quente, hover |
| `--ouro` | `#F2B84B` | oklch(0.82 0.13 80) | Realces, badges |
| `--verde-garrafa` | `#33502E` | oklch(0.42 0.07 140) | Apoio — tiles de marcas |
| `--azul-royal` | `#2B4C8C` | oklch(0.42 0.10 262) | Apoio — tiles de marcas |
| `--linha` | `#E4D6BE` | — | Bordas, divisores |

### Tema escuro ("Stout")
| Token | Hex | Uso |
|---|---|---|
| `--stout` | `#1C120A` | Fundo de página |
| `--stout-alto` | `#2E1E11` | Superfícies, cards |
| `--espuma` | `#F6EEDF` | Texto principal |
| `--espuma-suave` | `#C9B492` | Texto secundário |
| `--ambar-vivo` | `#F0A03C` | Ação primária |
| `--cobre-vivo` | `#E06A2B` | Acento, hover |
| `--linha-escura` | `#46311E` | Bordas |

### Regras
- Âmbar é a única cor de ação. Cobre apenas em hover/estados.
- Proporção: 70% creme/stout · 20% malte/espuma · 10% acentos.
- Contraste mínimo AA (4.5:1) para texto; âmbar sobre creme só em texto ≥ 24px bold.

---

## 3. Tipografia

| Papel | Fonte | Pesos | Uso |
|---|---|---|---|
| Display | **Bricolage Grotesque** | 600, 800 | Títulos, wordmark, números grandes |
| Texto | **Archivo** | 400, 500, 600 | Corpo, UI, formulários |
| Rótulo | **Spline Sans Mono** | 500 | Eyebrows, badges, legendas técnicas |

### Escala (desktop → mobile)
| Token | Tamanho | Line-height | Tracking |
|---|---|---|---|
| `display-xl` | 96 → 56px | 0.95 | -0.03em |
| `display` | 64 → 44px | 1.0 | -0.02em |
| `h1` | 44 → 32px | 1.05 | -0.02em |
| `h2` | 32 → 26px | 1.15 | -0.01em |
| `h3` | 24 → 20px | 1.3 | 0 |
| `body-lg` | 19px | 1.6 | 0 |
| `body` | 16px | 1.6 | 0 |
| `label` (mono) | 13px | 1.4 | +0.14em, uppercase |

Regras: títulos display sempre em Bricolage 800; eyebrows mono sempre precedidos de índice numérico ("01 — NOSSAS CERVEJAS"); máximo 68ch por linha de corpo.

---

## 4. Espaço, raio e elevação

- **Grid:** 12 colunas, gutter 24px, max-width 1280px, margens 64/24px.
- **Espaçamento:** escala 4px — 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- **Raios:** `--r-s` 8px (inputs, badges) · `--r-m` 16px (cards) · `--r-l` 28px (heros, modais) · `--r-full` pill (botões).
- **Sombras:** apenas no tema claro. `0 2px 8px rgba(42,27,16,.08)` (repouso) → `0 16px 40px rgba(42,27,16,.16)` (hover). No escuro, elevação por borda `--linha-escura` + surface mais clara.

---

## 5. Imagem e textura

- Fotografia: luz quente natural, condensação no vidro, mãos e mesa — pessoas > produto isolado.
- Produtos: recorte sobre creme ou stout, sombra suave de contato.
- Textura de fundo: grão sutil (noise ≤ 4% opacidade) sobre superfícies grandes.
- Placeholders: listras diagonais creme/linha + rótulo mono descrevendo o conteúdo esperado.
- Nunca: stock genérico de "brinde corporativo", filtros frios.

---

## 6. Componentes

### Botões
- **Primário:** pill, fundo âmbar, texto malte 600, padding 16×32. Hover: preenchimento cobre sobe de baixo (400ms), leve lift -2px.
- **Secundário:** pill, borda 2px malte, transparente. Hover: fundo malte, texto creme.
- **Ghost:** texto + seta →, sublinhado animado da esquerda.
- Altura mínima 48px. Foco: anel 3px âmbar 40%.

### Badges
Pill mono 13px uppercase. Variantes: âmbar sólido (novidade), contorno (categoria), ouro (premiada).

### Formulários
Inputs 56px, raio 8px, fundo creme-alto, borda linha; foco: borda âmbar 2px + label flutua. Erro: cobre + mensagem mono 13px.

### Card de produto (cerveja)
- Foto full-bleed 3:4.2, raio 28px, scrim escuro sutil no terço inferior.
- Nome da marca em Bricolage 800 uppercase no canto inferior esquerdo; estilo + specs em mono acima.
- Hover: tilt 3D + scale 1.02; entrada em stagger no scroll.
- Fotografia é a protagonista — sem bordas, badges ou painéis de texto.

### Navegação
- Barra 80px, creme translúcido com blur ao rolar, logo à esquerda, links Archivo 500, CTA pill âmbar à direita.
- Link ativo/hover: sublinhado âmbar 3px que desliza entre itens.

### Footer
Fundo malte, texto creme. Wordmark gigante (display-xl) cortado na base, colunas de links mono, aviso legal "APRECIE COM MODERAÇÃO — VENDA PROIBIDA PARA MENORES DE 18 ANOS" em faixa marquee.

### Mosaico de marca (bento)
Grid 4 colunas × 2 linhas, gap 16px, cantos 24px. Cards altos nas pontas, coluna central dividida. Fotos full-bleed via image-slot; entrada com reveal no scroll.

### Manifesto (imagem + painel)
Grid 1.6fr / 1fr: foto de campanha em card 28px + painel sólido cobre com título Bricolage 800 e corpo creme. Tag vertical "Aprecie com moderação" sobre a foto.

### Ficha técnica
Card creme-alto, 4 colunas separadas por divisórias tracejadas 1.5px cobre: características (bullets + link), corpo/estilo (glifos de peso preenchidos/contorno), ingredientes e harmonização (glifos de linha 26px + rótulo Bricolage 600 uppercase).

### Cards de cultura
Foto (320px) + faixa âmbar com rótulo Bricolage 800 uppercase centralizado. Cantos 28px.

### Portfólio (categorias)
Grid 2×2, cards 380px em cores da paleta (âmbar, malte, ouro, cobre), título uppercase no topo, foto da linha de produtos ancorada na base.

### Timeline (história)
Linha vertical âmbar que se desenha em scrub com o scroll; nós circulares estouram (back.out 2.6) ao entrar no viewport; ano em display 800 âmbar, conteúdo desliza da esquerda em stagger.

### Grade de marcas
Grid 4 colunas de tiles quadrados (raio 28px), cada um na cor da marca — paleta base + apoios verde-garrafa e azul-royal. Logo centralizado (área útil 64%, fit contain). Hover: lift -6px + rotação -1°.

### Marquee de marcas
Fita contínua (28s/loop), itens mono separados por ● âmbar; pausa em hover. Usada também para o aviso legal.

---

## 7. Motion

Movimento é identidade — inspirado na física da cerveja.

### Fundações
| Token | Valor | Uso |
|---|---|---|
| `--ease-pour` | cubic-bezier(0.22, 1, 0.36, 1) | Entradas, reveals (líquido servido) |
| `--ease-fizz` | cubic-bezier(0.34, 1.56, 0.64, 1) | Micro-interações, badges (overshoot) |
| `--dur-1` | 150ms | Hover simples |
| `--dur-2` | 350ms | Botões, cards |
| `--dur-3` | 700ms | Reveals de seção |
| `--dur-4` | 1200ms+ | Assinaturas (ondas, pour) |

### Assinaturas
1. **Carbonatação** — bolhas sobem com drift lateral, tamanhos 4–12px, opacidade fade no topo. Heros e cards.
2. **Reveal "pour"** — blocos entram de baixo com clip-path (inset 16% → 0, round 28px) + lift 70px, 1.25s power4.out.
3. **Wordmark letra a letra** — chars sobem 115% com rotação 5°, stagger 50ms (capa/hero).
4. **Parallax do mosaico** — tiles derivam ±14–24px em scrub durante o scroll.
5. **Pop de tiles (fizz)** — marcas entram em batch: scale 0.7 → 1, back.out(1.7), stagger 90ms, rotação randômica ±4°.
6. **Timeline viva** — linha desenha com scrub, nós estouram (back.out 2.6), conteúdo desliza da esquerda.
7. **Marquee reativo** — fitas contínuas cuja velocidade acompanha a velocidade do scroll (timeScale 1–4.5×, assenta em 1.1s).
8. **Onda líquida** — divisor de seções: duas elipses gigantes girando em velocidades diferentes.
9. **Sublinhado deslizante** — nav e links ghost.
10. **Tilt 3D de produto** — cards seguem o cursor (máx 12°/10°, quickTo power3), scale 1.02 em hover, entrada em stagger 140ms via ScrollTrigger.

### Regras
- Loops e interações complexas: GSAP + ScrollTrigger. Transições simples: CSS puro.
- Sempre respeitar `prefers-reduced-motion`: desligar loops, manter apenas fades 200ms.
- Nunca animar mais de 2 assinaturas simultâneas no mesmo viewport.
- Loops (bolhas, marquee) sempre a 60fps via transform/opacity apenas.

---

## 8. Acessibilidade & responsivo

- Breakpoints: 640 / 960 / 1280px.
- Alvos de toque ≥ 48px; foco visível em todos os interativos.
- Verificação etária (18+) como primeiro gate do site — modal acessível por teclado.
- Textos alternativos obrigatórios em toda imagem de produto.
