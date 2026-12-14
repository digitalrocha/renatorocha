import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const whatsapp = 'https://wa.me/5577988180629?text=Ol%C3%A1%21%20Vim%20pelo%20site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20servi%C3%A7o%20de%20gest%C3%A3o%20de%20an%C3%BAncios.%20Tenho%20interesse%20em%20contratar%21'

function Arrow({ up = false }) { return <svg viewBox="0 0 18 18" aria-hidden="true"><path d={up ? 'M4 14 14 4M6 4h8v8' : 'M2 9h13M10 4l5 5-5 5'} /></svg> }
function Check() { return <svg viewBox="0 0 18 18" aria-hidden="true"><path d="m3 9 3.2 3.2L15 4.8" /></svg> }
function Logo() { return <a className="logo" href="#inicio"><span className="logo-symbol">R</span><span>RENATO <b>ROCHA</b></span></a> }

const stats = [['+5 anos', 'de experiência'], ['R$ 1 milhão+', 'gerenciados em contas'], ['+100', 'contas e empresas atendidas'], ['Top 10', 'profissionais da Workana']]
const services = [
  ['Google Ads', 'Campanhas de Pesquisa, Display e Performance Max estruturadas para captar a demanda ativa do seu mercado.'],
  ['Meta Ads', 'Facebook e Instagram com criativos, segmentação e campanhas focadas na geração de oportunidades.'],
  ['Web Analytics', 'GTM, Pixel e API de Conversões para garantir que cada centavo investido seja rastreado.'],
  ['Gestão Estratégica', 'Alinhamento de metas, acompanhamento comercial e decisões que melhoram o funil de vendas.'],
  ['Web Design', 'Sites profissionais, rápidos e pensados para apresentar sua empresa, gerar confiança e transformar visitas em contatos.'],
]
const servicesPT = [
  ['Google Ads', 'Campanhas de Pesquisa, Display e Performance Max estruturadas para captar a procura ativa do seu mercado.'],
  ['Meta Ads', 'Facebook e Instagram com criativos, segmentação e campanhas focadas na geração de oportunidades.'],
  ['Web Analytics', 'GTM, Pixel e API de Conversões para garantir que cada euro investido seja acompanhado.'],
  ['Gestão Estratégica', 'Alinhamento de objetivos, acompanhamento comercial e decisões que melhoram o funil de vendas.'],
  ['Web Design', 'Sites profissionais, rápidos e pensados para apresentar a sua empresa, gerar confiança e transformar visitas em contactos.'],
]
const cases = [
  { image: '/assets/case-solar.jpg', title: 'Energia Solar', cpl: 'R$ 16,33', average: 'R$ 50+', economy: '67%', note: '3x mais eficiente que a média do mercado' },
  { image: '/assets/case-estetica-real.png', title: 'Clínica de Estética', cpl: 'R$ 27,67', average: 'R$ 80+', economy: '65%', note: '3x mais eficiente que a média do mercado' },
  { image: '/assets/case-ensino-real.png', title: 'Instituição de Ensino', cpl: 'R$ 2,12', average: 'R$ 15+', economy: '86%', note: '7x mais eficiente que a média do mercado' },
  { image: '/assets/case-odontologia.webp', title: 'Clínica Odontológica', cpl: 'R$ 60,13', benchmarkLabel: 'Cliques', benchmarkValue: '629', economy: '67', economyLabel: 'conversões', note: 'Custo por conversão no período com campanhas de Pesquisa.' },
  { image: '/assets/case-climatizacao.webp', title: 'Climatização', cpl: 'R$ 14,78', benchmarkLabel: 'Cliques', benchmarkValue: '750', economy: '251', economyLabel: 'conversões', note: 'Custo por conversão no período com campanhas de Pesquisa.' },
  { image: '/assets/case-imobiliaria.webp', title: 'Imobiliária', cpl: 'R$ 11,46', benchmarkLabel: 'Resultados visíveis', benchmarkValue: '212', economy: 'R$ 2.428,89', economyLabel: 'investidos', note: 'CPL aproximado com base nos cinco resultados exibidos na captura.' },
  { image: '/assets/case-vendas-aplicativos.jpg', title: 'Vendas de Aplicativo', cpl: 'R$ 13,16', metricLabel: 'CUSTO POR COMPRA', benchmarkLabel: 'Compras no site', benchmarkValue: '14', economy: 'R$ 184,22', economyLabel: 'investidos', note: 'Campanha de vendas com resultado direto e otimização de anúncios.' },
  { image: '/assets/case-loja-tintas.jpg', title: 'Loja de Tintas', cpl: 'R$ 6,62', metricLabel: 'CUSTO POR CONVERSA', benchmarkLabel: 'Conversas iniciadas', benchmarkValue: '614', economy: 'R$ 4,07 mil', economyLabel: 'investidos', note: 'Campanha de mensagens para gerar conversas qualificadas pelo WhatsApp.' },
  { image: '/assets/case-carrinho-bebe.jpg', title: 'Loja Online Portugal', cpl: '€ 36,36', metricLabel: 'CUSTO POR COMPRA', benchmarkLabel: 'Compras no site', benchmarkValue: '304', economy: '€ 11.054,89', economyLabel: 'investidos', note: 'Campanhas de vendas para uma loja virtual de carrinhos de bebê em Portugal.' },
]
const testimonials = [
  ['Excelente profissional. Muito comprometido com os resultados e a transparência do trabalho.', 'Danielle Zetter'],
  ['Um profissional excelente, super atencioso e bem dedicado! Entrega o que promete de verdade.', 'Eneida Nascimento'],
  ['Ótimo atendimento, muito solícito e rigoroso com os prazos e entregas. Super recomendo.', 'Igor Matheus'],
]

