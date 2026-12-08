import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const whatsapp = 'https://wa.me/5577988180629?text=Ol%C3%A1%2C%20vim%20pelo%20site%20do%20Renato%20Rocha%20e%20quero%20entender%20como%20melhorar%20meus%20resultados.'

function ArrowUpRight() {
  return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" /></svg>
}

function ArrowRight() {
  return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" /></svg>
}

function Check() {
  return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.5 3 3L13 4.5" /></svg>
}

function Spark() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 1.8 1.6 7.2L21 12l-7.4 1.6L12 21l-1.6-7.4L3 12l7.4-3L12 1.8Z" /></svg>
}

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Renato Rocha, início">
      <span className="logo-mark"><span>R</span><i /></span>
      <span className="logo-type">RENATO <b>ROCHA</b></span>
    </a>
  )
}

const proofItems = [
  ['+100', 'empresas atendidas'],
  ['R$ 100k+', 'em mídia gerenciada / mês'],
  ['5.0', 'avaliação no Google'],
]

const differentiators = [
  { number: '01', title: 'Decisão guiada por dados', text: 'A estratégia começa no número certo: margem, ticket, taxa de fechamento e custo máximo por cliente.' },
  { number: '02', title: 'Otimização que não para', text: 'Campanhas são acompanhadas de perto para encontrar oportunidades, cortar desperdícios e escalar o que funciona.' },
  { number: '03', title: 'Visão de funil completo', text: 'Anúncio é só a entrada. Conectamos mídia, página e comercial para transformar atenção em receita.' },
  { number: '04', title: 'Conversa sem intermediários', text: 'Você fala direto com quem pensa e opera a estratégia. Clareza, agilidade e responsabilidade pelo resultado.' },
]

const services = [
  { tag: '01 / Aquisição', title: 'Google Ads', text: 'Campanhas de pesquisa, Performance Max e remarketing para capturar a demanda de quem já está pronto para comprar.', accent: 'cyan' },
  { tag: '02 / Demanda', title: 'Meta Ads', text: 'Criativos e campanhas para gerar atenção, desejo e oportunidades no Facebook e Instagram.', accent: 'violet' },
  { tag: '03 / Medição', title: 'Analytics & Tracking', text: 'GTM, Pixel, eventos e dashboards para você saber de onde vem cada oportunidade e cada venda.', accent: 'lime' },
  { tag: '04 / Estratégia', title: 'Crescimento', text: 'Diagnóstico do funil, alinhamento comercial e plano de ação para a mídia trabalhar a favor do negócio.', accent: 'orange' },
]

const testimonials = [
  { quote: 'O Renato trouxe clareza para os números e transformou nossas campanhas em uma fonte previsível de oportunidades.', name: 'Danielle Zetter', role: 'Empresária' },
  { quote: 'Atendimento próximo, pensamento estratégico e entrega de verdade. Hoje tomamos decisões com muito mais segurança.', name: 'Eneida Nascimento', role: 'Gestora de negócios' },
  { quote: 'Um profissional extremamente comprometido. O diagnóstico foi preciso e os próximos passos ficaram muito claros.', name: 'Igor Matheus', role: 'Diretor comercial' },
]

