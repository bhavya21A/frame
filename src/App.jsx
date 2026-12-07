import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header.jsx';
import ProjectGallery from './components/ProjectGallery.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import Services from './components/Services.jsx';
import BehindTheFrame from './components/BehindTheFrame.jsx';
import Contact from './components/Contact.jsx';
import { ProcessSection, NotesSection } from './components/ProcessAndNotes.jsx';
import ProductionCredits from './components/ProductionCredits.jsx';
import FramePreloader from './components/FramePreloader.jsx';
import FrameCursor from './components/FrameCursor.jsx';
import ZoetropeSection from './components/ZoetropeSection.jsx';
import { projects, services, stills } from './data/projects.js';

gsap.registerPlugin(ScrollTrigger);

function OpeningSequence() {
  return (
    <section className="opening-sequence film-intro" aria-label="FRAME studio introduction">
      <video className="film-intro-video" autoPlay muted loop playsInline preload="metadata" poster="https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1920&q=85">
        <source src="https://www.pexels.com/download/video/9810801/" type="video/mp4" />
      </video>
      <div className="film-intro-wash" />
      <div className="film-intro-grain" />
      <div className="film-intro-top mono"><span>FRAME PICTURES</span><span>AN INDEPENDENT CREATIVE STUDIO</span><span>35MM / 24 FPS</span></div>
      <div className="film-intro-center">
        <p className="film-intro-kicker mono"><i /> INDEPENDENT CREATIVE STUDIO — INDIA</p>
        <h1 aria-label="Make it move"><span className="film-intro-line">MAKE</span><span className="film-intro-line film-intro-line-offset">IT</span><span className="film-intro-line film-intro-line-last"><em>MOVE</em><b>.</b></span></h1>
        <div className="film-intro-bottom">
          <span className="film-intro-index mono">STRATEGY / STORY / SCREEN</span>
          <a href="#work" className="film-intro-scroll"><span>EXPLORE THE WORK</span><ArrowDown size={17} /></a>
        </div>
      </div>
      <div className="film-intro-side mono">IDEAS IN MOTION / EST. 2021</div>
      <div className="film-intro-credit mono">FRAME PICTURES — A CREATIVE PRODUCTION STUDIO</div>
    </section>
  );
}

function Studio() {
  return (
    <section className="studio-section section-pad" id="studio">
      <div className="section-topline reveal"><span className="eyebrow">02 / THE STUDIO</span><span className="mono">A LITTLE ABOUT US</span></div>
      <div className="studio-grid">
        <div className="studio-aside reveal"><span className="studio-symbol">F<span>.</span></span><p className="mono">A FRAME OF MIND<br />IS A WAY OF SEEING.</p></div>
        <div className="studio-copy reveal">
          <h2>We believe the<br />way you <em>tell</em> a story<br />changes the story.</h2>
          <div className="studio-copy-bottom"><p>FRAME is an independent film and creative production studio working at the intersection of feeling, image, and story. We partner with people who care about what they put into the world — and how they put it there.</p><p>From the first scribble on a treatment to the final colour grade, we bring curiosity, craft, and a little bit of obsession to every frame.</p><a href="#services" className="text-link">GET TO KNOW OUR APPROACH <ArrowUpRight size={16} /></a></div>
        </div>
      </div>
      <div className="studio-statement reveal"><span className="statement-line" /><p>LESS NOISE.<br /><em>MORE MEANING.</em></p><span className="mono">OUR NORTH STAR — ALWAYS</span></div>
    </section>
  );
}

function ManifestoStrip() {
  return <div className="manifesto-strip" aria-label="Make it mean something"><div className="manifesto-track"><span>MAKE IT MEAN SOMETHING</span><i>✳</i><span>MAKE IT MEAN SOMETHING</span><i>✳</i><span>MAKE IT MEAN SOMETHING</span><i>✳</i><span>MAKE IT MEAN SOMETHING</span><i>✳</i></div></div>;
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal:not(.project-card)').forEach((element) => {
        gsap.fromTo(element, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true }
        });
      });
      gsap.fromTo('.project-card', { y: 90, opacity: 0, clipPath: 'inset(12% 0 12% 0)' }, {
        y: 0, opacity: 1, clipPath: 'inset(0% 0 0% 0)', duration: 1.15, stagger: .2, ease: 'power4.out',
        scrollTrigger: { trigger: '.project-grid', start: 'top 78%', once: true }
      });
      gsap.utils.toArray('.project-image-wrap img').forEach((image) => {
        gsap.fromTo(image, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: image, start: 'top 95%', end: 'bottom 5%', scrub: true } });
      });
      gsap.from('.studio-symbol', { rotate: -22, scale: .65, opacity: 0, duration: 1.1, ease: 'back.out(1.7)', scrollTrigger: { trigger: '.studio-grid', start: 'top 78%', once: true } });
      gsap.from('.service-item', { x: 55, opacity: 0, duration: .8, stagger: .13, ease: 'power3.out', scrollTrigger: { trigger: '.service-list', start: 'top 82%', once: true } });
      gsap.from('.process-step', { x: -28, opacity: 0, duration: .7, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.process-workspace', start: 'top 78%', once: true } });
      // Studio Notes cards use the shared .reveal animation; avoid a second opacity tween.
      gsap.from('.contact-title', { y: 90, opacity: 0, rotate: 2, duration: 1.15, ease: 'power4.out', scrollTrigger: { trigger: '.contact-main', start: 'top 75%', once: true } });
      gsap.from('.film-intro-line', { yPercent: 125, rotate: 3, opacity: 0, duration: 1.15, stagger: .13, ease: 'power4.out', delay: .28 });
      gsap.from('.film-intro-kicker, .film-intro-bottom, .film-intro-side, .film-intro-credit', { opacity: 0, y: 18, duration: .8, stagger: .12, delay: .55, ease: 'power2.out' });
      gsap.to('.film-intro-video', { yPercent: 12, scale: 1.13, ease: 'none', scrollTrigger: { trigger: '.film-intro', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.film-intro-center', { yPercent: -18, opacity: .35, ease: 'none', scrollTrigger: { trigger: '.film-intro', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.utils.toArray('.section-topline').forEach((line) => {
        gsap.fromTo(line, { opacity: .25, x: -24 }, { opacity: 1, x: 0, duration: .8, ease: 'power2.out', scrollTrigger: { trigger: line, start: 'top 92%', once: true } });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      <FramePreloader />
      <FrameCursor />
      <OpeningSequence />
      <div className="site-shell">
      <Header />
      <main>
        <ProjectGallery projects={projects} onSelect={setSelectedProject} />
        <Studio />
        <ManifestoStrip />
        <ZoetropeSection />
        <Services services={services} />
        <ProcessSection />
        <BehindTheFrame stills={stills} />
        <NotesSection />
        <ProductionCredits />
      </main>
      <Contact />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </>
  );
}