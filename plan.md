# Plano — Site profissional Renato Rocha | Gestor de Tráfego Pago

## Objetivo

Página de captação de clientes para Renato Rocha: gestor de tráfego pago com mais de 5 anos de
experiência, Top 10 na Workana, contas em diversos segmentos, último semestre de Marketing e
atuação complementar em web design. O site precisa converter visitantes em leads qualificados,
com formulário que grava no banco de dados e um painel administrativo simples para consultar
os contatos recebidos.

## Decisões de implementação

- **Stack**: React + Vite + Tailwind v4 no frontend, Express + tRPC no backend, Drizzle/MySQL
  gerenciado (template `web-db-user`). Nenhuma dependência nova.
- **Conteúdo centralizado** em `client/src/data/site.ts` (contatos, serviços, diferenciais,
  processo, FAQ, depoimentos) para facilitar a troca de textos, telefone e links sem mexer em
  componentes.
- **Leads**: tabela `leads` (nome, e-mail, telefone, segmento, mensagem, status, origem, data).
  `leads.create` é público, com validação Zod, campo honeypot e limite de envios por IP;
  `leads.list`/`leads.stats`/`leads.setStatus` são `adminProcedure`.
- **Autenticação do painel**: Manus OAuth (padrão da plataforma). O primeiro usuário autenticado
  sem nenhum administrador no banco é promovido a admin (bootstrap), os demais entram como
  visitantes sem acesso. A rota `/admin` mostra login, estado "sem permissão" ou a lista de leads.
- **SEO**: título/descrição/keywords, Open Graph, Twitter Card, JSON-LD `ProfessionalService` no
  `index.html`; `robots.txt`, `sitemap.xml` e `manus-routes.json` em `client/public`. Sem URL
  canônica absoluta até existir domínio público configurado.
- **Honestidade dos dados**: nenhum número de resultado, depoimento ou cliente é inventado. A
  seção de depoimentos só é exibida quando houver depoimentos reais preenchidos em `site.ts`.

## Estrutura do projeto

```
client/src/
  data/site.ts              conteúdo editável (contatos, serviços, FAQ, depoimentos)
  pages/Home.tsx            composição da landing page
  pages/Admin.tsx           painel de leads (login + listagem + detalhe)
  components/site/          Navbar, Hero, ProofStrip, About, Services, Results,
                            Process, Testimonials, Faq, Contact, Footer, Reveal, SectionLabel
  index.css                 tokens de cor, tipografia e utilitários da marca
client/public/              favicon, og-image, robots.txt, sitemap.xml, manus-routes.json
server/routers.ts           router de leads + auth
server/db.ts                consultas de leads
drizzle/schema.ts           tabela leads
```

## Design

Estilos considerados (probabilidade de escolha):

- Editorial Performance — hero escuro, tipografia display grande, acento limão, números em mono (0.07)
- Swiss Brutalist — papel off-white, bordas pretas grossas, grade exposta (0.05)
- Gradient SaaS — gradientes roxos, glassmorphism, cards arredondados (0.04)

**Escolhido: Editorial Performance.**

- **Design Movement**: editorial suíço contemporâneo cruzado com a estética de painéis de
  performance (analytics), sem o visual genérico de SaaS.
- **Core Principles**: hierarquia tipográfica forte; contraste entre seções escuras e papel
  quente; informação antes de ornamento; movimento discreto e intencional.
- **Color Philosophy**: tinta quase preta (`#0E0F0D`) transmite seriedade e foco em números;
  papel quente (`#F5F2EA`) traz proximidade humana e leitura confortável; o verde-limão
  (`#C7F04A`) é o sinal de crescimento e ação — usado apenas em CTAs, índices e destaques.
- **Layout Paradigm**: grade editorial assimétrica — títulos alinhados à esquerda ocupando 7
  colunas, cards deslocados em 5, linhas finas separando blocos, índices de seção `01 —` na
  lateral. Hero em duas colunas com um "painel de indicadores" construído em CSS.
- **Signature Elements**: (1) índices numéricos de seção em mono; (2) chips de métrica com seta
  de tendência e legenda; (3) hairlines e grade de pontos sutil no fundo escuro.
- **Interaction Philosophy**: tudo responde de forma imediata e sóbria — hover levanta o card
  e acende a borda; o CTA principal é sempre o mesmo em toda a página; nada pisca.
- **Animation**: revelação no scroll com `IntersectionObserver` (12px de deslocamento, 500ms,
  ease-out, escalonamento de 60ms); marquee lento na faixa de provas; respeita
  `prefers-reduced-motion`.
- **Typography System**: Sora (display, 700/800, tracking negativo), Inter (texto, 400/500),
  JetBrains Mono (rótulos, números, índices em caixa alta com 0.16em de espaçamento).
- **Brand Essence**: gestão de tráfego pago com mão de quem também constrói o site — para
  negócios que precisam vender, não só aparecer. Personalidade: direto, técnico, confiável.
- **Brand Voice**: frases curtas, primeira pessoa, sem promessa mágica. Exemplos:
  "Anúncio bom é o que traz cliente, não só clique." / "Me mostra a conta. Eu te mostro onde
  o dinheiro está vazando."
- **Wordmark & Logo**: monograma "RR" em quadrado limão com recorte diagonal, ao lado do nome
  em Sora com o "Rocha" em peso leve; versão monocromática no rodapé.
- **Signature Brand Color**: verde-limão `#C7F04A`.
