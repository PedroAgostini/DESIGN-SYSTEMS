# Meridian Design System

**Meridian** é uma marca fictícia e original criada como exercício de redesign para o segmento de infraestrutura de Internet (inspirada no posicionamento de empresas como a Cloudflare, sem reutilizar marca, logo ou identidade visual de terceiros).

Meridian é a rede que move a Internet: conectividade global, segurança em escala planetária, computação na borda e inteligência artificial distribuída — apresentadas de forma simples.

**Tagline:** *A rede que move a Internet.*

## Produtos (fictícios)

- **Meridian Edge** — CDN e entrega global de conteúdo
- **Meridian Shield** — mitigação de DDoS, WAF e proteção de aplicações
- **Meridian Gate** — Zero Trust e acesso corporativo
- **Meridian Run** — computação serverless na borda
- **Meridian Store** — armazenamento distribuído
- **Meridian Cortex** — inferência de IA na borda
- **Meridian Pulse** — observabilidade e analytics em tempo real

---

## 1. Direção criativa

**Conceito central: "A infraestrutura invisível, tornada visível."**
A Internet funciona porque uma malha planetária de rotas, nós e proteções opera em silêncio. O redesign torna essa malha o protagonista visual: pontos de presença, linhas de tráfego e pulsos de dados atravessando o layout — sempre com contenção e precisão.

- **Personalidade visual:** precisa, calma, global, técnica-premium. Nada de "tecnologia gritada"; a sofisticação está na contenção.
- **Posicionamento:** a plataforma de conectividade que empresas, desenvolvedores e times de segurança confiam para construir, proteger e escalar.
- **Sensações:** velocidade sem pressa; segurança sem medo; escala sem frieza.
- **Equilíbrio:** o escuro profundo ("Void") representa a infraestrutura; o claro quente ("Paper") representa a camada humana e editorial. O âmbar ("Signal") é o dado em movimento — energia, conexão, destaque. Nunca é tinta de parede.
- **Audiência:** líderes de tecnologia (clareza executiva), desenvolvedores (mono, terminais, APIs), segurança (dados, mapas, evidência).

## 2. Identidade visual digital

Ver `tokens/colors.css` (fonte da verdade) e os cards de fundações.

- **Signal (âmbar)** — cor primária de marca. Uso: CTAs primários, dados em movimento, destaques, foco narrativo. Regra: ≤ 10% da área de qualquer tela; nunca como fundo de seção inteira.
- **Pulse (ciano)** — cor secundária. Uso: dataviz, estados informativos, contraste com Signal em mapas (tráfego legítimo = Pulse; ameaça bloqueada = Ember/erro).
- **Void (neutros escuros)** — fundos de infraestrutura, heros, terminais, dashboards.
- **Paper (neutros claros quentes)** — seções editoriais, documentação, planos.
- **Funcionais:** sucesso (verde), alerta (âmbar-queimado), erro (ember/vermelho), informação (ciano). Mesma luminosidade/croma percebidos (oklch).
- **Gradientes:** apenas dois — `--grad-ember` (Signal → Ember, para texto/detalhes de destaque) e `--grad-horizon` (profundidade de fundo escuro). Nunca gradientes azul-violeta genéricos.
- **Dataviz:** ramp categórico de 5 cores com croma uniforme (`--viz-1..5`); sequências de intensidade derivam do Signal.
- **Contraste:** texto corpo ≥ 4.5:1; texto grande ≥ 3:1; Signal-600+ para texto sobre claro; texto sobre Signal é sempre Void-950.

## 3. Tipografia

- **Display: Space Grotesk** — títulos, números de impacto. Geometria técnica com personalidade.
- **Corpo: IBM Plex Sans** — parágrafos, UI, formulários. Neutra, legível, industrial.
- **Mono: IBM Plex Mono** — código, APIs, métricas, labels técnicos, eyebrows.
- Escala responsiva via `clamp()` em `tokens/typography.css` (hero 44–84px → caption 12px).
- Pesos: display 500–700; corpo 400–600. Nunca bold em parágrafos longos.
- Line-height: títulos 1.02–1.15; corpo 1.55–1.65; mono 1.5.
- **Números de impacto:** Space Grotesk 600, `font-variant-numeric: tabular-nums`, unidade em mono menor e em `--text-secondary`.
- **Eyebrow técnico:** mono 12–13px, uppercase, tracking 0.12em, cor Signal ou secundária — assinatura tipográfica da marca.

## 4. Grid e estrutura

