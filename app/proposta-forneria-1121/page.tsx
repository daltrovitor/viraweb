import type { Metadata } from "next"
import Image from "next/image"
import { whatsappLink } from "@/lib/site"
import styles from "../proposta-black-sushi/proposal.module.css"
import theme from "./forneria-proposal.module.css"

export const metadata: Metadata = {
  title: "Proposta comercial | Forneria 1121 e ViraWeb",
  description: "Proposta de site, reservas, cardápio digital e operação de salão para a Forneria 1121.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://forneria1121.viraweb.dev.br/" },
  openGraph: {
    title: "Proposta comercial | Forneria 1121 e ViraWeb",
    description: "Site, reservas e operação de salão para a Forneria 1121.",
    images: [{ url: "/forneria/proposta-capa.webp", width: 1280, height: 720 }],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Proposta comercial | Forneria 1121 e ViraWeb",
    images: ["/forneria/proposta-capa.webp"],
  },
}

const assets = "/forneria"
const options = [
  { title: "Site institucional", price: "1.470", text: "Um site para apresentar a casa, a cozinha a lenha, a Chicago Deep Dish e as unidades em Recife e Goiânia." },
  { title: "Site, reservas e cardápio", price: "2.840", text: "Site institucional com sistema de reservas online e cardápio digital para consulta no celular." },
  { title: "Operação completa", price: "4.860", text: "Site, reservas, cardápio, pedidos por mesa, chamada de garçom, painel de cozinha, controle financeiro dos pedidos e cartões NFC personalizados por mesa." },
]

const flow = [
  { title: "O cliente aproxima o celular", text: "O cartão NFC adesivo abre a página da mesa correta no celular compatível, sem precisar apontar a câmera." },
  { title: "A mesa envia o pedido", text: "O cliente consulta o cardápio e faz o pedido pelo celular. Se precisar de ajuda, pode chamar o garçom pela mesma página." },
  { title: "A cozinha inicia o preparo", text: "Os itens e o número da mesa aparecem no painel da cozinha, acessível por monitor, notebook ou tablet." },
  { title: "O garçom recebe o aviso", text: "Quando a cozinha marca o pedido como pronto, o garçom recebe uma notificação automática no celular, retira o pedido e leva à mesa." },
]

export default function ForneriaProposal() {
  return (
    <main className={`${styles.page} ${theme.page}`}>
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
          <h1>Forneria <em>1121.</em></h1>
          <p>Proposta comercial da ViraWeb para o site, as reservas e o atendimento à mesa. Recife e Goiânia em destaque.</p>
        </div>
        <figure className={styles.showcase}>
          <video controls playsInline preload="metadata" poster={`${assets}/proposta-capa.webp`} aria-label="Rolagem do site Forneria 1121">
            <source src={`${assets}/rolagem-continua.mp4`} type="video/mp4" />
            <a href={`${assets}/rolagem-continua.mp4`}>Abrir a demonstração do site</a>
          </video>
          <figcaption><span>Rolagem do site</span><a href={`${assets}/rolagem-continua.mp4`} download="forneria-1121-rolagem.mp4">Baixar vídeo</a></figcaption>
        </figure>
      </section>

      <section id="investimento" className={styles.investment} aria-labelledby="investment-title">
        <h2 id="investment-title">Investimento</h2>
        <ol className={styles.options}>
          {options.map((option) => (
            <li key={option.title}>
              <div><h3>{option.title}</h3><p>{option.text}</p></div>
              <span className={styles.price}><small>R$</small> {option.price}</span>
              <a href={whatsappLink(`Olá, ViraWeb! Quero conversar sobre a opção ${option.title} (R$ ${option.price}) para a Forneria 1121.`)}>Conversar sobre esta opção</a>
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
          <Image src={`${assets}/cartao-nfc.webp`} width={1280} height={960} sizes="(max-width: 800px) 100vw, 45vw" alt="Mockup 3D do cartão NFC adesivo da Forneria 1121, com identificação Mesa 07 e indicação para aproximar o celular" unoptimized />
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
        <h2>Qual dessas opções faz mais sentido para a Forneria 1121 hoje?</h2>
        <a href={whatsappLink("Olá, ViraWeb! Vi a proposta da Forneria 1121 e quero conversar sobre o próximo passo.")}>Conversar com a ViraWeb no WhatsApp</a>
      </footer>
    </main>
  )
}
