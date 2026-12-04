"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { ArrowDown, ArrowDownRight, ArrowUpRight, Asterisk } from "lucide-react"
import { useGSAP } from "@gsap/react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const instagram = "https://www.instagram.com/"
const official = "https://www.forneria1121.com"

const menu = [
  { title: "Pizzas", detail: "Da napolitana de longa fermentação à Chicago Deep Dish, com borda alta e recheio generoso.", image: "pizzas-recife", alt: "Seleção de pizzas da Forneria fotografadas de cima" },
  { title: "Da cozinha", detail: "Entradas para dividir, massas e pratos para almoçar com calma ou estender o jantar.", image: "cozinha-recife", alt: "Pratos da Forneria servidos à mesa" },
  { title: "Sobremesas", detail: "Chocolate quente, sorvete e mais um motivo para pedir outra colher.", image: "sobremesa", alt: "Sobremesa de chocolate com sorvete da Forneria" },
]

function Photo({ file, alt, eager = false }: { file: string; alt: string; eager?: boolean }) {
  return <Image src={`/forneria/${file}.webp`} alt={alt} fill sizes="(max-width: 740px) 94vw, 73vw" loading="eager" priority={eager} />
}

function Directions({ address }: { address: string }) {
  return <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Forneria 1121 " + address)}`} target="_blank" rel="noreferrer">Como chegar <ArrowUpRight size={16} /></a>
}

