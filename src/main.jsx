import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const whatsapp = 'https://wa.me/5577988180629?text=Ol%C3%A1%2C%20vim%20pelo%20site%20do%20Renato%20Rocha%20e%20gostaria%20de%20falar%20sobre%20tr%C3%A1fego%20pago.'

function Arrow({ up = false }) { return <svg viewBox="0 0 18 18" aria-hidden="true"><path d={up ? 'M4 14 14 4M6 4h8v8' : 'M2 9h13M10 4l5 5-5 5'} /></svg> }
function Check() { return <svg viewBox="0 0 18 18" aria-hidden="true"><path d="m3 9 3.2 3.2L15 4.8" /></svg> }
function Logo() { return <a className="logo" href="#inicio"><span className="logo-symbol">R</span><span>RENATO <b>ROCHA</b></span></a> }

const stats = [['+100', 'empresas atendidas'], ['R$ 100 mil+', 'gerenciados em anúncios / mês'], ['5.0', 'avaliação no Google'], ['Top 10', 'profissionais Workana Brasil']]
const services = [
  ['Google Ads', 'Campanhas de Pesquisa, Display e Performance Max estruturadas para captar a demanda ativa do seu mercado.'],
  ['Meta Ads', 'Facebook e Instagram com criativos, segmentação e campanhas focadas na geração de oportunidades.'],
  ['Web Analytics', 'GTM, Pixel e API de Conversões para garantir que cada centavo investido seja rastreado.'],
  ['Gestão Estratégica', 'Alinhamento de metas, acompanhamento comercial e decisões que melhoram o funil de vendas.'],
]
const team = [
  { name: 'Renato Rocha', role: 'CEO · Gestão Estratégica', image: '/assets/foto-renato.webp', text: 'Especialista em Google Ads e arquitetura de dados. Foco na construção de processos escaláveis para os clientes.' },
  { name: 'Daniela', role: 'Co-fundadora', image: '/assets/foto-daniela.jpg', text: 'Responsável pela comunicação visual e estratégia de marca, garantindo o melhor posicionamento nos anúncios.' },
  { name: 'João Neto', role: 'Consultor Comercial', image: '/assets/joao-neto.jpg', text: 'Especialista em diagnóstico de marketing digital e estratégia de tráfego.' },
]
const cases = [
  { image: '/assets/case-solar.jpg', title: 'Energia Solar', cpl: 'R$ 16,33', average: 'R$ 50+', economy: '67%', note: '3x mais eficiente que a média do mercado' },
  { image: '/assets/case-estetica-real.png', title: 'Clínica de Estética', cpl: 'R$ 27,67', average: 'R$ 80+', economy: '65%', note: '3x mais eficiente que a média do mercado' },
  { image: '/assets/case-ensino-real.png', title: 'Instituição de Ensino', cpl: 'R$ 2,12', average: 'R$ 15+', economy: '86%', note: '7x mais eficiente que a média do mercado' },
]
const testimonials = [
  ['Excelente profissional. Muito comprometido com os resultados e a transparência do trabalho.', 'Danielle Zetter'],
  ['Um profissional excelente, super atencioso e bem dedicado! Entrega o que promete de verdade.', 'Eneida Nascimento'],
  ['Ótimo atendimento, muito solícito e rigoroso com os prazos e entregas. Super recomendo.', 'Igor Matheus'],
]

