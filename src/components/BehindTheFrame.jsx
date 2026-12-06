import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, MoveUpRight } from 'lucide-react';

export default function BehindTheFrame({ stills }) {
  const rail = useRef(null);
  const paused = useRef(false);
  const [active, setActive] = useState(0);
  const goTo = (next) => {
    if (!stills.length) return;
    const index = (next + stills.length) % stills.length;
    setActive(index);
    const node = rail.current;
    const slide = node?.children[index];
    if (node && slide) node.scrollTo({ left: slide.offsetLeft - node.offsetLeft, behavior: 'smooth' });
  };
  const syncActive = () => {
    const node = rail.current;
    if (!node) return;
    const marker = node.scrollLeft + node.clientWidth * .36;
    let nearest = 0, distance = Infinity;
    Array.from(node.children).forEach((slide, index) => {
      const d = Math.abs(slide.offsetLeft - node.offsetLeft - marker);
      if (d < distance) { distance = d; nearest = index; }
    });
    setActive(nearest);
  };
  useEffect(() => {
    if (stills.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => { if (!paused.current) goTo(active + 1); }, 5200);
    return () => window.clearInterval(timer);
  }, [active, stills.length]);
  return (
    <section className="bts-section section-pad" id="behind-the-frame">
      <div className="section-topline reveal"><span className="eyebrow">05 / BEHIND THE FRAME</span><span className="mono">THE CONTACT SHEET / NOTES FROM SET</span></div>
      <div className="bts-heading reveal"><div><span className="bts-kicker mono">THE WORK BETWEEN THE WORK.</span><h2 className="section-title">The in-between<br /><em>is everything.</em></h2></div><div className="rail-controls"><button onClick={() => goTo(active - 1)} aria-label="Previous film frame"><ArrowLeft /></button><button onClick={() => goTo(active + 1)} aria-label="Next film frame"><ArrowRight /></button></div></div>
      <div className="still-rail film-rail film-carousel" ref={rail} tabIndex="0" aria-label="Behind the scenes film carousel" onScroll={syncActive} onMouseEnter={() => { paused.current = true; }} onMouseLeave={() => { paused.current = false; }} onFocus={() => { paused.current = true; }} onBlur={() => { paused.current = false; }} onKeyDown={(event) => { if (event.key === 'ArrowRight') goTo(active + 1); if (event.key === 'ArrowLeft') goTo(active - 1); }}>
        {stills.map((still, index) => <figure className={`still-card film-still ${active === index ? 'is-active' : ''}`} key={still.label}><div className="still-image"><img src={still.image} alt={still.alt} loading={index < 2 ? 'eager' : 'lazy'} /><span className="still-timecode">FRAME 0{index + 1} · 24 FPS</span><span className="still-hover-mark"><MoveUpRight size={20} /></span></div><figcaption><span className="still-caption-index">0{index + 1} / CONTACT SHEET</span><span>{still.label}</span></figcaption></figure>)}
      </div>
      <div className="carousel-progress" role="group" aria-label="Choose a film frame">{stills.map((still, index) => <button key={still.label} className={active === index ? 'active' : ''} onClick={() => goTo(index)} aria-label={`Show frame ${index + 1}`} aria-current={active === index ? 'true' : undefined}><span /></button>)}</div>
      <p className="rail-hint mono">DRAG TO EXPLORE <span>—</span> USE ARROWS <span>—</span> PAUSE ON HOVER</p>
    </section>
  );
}