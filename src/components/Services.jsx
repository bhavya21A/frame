import React, { useState } from 'react';
import { ArrowDownRight, Plus } from 'lucide-react';

export default function Services({ services }) {
  const [active, setActive] = useState(0);
  return (
    <section className="services-section section-pad" id="services">
      <div className="section-topline reveal"><span className="eyebrow">03 / WHAT WE DO</span><span className="mono">THOUGHT TO FINAL CUT</span></div>
      <div className="services-layout">
        <div className="services-heading reveal"><h2 className="section-title">Made with<br /><em>intention.</em></h2><p>Small teams, close collaboration, and care at every stage of the process.</p><ArrowDownRight className="services-mark" size={48} strokeWidth={1} /></div>
        <div className="service-list reveal">
          {services.map((service, index) => (
            <div className={`service-item ${active === index ? 'active' : ''}`} key={service.title}>
              <button onClick={() => setActive(active === index ? -1 : index)} aria-expanded={active === index}>
                <span className="service-number">0{index + 1}</span><span className="service-name">{service.title}</span><Plus className="service-plus" size={20} />
              </button>
              <div className="service-detail"><div><p>{service.detail}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}