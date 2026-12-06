import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function BehindTheFrame({ stills }) {
  const rail = useRef(null);
  const move = (direction) => rail.current?.scrollBy({ left: direction * 380, behavior: 'smooth' });
  return (
    <section className="bts-section section-pad">
      <div className="section-topline reveal"><span className="eyebrow">04 / BEHIND THE FRAME</span><span className="mono">NOT JUST THE FINAL CUT</span></div>
      <div className="bts-heading reveal"><h2 className="section-title">The in-between<br /><em>is everything.</em></h2><div className="rail-controls"><button onClick={() => move(-1)} aria-label="Scroll gallery left"><ArrowLeft /></button><button onClick={() => move(1)} aria-label="Scroll gallery right"><ArrowRight /></button></div></div>
      <div className="still-rail" ref={rail} tabIndex="0" aria-label="Behind the scenes photographs">
        {stills.map((still, index) => (
          <figure className="still-card" key={still.label}>
            <div className="still-image"><img src={still.image} alt={still.alt} loading="lazy" /></div>
            <figcaption><span className="mono">0{index + 1}</span><span>{still.label}</span></figcaption>
          </figure>
        ))}
      </div>
      <p className="rail-hint mono">SCROLL TO EXPLORE <span>—</span> DRAG OR USE ARROWS</p>
    </section>
  );
}