- Containers: `--container-max` 1200px (conteúdo), `--container-wide` 1440px (heros/mapas), texto corrido máx. 720px.
- Grid: 12 col desktop (gutter 24px, margem 64px) / 8 col tablet (gutter 20px, margem 32px) / 4 col mobile (gutter 16px, margem 20px).
- Breakpoints: 640 / 900 / 1200 / 1440.
- Espaçamento: escala 4px (`--space-1..--space-14`); seções institucionais: 96–160px de padding vertical; alternar seções densas (grids de cards) com momentos de impacto (uma frase + visualização full-bleed).
- Full screen: heros e experiências interativas podem usar 100svh; conteúdo nunca depende de scroll horizontal.
- Modelos de página: institucional (hero escuro → editorial claro → CTA escuro), produto (hero + demo interativa + specs em mono), preços (Paper, tabela comparativa), docs (3 colunas: nav / conteúdo 720px / TOC).

## 5. Componentes

Primitivos em `components/` (React + tokens). Cada um com anatomia/estados no `.prompt.md` ao lado. Inventário atual: Button, TextLink, Input, Select, Checkbox, Radio, Switch, Card, Badge, Tag, Tabs, Accordion, Alert, Tooltip, Metric, CodeBlock, NetworkMap. Header, mega menu, barra de anúncio, planos, depoimentos, logos e footer estão demonstrados no UI kit da homepage (`ui_kits/website/`).

Estados obrigatórios em todos: hover (borda/fundo sobe um degrau, 150ms), focus (anel 2px `--focus-ring`, offset 2px, sempre visível via teclado), active (translateY(1px) ou fundo -1 degrau), disabled (opacity .45, cursor not-allowed), loading (spinner mono ou shimmer).

## 6. Elementos gráficos do nicho

Biblioteca visual proprietária (nunca ilustração genérica de banco de imagem):

- **Nós de presença:** círculos 3–6px em Signal/Pulse sobre Void, com glow sutil (`--shadow-glow`).
- **Linhas de tráfego:** arcos de 1px com dash animado; legítimo = Pulse, bloqueado = Ember, acelerado = Signal.
- **Mapa global:** pontilhado (dot-matrix) em `--fog-700`, nós acesos por região — componente `NetworkMap` (canvas).
- **Camadas de proteção:** anéis concêntricos com opacidade decrescente.
- **Terminais:** fundo `--void-900`, borda `--border-subtle`, dots de janela em neutros (nunca vermelho/amarelo/verde do macOS), prompt `❯` em Signal.
- **Pacotes de dados:** pontos percorrendo linhas (motion, não estático).
- Proibido: pessoas flutuando com laptops, escudos 3D genéricos, cadeados clipart, gradientes azul-roxo.

## 7. Motion design

Movimento = latência visível. Tudo deve parecer *rápido e estável*.

- Durações: `--dur-fast` 120ms (feedback), `--dur-base` 200ms (hover/estado), `--dur-slow` 320ms (entradas), `--dur-story` 600ms (narrativa/scroll). Nada acima de 800ms exceto loops ambientais.
- Easing: `--ease-out` cubic-bezier(0.16,1,0.3,1) para entradas; `--ease-inout` (0.65,0,0.35,1) para transições de layout; linear apenas para loops de dados.
- Entrada de hero: título revela por linhas (stagger 60ms), rede conecta nós progressivamente (1.2s, uma vez).
- Números animados: count-up 600ms `--ease-out`, dispara no viewport, uma vez.
- Scroll storytelling: seções revelam com fade+8px translateY; parallax máx. 24px.
- Hover de cards: borda acende + translateY(-2px), 200ms; nunca scale > 1.02.
- `prefers-reduced-motion`: loops param, entradas viram fade simples, count-up mostra valor final.
- Mobile: sem parallax, loops ambientais pausados fora do viewport.

## 8. Homepage

Demonstrada em `ui_kits/website/index.html`. Jornada narrativa: **uma requisição sai do usuário → entra na malha Meridian → é protegida → processada na borda → entregue em ms.** Ordem: barra de anúncio → header → hero interativo (rede conectando) → métricas → logos de clientes → categorias de produtos → segurança → desenvolvedores (terminal) → IA na borda → planos → CTA final → footer.

## 9. Experiências interativas (roadmap)

Mapa global clicável por região; simulador de latência (antes/depois); demo de ataque bloqueado (linhas Ember absorvidas pelos anéis); terminal interativo `meridian deploy`; visualização de agentes de IA roteando pela malha. A homepage já demonstra rede animada + terminal + métricas count-up.

## 10. Iconografia

