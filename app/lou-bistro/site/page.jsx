export const metadata = {
  title: 'Lou Bistrô | Brunch e almoço no Marista',
  description: 'Conceito de site para o Lou Bistrô, no Setor Marista, em Goiânia.',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

import { Moments, Navigation } from './interactions';

const menu = 'https://app.cardapioweb.com/lou_bistro';
const map = 'https://maps.app.goo.gl/q6idNy1jRudttdfw6?g_st=ic';
const whatsapp = 'https://wa.me/556292120781';
const ifood = 'https://www.ifood.com.br/delivery/goiania-go/lou-bistro-setor-marista/0d674f5d-e0e0-4807-95e2-be01609cb481';
const instagram = 'https://www.instagram.com/loubistro/';
const links = [['O Lou', '#a-casa'], ['Cardápio', '#cardapio'], ['Eventos', '#eventos'], ['Na sua mesa', '#pedidos']];
const moments = [
  {
    title: 'Brunch',
    headline: 'Comece pelo brunch.',
    description: 'Uma mesa para juntar café e almoço, sem pressa. Consulte o cardápio da casa para escolher o que pedir na sua visita.',
    image: '/lou/editorial-lou.jpg',
    alt: 'Mesa do Lou Bistrô com vários pratos servidos.',
  },
  {
    title: 'Almoço executivo',
    headline: 'Uma pausa no meio do dia.',
    description: 'Passe no Lou para o almoço executivo. Confira as opções do dia direto com a casa.',
    image: '/lou/executivo.jpg',
    alt: 'Frango crocante servido com massa ao molho Alfredo.',
  },
];

function External({ href, children, className }) {
  return <a href={href} className={className} target="_blank" rel="noreferrer">{children}</a>;
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className="site-header" id="inicio">
        <div className="address-line">
          <span>Restaurante · Café · Eventos</span>
          <External href={map}>Marista, Goiânia</External>
        </div>
        <Navigation links={links} />
      </header>
      <main id="conteudo">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title">
                <span><span>À mesa </span></span>
                <span><span>com o <em>Lou.</em></span></span>
              </h1>
              <div className="hero-note"><p>Brunch, almoço e boas conversas<br />na Rua 15, no Setor Marista.</p></div>
            </div>
            <div className="hero-visual">
              <figure className="hero-photo">
                <img src="/lou/editorial-lou.jpg" alt="Mesa do Lou em luz natural, com salada, massas e pratos para compartilhar"
                  width="1080" height="1350" fetchPriority="high" />
              </figure>
              <div className="plate-outline" aria-hidden="true"></div>
            </div>
            <div className="hero-cutaway" aria-hidden="true">
              <img src="/lou/cafe.jpg" alt="" width="1536" height="1920" />
            </div>
            <div className="hero-index"><a href="#a-casa">Conheça a casa <span aria-hidden="true">↓</span></a></div>
          </div>
        </section>

        <section className="house wrap" id="a-casa" aria-labelledby="casa-titulo">
          <figure className="big-photo motion-media">
            <img src="/lou/cafe.jpg" alt="Detalhe de um dos pratos servidos no Lou" width="1536" height="1920" loading="lazy" />
          </figure>
          <div className="house-copy">
            <h2 id="casa-titulo" className="motion-title">Seu cantinho<br />no <em>Marista.</em></h2>
            <p className="motion-copy">Na Rua 15, o Lou é lugar de encontrar alguém para o café, ficar para o almoço ou reunir a mesa inteira.</p>
            <a className="line-link motion-copy" href="#visita">Planeje sua visita</a>
          </div>
        </section>

        <section className="menu-section" id="cardapio" aria-labelledby="menu-titulo">
          <div className="wrap menu-layout">
            <div className="menu-copy">
              <h2 id="menu-titulo" className="motion-title">Da cozinha<br />para a <em>mesa.</em></h2>
              <p className="motion-copy">Veja as opções, a disponibilidade e os valores no cardápio atualizado do Lou.</p>
              <External href={menu} className="button light motion-copy">Abrir cardápio</External>
            </div>
            <figure className="menu-photo motion-media">
              <img src="/lou/prato-lou.jpg" alt="Frango crocante fatiado sobre risoto de tomate" width="1080" height="1350" loading="lazy" />
            </figure>
            <div className="menu-orbit" aria-hidden="true">
              <div className="menu-side-plate"><img src="/lou/executivo.jpg" alt="" width="672" height="840" loading="lazy" /></div>
              <div className="menu-side-plate"><img src="/lou/cafe.jpg" alt="" width="1536" height="1920" loading="lazy" /></div>
            </div>
          </div>
        </section>

        <section className="moments wrap" id="momentos" aria-labelledby="moments-title">
          <h2 id="moments-title" className="motion-title">Qual é seu<br /><em>momento?</em></h2>
          <Moments moments={moments} menu={menu} />
        </section>

        <section className="events" id="eventos" aria-labelledby="eventos-titulo">
          <div className="wrap events-layout">
            <div className="event-copy">
              <h2 id="eventos-titulo" className="motion-title">Dia de<br /><em>juntar gente.</em></h2>
              <p className="motion-copy">Quer comemorar no Lou? Fale com a casa sobre o espaço, o formato do encontro e as datas disponíveis.</p>
              <External href={whatsapp} className="line-link motion-copy">Conversar sobre eventos</External>
            </div>
            <figure className="events-photo motion-media">
              <img src="/lou/editorial-lou.jpg" alt="Mesa do Lou com pratos servidos e cadeiras ao redor" width="1080" height="1350" loading="lazy" />
            </figure>
          </div>
        </section>

        <section className="orders wrap" id="pedidos" aria-labelledby="pedidos-titulo">
          <h2 id="pedidos-titulo" className="motion-title">Lou na <em>sua mesa.</em></h2>
          <div className="order-list">
            <External href={ifood} className="order-link motion-row"><span><strong>Delivery</strong><small>Consulte a área de entrega no iFood.</small></span><b>Ir ao iFood</b></External>
            <External href={whatsapp} className="order-link motion-row"><span><strong>Encomendas</strong><small>Consulte opções e prazos com a casa.</small></span><b>Falar no WhatsApp</b></External>
          </div>
        </section>

        <section className="journal" id="galeria" aria-labelledby="galeria-titulo">
          <div className="wrap">
            <div className="journal-head">
              <h2 id="galeria-titulo" className="motion-title">Do <em>Instagram.</em></h2>
              <External href={instagram} className="line-link motion-copy">@loubistro</External>
            </div>
            <div className="journal-grid">
              <External href={instagram + 'p/DbqMSr4MvI5/'}><img src="/lou/editorial-lou.jpg" alt="Ver publicação da mesa servida no Lou" width="1080" height="1350" loading="lazy" /></External>
              <External href={instagram + 'p/Ddly_nkxmIw/'}><img src="/lou/prato-lou.jpg" alt="Ver publicação do risoto de tomate com frango crocante" width="1080" height="1350" loading="lazy" /></External>
              <External href={instagram + 'p/Df4q5B1jbo9/'}><img src="/lou/cafe.jpg" alt="Ver publicação do prato com ovo" width="1536" height="1920" loading="lazy" /></External>
              <External href={instagram + 'p/Df7PrBCCaCd/'}><img src="/lou/executivo.jpg" alt="Ver publicação do frango crocante com massa ao molho Alfredo" width="672" height="840" loading="lazy" /></External>
            </div>
          </div>
        </section>

        <section className="visit" id="visita" aria-labelledby="visita-titulo">
          <div className="wrap visit-layout">
            <div>
              <h2 id="visita-titulo" className="motion-title">Até logo,<br /><em>no Lou.</em></h2>
              <address className="motion-copy">Rua 15, 1770<br />Setor Marista, Goiânia – GO</address>
              <External href={map} className="button dark motion-copy">Traçar rota</External>
            </div>
            <div className="hours">
              <h3 className="motion-title">Horários</h3>
              <dl><div className="motion-row"><dt>Terça a sexta</dt><dd>10h às 18h</dd></div>
              <div className="motion-row"><dt>Sábado e domingo</dt><dd>9h às 17h</dd></div>
              <div className="motion-row"><dt>Segunda</dt><dd>Fechado</dd></div></dl>
              <p className="motion-copy">A cozinha fecha 30 minutos antes.</p>
              <External href={whatsapp} className="line-link motion-copy">Fale com o Lou</External>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer wrap">
        <a href="#inicio" className="wordmark footer-brand"><span>lou<span>.</span></span><small>BISTRÔ</small></a>
        <p>Conceito de site · ViraWeb</p>
        <External href={instagram} className="line-link">Instagram</External>
      </footer>
      <nav className="quick" aria-label="Atalhos">
        <a href="#visita">Como chegar</a>
        <External href={menu}>Cardápio</External>
        <External href={ifood}>Pedir on-line</External>
      </nav>
    </>
  );
}
