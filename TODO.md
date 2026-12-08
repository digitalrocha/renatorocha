# TODO — Site Renato Rocha | Gestor de Tráfego Pago

- [x] **Página inicial (hero)** com nome, posicionamento como gestor de tráfego pago, destaque
  para mais de 5 anos de experiência e selo Top 10 na Workana, com botões de ação para contato
  e WhatsApp (o botão de WhatsApp passa a apontar para `wa.me` assim que o número for preenchido
  em `client/src/data/site.ts`; até lá ele leva ao formulário).
- [x] **Seção de apresentação pessoal** com trajetória, formação em Marketing (último semestre)
  e atuação complementar em web design.
- [x] **Seção de serviços** detalhando gestão de tráfego pago, estruturas de campanhas e
  otimização, estratégias por segmento e criação de sites/landing pages para conversão.
- [x] **Seção de resultados e provas sociais** com indicadores de desempenho, número de contas
  gerenciadas, segmentos atendidos e diferenciais competitivos (sem números inventados).
- [x] **Seção de depoimentos** com nome, segmento de atuação e texto do depoimento — componente
  pronto e ligado a `testimonials` em `client/src/data/site.ts`; fica oculta até receber
  depoimentos reais, para não publicar prova social fictícia.
- [x] **Seção de processo de trabalho** em etapas, do diagnóstico inicial até a otimização
  contínua e relatórios.
- [x] **Seção de perguntas frequentes** com acordeão expansível.
- [x] **Formulário de contato** com nome, e-mail, telefone/WhatsApp, segmento e mensagem, com
  validação e gravação dos leads no banco de dados (tabela `leads`, rota `leads.create`).
- [x] **Painel administrativo** em `/admin` para consultar os leads recebidos, com listagem,
  data de envio, busca, filtro por status, detalhes de cada contato e atualização de status.
- [x] **Layout responsivo** com navegação fixa, animações de entrada suaves e metadados de SEO
  em português (título, descrição, palavras-chave, Open Graph, Twitter Card, JSON-LD e robots).
