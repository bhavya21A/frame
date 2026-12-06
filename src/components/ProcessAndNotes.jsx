import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, MoveRight } from 'lucide-react';

const stages = [
  { number: '01', title: 'The spark', label: 'DISCOVERY & DIRECTION', time: 'BEFORE THE FIRST FRAME', image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85', copy: 'Every production begins with a question worth exploring. We listen, challenge the obvious, and find the emotional centre of the story before deciding how it should look.', output: 'A clear point of view', note: 'Find the why before the how.' },
  { number: '02', title: 'The blueprint', label: 'CONCEPT & PRE-PRODUCTION', time: 'MAKING THE INVISIBLE VISIBLE', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85', copy: 'Ideas become tangible through treatments, references, storyboards, locations, schedules and the right crew. The details create room for better surprises on set.', output: 'A world ready to build', note: 'Good preparation makes space for instinct.' },
  { number: '03', title: 'The making', label: 'PRODUCTION', time: 'WHERE PLANS MEET POSSIBILITY', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=85', copy: 'A collaborative set, a considered frame, and a team paying attention. We make decisions in the moment while protecting the feeling that brought the project to life.', output: 'The footage, the feeling, the moment', note: 'Stay curious when the camera rolls.' },
  { number: '04', title: 'The final cut', label: 'POST-PRODUCTION & DELIVERY', time: 'EVERY DETAIL FINDS ITS PLACE', image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=85', copy: 'The story takes its final shape in the edit. Picture, sound, colour and rhythm come together until every frame feels intentional and the whole thing feels inevitable.', output: 'A finished story, ready to travel', note: 'The last 10% is still the story.' }
];

const notes = [
  { number: '01', category: 'ON STORY', title: 'A good image is not always a good story.', excerpt: 'A frame can be beautiful and still say nothing. Start with what the audience should feel.', image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85', alt: 'Cinema seats facing a large screen', tag: 'POINT OF VIEW' },
  { number: '02', category: 'ON PROCESS', title: 'Leave a little room for the unexpected.', excerpt: 'The plan gives a production direction. Curiosity gives it a pulse.', image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=85', alt: 'Camera equipment prepared for a shoot', tag: 'IN THE MAKING' },
  { number: '03', category: 'ON PLACE', title: 'Sometimes the location writes the scene.', excerpt: 'Light, texture, weather and silence can tell you what a script cannot.', image: 'https://images.unsplash.com/photo-1500534314209-a25ddl2bd429?auto=format&fit=crop&w=1200&q=85', alt: 'Golden early morning light over a landscape', tag: 'FIELD NOTES' }
];

export function ProcessSection() {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  return (
    <section className="process-section section-pad" id="process">
      <div className="section-topline reveal"><span className="eyebrow">04 / THE PROCESS</span><span className="mono">FROM FIRST THOUGHT TO FINAL CUT</span></div>
      <div className="process-heading reveal">
        <div><span className="process-kicker mono">A GOOD STORY DOESN'T HAPPEN BY ACCIDENT.</span><h2 className="section-title">Made in the<br /><em>moments between.</em></h2></div>
        <p>Every project has its own rhythm. This is the thinking and craft that carry an idea from a passing thought to something you can feel.</p>
      </div>
      <div className="process-workspace">
        <div className="process-steps" role="tablist" aria-label="Production stages">
          {stages.map((item, index) => (
            <button className={active === index ? 'process-step active' : 'process-step'} key={item.number} role="tab" aria-selected={active === index} aria-controls="process-detail" onClick={() => setActive(index)}>
              <span className="process-step-number">{item.number}</span><span className="process-step-title">{item.title}</span><span className="process-step-arrow"><MoveRight size={18} /></span>
            </button>
          ))}
          <div className="process-progress"><span style={{ transform: 'scaleX(' + ((active + 1) / stages.length) + ')' }} /></div>
        </div>
        <article className="process-detail reveal" id="process-detail" role="tabpanel" style={{ "--process-image": `url("${stage.image}")` }}>
          <div className="process-detail-top"><span className="mono">{stage.label}</span><span className="mono">{stage.time}</span></div>
          <div className="process-detail-body" key={stage.number}>
            <span className="process-detail-number">{stage.number}</span>
            <h3>{stage.title}<span>.</span></h3>
            <p>{stage.copy}</p>
          </div>
          <div className="process-output"><span className="mono">WHAT THIS STAGE LEAVES US WITH</span><strong>{stage.output}</strong></div>
          <p className="process-note"><i>“</i>{stage.note}</p>
        </article>
      </div>
      <div className="process-foot reveal"><span className="mono">NO TWO STORIES TAKE THE SAME ROUTE.</span><ArrowDownRight size={25} /></div>
    </section>
  );
}

export function NotesSection() {
  return (
    <section className="notes-section section-pad" id="notes">
      <div className="section-topline reveal"><span className="eyebrow">06 / STUDIO NOTES</span><span className="mono">THOUGHTS FROM THE CREATIVE FLOOR</span></div>
      <div className="notes-heading reveal"><h2 className="section-title">A few things<br />we <em>believe.</em></h2><p>Observations, references and little reminders from a life spent looking closer.</p></div>
      <div className="notes-grid">
        {notes.map((note) => (
          <article className="note-card reveal" key={note.number}>
            <div className="note-image"><img src={note.image} alt={note.alt} loading="eager" decoding="async" /><span className="note-image-tag mono">{note.tag}</span><span className="note-index">{note.number}</span></div>
            <div className="note-meta"><span className="eyebrow">{note.category}</span><span className="mono">FRAME / FIELD JOURNAL</span></div>
            <h3>{note.title}</h3><p>{note.excerpt}</p>
            <span className="note-read mono">A NOTE TO KEEP <ArrowUpRight size={14} /></span>
          </article>
        ))}
      </div>
      <div className="notes-end reveal"><span className="mono">COLLECT MOMENTS. CONNECT THE DOTS.</span><span className="notes-end-line" /></div>
    </section>
  );
}
