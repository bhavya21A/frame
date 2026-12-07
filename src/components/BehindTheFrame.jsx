import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import '../effects.css';

export default function BehindTheFrame({ stills }) {
  const [active, setActive] = useState(0);

  return (
    <section className="bts-section section-pad" id="behind-the-frame">
      <div className="section-topline reveal"><span className="eyebrow">05 / BEHIND THE FRAME</span><span className="mono">THE CONTACT SHEET / NOTES FROM SET</span></div>
      <div className="bts-heading reveal">
        <div><span className="bts-kicker mono">THE WORK BETWEEN THE WORK.</span><h2 className="section-title">The in-between<br /><em>is everything.</em></h2></div>
        <p className="accordion-intro">A closer look at the places, light and little moments that shape each story.</p>
      </div>
      <div className="image-accordion" aria-label="Behind the scenes image accordion">
        {stills.map((still, index) => (
          <button
            type="button"
            className={`accordion-panel ${active === index ? 'is-active' : ''}`}
            key={still.label}
            onClick={() => setActive(index)}
            onMouseEnter={() => setActive(index)}
            aria-expanded={active === index}
            aria-label={`Show ${still.label}`}
          >
            <img src={still.image} alt={still.alt} loading={index < 2 ? 'eager' : 'lazy'} />
            <span className="accordion-shade" />
            <span className="accordion-index mono">0{index + 1} / 04</span>
            <span className="accordion-caption">
              <span className="accordion-caption-label mono">FRAME NOTES</span>
              <strong>{still.label}</strong>
              <span className="accordion-open"><ArrowUpRight size={18} /></span>
            </span>
          </button>
        ))}
      </div>
      <p className="rail-hint mono">SELECT A FRAME <span>—</span> HOVER OR TAP TO EXPAND</p>
    </section>
  );
}