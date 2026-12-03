'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

export function Navigation({ links }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event) {
      if (event.key !== 'Escape') return;
      setOpen(false);
      trigger.current?.focus();
    }
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return (
    <nav className="nav" aria-label="Navegação principal">
      <a href="#inicio" className="wordmark" aria-label="Lou Bistrô, início">
        <span>lou<span>.</span></span><small>BISTRÔ</small>
      </a>
      <button className="menu-toggle" ref={trigger} aria-expanded={open} aria-controls="nav-links"
        onClick={() => setOpen(!open)}>{open ? 'Fechar' : 'Menu'}<span aria-hidden="true">{open ? '×' : '+'}</span></button>
      <div className={'nav-links' + (open ? ' is-open' : '')} id="nav-links">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </div>
      <a className="nav-visit" href="#visita">Visite o Lou</a>
    </nav>
  );
}

export function Moments({ moments, menu }) {
  const [active, setActive] = useState(0);
  const current = moments[active];

  function selectMoment(index) {
    if (index === active) return;
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(index);
      return;
    }
    document.startViewTransition(() => flushSync(() => setActive(index)));
  }

  return (
    <div className="moment-content">
      <div className="moment-switch motion-row" aria-label="Escolha um momento">
        {moments.map((moment, index) => (
          <button key={moment.title} type="button" aria-pressed={index === active}
            onClick={() => selectMoment(index)}>{moment.title}</button>
        ))}
      </div>
      <div className="moment-stage" key={current.title}>
        <figure className="moment-photo motion-media">
          <img src={current.image} alt={current.alt} width="900" height="1000" />
        </figure>
        <div className="moment-copy motion-copy">
          <h3>{current.headline}</h3>
          <p>{current.description}</p>
          <a className="line-link" href={menu} target="_blank" rel="noreferrer">Consultar o cardápio</a>
        </div>
      </div>
    </div>
  );
}
