import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const whatsapp = 'https://wa.me/5577988180629?text=Ol%C3%A1%2C%20vim%20pelo%20site%20do%20Renato%20Rocha%20e%20gostaria%20de%20falar%20sobre%20tr%C3%A1fego%20pago.'

function Arrow({ up = false }) { return <svg viewBox="0 0 18 18" aria-hidden="true"><path d={up ? 'M4 14 14 4M6 4h8v8' : 'M2 9h13M10 4l5 5-5 5'} /></svg> }
function Check() { return <svg viewBox="0 0 18 18" aria-hidden="true"><path d="m3 9 3.2 3.2L15 4.8" /></svg> }
function Logo() { return <a className="logo" href="#inicio"><span className="logo-symbol">R</span><span>RENATO <b>ROCHA</b></span></a> }

const stats = [['+100', 'empresas atendidas'], ['R$ 1 milhão+', 'gerenciados em contas'], ['5.0', 'avaliação no Google'], ['Brasil + Portugal', 'atendimento internacional']]
const services = [
  ['Google Ads', 'Campanhas de Pesquisa, Display e Performance Max estruturadas para captar a demanda ativa do seu mercado.'],
  ['Meta Ads', 'Facebook e Instagram com criativos, segmentação e campanhas focadas na geração de oportunidades.'],
  ['Web Analytics', 'GTM, Pixel e API de Conversões para garantir que cada centavo investido seja rastreado.'],
  ['Gestão Estratégica', 'Alinhamento de metas, acompanhamento comercial e decisões que melhoram o funil de vendas.'],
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
    <header className="site-header"><div className="container header-inner"><Logo /><nav><a href="#diferenciais">Diferenciais</a><a href="#sobre">Sobre Renato</a><a href="#resultados">Resultados</a><a href="#servicos">Serviços</a><a href="#depoimentos">Depoimentos</a></nav><a className="header-button" href={whatsapp} target="_blank" rel="noreferrer">Fale com especialista <Arrow up /></a><a className="mobile-menu" href={whatsapp} target="_blank" rel="noreferrer">WA</a></div></header>

    <main>
      <section className="hero container"><div className="hero-content"><span className="pill"><i /> Renato Rocha · tráfego pago</span><h1>Transformo cliques em <strong>clientes reais.</strong></h1><p>Crio e gerencio campanhas no <b>Google Ads e Meta Ads</b> focadas em gerar leads qualificados, reduzir seu custo por cliente e aumentar suas vendas no Brasil e em Portugal.</p><a className="primary-button" href={whatsapp} target="_blank" rel="noreferrer">Falar comigo no WhatsApp <Arrow up /></a><div className="hero-note"><span className="blue-check"><Check /></span><span>Estratégia orientada a dados e retorno sobre investimento.</span></div></div><div className="hero-media"><div className="hero-media-top"><span>Resultado de campanha</span><span className="verified">● verificado</span></div><img src="/assets/hero-case-results.png" alt="Resultados de uma campanha de tráfego pago" /><div className="hero-media-caption"><span>3,5 mil cliques</span><span>658 conversões</span><span>R$ 15,99 por conversão</span></div></div></section>

      <section className="stats"><div className="container stats-grid">{stats.map(([value, label]) => <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></section>

      <section className="section container" id="diferenciais"><div className="center-heading"><span className="section-label">POR QUE TRABALHAR COM RENATO ROCHA</span><h2>Tráfego que faz sentido<br /><em>para o seu negócio.</em></h2><p>Meu trabalho foge das métricas de vaidade. Construo estratégias baseadas em dados, experiência e acompanhamento próximo.</p></div><div className="feature-grid"><article><b>01</b><span className="feature-icon">⌁</span><h3>Segmentação Cirúrgica</h3><p>Não compro cliques. Busco atenção de quem tem intenção de compra e desenho campanhas para o cliente ideal.</p></article><article><b>02</b><span className="feature-icon">↗</span><h3>Otimização Semanal</h3><p>Acompanho as contas de perto e ajusto lances, palavras-chave e criativos para garantir o melhor custo.</p></article><article><b>03</b><span className="feature-icon">◎</span><h3>Foco em Resultados</h3><p>O foco é retorno sobre o investimento e vendas reais, não apenas cliques ou curtidas.</p></article><article><b>04</b><span className="feature-icon">⌖</span><h3>Brasil e Portugal</h3><p>Adapto canal, mensagem e estratégia ao mercado em que a sua empresa quer crescer.</p></article><article><b>05</b><span className="feature-icon">✓</span><h3>Transparência Total</h3><p>Você sabe onde o dinheiro está sendo investido e quais dados estão guiando cada decisão.</p></article><article><b>06</b><span className="feature-icon">◌</span><h3>Atendimento Direto</h3><p>Você fala comigo, com agilidade e responsabilidade pela operação das suas campanhas.</p></article></div></section>

      <section className="team-section authority-section" id="sobre"><div className="container authority-grid"><div className="authority-photo"><img src="/assets/foto-renato.webp" alt="Renato Rocha" /><span>Renato Rocha<br />Brasil · Portugal</span></div><div className="authority-copy"><span className="section-label">A AUTORIDADE POR TRÁS DA ESTRATÉGIA</span><h2>Renato Rocha,<br /><em>na operação.</em></h2><p>Profissional experiente em tráfego pago, Google Ads e arquitetura de dados. Há anos ajudo empresas a transformar investimento em mídia em oportunidades reais de negócio.</p><p>Já gerenciei mais de <strong>R$ 1 milhão em contas de anúncios</strong> e construí campanhas para diferentes segmentos no Brasil. Agora, levo essa experiência para empresas que querem vender mais também em Portugal.</p><div className="authority-metrics"><div><strong>+R$ 1 mi</strong><span>em contas gerenciadas</span></div><div><strong>2 países</strong><span>Brasil e Portugal</span></div><div><strong>+100</strong><span>empresas atendidas</span></div></div><a className="primary-button" href={whatsapp} target="_blank" rel="noreferrer">Falar diretamente comigo <Arrow up /></a></div></div></section>

      <section className="case-section" id="resultados"><div className="container"><div className="section-heading"><div><span className="section-label">RESULTADOS POR SEGMENTO</span><h2>Performance acima da média<br /><em>em diferentes nichos.</em></h2></div><p>Cases reais de campanhas desenvolvidas com estratégia, rastreamento e acompanhamento contínuo.</p></div><div className="case-grid">{cases.map(item => <article className="case-card" key={item.title}><div className="case-image"><img src={item.image} alt={item.title} /><span>{item.title}</span></div><div className="case-body"><span className="case-label">CPL ALCANÇADO</span><strong>{item.cpl}</strong><div className="case-row"><span>Média: {item.average}</span><b>{item.economy} de economia</b></div><small>{item.note}</small></div></article>)}</div></div></section>

      <section className="section container services" id="servicos"><div className="center-heading"><span className="section-label">COMO POSSO AJUDAR</span><h2>Uma estratégia de ponta a ponta.</h2><p>Do planejamento da campanha até a análise das vendas no seu sistema.</p></div><div className="service-list">{services.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div><a href={whatsapp} target="_blank" rel="noreferrer"><Arrow /></a></article>)}</div></section>

      <section className="case-highlight"><div className="container highlight-grid"><div><span className="section-label">DESTAQUE DE RESULTADO / 01</span><h2>CPL de <em>R$ 2,12</em> em instituição de ensino.</h2><p>Uma campanha construída com segmentação, rastreamento e otimização para encontrar alunos com maior intenção.</p><ul><li><Check /> Estrutura de pesquisa focada em demanda.</li><li><Check /> Acompanhamento de conversões e qualidade dos leads.</li><li><Check /> Resultado 7x mais eficiente que a média do mercado.</li></ul><a className="white-button" href={whatsapp} target="_blank" rel="noreferrer">Quero um diagnóstico <Arrow up /></a></div><div className="highlight-number"><div><span>CPL ALCANÇADO</span><strong>R$ 2,12</strong></div><div className="number-arrow">↓</div><div className="current"><span>MÉDIA DO MERCADO</span><strong>R$ 15+</strong></div><b>ECONOMIA DE CUSTO · 86%</b></div></div></section>

      <section className="section container testimonials" id="depoimentos"><div className="center-heading"><span className="section-label">DEPOIMENTOS</span><h2>Veja o que nossos parceiros<br /><em>falam do trabalho.</em></h2><p>Relacionamentos construídos com resultado, transparência e comunicação próxima.</p></div><div className="testimonial-grid">{testimonials.map(([quote, name]) => <article key={name}><div className="stars">★★★★★</div><p>“{quote}”</p><strong>{name}</strong></article>)}</div></section>

      <section className="final-cta"><div className="container"><span className="pill">Vagas limitadas para novos clientes</span><h2>Pronto para escalar suas vendas<br /><em>com previsibilidade?</em></h2><p>Fale diretamente pelo WhatsApp. Vamos entender o cenário atual da sua empresa e orientar os próximos passos.</p><a className="primary-button" href={whatsapp} target="_blank" rel="noreferrer">Falar com especialista no WhatsApp <Arrow up /></a><small>Sem compromisso · Atendimento pelo WhatsApp</small></div></section>
    </main>
    <footer><div className="container footer-inner"><Logo /><span>© 2026 Renato Rocha · Tráfego pago e crescimento</span><a href="#inicio">Voltar ao topo ↑</a></div></footer><a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer">WA</a>
  </div>
}
createRoot(document.getElementById('root')).render(<App />)
