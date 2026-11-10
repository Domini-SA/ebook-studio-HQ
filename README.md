# Ebook Studio — site (ebooks técnicos de foto e vídeo)

Loja da Ebook Studio (ebookstudiohq.com): home com o título principal **The Lighting Diagram Book**, páginas dos outros três
ebooks, pacote dos quatro, checkout, /thanks, biblioteca, páginas legais e 404. Direção visual **A — Planta de Luz**
(aprovada em 2026-11-09 no 05/09): cobalto chapado, traço branco, tungstênio só para luz e preço. Mesmo molde e stack do
`ebook-page-vault` / `motor-page`. Fonte do design: as telas exportadas em `figma/` (capa, 01–05, **06 Website Design**,
**07 Design System**, 08, 09).

Copy do site em **en-US**, preço em USD, só cartão. Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5212
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/  (npm run preview → :5213)
npm run lint && npm run typecheck && npm test
python scripts/make-sample.py   # regera a amostra de 6 páginas (precisa de fpdf2)
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: **Fira Sans Extra Condensed** 600/700 em títulos, capa e preço; **Public Sans** 400/600 no corpo e botões;
**Spline Sans Mono** 400/500 em medidas, régua e carimbo).

## Telas

| Rota                           | Tela do Figma                       | Estados                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`                            | Home desktop 1440 / mobile 390      | herói com planta, chamadas A/B/C, mockup e carimbo · 2 m Ebooks (planta do livro em 4 zonas ligadas aos setups, tabela do download) · amostra p. 30–31 com chamadas · para quem é (campo de visão) · 4 m preço (folha A–L, dois carimbos, 4 mockups) · reembolso (rebatedor) · 6 m FAQ. Mobile: régua compacta, menu em régua vertical, barra fixa de compra |
| `/ebooks/<slug>`               | sitemap 04 (sem tela no 06)         | Color by the Numbers, Natural Light Field Notes, Clean Field Audio: planta + carimbo, capítulos em Content row, download, pacote. `/ebooks/lighting-diagram-book` → `/`                                                                                                                                                                                      |
| `/bundle`                      | sitemap 04                          | os quatro por US$79                                                                                                                                                                                                                                                                                                                                          |
| `/checkout`                    | Checkout 2thx — 7 estados           | inicial · processando (sem clique duplo) · recusado (`?payment=declined`) · erro de rede · sucesso = `/thanks`. `?product=<slug>` ou `?product=bundle`. Mobile: resumo recolhível                                                                                                                                                                            |
| `/thanks`                      | /thanks desktop / mobile            | `?ref=` → "THE LIGHT IS ON." + carimbo do pedido e planta acesa · sem `ref` → "No order on this plan."                                                                                                                                                                                                                                                       |
| `/access`                      | /access + Biblioteca (+ preparando) | e-mail no cobalto (erro com ícone + texto) · link enviado · link expirado · pagamento confirmando · biblioteca · arquivos sendo preparados · download falhou                                                                                                                                                                                                 |
| `/refunds` `/terms` `/privacy` | sitemap 04                          | fundo claro                                                                                                                                                                                                                                                                                                                                                  |
| qualquer outra                 | 404                                 | "OFF THE PLAN." + planta sem sujeito, sugestão do endereço mais próximo, `noindex`                                                                                                                                                                                                                                                                           |

`/faq` → `/#faq`, `/ebooks` → `/#ebooks`.

URLs de demonstração: `/access?token=demo`, `?token=expired`, `?order=pending`, `?files=preparing`, `?download=fail`,
`/thanks?ref=ES-DEMO`, `/checkout?payment=declined`, `/checkout?product=bundle`, `/bundel` (404 com sugestão).

## Onde mexer

- Texto: `src/shared/content.ts` (todo o copy, contato, FAQ, legais).
- Catálogo e preço: `src/shared/catalog.ts` (4 ebooks, capítulos, pacote; teste confere os preços com o servidor).
- Tokens: `src/styles.css` (`@theme` do 07: cores, fontes, escala com `clamp`, motion; utilitários `display`, `label`,
  `text-hero`, `plan-grid`).
- Assinaturas da direção: `PlanSymbol.tsx` (peças da planta), `PlanFigure.tsx` (planta do herói), `Callout.tsx`,
  `EbookMockup.tsx`, `PriceStamp.tsx` (carimbo), `SetupRow.tsx` (Content row + miniatura), `shell/Nav.tsx` (régua).
- Seções da home: `src/features/home/sections/` (`Hero`, `Catalog`, `Sample`, `Who`, `Offer` = preço + reembolso + FAQ).

## Motion

- Tokens do 07: fast 120, base 200, callout 240, beam 600, draw 900 ms, stagger 60; easings standard, draw e beam.
- **Planta se desenha** (`pathLength`) do sujeito para fora; o **feixe** acende ponto a ponto da softbox até o mockup.
- **Régua acompanha o scroll**: cada seção tem `data-meter`; o marcador vai a 0/2/3/4/5/6 m.
- **Mockup gira** até −4° ligado à rolagem do herói; os mockups da estante giram de leve ao entrar.
- **Chamadas**: hover/foco/toque numa peça ou chamada deixa a peça ativa e as outras em 40%. Zonas da planta do livro
  realçam os setups delas.
- Campo de visão abre com `clip-path` (SVG esticado: nada de `pathLength`). Medidas tracejadas entram com fade (o
  `pathLength` sobrescreve o `stroke-dasharray`).
- Com "reduzir movimento": planta já desenhada (`useDraw` pula o estado inicial), feixe completo, mockup reto, marcador
  salta. Nada pisca nem fica em loop (só o ícone de "Processing…", parado com reduced-motion).

## Conteúdo fictício

Marcados `FICTÍCIO` em `content.ts` e `catalog.ts` (o 09 deixa em aberto): catálogo, páginas, versões e capítulos;
preço **US$29 por ebook e US$79 pelo pacote**; reembolso de 14 dias; `support@ebookstudiohq.com`; textos legais; e-mail de
demonstração `maya@studio.co`. A amostra `public/samples/lighting-diagram-book-sample.pdf` é modelo gerado por script:
trocar pelo PDF real. Autor fica de fora até existir nome e credencial (03/09).

## Pagamento

Dominipay / Stripe Connect, copiado do gta-vi: `POST /api/checkout` com `{ product, ref }` (ref `ES-AAMM-NNNN`), preço
autoritativo em `PRICES` de `server/checkout.mjs`. **Ao mudar preço, atualizar `catalog.ts` e `PRICES`** (o teste
`catalog.test.ts` falha se divergirem). Sem credenciais: 503 e nada é cobrado. Testado contra API falsa local: redirect,
preço adulterado ignorado, produto inválido recusado.

## Diferenças conscientes em relação ao Figma

- O 08 fala em Astro; o site segue o molde React dos outros projetos.
- Checkout: os campos de cartão do 06 são da página hospedada da 2thx; aqui fica a revisão do pedido e o botão Pay.
- Mobile: o carimbo vem antes da chamada A para o CTA caber na primeira dobra (regra do molde).
- "Open my library" no /thanks leva ao `/access` (sem token do servidor ainda não dá para abrir já autenticado).
- Páginas de produto e /bundle não têm tela no 06: seguem os componentes do 07.
