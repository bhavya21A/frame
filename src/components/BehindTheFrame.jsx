import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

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

  useEffect(() => {
    if (stills.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      if (!paused.current) goTo(active + 1);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [active, stills.length]);

  return (
    <section className="bts-section section-pad">
      <div className="section-topline reveal"><span className="eyebrow">05 / BEHIND THE FRAME</span><span className="mono">THE CONTACT SHEET</span></div>
      <div className="bts-heading reveal"><h2 className="section-title">The in-between<br /><em>is everything.</em></h2><div className="rail-controls"><button onClick={() => goTo(active - 1)} aria-label="Previous film frame"><ArrowLeft /></button><button onClick={() => goTo(active + 1)} aria-label="Next film frame"><ArrowRight /></button></div></div>
      <div className="still-rail film-rail film-carousel" ref={rail} tabIndex="0" aria-label="Behind the scenes film carousel" onMouseEnter={() => { paused.current = true; }} onMouseLeave={() => { paused.current = false; }} onFocus={() => { paused.current = true; }} onBlur={() => { paused.current = false; }}>
        {stills.map((still, index) => (
          <figure className={`still-card film-still ${active === index ? 'is-active' : ''}`} key={still.label}>
            <div className="still-image"><img src={still.image} alt={still.alt} loading="lazy" /><span className="still-timecode">FRAME 0{index + 1} · 24 FPS</span></div>
            <figcaption><span className="mono">0{index + 1}</span><span>{still.label}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="carousel-progress" role="group" aria-label="Choose a film frame">
        {stills.map((still, index) => <button key={still.label} className={active === index ? 'active' : ''} onClick={() => goTo(index)} aria-label={`Show frame ${index + 1}`} aria-current={active === index ? 'true' : undefined}><span /></button>)}
      </div>
      <p className="rail-hint mono">FRAME BY FRAME <span>—</span> AUTO-ADVANCE · PAUSE ON HOVER · EXPLORE WITH ARROWS</p>
    </section>
  );
}