export default function Forneria() {
  const root = useRef<HTMLElement>(null)
  const [selected, setSelected] = useState(0)

  useGSAP(() => {
    const motion = gsap.matchMedia()
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ defaults: { duration: 1.08, ease: "power4.out" } })
      intro
        .from(".fn-hero-mask > span", { yPercent: 112, stagger: 0.13 })
        .from(".fn-hero-frame", { clipPath: "inset(100% 0 0 0 round 45% 45% 0 0)", scale: 0.92 }, 0.09)
        .from(".fn-hero-meta, .fn-hero-rail", { y: 25, opacity: 0, stagger: 0.12 }, 0.45)
        .from(".fn-seal", { rotation: -55, scale: 0, opacity: 0, ease: "back.out(1.5)" }, 0.55)

      gsap.to(".fn-hero-frame img", {
        yPercent: 7, scale: 1.12, ease: "none",
        scrollTrigger: { trigger: ".fn-hero", start: "top top", end: "bottom top", scrub: true },
      })

      gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((chapter) => {
        const lines = chapter.querySelectorAll(".fn-reveal > span")
        const pieces = chapter.querySelectorAll("[data-piece]")
        const photos = chapter.querySelectorAll("[data-photo]")
        const reveal = gsap.timeline({
          defaults: { ease: "power4.out" },
          scrollTrigger: { trigger: chapter, start: "top 79%", toggleActions: "play none none reverse" },
        })
        reveal.from(lines, { yPercent: 108, duration: 1.05, stagger: 0.1 }, 0)
        reveal.from(pieces, { opacity: 0, y: 36, duration: 0.8, stagger: 0.12 }, 0.19)
        photos.forEach((photo, index) => {
          reveal.from(photo, { clipPath: index % 2 ? "inset(0 100% 0 0)" : "inset(100% 0 0 0)", duration: 1.25 }, 0.07 + index * 0.12)
          const img = photo.querySelector("img")
          if (img) {
            gsap.fromTo(img, { yPercent: -6, scale: 1.14 }, {
              yPercent: 6, scale: 1.14, ease: "none",
              scrollTrigger: { trigger: photo, start: "top bottom", end: "bottom top", scrub: true },
            })
          }
        })
      })

      gsap.fromTo(".fn-oven-stamp", { rotate: -40, scale: 0.81 }, {
        rotate: 17, scale: 1.13, ease: "none",
        scrollTrigger: { trigger: ".fn-oven", start: "top bottom", end: "bottom top", scrub: true },
      })
      gsap.to(".fn-table-line", {
        xPercent: -27, ease: "none",
        scrollTrigger: { trigger: ".fn-table", start: "top bottom", end: "bottom top", scrub: true },
      })
      gsap.from(".fn-city-rule", {
        scaleX: 0, transformOrigin: "left", duration: 1.1, stagger: 0.15,
        scrollTrigger: { trigger: ".fn-recife", start: "top 58%" },
      })
      gsap.to(".fn-goiania-mark", {
        rotate: 34, y: -25, ease: "none",
        scrollTrigger: { trigger: ".fn-goiania", start: "top bottom", end: "bottom top", scrub: true },
      })
      gsap.to(".fn-end-orbit", {
        rotate: -37, ease: "none",
        scrollTrigger: { trigger: ".fn-finale", start: "top bottom", end: "bottom bottom", scrub: true },
      })
    })

    return () => motion.revert()
  }, { scope: root })

  const activeDish = menu[selected]

  return (
    <main ref={root} className="fn-site" id="inicio">
      <header className="fn-header">
        <a className="fn-wordmark" href="#inicio" aria-label="Forneria 1121, início"><b>11<span>·</span>21</b><small>FORNERIA</small></a>
        <nav aria-label="Navegação da Forneria"><a href="#cardapio">Cardápio</a><a href="#recife">Recife</a><a href="#goiania">Goiânia</a></nav>
        <a className="fn-header-link" href="#reservas">Reservas <ArrowUpRight size={16} /></a>
      </header>

      <section className="fn-hero" aria-labelledby="fn-title">
        <div className="fn-hero-grid fn-wrap">
          <div className="fn-hero-copy">
            <h1 id="fn-title" className="fn-hero-title"><span className="fn-hero-mask"><span>Forneria</span></span><span className="fn-hero-mask"><span>11<span className="fn-dot">.</span>21</span></span></h1>
            <div className="fn-hero-meta">
              <p>Cozinha ítalo-americana<br />feita na lenha.</p>
              <a href="#origem" aria-label="Role para conhecer a Forneria"><ArrowDown size={22} /></a>
            </div>
          </div>
          <div className="fn-hero-visual">
            <figure className="fn-hero-frame"><Photo file="pizza-marista" alt="Pizza de borda dourada fotografada pela Forneria de Goiânia" eager /></figure>
            <span className="fn-seal" aria-hidden="true"><Asterisk /><span>FEITO<br />NA LENHA</span></span>
          </div>
        </div>
        <div className="fn-hero-rail fn-wrap"><a href="#recife">RECIFE · PE <ArrowDownRight size={15} /></a><span>DE UMA CASA À OUTRA</span><a href="#goiania">GOIÂNIA · GO <ArrowDownRight size={15} /></a></div>
      </section>

      <section id="origem" className="fn-origin fn-chapter" data-chapter aria-labelledby="fn-origin-title">
        <div className="fn-wrap fn-origin-grid">
          <figure className="fn-origin-image fn-image" data-photo><Photo file="mesa-recife" alt="Mesa da Forneria com pratos para compartilhar" /></figure>
          <div className="fn-origin-copy">
            <p className="fn-index" data-piece>DA ROSA E SILVA, 1121</p>
            <h2 id="fn-origin-title"><span className="fn-reveal"><span>Tudo começou</span></span><span className="fn-reveal"><span><em>em Recife.</em></span></span></h2>
            <p data-piece>O número da primeira casa, nos Aflitos, virou nome. Daquele forno saiu uma cozinha ítalo-americana, conduzida pelo chef Duca Lapenda, com pizza de longa fermentação e mesa que pede companhia.</p>
            <a className="fn-text-link" href="#recife" data-piece>Conheça a casa original <ArrowDownRight size={17} /></a>
          </div>
        </div>
      </section>

      <section id="forno" className="fn-oven fn-chapter" data-chapter aria-labelledby="fn-oven-title">
        <div className="fn-wrap fn-oven-grid">
          <div className="fn-oven-copy">
            <h2 id="fn-oven-title"><span className="fn-reveal"><span>Da lenha</span></span><span className="fn-reveal"><span><em>à mesa.</em></span></span></h2>
            <p data-piece>A massa napolitana tem borda alta e leve. A Chicago Deep Dish, especialidade da casa, segue outro caminho: cresce na forma e chega à mesa com recheio generoso.</p>
            <a href="#cardapio" className="fn-text-link" data-piece>Explore a cozinha <ArrowDownRight size={17} /></a>
          </div>
          <div className="fn-oven-visual">
            <figure className="fn-image fn-oven-image" data-photo><Photo file="pizzas-recife" alt="Pizzas da Forneria saídas do forno" /></figure>
            <div className="fn-oven-stamp" aria-hidden="true"><span>CALOR DA LENHA</span><Asterisk /><span>MASSA COM TEMPO</span></div>
          </div>
        </div>
      </section>

      <section id="cardapio" className="fn-menu fn-chapter" data-chapter aria-labelledby="fn-menu-title">
        <div className="fn-wrap fn-menu-grid">
          <div className="fn-menu-content">
            <h2 id="fn-menu-title"><span className="fn-reveal"><span>À mesa.</span></span></h2>
            <div className="fn-menu-options" data-piece aria-label="Categorias do cardápio">
              {menu.map((dish, index) => (
                <button key={dish.title} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
                  <span>{dish.title}</span><ArrowUpRight size={22} />
                </button>
              ))}
            </div>
            <p className="fn-dish-description" aria-live="polite" data-piece><span key={activeDish.title}>{activeDish.detail}</span></p>
            <div className="fn-menu-links" data-piece><a href={official}>Ver em Recife <ArrowUpRight size={16} /></a><a href={`${official}/goiania`}>Ver em Goiânia <ArrowUpRight size={16} /></a></div>
          </div>
          <div className="fn-menu-visual" data-photo>
            <figure className="fn-image fn-menu-picture" key={activeDish.image}><Photo file={activeDish.image} alt={activeDish.alt} /></figure>
          </div>
        </div>
      </section>

      <section className="fn-table fn-chapter" data-chapter aria-labelledby="fn-table-title">
        <div className="fn-table-bg fn-image" data-photo><Photo file="mesa-recife" alt="Pratos servidos no salão da Forneria" /></div>
        <div className="fn-table-inner fn-wrap">
          <h2 id="fn-table-title"><span className="fn-reveal"><span>Mais um lugar</span></span><span className="fn-reveal"><span><em>à mesa.</em></span></span></h2>
          <p data-piece>Para o almoço, o jantar ou aquela mesa grande que sempre cabe mais um.</p>
        </div>
        <div className="fn-table-line" aria-hidden="true">PASSE A PIZZA <Asterisk /> PASSE A PIZZA <Asterisk /> PASSE A PIZZA <Asterisk /> PASSE A PIZZA</div>
      </section>

      <section id="recife" className="fn-recife fn-chapter" data-chapter aria-labelledby="fn-recife-title">
        <div className="fn-wrap fn-city-grid">
          <div className="fn-city-head">
            <p className="fn-index" data-piece>PERNAMBUCO · A PRIMEIRA CASA</p>
            <h2 id="fn-recife-title"><span className="fn-reveal"><span>Recife.</span></span></h2>
            <figure className="fn-image fn-recife-photo" data-photo><Photo file="cozinha-recife" alt="Pratos da cozinha da Forneria em Recife" /></figure>
          </div>
          <div className="fn-addresses">
            <article data-piece>
              <div className="fn-city-rule" />
              <h3>Aflitos <span>Matriz</span></h3><p>Av. Conselheiro Rosa e Silva, 1121</p>
              <Directions address="Aflitos Recife PE Avenida Conselheiro Rosa e Silva 1121" />
            </article>
            <article data-piece>
              <div className="fn-city-rule" />
              <h3>Pina</h3><p>Av. Conselheiro Aguiar, 323</p>
              <Directions address="Pina Recife PE Avenida Conselheiro Aguiar 323" />
            </article>
            <a className="fn-text-link" href={`${instagram}forneria1121/`} data-piece>@forneria1121 <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      <section id="goiania" className="fn-goiania fn-chapter" data-chapter aria-labelledby="fn-goiania-title">
        <div className="fn-wrap fn-goiania-grid">
          <figure className="fn-image fn-goiania-photo" data-photo><Photo file="jantar-marista" alt="Massa servida no salão da Forneria 1121 em Goiânia" /></figure>
          <div className="fn-goiania-copy">
            <p className="fn-index" data-piece>GOIÁS · SETOR MARISTA</p>
            <h2 id="fn-goiania-title"><span className="fn-reveal"><span>Goiânia.</span></span></h2>
            <div className="fn-goiania-details" data-piece><h3>Setor Marista</h3><p>Alameda Dom Emanuel, 344<br />Almoço e jantar todos os dias.</p><Directions address="Alameda Dom Emanuel 344 Setor Marista Goiânia GO" /></div>
            <a className="fn-text-link" href={`${instagram}forneria1121gyn/`} data-piece>@forneria1121gyn <ArrowUpRight size={16} /></a>
          </div>
          <Asterisk className="fn-goiania-mark" strokeWidth={0.6} aria-hidden="true" />
        </div>
      </section>

      <section id="reservas" className="fn-finale fn-chapter" data-chapter aria-labelledby="fn-reservas-title">
        <div className="fn-end-orbit" aria-hidden="true"><span /><span /><span /></div>
        <div className="fn-wrap fn-finale-inner">
          <h2 id="fn-reservas-title"><span className="fn-reveal"><span>A próxima mesa</span></span><span className="fn-reveal"><span><em>é a sua.</em></span></span></h2>
          <div className="fn-reservation-links" data-piece><a href={`${official}/#reservas`}>Recife <ArrowUpRight size={20} /></a><a href={`${official}/goiania#reservas`}>Goiânia <ArrowUpRight size={20} /></a></div>
          <a className="fn-natal" href={official} data-piece>Também em Natal · Ponta Negra <ArrowUpRight size={15} /></a>
          <footer><a href="#inicio">↑ Voltar ao início</a><span>Forneria 1121 · Conceito de site</span></footer>
        </div>
      </section>
    </main>
  )
}
