import type { Metadata } from "next"
import Image from "next/image"
import { whatsappLink } from "@/lib/site"
import styles from "./proposal.module.css"

export const metadata: Metadata = {
  title: "Proposta comercial | Black Sushi Rooftop e ViraWeb",
  description: "Proposta de site, reservas, cardápio digital e operação de salão para o Black Sushi Rooftop.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Proposta comercial | Black Sushi Rooftop e ViraWeb",
    description: "Site, reservas e operação de salão para o Black Sushi Rooftop.",
    images: [{ url: "/proposta-black-sushi/video-capa.webp", width: 1280, height: 720 }],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Proposta comercial | Black Sushi Rooftop e ViraWeb",
    images: ["/proposta-black-sushi/video-capa.webp"],
  },
}

const assets = "/proposta-black-sushi"
const options = [
  { title: "Site institucional", price: "1.470", text: "Um site para apresentar a casa, o rooftop e a experiência Black Sushi." },
  { title: "Site, reservas e cardápio", price: "2.840", text: "Site institucional com sistema de reservas online e cardápio digital para consulta no celular." },
  { title: "Operação completa", price: "4.860", text: "Site, reservas, cardápio, pedidos por mesa, chamada de garçom, painel de cozinha, controle financeiro dos pedidos e cartões NFC personalizados por mesa." },
]

const flow = [
  { title: "O cliente aproxima o celular", text: "O cartão NFC adesivo abre a página da mesa correta no celular compatível, sem precisar apontar a câmera." },
  { title: "A mesa envia o pedido", text: "O cliente consulta o cardápio e faz o pedido pelo celular. Se precisar de ajuda, pode chamar o garçom pela mesma página." },
  { title: "A cozinha inicia o preparo", text: "Os itens e o número da mesa aparecem no painel da cozinha, acessível por monitor, notebook ou tablet." },
  { title: "O garçom recebe o aviso", text: "Quando a cozinha marca o pedido como pronto, o garçom recebe uma notificação automática no celular, retira o pedido e leva à mesa." },
]

export default function BlackSushiProposal() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className={styles.signature} href="#inicio" aria-label="ViraWeb, início da proposta">Vira<span>Web</span></a>
        <nav aria-label="Proposta">
          <a href="#investimento">Investimento</a>
          <a href="#operacao">Operação</a>
          <a href="#conversa">Contato</a>
        </nav>
      </header>
      <section id="inicio" className={styles.opening}>
        <div className={styles.openingGrid}>
          <h1>Black Sushi <em>Rooftop</em></h1>
          <p>Proposta comercial da ViraWeb para o site, as reservas e o atendimento à mesa.</p>
        </div>
        <figure className={styles.showcase}>
          <video controls playsInline muted preload="metadata" poster={`${assets}/video-capa.webp`} aria-label="Demonstração do site Black Sushi Rooftop">
            <source src={`${assets}/site-black-sushi.mp4`} type="video/mp4" />
            <a href={`${assets}/site-black-sushi.mp4`}>Abrir a demonstração do site</a>
          </video>
          <figcaption><span>Demonstração do site</span><a href={`${assets}/site-black-sushi.mp4`} download="black-sushi-rooftop-demo.mp4">Baixar vídeo</a></figcaption>
        </figure>
      </section>

      <section id="investimento" className={styles.investment} aria-labelledby="investment-title">
        <h2 id="investment-title">Investimento</h2>
        <ol className={styles.options}>
          {options.map((option) => (
            <li key={option.title}>
              <div><h3>{option.title}</h3><p>{option.text}</p></div>
              <span className={styles.price}><small>R$</small> {option.price}</span>
              <a href={whatsappLink(`Olá, ViraWeb! Quero conversar sobre a opção ${option.title} (R$ ${option.price}) para o Black Sushi Rooftop.`)}>Conversar sobre esta opção</a>
            </li>
          ))}
        </ol>
      </section>

      <section id="operacao" className={styles.operation} aria-labelledby="operation-title">
        <div className={styles.operationCopy}>
          <h2 id="operation-title">Da mesa à cozinha.</h2>
          <ol className={styles.flow}>
            {flow.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}
          </ol>
          <p className={styles.detail}><strong>Financeiro.</strong> Os pedidos ficam registrados por mesa, com itens e valores para conferência e fechamento.</p>
          <p className={styles.detail}><strong>Maquininha.</strong> O aviso também pode ser integrado à maquininha de cartão, conforme o modelo e os recursos da operadora.</p>
        </div>
        <figure className={styles.nfc}>
          <Image src={`${assets}/cartao-nfc.webp`} width={1280} height={960} sizes="(max-width: 800px) 100vw, 45vw" alt="Mockup 3D do cartão NFC adesivo do Black Sushi, com a marca do restaurante, identificação Mesa 07 e indicação para aproximar o celular" unoptimized />
          <figcaption><strong>Cartão NFC por mesa</strong><span>Modelo 3D de cartão retangular adesivo, personalizado e aplicado diretamente no tampo.</span></figcaption>
        </figure>
      </section>

      <section className={styles.terms} aria-labelledby="terms-title">
        <h2 id="terms-title">Implantação e<br />primeiro mês</h2>
        <dl>
          <div><dt>Implantação</dt><dd>Sem custo adicional para colocar a solução contratada em funcionamento.</dd></div>
          <div><dt>Manutenção</dt><dd>Gratuita no primeiro mês. Depois desse período, podemos conversar sobre a continuidade do suporte, se a casa precisar.</dd></div>
          <div><dt>Hospedagem e banco de dados</dt><dd>Se houver custos de infraestrutura, a ViraWeb cobre o primeiro mês. A partir do segundo mês, eventuais custos e a continuidade da manutenção podem ser combinados conforme a necessidade.</dd></div>
        </dl>
      </section>

      <footer id="conversa" className={styles.closing}>
        <h2>Qual dessas opções faz mais sentido para o Black Sushi hoje?</h2>
        <a href={whatsappLink("Olá, ViraWeb! Vi a proposta do Black Sushi Rooftop e quero conversar sobre o próximo passo.")}>Conversar com a ViraWeb no WhatsApp</a>
      </footer>
    </main>
  )
}
