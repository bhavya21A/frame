import React, { useEffect, useState } from 'react';
import { Aperture, ArrowUpRight, Pause, Play } from 'lucide-react';
const frames = [
 {src:'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=900&q=85',alt:'Ocean waves breaking along a dark coastline'},
 {src:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',alt:'Sunlight over a mountain landscape'},
 {src:'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=85',alt:'Night sky filled with stars'},
 {src:'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85',alt:'Golden light over a quiet field'}
];
export default function ZoetropeSection() {
 const [active,setActive] = useState(0);
 const [playing,setPlaying] = useState(true);
 useEffect(() => { if(!playing) return; const timer=window.setInterval(()=>setActive(v=>(v+1)%frames.length),1000/24); return ()=>window.clearInterval(timer); },[playing]);
 return <section className="zoetrope-section" id="motion-study">
  <div className="zoetrope-topline mono"><span>04 / MOTION STUDY</span><span>AN EXPERIMENT IN PERSISTENCE OF VISION</span></div>
  <div className="zoetrope-layout">
   <div className="zoetrope-copy"><span className="zoetrope-kicker"><Aperture size={14}/> FRAME BY FRAME</span><h2>Still images.<br/><em>Moving worlds.</em></h2><p>Before cinema, there was the illusion of movement. A sequence of still frames, spun fast enough for the eye to see something more.</p><p className="zoetrope-small">A nod to the machines that made moving pictures possible — and the reason we're here.</p><button className="zoetrope-control" onClick={()=>setPlaying(v=>!v)}>{playing?<Pause size={15}/>:<Play size={15}/>} {playing?'PAUSE THE FRAMES':'PLAY THE FRAMES'}</button></div>
   <div className={`zoetrope-stage ${playing?'is-playing':'is-paused'}`}><div className="zoetrope-orbit orbit-one"/><div className="zoetrope-orbit orbit-two"/><div className="zoetrope-reel"><div className="zoetrope-image-window"><img src={frames[active].src} alt={frames[active].alt}/></div><div className="zoetrope-center"><span>F.</span><small>24 FPS</small></div><div className="zoetrope-tick-ring">{Array.from({length:24},(_,i)=><i key={i} style={{'--tick':i}}/>)}</div></div><div className="zoetrope-frame-count mono"><span>FRAME {String(active+1).padStart(2,'0')} / 04</span><span>{playing?'● PLAYING':'Ⅱ PAUSED'}</span></div></div>
  </div><div className="zoetrope-foot mono"><span>THE MAGIC IS IN THE IN-BETWEEN.</span><a href="#work">SEE WHAT WE MAKE <ArrowUpRight size={14}/></a></div>
 </section>;
}