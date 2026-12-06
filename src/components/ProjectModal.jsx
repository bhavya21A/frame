import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (event) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <article className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" onClick={onClose} aria-label="Close project details"><X /></button>
        <div className="modal-image"><img src={project.image} alt={project.imageAlt} /></div>
        <div className="modal-content">
          <span className="eyebrow">{project.category} / {project.year} / {project.runtime}</span>
          <h2 id="modal-title">{project.title}</h2>
          <p className="modal-description">{project.description}</p>
          <div className="modal-detail-grid">
            <div><span className="mono">OUR ROLE</span><p>{project.role}</p></div>
            <div><span className="mono">CREDITS</span><p>{project.credits}</p></div>
          </div>
          <a href="#contact" onClick={onClose} className="text-link">MAKE SOMETHING TOGETHER <ArrowUpRight size={16} /></a>
        </div>
      </article>
    </div>
  );
}