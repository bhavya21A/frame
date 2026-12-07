import React from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import '../effects.css';

function updateParallax(event) {
  if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  card.style.setProperty('--tilt-x', ((.5 - y) * 7).toFixed(2) + 'deg');
  card.style.setProperty('--tilt-y', ((x - .5) * 8).toFixed(2) + 'deg');
  card.style.setProperty('--pointer-x', (x * 100).toFixed(1) + '%');
  card.style.setProperty('--pointer-y', (y * 100).toFixed(1) + '%');
}

function resetParallax(event) {
  const card = event.currentTarget;
  card.style.setProperty('--tilt-x', '0deg');
  card.style.setProperty('--tilt-y', '0deg');
  card.style.setProperty('--pointer-x', '50%');
  card.style.setProperty('--pointer-y', '50%');
}

export default function ProjectGallery({ projects, onSelect }) {
  return (
    <section className="work-section section-pad" id="work">
      <div className="section-topline reveal">
        <span className="eyebrow">01 / SELECTED WORK</span>
        <span className="mono muted">A FEW THINGS WE'VE MADE — 2024/25</span>
      </div>
      <div className="section-heading-row reveal">
        <h2 className="section-title">Stories worth<br /><em>staying for.</em></h2>
        <p className="section-intro">Different worlds. Different ways of seeing.<br />One shared belief in the power of a good story.</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <button
            className={`project-card project-card-${index + 1} reveal parallax-card`}
            key={project.id}
            onClick={() => onSelect(project)}
            onPointerMove={updateParallax}
            onPointerLeave={resetParallax}
            onBlur={resetParallax}
            data-cursor="VIEW"
          >
            <div className="project-image-wrap film-frame parallax-stage">
              <span className="film-edge film-edge-top">FRAME STUDIO · 35MM · 24 FPS</span><span className="film-edge film-edge-bottom">KODAK VISION3 <b>●</b> {project.number} / 03</span>
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
              <span className="project-open"><Plus size={20} /></span>
              <span className="project-index">{project.number} / 03</span><span className="film-timecode">00:0{index + 1}:24:08</span>
              <span className="parallax-glint" aria-hidden="true" />
            </div>
            <div className="project-meta">
              <div><span className="eyebrow">{project.category} · {project.year}</span><h3>{project.title}</h3></div>
              <ArrowUpRight className="project-arrow" size={21} />
            </div>
            <p className="project-role">{project.role}</p>
          </button>
        ))}
      </div>
      <div className="work-foot reveal"><span className="mono">MORE STORIES ARE IN THE MAKING</span><span className="work-foot-line" /></div>
    </section>
  );
}