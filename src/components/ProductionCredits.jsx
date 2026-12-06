import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import FrameLogo from './FrameLogo.jsx';

const credits = [
  ['DEVELOPMENT', 'The first question'],
  ['CREATIVE DIRECTION', 'A point of view'],
  ['PRODUCTION', 'People who make it happen'],
  ['CINEMATOGRAPHY', 'Light, lens & perspective'],
  ['EDIT & POST', 'Finding the final rhythm'],
  ['SOUND & FINISH', 'The details you feel']
];

export default function ProductionCredits() {
  return (
    <section className="credits-section" id="credits">
      <div className="credits-topline reveal"><span className="eyebrow">07 / THE CREDITS</span><span className="mono">EVERY FRAME HAS A STORY BEHIND IT</span></div>
      <div className="credits-title reveal"><h2>Made by many.<br /><em>Meant to move.</em></h2><p>A little recognition for the thinking, craft and collaboration that bring an idea to the screen.</p></div>
      <div className="credits-roll">{credits.map(([role, name], index) => <div className="credit-row reveal" key={role}><span className="credit-role">0{index + 1} / {role}</span><span className="credit-name">{name}</span><ArrowUpRight className="credit-mark" size={18} /></div>)}</div>
      <div className="credits-colophon reveal"><FrameLogo className="credits-wordmark" subtitle="" /><span className="mono">INDEPENDENT FILM STUDIO<br />IDEAS IN MOTION / INDIA</span></div>
      <div className="credits-marquee" aria-hidden="true"><span>THE PEOPLE · THE PROCESS · THE PICTURE · THE PEOPLE · THE PROCESS · THE PICTURE ·</span></div>
    </section>
  );
}