function App() {
  return <div className="app" id="inicio">
    <header className="site-header"><div className="container header-inner"><Logo /><nav><a href="#diferenciais">Diferenciais</a><a href="#equipe">Equipe</a><a href="#resultados">Resultados</a><a href="#servicos">Serviços</a><a href="#depoimentos">Depoimentos</a></nav><a className="header-button" href={whatsapp} target="_blank" rel="noreferrer">Fale com especialista <Arrow up /></a><a className="mobile-menu" href={whatsapp} target="_blank" rel="noreferrer">WA</a></div></header>

    <main>
      <section className="hero container"><div className="hero-content"><span className="pill"><i /> Especialistas em tráfego pago</span><h1>Transformamos cliques em <strong>clientes reais.</strong></h1><p>Criamos e gerenciamos campanhas no <b>Google Ads e Meta Ads</b> focadas em gerar leads qualificados, reduzir seu custo por cliente e aumentar suas vendas de forma previsível.</p><a className="primary-button" href={whatsapp} target="_blank" rel="noreferrer">Falar com especialista no WhatsApp <Arrow up /></a><div className="hero-note"><span className="blue-check"><Check /></span><span>Estratégia orientada a dados e retorno sobre investimento.</span></div></div><div className="hero-media"><div className="hero-media-top"><span>Resultado de campanha</span><span className="verified">● verificado</span></div><img src="/assets/hero-case-results.png" alt="Resultados de uma campanha de tráfego pago" /><div className="hero-media-caption"><span>3,5 mil cliques</span><span>658 conversões</span><span>R$ 15,99 por conversão</span></div></div></section>

      <section className="stats"><div className="container stats-grid">{stats.map(([value, label]) => <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></section>

      <section className="section container" id="diferenciais"><div className="center-heading"><span className="section-label">POR QUE A RENATO ROCHA</span><h2>Tráfego que faz sentido<br /><em>para o seu negócio.</em></h2><p>Nosso trabalho foge das métricas de vaidade. Construímos máquinas de vendas baseadas em dados e acompanhamento próximo.</p></div><div className="feature-grid"><article><b>01</b><span className="feature-icon">⌁</span><h3>Segmentação Cirúrgica</h3><p>Não compramos cliques, compramos atenção de quem tem intenção de compra. Suas campanhas são desenhadas para o cliente ideal.</p></article><article><b>02</b><span className="feature-icon">↗</span><h3>Otimização Semanal</h3><p>Monitoramento ativo de segunda a sexta. Ajustamos lances, palavras-chave e criativos para garantir o melhor custo.</p></article><article><b>03</b><span className="feature-icon">◎</span><h3>Foco em Resultados</h3><p>Não olhamos apenas para cliques ou curtidas. O foco total é retorno sobre o investimento e vendas reais.</p></article><article><b>04</b><span className="feature-icon">⌖</span><h3>Estratégia Local ou Nacional</h3><p>Adaptamos o canal e a mensagem de acordo com o porte da sua cidade e o comportamento do seu consumidor.</p></article><article><b>05</b><span className="feature-icon">✓</span><h3>Transparência Total</h3><p>Você sabe exatamente onde seu dinheiro está sendo investido, com relatórios que impactam o negócio.</p></article><article><b>06</b><span className="feature-icon">◌</span><h3>Atendimento Próximo</h3><p>Você fala diretamente com quem opera suas contas. Sem intermediários e sem tickets demorados.</p></article></div></section>

      <section className="team-section" id="equipe"><div className="container"><div className="section-heading"><div><span className="section-label">QUEM ESTÁ POR TRÁS</span><h2>Gente experiente,<br /><em>perto do resultado.</em></h2></div><p>Profissionais dedicados a fazer o seu negócio crescer de forma sustentável e previsível.</p></div><div className="team-grid">{team.map((person, index) => <article className="person-card" key={person.name}>{person.image ? <img src={person.image} alt={person.name} /> : <div className="person-placeholder"><span>{person.name.slice(0,1)}</span></div>}<div className="person-body"><span className="person-index">0{index + 1}</span><h3>{person.name}</h3><strong>{person.role}</strong><p>{person.text}</p></div></article>)}</div></div></section>

      <section className="case-section" id="resultados"><div className="container"><div className="section-heading"><div><span className="section-label">RESULTADOS POR SEGMENTO</span><h2>Performance acima da média<br /><em>em diferentes nichos.</em></h2></div><p>Cases reais de campanhas desenvolvidas com estratégia, rastreamento e acompanhamento contínuo.</p></div><div className="case-grid">{cases.map(item => <article className="case-card" key={item.title}><div className="case-image"><img src={item.image} alt={item.title} /><span>{item.title}</span></div><div className="case-body"><span className="case-label">CPL ALCANÇADO</span><strong>{item.cpl}</strong><div className="case-row"><span>Média: {item.average}</span><b>{item.economy} de economia</b></div><small>{item.note}</small></div></article>)}</div></div></section>

      <section className="section container services" id="servicos"><div className="center-heading"><span className="section-label">NOSSAS ENTREGAS</span><h2>Uma solução de ponta a ponta.</h2><p>Do planejamento da campanha até a análise das vendas no seu sistema.</p></div><div className="service-list">{services.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div><a href={whatsapp} target="_blank" rel="noreferrer"><Arrow /></a></article>)}</div></section>

      <section className="case-highlight"><div className="container highlight-grid"><div><span className="section-label">ESTUDO DE CASO / 01</span><h2>De R$ 190 para <em>R$ 77</em> no custo de lead.</h2><p>O cliente possuía um histórico de investimento, mas com um CPL alto e leads desqualificados.</p><ul><li><Check /> Reestruturação completa de tags e rastreamento.</li><li><Check /> Nova estrutura de busca focada em intenção.</li><li><Check /> Investimento ampliado com ROI positivo.</li></ul><a className="white-button" href={whatsapp} target="_blank" rel="noreferrer">Quero um diagnóstico <Arrow up /></a></div><div className="highlight-number"><div><span>CPL ANTERIOR</span><strong>R$ 190</strong></div><div className="number-arrow">→</div><div className="current"><span>CPL ATUAL</span><strong>R$ 77</strong></div><b>REDUÇÃO DE CUSTOS · 59%</b></div></div></section>

      <section className="section container testimonials" id="depoimentos"><div className="center-heading"><span className="section-label">DEPOIMENTOS</span><h2>Veja o que nossos parceiros<br /><em>falam do trabalho.</em></h2><p>Relacionamentos construídos com resultado, transparência e comunicação próxima.</p></div><div className="testimonial-grid">{testimonials.map(([quote, name]) => <article key={name}><div className="stars">★★★★★</div><p>“{quote}”</p><strong>{name}</strong></article>)}</div></section>

      <section className="final-cta"><div className="container"><span className="pill">Vagas limitadas para novos clientes</span><h2>Pronto para escalar suas vendas<br /><em>com previsibilidade?</em></h2><p>Fale diretamente pelo WhatsApp. Vamos entender o cenário atual da sua empresa e orientar os próximos passos.</p><a className="primary-button" href={whatsapp} target="_blank" rel="noreferrer">Falar com especialista no WhatsApp <Arrow up /></a><small>Sem compromisso · Atendimento pelo WhatsApp</small></div></section>
    </main>
    <footer><div className="container footer-inner"><Logo /><span>© 2026 Renato Rocha · Tráfego pago e crescimento</span><a href="#inicio">Voltar ao topo ↑</a></div></footer><a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer">WA</a>
  </div>
}
createRoot(document.getElementById('root')).render(<App />)