- Estilo: **outline 1.5px**, cantos levemente arredondados (join round), grid 24px, sem preenchimento (preenchido apenas para estado ativo).
- Fonte: **Lucide** via CDN (traço 1.5, consistente com a marca). Nenhum ícone desenhado à mão.
- Cores: `--text-secondary` por padrão; Signal apenas quando o ícone é o ponto focal.
- Tamanhos: 16 (inline), 20 (UI), 24 (cards), 32 (destaque). Nunca emoji.

## 11. Fotografia e imagens

- Direção: infraestrutura real (data centers, fibra, racks) com luz baixa e tons frios + pessoas reais em contexto de trabalho com luz natural quente. Contraste proposital entre máquina (fria) e humano (quente).
- Tratamento: leve grade escura para compor com Void; nunca filtros laranja sobre tudo.
- Abstrações digitais: derivadas da biblioteca do nicho (§6), nunca stock 3D genérico.
- Neste sistema, imagens são representadas por placeholders listrados com legenda mono descrevendo o asset real necessário.

## 12. Acessibilidade e performance

WCAG 2.2 AA: contraste conforme §2; foco visível universal (`--focus-ring`); navegação completa por teclado (tab order lógico, skip-link no header); `aria-*` documentado por componente; `prefers-reduced-motion` respeitado (§7); alvos ≥ 44px no mobile. Performance percebida é marca: skeleton em vez de spinner onde possível, imagens lazy + `aspect-ratio` reservado, animações só em `transform`/`opacity`, fontes com `display=swap`.

## 13. Tom de voz

Confiante, direto, técnico sem jargão, orientado a ação. Sempre "você"; sem exclamações; sem emoji; números concretos > adjetivos.

- Headline: **"Construa na borda. Entregue em qualquer lugar."**
- Sub: "Uma malha global de 340 cidades protege, processa e entrega suas aplicações a menos de 50 ms de 95% da população conectada."
- CTAs: "Começar grátis" / "Falar com vendas" / "Ver documentação" (verbo no infinitivo, nunca "Clique aqui").
- Segurança: "247 bilhões de ameaças bloqueadas por dia. Automaticamente."
- Erro: "Não conseguimos salvar as alterações. Suas edições continuam aqui — tente novamente."
- Vazio: "Nenhum domínio ainda. Adicione o primeiro para ativar a malha."
- Loading: "Propagando para 340 cidades…"
- Confirmação: "Pronto. Suas alterações já estão na borda."

## 14. Tokens

`styles.css` importa tudo. Arquivos: `tokens/fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`, `motion.css`, `layout.css`. Nomenclatura: base (`--signal-500`, `--void-900`) + aliases semânticos (`--accent`, `--surface-card`, `--text-primary`). Tema claro é o default de `:root`; escuro via `[data-theme="dark"]`. Mapeável 1:1 para Tailwind (`theme.extend.colors.signal…`).

## 15. Índice do repositório

- `readme.md` / `DESIGN-SYSTEM.md` — guia resumido e documentação completa
- `design-system.html` — apresentação visual navegável do sistema
- `styles.css` + `tokens/` — tokens prontos para desenvolvimento (fonts, colors, typography, spacing, effects, motion, layout)
- `assets/meridian-mark.svg` / `meridian-mark-ink.svg` — marca original (globo com meridianos + nó Signal)
- `guidelines/` — 19 cards de especificação: cores (marca, claro, escuro, funcionais, dataviz), tipografia (display, corpo, mono, escala, métricas), espaçamento, grid, raios, sombras, motion, logo, elementos gráficos, tom de voz, iconografia
- `components/` — primitivos React: `actions/` (Button, TextLink), `forms/` (Input, Select, Checkbox, Radio, Switch), `display/` (Card, Badge, Tag, Metric), `feedback/` (Alert, Tooltip), `content/` (Tabs, Accordion, CodeBlock), `dataviz/` (NetworkMap, Globe), `marketing/` (Ticker, Testimonial, TierCard)
- `ui_kits/website/` — homepage institucional demonstrativa (desktop/tablet/mobile responsiva)
- `SKILL.md` — uso como Agent Skill

### Fontes

Google Fonts via CDN (Space Grotesk, IBM Plex Sans, IBM Plex Mono) — sem binários no projeto. Substitua por self-hosting em produção.

### Intentional additions

Sistema criado do zero (sem Figma/codebase de origem): inventário de componentes definido pela necessidade da marca. `Metric`, `CodeBlock`, `NetworkMap` e `Globe` são adições específicas do nicho de infraestrutura; `Ticker`, `Testimonial` e `TierCard` são padrões de marketing adicionados a pedido (referências de heros de campanha, carrossel de depoimentos e tiers de créditos). A regra **Signal Flood** (`--surface-flood`) é a exceção documentada ao limite de 10% do âmbar: 1 momento full-bleed por página.
