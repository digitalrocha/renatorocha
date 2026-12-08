/**
 * Conteúdo editável do site.
 * Troque aqui textos, contatos e links — os componentes leem tudo deste arquivo.
 */

export const site = {
  brand: "Renato Rocha",
  name: "Renato Rocha",
  role: "Gestor de tráfego pago",
  tagline: "Transformo cliques em clientes reais.",

  /**
   * WhatsApp no formato internacional, somente dígitos (ex.: "5521999999999").
   * Enquanto estiver vazio, o site usa o formulário de contato como CTA principal.
   */
  whatsapp: "5577988180629",
  whatsappMessage:
    "Olá, Renato! Vim pelo seu site e gostaria de falar sobre gestão de tráfego pago.",

  /** E-mail de contato (ex.: "contato@seudominio.com.br"). */
  email: "",

  /** Link do perfil na Workana (ex.: "https://www.workana.com/freelancer/..."). */
  workanaUrl: "https://www.workana.com/",

  responseTime: "Resposta em até 1 dia útil",
  location: "Atendimento remoto em todo o Brasil",
} as const;

const onlyDigits = (value: string) => value.replace(/\D/g, "");

export const whatsappLink = site.whatsapp
  ? `https://wa.me/${onlyDigits(site.whatsapp)}?text=${encodeURIComponent(site.whatsappMessage)}`
  : "";

export const contactHref = whatsappLink || "#contato";

/* -------------------------------------------------------------------------- */
/*                                  Conteúdo                                  */
/* -------------------------------------------------------------------------- */

export const proofItems = [
  "Top 10 na Workana",
  "+100 empresas atendidas",
  "5.0 no Google",
  "+R$ 1 milhão gerenciados",
  "Google Ads",
  "Meta Ads",
  "Web Analytics",
  "Gestão estratégica",
];

export const segments = [
  "E-commerce",
  "Clínicas e saúde",
  "Infoprodutos",
  "Serviços locais",
  "Imobiliário",
  "Educação",
  "Beleza e estética",
  "B2B",
];

export type Service = {
  index: string;
  title: string;
  description: string;
  bullets: string[];
  icon: "target" | "layers" | "route" | "layout";
};

export const services: Service[] = [
  {
    index: "01",
    title: "Google Ads",
    description:
      "Campanhas de Pesquisa, Display e Performance Max estruturadas para captar a demanda ativa do seu mercado.",
    bullets: [
      "Palavras-chave com intenção de compra",
      "Estrutura de conta e conversões",
      "Otimização de lances e orçamento",
    ],
    icon: "target",
  },
  {
    index: "02",
    title: "Meta Ads",
    description:
      "Anúncios no Facebook e Instagram para gerar demanda, distribuir conteúdo e captar leads qualificados.",
    bullets: [
      "Criativos e públicos por etapa do funil",
      "Remarketing e públicos semelhantes",
      "Testes contínuos de mensagem e oferta",
    ],
    icon: "layers",
  },
  {
    index: "03",
    title: "Web Analytics",
    description:
      "Rastreamento para saber de onde veio cada lead e quanto custa cada oportunidade para o negócio.",
    bullets: [
      "Google Tag Manager e eventos",
      "Pixel e API de Conversões",
      "Painel com métricas que importam",
    ],
    icon: "route",
  },
  {
    index: "04",
    title: "Gestão estratégica",
    description:
      "Não rodamos apenas anúncios: alinhamos metas, oferta e processo comercial para transformar tráfego em vendas.",
    bullets: [
      "Diagnóstico do funil comercial",
      "Relatórios sem métricas de vaidade",
      "Atendimento direto com quem opera",
    ],
    icon: "layout",
  },
];

export const stats = [
  { value: "+100", label: "empresas atendidas", detail: "em todo o Brasil" },
  {
    value: "Top 10",
    label: "na Workana Brasil",
    detail: "reconhecimento profissional",
  },
  {
    value: "+R$ 1 mi",
    label: "gerenciados em contas",
    detail: "em Google Ads e Meta Ads",
  },
  {
    value: "5.0",
    label: "avaliação no Google",
    detail: "segundo o perfil público",
  },
];