function App() {
  const [locale, setLocale] = useState('pt-BR')
  const isPT = locale === 'pt-PT'
  const activeServices = isPT ? servicesPT : services
  const activeStats = isPT ? [['+5 anos', 'de experiência'], ['+R$ 1 mi', 'geridos em contas'], ['+100', 'contas e empresas'], ['Top 10', 'profissionais da Workana']] : stats
  useEffect(() => {
    const trackWhatsAppContact = () => {
      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Contact', { content_name: 'WhatsApp CTA' })
      }
    }
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me/"]')
    whatsappLinks.forEach((link) => link.addEventListener('click', trackWhatsAppContact))
    return () => whatsappLinks.forEach((link) => link.removeEventListener('click', trackWhatsAppContact))
  }, [])
  const ui = isPT ? {
    nav: ['Diferenciais', 'Sobre Renato', 'Resultados', 'Serviços', 'Testemunhos'],
    headerCta: 'Fale com um especialista',
    pill: 'Gestor de tráfego e web design',
    heroTitle: <>Transformo cliques em <strong>clientes reais.</strong></>,
    heroText: <>Sou gestor de tráfego com mais de <b>cinco anos de experiência</b>. Crio campanhas no Google Ads e Meta Ads, além de sites profissionais que ajudam empresas a gerar confiança e novos negócios no Brasil e em Portugal.</>,
    heroCta: 'Fale com um especialista',
    heroNote: 'Atendimento direto, estratégia clara e foco na captação de clientes.',
    why: 'POR QUE TRABALHAR COM RENATO ROCHA',
    whyText: 'O meu trabalho foge às métricas de vaidade. Construo estratégias baseadas em dados, experiência e acompanhamento próximo.',
    aboutLabel: 'SOBRE RENATO ROCHA',
    aboutTitle: <>Experiência para<br /><em>fazer crescer.</em></>,
    aboutP1: <>Sou gestor de tráfego com mais de <strong>cinco anos de experiência</strong>. Já estive no Top 10 entre os profissionais da Workana e já geri diversas contas em vários segmentos.</>,
    aboutP2: <>Além de tráfego pago, também trabalho com web design. Estou a frequentar o último semestre de Marketing para unir estratégia, comunicação e execução em cada projeto.</>,
    directCta: 'Falar diretamente comigo',
    resultLabel: 'RESULTADOS POR SEGMENTO',
    resultTitle: <>Performance acima da média<br /><em>em diferentes setores.</em></>,
    resultText: 'Casos reais de campanhas desenvolvidas com estratégia, acompanhamento e otimização contínua.',
    helpLabel: 'COMO POSSO AJUDAR',
    helpTitle: 'Uma estratégia de ponta a ponta.',
    helpText: 'Do planeamento da campanha à análise das vendas no seu sistema.',
    highlightLabel: 'DESTAQUE DE RESULTADO / 01',
    highlightTitle: <>CPL de <em>R$ 2,12</em> numa instituição de ensino.</>,
    highlightText: 'Uma campanha construída com segmentação, acompanhamento e otimização para encontrar alunos com maior intenção.',
    testimonialLabel: 'TESTEMUNHOS',
    testimonialTitle: <>Veja o que os meus parceiros<br /><em>dizem do meu trabalho.</em></>,
    testimonialText: 'Relações construídas com resultados, transparência e comunicação próxima.',
    finalTitle: <>Pronto para fazer crescer as suas vendas<br /><em>com previsibilidade?</em></>,
    finalText: 'Fale diretamente pelo WhatsApp. Vamos compreender o cenário atual da sua empresa e orientar os próximos passos.',
    finalSmall: 'Sem compromisso · Atendimento pelo WhatsApp',
  } : {
    nav: ['Diferenciais', 'Sobre Renato', 'Resultados', 'Serviços', 'Depoimentos'],
    headerCta: 'Fale com um especialista', pill: 'Gestor de tráfego e web design', heroTitle: <>Transformo cliques em <strong>clientes reais.</strong></>,
    heroText: <>Sou gestor de tráfego com mais de <b>cinco anos de experiência</b>. Crio campanhas no Google Ads e Meta Ads, além de sites profissionais que ajudam empresas a gerar confiança e novos negócios no Brasil e em Portugal.</>, heroCta: 'Fale com um especialista', heroNote: 'Atendimento direto, estratégia clara e foco em captação de clientes.', why: 'POR QUE TRABALHAR COM RENATO ROCHA', whyText: 'Meu trabalho foge das métricas de vaidade. Construo estratégias baseadas em dados, experiência e acompanhamento próximo.', aboutLabel: 'SOBRE RENATO ROCHA', aboutTitle: <>Experiência para<br /><em>fazer você crescer.</em></>, aboutP1: <>Sou gestor de tráfego com mais de <strong>cinco anos de experiência</strong>. Já fui Top 10 entre os profissionais da Workana e já gerenciei diversas contas em vários segmentos.</>, aboutP2: <>Além de tráfego pago, também trabalho com web design. Estou cursando o último semestre de Marketing para unir estratégia, comunicação e execução em cada projeto.</>, directCta: 'Falar diretamente comigo', resultLabel: 'RESULTADOS POR SEGMENTO', resultTitle: <>Performance acima da média<br /><em>em diferentes nichos.</em></>, resultText: 'Cases reais de campanhas desenvolvidas com estratégia, rastreamento e acompanhamento contínuo.', helpLabel: 'COMO POSSO AJUDAR', helpTitle: 'Uma estratégia de ponta a ponta.', helpText: 'Do planejamento da campanha até a análise das vendas no seu sistema.', highlightLabel: 'DESTAQUE DE RESULTADO / 01', highlightTitle: <>CPL de <em>R$ 2,12</em> em instituição de ensino.</>, highlightText: 'Uma campanha construída com segmentação, rastreamento e otimização para encontrar alunos com maior intenção.', testimonialLabel: 'DEPOIMENTOS', testimonialTitle: <>Veja o que nossos parceiros<br /><em>falam do trabalho.</em></>, testimonialText: 'Relacionamentos construídos com resultado, transparência e comunicação próxima.', finalTitle: <>Pronto para escalar suas vendas<br /><em>com previsibilidade?</em></>, finalText: 'Fale diretamente pelo WhatsApp. Vamos entender o cenário atual da sua empresa e orientar os próximos passos.', finalSmall: 'Sem compromisso · Atendimento pelo WhatsApp',
  }
  return <div className="app" id="inicio">
    <header className="site-header"><div className="container header-inner"><Logo /><nav><a href="#diferenciais">{ui.nav[0]}</a><a href="#sobre">{ui.nav[1]}</a><a href="#resultados">{ui.nav[2]}</a><a href="#servicos">{ui.nav[3]}</a><a href="#depoimentos">{ui.nav[4]}</a></nav><div className="header-actions"><div className="locale-switch" aria-label="Escolher idioma"><button className={locale === 'pt-BR' ? 'active' : ''} onClick={() => setLocale('pt-BR')}>BR</button><span>/</span><button className={locale === 'pt-PT' ? 'active' : ''} onClick={() => setLocale('pt-PT')}>PT</button></div><a className="header-button" href={whatsapp} target="_blank" rel="noreferrer">{ui.headerCta} <Arrow up /></a></div><a className="mobile-menu" href={whatsapp} target="_blank" rel="noreferrer">WA</a></div></header>

    <main>
      <section className="hero container"><div className="hero-content"><span className="pill"><i /> {ui.pill}</span><h1>{ui.heroTitle}</h1><p>{ui.heroText}</p><a className="primary-button" href={whatsapp} target="_blank" rel="noreferrer">{ui.heroCta} <Arrow up /></a><div className="hero-note"><span className="blue-check"><Check /></span><span>{ui.heroNote}</span></div></div><div className="hero-media"><div className="hero-media-top"><span>Resultado de campanha</span><span className="verified">● verificado</span></div><img src="/assets/hero-case-results.png" alt="Resultados de uma campanha de tráfego pago" /><div className="hero-media-caption"><span>3,5 mil cliques</span><span>658 conversões</span><span>R$ 15,99 por conversão</span></div></div></section>

      <section className="stats"><div className="container stats-grid">{activeStats.map(([value, label]) => <div className="stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></section>

      <section className="section container" id="diferenciais"><div className="center-heading"><span className="section-label">{ui.why}</span><h2>Tráfego que faz sentido<br /><em>{isPT ? 'para o seu negócio.' : 'para o seu negócio.'}</em></h2><p>{ui.whyText}</p></div><div className="feature-grid"><article><b>01</b><span className="feature-icon">⌁</span><h3>{isPT ? 'Segmentação precisa' : 'Segmentação Cirúrgica'}</h3><p>{isPT ? 'Procuro a atenção de quem tem intenção de compra e desenho campanhas para o cliente ideal.' : 'Não compro cliques. Busco atenção de quem tem intenção de compra e desenho campanhas para o cliente ideal.'}</p></article><article><b>02</b><span className="feature-icon">↗</span><h3>Otimização semanal</h3><p>{isPT ? 'Acompanho as contas de perto e ajusto lances, palavras-chave e criativos para garantir o melhor custo.' : 'Acompanho as contas de perto e ajusto lances, palavras-chave e criativos para garantir o melhor custo.'}</p></article><article><b>03</b><span className="feature-icon">◎</span><h3>Foco em resultados</h3><p>{isPT ? 'O foco é o retorno sobre o investimento e as vendas reais, não apenas cliques ou gostos.' : 'O foco é retorno sobre o investimento e vendas reais, não apenas cliques ou curtidas.'}</p></article><article><b>04</b><span className="feature-icon">⌖</span><h3>Brasil e Portugal</h3><p>{isPT ? 'Adapto o canal, a mensagem e a estratégia ao mercado em que a sua empresa quer crescer.' : 'Adapto canal, mensagem e estratégia ao mercado em que a sua empresa quer crescer.'}</p></article><article><b>05</b><span className="feature-icon">✓</span><h3>Transparência total</h3><p>{isPT ? 'Sabe onde o seu dinheiro está a ser investido e quais dados orientam cada decisão.' : 'Você sabe onde o dinheiro está sendo investido e quais dados estão guiando cada decisão.'}</p></article><article><b>06</b><span className="feature-icon">◌</span><h3>{isPT ? 'Atendimento direto' : 'Atendimento Direto'}</h3><p>{isPT ? 'Fala comigo com agilidade e responsabilidade pela operação das suas campanhas.' : 'Você fala comigo, com agilidade e responsabilidade pela operação das suas campanhas.'}</p></article></div></section>

      <section className="team-section authority-section" id="sobre"><div className="container authority-grid"><div className="authority-photo"><img src="/assets/foto-renato.webp" alt="Renato Rocha" /><span>Renato Rocha<br />Brasil · Portugal</span></div><div className="authority-copy"><span className="section-label">{ui.aboutLabel}</span><h2>{ui.aboutTitle}</h2><p>{ui.aboutP1}</p><p>{ui.aboutP2}</p><div className="authority-metrics"><div><strong>+5 anos</strong><span>{isPT ? 'de experiência' : 'de experiência'}</span></div><div><strong>Top 10</strong><span>Workana</span></div><div><strong>+R$ 1 mi</strong><span>{isPT ? 'em contas geridas' : 'em contas gerenciadas'}</span></div></div><a className="primary-button" href={whatsapp} target="_blank" rel="noreferrer">{ui.directCta} <Arrow up /></a></div></div></section>

      <section className="case-section" id="resultados"><div className="container"><div className="section-heading"><div><span className="section-label">{ui.resultLabel}</span><h2>{ui.resultTitle}</h2></div><p>{ui.resultText}</p></div><div className="case-grid">{cases.map(item => <article className="case-card" key={item.title}><div className="case-image"><img src={item.image} alt={item.title} /><span>{item.title}</span></div><div className="case-body"><span className="case-label">{item.metricLabel || 'CPL ALCANÇADO'}</span><strong>{item.cpl}</strong><div className="case-row"><span>{item.benchmarkLabel || (isPT ? 'Média' : 'Média')}: {item.benchmarkValue || item.average}</span><b>{item.economy} {item.economyLabel || (isPT ? 'de poupança' : 'de economia')}</b></div><small>{isPT ? item.note.replace('mercado', 'mercado') : item.note}</small></div></article>)}</div></div></section>

      <section className="section container services" id="servicos"><div className="center-heading"><span className="section-label">{ui.helpLabel}</span><h2>{ui.helpTitle}</h2><p>{ui.helpText}</p></div><div className="service-list">{activeServices.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div><a href={whatsapp} target="_blank" rel="noreferrer"><Arrow /></a></article>)}</div></section>

      <section className="case-highlight"><div className="container highlight-grid"><div><span className="section-label">{ui.highlightLabel}</span><h2>{ui.highlightTitle}</h2><p>{ui.highlightText}</p><ul><li><Check /> {isPT ? 'Estrutura de pesquisa focada na procura.' : 'Estrutura de pesquisa focada em demanda.'}</li><li><Check /> {isPT ? 'Acompanhamento das conversões e da qualidade dos contactos.' : 'Acompanhamento de conversões e qualidade dos leads.'}</li><li><Check /> {isPT ? 'Resultado 7x mais eficiente do que a média do mercado.' : 'Resultado 7x mais eficiente que a média do mercado.'}</li></ul><a className="white-button" href={whatsapp} target="_blank" rel="noreferrer">{isPT ? 'Quero um diagnóstico' : 'Quero um diagnóstico'} <Arrow up /></a></div><div className="highlight-number"><div><span>CPL ALCANÇADO</span><strong>R$ 2,12</strong></div><div className="number-arrow">↓</div><div className="current"><span>{isPT ? 'MÉDIA DO MERCADO' : 'MÉDIA DO MERCADO'}</span><strong>R$ 15+</strong></div><b>{isPT ? 'POUPANÇA · 86%' : 'ECONOMIA DE CUSTO · 86%'}</b></div></div></section>

      <section className="section container testimonials" id="depoimentos"><div className="center-heading"><span className="section-label">{ui.testimonialLabel}</span><h2>{ui.testimonialTitle}</h2><p>{ui.testimonialText}</p></div><div className="testimonial-grid">{testimonials.map(([quote, name]) => <article key={name}><div className="stars">★★★★★</div><p>“{quote}”</p><strong>{name}</strong></article>)}</div></section>

      <section className="final-cta"><div className="container"><span className="pill">{isPT ? 'Vagas limitadas para novos clientes' : 'Vagas limitadas para novos clientes'}</span><h2>{ui.finalTitle}</h2><p>{ui.finalText}</p><a className="primary-button" href={whatsapp} target="_blank" rel="noreferrer">{ui.heroCta} <Arrow up /></a><small>{ui.finalSmall}</small></div></section>
    </main>
    <footer><div className="container footer-inner"><span className="footer-rights">© 2026 Renato Rocha · Todos os direitos reservados</span><a href="#inicio">Voltar ao topo ↑</a></div></footer><a className="whatsapp-float" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Fale com um especialista pelo WhatsApp"><span aria-hidden="true" className="whatsapp-soft-ring" /><img src="/assets/logo-whatsapp.png" alt="WhatsApp" /><span className="whatsapp-tooltip">Fale com um especialista!</span></a>
  </div>
}
createRoot(document.getElementById('root')).render(<App />)
