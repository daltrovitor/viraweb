const video = '/lou/lou-bistro-comparativo.mp4';
const offers = [
  {
    title: 'Site institucional',
    price: 'R$ 1.470',
    description: 'Um site para apresentar o Lou, o brunch, o almoço, os eventos e a experiência do bistrô no Marista.',
  },
  {
    title: 'Site, reservas e cardápio',
    price: 'R$ 2.840',
    description: 'Site institucional com sistema de reservas online e cardápio digital para consulta no celular.',
  },
  {
    title: 'Operação completa',
    price: 'R$ 4.860',
    description: 'Site, reservas, cardápio, pedidos por mesa, chamada de garçom, painel de cozinha, controle financeiro dos pedidos e cartões NFC personalizados por mesa.',
  },
];

const steps = [
  ['O cliente aproxima o celular', 'O cartão NFC adesivo abre a página da mesa correta no celular compatível, sem precisar apontar a câmera.'],
  ['A mesa envia o pedido', 'O cliente consulta o cardápio, pede pelo celular e pode chamar o garçom pela mesma página.'],
  ['A cozinha inicia o preparo', 'Os itens e o número da mesa aparecem no painel da cozinha, acessível por monitor, notebook ou tablet.'],
  ['O garçom recebe o aviso', 'Quando a cozinha marca o pedido como pronto, o garçom recebe uma notificação no celular, retira o pedido e leva à mesa.'],
];

const terms = [
  ['Implantação', 'Sem custo adicional para colocar a solução contratada em funcionamento.'],
  ['Manutenção', 'Gratuita no primeiro mês. Depois, a continuidade do suporte pode ser combinada conforme a necessidade do Lou.'],
  ['Hospedagem e banco de dados', 'Se houver custos de infraestrutura, a ViraWeb cobre o primeiro mês. A partir do segundo mês, os custos e a continuidade da manutenção podem ser combinados conforme a necessidade.'],
];

function contact(message) {
  return 'https://wa.me/5562984638578?text=' + encodeURIComponent(message);
}

export const metadata = {
  title: 'Proposta da ViraWeb para o Lou Bistrô',
  robots: { index: false, follow: false },
};

export default function Proposal() {
  return (
    <main className="commercial" id="inicio">
      <header className="commercial-nav wrap">
        <a className="line-link" href="#inicio">ViraWeb</a>
        <nav aria-label="Proposta"><a href="#investimento">Investimento</a><a href="#operacao">Operação</a><a href="#conversa">Contato</a></nav>
      </header>
      <div className="commercial-hero wrap">
        <h1>Lou <em>Bistrô.</em></h1>
        <p>Proposta comercial da ViraWeb para o site, as reservas e o atendimento à mesa.</p>
        <figure className="commercial-film">
          <video aria-label="Site de R$ 1.500 versus site de R$ 5.000 para o Lou Bistrô" src={video} poster="/lou/comparativo-capa.jpg" controls playsInline preload="metadata" width="1280" height="720" />
          <figcaption><span>Comparativo de experiências · Valores ilustrativos</span><a href="/lou-bistro/site" className="line-link">Abrir site</a><a href={video} download className="line-link">Baixar vídeo</a></figcaption>
        </figure>
      </div>
      <section className="commercial-pricing" id="investimento" aria-labelledby="investimento-titulo">
        <div className="wrap">
          <h2 id="investimento-titulo">Investimento.</h2>
          <ul className="commercial-offers">
            {offers.map(({title, price, description}) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
                <strong>{price}</strong>
                <a className="line-link" href={contact('Olá, ViraWeb! Quero conversar sobre a opção ' + title + ' (' + price + ') para o Lou Bistrô.')} target="_blank" rel="noreferrer">Conversar sobre esta opção</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="commercial-operation wrap" id="operacao" aria-labelledby="operacao-titulo">
        <h2 id="operacao-titulo">Da mesa<br />à <em>cozinha.</em></h2>
        <div className="commercial-operation-grid">
          <ol className="commercial-steps">
            {steps.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}
          </ol>
          <figure className="commercial-nfc" id="cartao-nfc">
            <img src="/lou/cartao-nfc.webp" alt="Mockup 3D do cartão NFC adesivo do Lou Bistrô, aplicado sobre madeira, com Mesa 07 e a indicação Aproxime o celular" width="1280" height="960" loading="lazy" />
            <figcaption><strong>Cartão NFC por mesa</strong><p>Exemplo de cartão adesivo personalizado para o Lou.</p></figcaption>
          </figure>
        </div>
        <div className="commercial-notes">
          <p><strong>Financeiro.</strong> Os pedidos ficam registrados por mesa, com itens e valores para conferência e fechamento.</p>
          <p><strong>Maquininha.</strong> O aviso também pode ser integrado à maquininha de cartão, conforme o modelo e os recursos da operadora.</p>
        </div>
      </section>
      <section className="commercial-terms" aria-labelledby="implantacao-titulo">
        <div className="wrap">
          <h2 id="implantacao-titulo">Implantação e<br /><em>primeiro mês.</em></h2>
          <dl>{terms.map(([title, body]) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl>
        </div>
      </section>
      <section className="commercial-contact wrap" id="conversa" aria-labelledby="conversa-titulo">
        <h2 id="conversa-titulo">Qual opção faz sentido<br />para o <em>Lou?</em></h2>
        <a className="button dark" href={contact('Olá, ViraWeb! Vi a proposta do Lou Bistrô e quero conversar sobre o próximo passo.')} target="_blank" rel="noreferrer">Conversar com a ViraWeb no WhatsApp</a>
      </section>
    </main>
  );
}