export const differentials = [
  {
    title: "Você fala direto comigo",
    text: "Sem passar por central de atendimento. A pessoa que otimiza a sua conta é a mesma que explica o resultado.",
  },
  {
    title: "Relatório com linguagem de negócio",
    text: "Investimento, custo por lead, vendas e o que eu vou fazer na semana seguinte — sem planilha ilegível.",
  },
  {
    title: "Otimização contínua, não só no começo",
    text: "Campanha no ar sem acompanhamento é dinheiro parado. Reviso públicos, criativos e páginas toda semana.",
  },
  {
    title: "Anúncio e site pensados juntos",
    text: "Também atuo com web design: a página de destino nasce para receber o tráfego e converter, não para decorar o portfólio.",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Diagnóstico",
    text: "Uma conversa para entender o negócio, o histórico de campanhas, o site e a oferta. Saio com hipóteses e você com clareza do ponto de partida.",
  },
  {
    step: "02",
    title: "Estratégia e estrutura",
    text: "Definição de objetivo, verba, públicos e funil. Conta, pixels e conversões configurados antes de subir o primeiro anúncio.",
  },
  {
    step: "03",
    title: "Lançamento",
    text: "Campanhas no ar com criativos e página alinhados à oferta. Acompanhamento próximo nos primeiros dias, quando tudo ainda está em teste.",
  },
  {
    step: "04",
    title: "Otimização e relatório",
    text: "Testes de público, criativo e página de forma contínua. Relatório semanal com o que mudou, o que funcionou e o próximo passo.",
  },
];

export const faq = [
  {
    question: "Quais plataformas você gerencia?",
    answer:
      "Google Ads (Pesquisa, Display e YouTube), Meta Ads (Facebook e Instagram) e TikTok Ads. A escolha depende de onde o seu público está e do ciclo de venda do seu produto ou serviço.",
  },
  {
    question: "Preciso já ter um site para anunciar?",
    answer:
      "Não. Posso criar a landing page junto com a campanha, alinhando o que o anúncio promete com o que a página entrega. Site e anúncio conversando é metade do resultado.",
  },
  {
    question: "Qual é o investimento mínimo em anúncios?",
    answer:
      "Depende do segmento, da região e do objetivo. No diagnóstico a gente define uma verba inicial coerente com o seu ticket, para testar sem queimar caixa.",
  },
  {
    question: "Você atende empresas de outras cidades?",
    answer:
      "Sim. O atendimento é remoto, em todo o Brasil, com reuniões online e um canal direto comigo para dúvidas e ajustes.",
  },
  {
    question: "Como funcionam os relatórios?",
    answer:
      "Relatório semanal com investimento, leads ou vendas, custo por resultado, o que foi testado e o que vem a seguir. Você acompanha a evolução sem precisar entrar no gerenciador de anúncios.",
  },
  {
    question: "Você garante resultado?",
    answer:
      "Ninguém sério garante um número específico de vendas — depende de oferta, preço e atendimento. O que garanto é processo: estrutura correta, testes constantes, acompanhamento e transparência total sobre o que está funcionando.",
  },
];

/**
 * Depoimentos reais. A seção só aparece quando existir pelo menos um item aqui.
 * Modelo:
 * { name: "Ana Souza", business: "Clínica odontológica — Niterói/RJ", quote: "..." }
 */
export type Testimonial = {
  name: string;
  business: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Danielle Zetter",
    business: "Cliente de gestão de tráfego",
    quote:
      "Excelente profissional. Muito comprometido com os resultados e a transparência do trabalho.",
  },
  {
    name: "Eneida Nascimento",
    business: "Cliente de gestão de tráfego",
    quote:
      "Um profissional excelente, super atencioso e bem dedicado! Entrega o que promete de verdade.",
  },
  {
    name: "Igor Matheus",
    business: "Cliente de gestão de tráfego",
    quote:
      "Ótimo atendimento, muito solícito e rigoroso com os prazos e entregas. Super recomendo.",
  },
];

export type CaseStudy = {
  title: string;
  segment: string;
  image: string;
  cpl: string;
  average: string;
  highlights: string[];
};

export const cases: CaseStudy[] = [
  {
    title: "Aquisição com intenção",
    segment: "Energia solar",
    image: "/reference/case-solar.jpg",
    cpl: "R$ 16,33",
    average: "R$ 50+",
    highlights: ["67% de economia no custo por lead", "Estrutura de busca focada em intenção"],
  },
  {
    title: "Mais eficiência no funil",
    segment: "Clínica de estética",
    image: "/reference/case-estetica-real.png",
    cpl: "R$ 27,67",
    average: "R$ 80+",
    highlights: ["65% de economia no custo por lead", "Públicos e criativos testados continuamente"],
  },
  {
    title: "Escala com previsibilidade",
    segment: "Instituição de ensino",
    image: "/reference/case-ensino-real.png",
    cpl: "R$ 2,12",
    average: "R$ 15+",
    highlights: ["86% de economia no custo por lead", "Rastreamento e otimização do funil"],
  },
];

export const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#resultados", label: "Resultados" },
  { href: "#projetos", label: "Projetos" },
  { href: "#processo", label: "Processo" },
  { href: "#faq", label: "Dúvidas" },
];
