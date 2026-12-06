import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function BehindTheFrame({ stills }) {
  const rail = useRef(null);
  const paused = useRef(false);
  const move = (direction) => rail.current?.scrollBy({ left: direction * 380, behavior: 'smooth' });

  useEffect(() => {
    const node = rail.current;
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      if (paused.current || !node) return;
      const midpoint = node.scrollWidth / 2;
      if (node.scrollLeft >= midpoint) node.scrollTo({ left: 0, behavior: 'instant' });
      else node.scrollBy({ left: 0.65, behavior: 'instant' });
    }, 16);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="bts-section section-pad">
      <div className="section-topline reveal"><span className="eyebrow">04 / BEHIND THE FRAME</span><span className="mono">THE CONTACT SHEET</span></div>
      <div className="bts-heading reveal"><h2 className="section-title">The in-between<br /><em>is everything.</em></h2><div className="rail-controls"><button onClick={() => move(-1)} aria-label="Scroll gallery left"><ArrowLeft /></button><button onClick={() => move(1)} aria-label="Scroll gallery right"><ArrowRight /></button></div></div>
      <div className="still-rail film-rail" ref={rail} tabIndex="0" aria-label="Behind the scenes film strip" onMouseEnter={() => { paused.current = true; }} onMouseLeave={() => { paused.current = false; }} onFocus={() => { paused.current = true; }} onBlur={() => { paused.current = false; }}>
        {[...stills, ...stills].map((still, index) => (
          <figure className="still-card film-still" key={`${still.label}-${index}`}>
            <div className="still-image"><img src={still.image} alt={still.alt} loading="lazy" /><span className="still-timecode">FRAME 0{(index % stills.length) + 1} · 24 FPS</span></div>
            <figcaption><span className="mono">0{(index % stills.length) + 1}</span><span>{still.label}</span></figcaption>
          </figure>
        ))}
      </div>
      <p className="rail-hint mono">A ROLLING CONTACT SHEET <span>—</span> HOVER TO PAUSE · USE ARROWS TO EXPLORE</p>
    </section>
  );
}