function App() {
  return (
    <div className="site-shell" id="top">
      <div className="noise" />
      <header className="header container">
        <Logo />
        <nav className="nav" aria-label="Navegação principal">
          <a href="#metodo">Método</a>
          <a href="#servicos">Serviços</a>
          <a href="#resultados">Resultados</a>
          <a href="#sobre">Sobre</a>
        </nav>
        <a className="header-cta" href={whatsapp} target="_blank" rel="noreferrer">Vamos conversar <ArrowUpRight /></a>
        <a className="mobile-cta" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp">WA</a>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> TRÁFEGO PAGO COM VISÃO DE NEGÓCIO</div>
            <h1>Mais que cliques.<br /><em>Mais negócio.</em></h1>
            <p className="hero-lead">Estratégia de aquisição para empresas que querem trocar achismo por crescimento mensurável, com campanhas que fazem sentido no caixa.</p>
            <div className="hero-actions">
              <a className="button button-primary" href={whatsapp} target="_blank" rel="noreferrer">Quero crescer com estratégia <ArrowUpRight /></a>
              <a className="text-link" href="#resultados">Ver como funciona <ArrowRight /></a>
            </div>
            <div className="hero-footnote"><span className="mini-avatars"><i>R</i><i>+</i></span><span>Atendimento próximo, do diagnóstico à escala.</span></div>
          </div>
          <div className="hero-visual" aria-label="Painel visual de evolução de campanha">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="visual-glow" />
            <div className="metric-card metric-main">
              <div className="card-top"><span>Performance da conta</span><span className="live"><i /> ao vivo</span></div>
              <div className="metric-value">+38,6<span>%</span></div>
              <div className="metric-label">crescimento em oportunidades</div>
              <div className="chart"><span style={{height:'28%'}} /><span style={{height:'34%'}} /><span style={{height:'32%'}} /><span style={{height:'48%'}} /><span style={{height:'43%'}} /><span style={{height:'62%'}} /><span style={{height:'57%'}} /><span className="active" style={{height:'82%'}} /><span style={{height:'74%'}} /></div>
              <div className="chart-labels"><span>JAN</span><span>FEV</span><span>MAR</span><span>ABR</span><span>MAI</span><span>JUN</span></div>
            </div>
            <div className="metric-card metric-side"><span className="metric-icon"><Spark /></span><strong>R$ 77</strong><small>custo por lead</small><b>↓ 59% vs. antes</b></div>
            <div className="metric-card metric-bottom"><span>ROI da mídia</span><strong>4,8x</strong><div className="progress"><i /></div></div>
            <div className="visual-label"><span>ROCHA / 2024—26</span><strong>crescimento<br />com intenção.</strong></div>
          </div>
        </section>

        <section className="proof-strip">
          <div className="container proof-inner">
            <span className="proof-intro">A estratégia certa<br /><b>deixa sinais.</b></span>
            {proofItems.map(([value, label]) => <div className="proof-item" key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
        </section>

        <section className="section container method-section" id="metodo">
          <div className="section-kicker">01 / O método</div>
          <div className="section-heading split-heading"><h2>Não compramos<br /><em>métrica bonita.</em></h2><p>Um bom anúncio chama atenção. Uma boa estratégia conecta essa atenção à próxima venda. É nessa diferença que o trabalho acontece.</p></div>
          <div className="differentiator-grid">
            {differentiators.map((item) => <article className="diff-card" key={item.number}><span className="diff-number">{item.number}</span><div className="diff-icon"><ArrowUpRight /></div><h3>{item.title}</h3><p>{item.text}</p></article>)}
          </div>
        </section>

        <section className="results-section" id="resultados">
          <div className="container">
            <div className="section-kicker">02 / Na prática</div>
            <div className="section-heading split-heading results-heading"><h2>O número que<br /><em>muda o jogo.</em></h2><p>Quando a operação ganha clareza, o investimento deixa de parecer um risco e passa a ser uma alavanca.</p></div>
            <div className="case-study">
              <div className="case-copy"><span className="case-label">ESTUDO DE CASO / SERVIÇO B2B</span><h3>De R$ 190 para <em>R$ 77</em> no custo por lead.</h3><p>Reestruturamos o rastreamento, reorganizamos a busca por intenção e devolvemos previsibilidade para a aquisição.</p><ul><li><Check /> Nova arquitetura de campanhas</li><li><Check /> Rastreamento de ponta a ponta</li><li><Check /> Otimização para leads qualificados</li></ul><a className="text-link light-link" href={whatsapp} target="_blank" rel="noreferrer">Quero um diagnóstico assim <ArrowRight /></a></div>
              <div className="case-chart"><div className="bar-group"><div className="bar old"><span>R$ 190</span></div><small>ANTES</small></div><div className="bar-arrow">→</div><div className="bar-group"><div className="bar new"><span>R$ 77</span></div><small>DEPOIS</small></div><div className="case-saving"><strong>-59%</strong><span>de redução no CPL</span></div></div>
            </div>
          </div>
        </section>

        <section className="section container services-section" id="servicos">
          <div className="section-kicker">03 / O que eu faço</div>
          <div className="section-heading split-heading"><h2>Da primeira impressão<br /><em>até a conversão.</em></h2><p>Uma operação de mídia não vive isolada. Cada entrega é pensada para encaixar no momento e na ambição do seu negócio.</p></div>
          <div className="services-list">{services.map((service) => <article className={`service-row ${service.accent}`} key={service.title}><span className="service-tag">{service.tag}</span><h3>{service.title}</h3><p>{service.text}</p><a href={whatsapp} target="_blank" rel="noreferrer" aria-label={`Saiba mais sobre ${service.title}`}><ArrowUpRight /></a></article>)}</div>
        </section>

        <section className="about-section" id="sobre">
          <div className="container about-grid"><div className="about-portrait"><div className="portrait-grid" /><div className="portrait-initials">RR</div><span className="portrait-caption">estratégia<br />sem ruído</span></div><div className="about-copy"><div className="section-kicker">04 / Quem conduz</div><h2>Renato Rocha<br /><em>na operação.</em></h2><p>Especialista em Google Ads, Meta Ads e arquitetura de dados. Meu trabalho é tirar complexidade da frente e colocar clareza no lugar — para você saber o que fazer, por que fazer e onde o próximo resultado pode estar.</p><div className="about-signature">Renato Rocha <span>estratégia & crescimento</span></div><a className="button button-outline" href={whatsapp} target="_blank" rel="noreferrer">Falar direto comigo <ArrowUpRight /></a></div></div>
        </section>

        <section className="section container testimonials-section">
          <div className="section-kicker">05 / Vozes de quem viveu</div>
          <div className="section-heading split-heading"><h2>Clareza que aparece<br /><em>no dia a dia.</em></h2><p>Resultado bom não é só um número no relatório. É a segurança de saber que as decisões estão sendo tomadas no lugar certo.</p></div>
          <div className="testimonial-grid">{testimonials.map((item, index) => <article className="testimonial" key={item.name}><div className="stars">★★★★★</div><p>“{item.quote}”</p><div className="person"><span className="person-avatar">{item.name.split(' ').map(n => n[0]).join('')}</span><span><strong>{item.name}</strong><small>{item.role}</small></span><b>0{index + 1}</b></div></article>)}</div>
        </section>

        <section className="final-cta container"><div className="cta-mark"><span>R</span><i /></div><div className="section-kicker">06 / Próximo passo</div><h2>Seu próximo cliente<br />não precisa ser <em>um acaso.</em></h2><p>Me conte onde você está e onde quer chegar. A gente encontra o caminho mais inteligente entre os dois pontos.</p><a className="button button-primary button-large" href={whatsapp} target="_blank" rel="noreferrer">Conversar pelo WhatsApp <ArrowUpRight /></a><small>Sem compromisso. Uma conversa objetiva para entender o cenário.</small></section>
      </main>

      <footer className="footer"><div className="container footer-inner"><Logo /><span>© 2026 Renato Rocha. Todos os direitos reservados.</span><a href="#top">Voltar ao topo ↑</a></div></footer>
      <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Falar com Renato Rocha no WhatsApp">WA<span>Falar comigo</span></a>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
