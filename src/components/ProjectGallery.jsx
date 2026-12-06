import React from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';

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
          <button className={`project-card project-card-${index + 1} reveal`} key={project.id} onClick={() => onSelect(project)} data-cursor="VIEW">
            <div className="project-image-wrap film-frame"><span className="film-edge film-edge-top">FRAME STUDIO · 35MM · 24 FPS</span><span className="film-edge film-edge-bottom">KODAK VISION3 <b>●</b> {project.number} / 03</span>
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
              <span className="project-open"><Plus size={20} /></span>
              <span className="project-index">{project.number} / 03</span><span className="film-timecode">00:0{index + 1}:24:08</span>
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