/**
 * Conteúdo editável do site.
 * Troque aqui textos, contatos e links — os componentes leem tudo deste arquivo.
 */

export const site = {
  name: "Renato Rocha",
  role: "Gestor de Tráfego Pago",
  tagline: "Tráfego pago com foco em venda, não em curtida.",

  /**
   * WhatsApp no formato internacional, somente dígitos (ex.: "5521999999999").
   * Enquanto estiver vazio, o site usa o formulário de contato como CTA principal.
   */
  whatsapp: "",
  whatsappMessage:
    "Olá, Renato! Vim pelo site e quero um diagnóstico das minhas campanhas.",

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
  "+5 anos de experiência",
  "Google Ads",
  "Meta Ads",
  "TikTok Ads",
  "Landing pages",
  "E-commerce",
  "Serviços locais",
  "Clínicas e saúde",
  "Infoprodutos",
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
    title: "Gestão de tráfego pago",
    description:
      "Campanhas no Google, Meta e TikTok com verba sob controle e decisão baseada no que a conta mostra, não em achismo.",
    bullets: [
      "Estrutura de conta, públicos e criativos",
      "Acompanhamento próximo do investimento",
      "Ajuste de lance e orçamento por resultado",
    ],
    icon: "target",
  },
  {
    index: "02",
    title: "Estrutura de campanhas e otimização",
    description:
      "A conta organizada em funil, para você entender de onde vem cada conversa e cada venda.",
    bullets: [
      "Funil de topo, meio e fundo",
      "Testes A/B de criativos e páginas",
      "Remarketing e públicos semelhantes",
    ],
    icon: "layers",
  },
  {
    index: "03",
    title: "Estratégia por segmento",
    description:
      "Cada negócio tem um ciclo de venda diferente. A campanha acompanha o seu, do primeiro contato ao fechamento.",
    bullets: [
      "Diagnóstico de concorrência e oferta",
      "Metas de custo por lead ou por venda",
      "Mensagem ajustada para cada público",
    ],
    icon: "route",
  },
  {
    index: "04",
    title: "Web design e landing pages",
    description:
      "A página que recebe o clique também precisa vender. Crio sites e landing pages pensados para conversão, não só para ficar bonito.",
    bullets: [
      "Landing pages rápidas e responsivas",
      "Copy e provas sociais no lugar certo",
      "Integração com WhatsApp e formulários",
    ],
    icon: "layout",
  },
];

export const stats = [
  { value: "+5", label: "anos de experiência", detail: "com tráfego pago" },
  {
    value: "Top 10",
    label: "na Workana",
    detail: "entre os profissionais da plataforma",
  },
  {
    value: "Diversos",
    label: "segmentos atendidos",
    detail: "do comércio local ao e-commerce",
  },
  {
    value: "Semanal",
    label: "ritmo de otimização",
    detail: "com relatório do que mudou",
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

export const testimonials: Testimonial[] = [];

export const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#resultados", label: "Resultados" },
  { href: "#processo", label: "Processo" },
  { href: "#faq", label: "Dúvidas" },
];
