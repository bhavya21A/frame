import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Disc3 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header.jsx';
import ProjectGallery from './components/ProjectGallery.jsx';
import ProjectModal from './components/ProjectModal.jsx';
import Services from './components/Services.jsx';
import BehindTheFrame from './components/BehindTheFrame.jsx';
import Contact from './components/Contact.jsx';
import { projects, services, stills } from './data/projects.js';

gsap.registerPlugin(ScrollTrigger);

function WelcomeScreen({ onEnter }) {
  return (
    <div className="opening-sequence welcome-screen" role="dialog" aria-modal="true" aria-label="Welcome to FRAME">
      <div className="opening-grain" />
      <div className="opening-topline"><span>FRAME PICTURES</span><span>AN INDEPENDENT CREATIVE STUDIO</span><span>VOL. 001 / INDIA</span></div>
      <div className="reel-stage">
        <div className="reel-orbit orbit-one" /><div className="reel-orbit orbit-two" />
        <div className="reel-disc"><div className="reel-holes">{Array.from({length:8},(_,i)=><i key={i} />)}</div>
          <div className="reel-inner"><span className="reel-wordmark">F<span>.</span></span><span className="reel-caption">A FRAME OF MIND</span></div>
          <div className="reel-hub">✳</div>
        </div>
        <span className="reel-crosshair crosshair-a">＋</span><span className="reel-crosshair crosshair-b">✳</span>
      </div>
      <div className="opening-copy">
        <span className="mono">YOU ARE ENTERING FRAME PICTURES</span>
        <h1>Stories begin<br />with <em>imagination.</em></h1>
        <button className="opening-enter" onClick={onEnter}>ENTER THE FRAME <ArrowDown size={16} /></button>
      </div>
      <div className="opening-skip">AN EXPERIENCE IN MOTION <span>↗</span></div>
      <div className="opening-footer"><span>CREATIVITY IN EVERY FRAME</span><span>EST. 2021 — INDIA</span></div>
    </div>
  );
}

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
        <p className="film-intro-kicker mono"><i /> THE ART OF MAKING BELIEVE</p>
        <h1>MAKE<br /><em>something</em><br />MATTER<span className="film-period">.</span></h1>
        <div className="film-intro-bottom">
          <span className="film-intro-index mono">A FILM. A FEELING. A FRAME.</span>
          <a href="#top" className="film-intro-scroll"><span>SCROLL TO ENTER</span><ArrowDown size={17} /></a>
        </div>
      </div>
      <div className="film-intro-side mono">IMAGINATION / IN MOTION / INDIA</div>
      <div className="film-intro-credit mono">FOOTAGE: RON LACH / PEXELS</div>
    </section>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-image"><img src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=2200&q=92" alt="Cinematic film set with a camera facing a dramatic landscape" /></div>
      <div className="hero-shade" /><div className="hero-frame-mark mono">REC <i /> 00:01:24:08</div><div className="hero-floating-note">A GOOD STORY<br /><em>STAYS IN THE LIGHT.</em></div>
      <div className="hero-content">
        <div className="hero-overline"><span className="eyebrow">INDEPENDENT FILM STUDIO</span><span className="mono">EST. 2021 — INDIA</span></div>
        <h1>Stories don't<br />just happen.<br /><em>They're made.</em></h1>
        <div className="hero-bottom">
          <p>We make films and moving images<br />that stay with you long after the screen fades.</p>
          <a href="#work" className="hero-discover"><span>DISCOVER OUR WORK</span><span className="discover-icon"><ArrowDown size={17} /></span></a>
        </div>
      </div>
      <div className="hero-side-note mono">INDEPENDENT BY NATURE. INTENTIONAL BY DESIGN.</div>
      <div className="hero-index mono">01 — 05</div>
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
  const [welcomeOpen, setWelcomeOpen] = useState(true);

  useEffect(() => {
    document.body.style.overflow = welcomeOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [welcomeOpen]);

  const enterExperience = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setWelcomeOpen(false);
      return;
    }
    gsap.to('.welcome-screen', {
      yPercent: -105,
      duration: 1.35,
      ease: 'power4.inOut',
      onComplete: () => {
        setWelcomeOpen(false);
        document.body.style.overflow = '';
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    });
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-content h1', { y: 70, opacity: 0, duration: 1.25, ease: 'power4.out', delay: 0.2 });
      gsap.from('.hero-overline, .hero-bottom, .hero-side-note', { opacity: 0, y: 18, duration: 0.8, stagger: 0.14, delay: 0.65, ease: 'power2.out' });
      gsap.utils.toArray('.reveal:not(.project-card)').forEach((element) => {
        gsap.fromTo(element, { y: 34, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true }
        });
      });
      gsap.to('.hero-image img', { yPercent: 13, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.fromTo('.project-card', { y: 90, opacity: 0, clipPath: 'inset(12% 0 12% 0)' }, {
        y: 0, opacity: 1, clipPath: 'inset(0% 0 0% 0)', duration: 1.15, stagger: .2, ease: 'power4.out',
        scrollTrigger: { trigger: '.project-grid', start: 'top 78%', once: true }
      });
      gsap.utils.toArray('.project-image-wrap img').forEach((image) => {
        gsap.fromTo(image, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: image, start: 'top 95%', end: 'bottom 5%', scrub: true } });
      });
      gsap.from('.studio-symbol', { rotate: -22, scale: .65, opacity: 0, duration: 1.1, ease: 'back.out(1.7)', scrollTrigger: { trigger: '.studio-grid', start: 'top 78%', once: true } });
      gsap.from('.service-item', { x: 55, opacity: 0, duration: .8, stagger: .13, ease: 'power3.out', scrollTrigger: { trigger: '.service-list', start: 'top 82%', once: true } });
      gsap.from('.contact-title', { y: 90, opacity: 0, rotate: 2, duration: 1.15, ease: 'power4.out', scrollTrigger: { trigger: '.contact-main', start: 'top 75%', once: true } });
      gsap.to('.film-intro-video', { yPercent: 18, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.film-intro', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.utils.toArray('.section-topline').forEach((line) => {
        gsap.fromTo(line, { opacity: .25, x: -24 }, { opacity: 1, x: 0, duration: .8, ease: 'power2.out', scrollTrigger: { trigger: line, start: 'top 92%', once: true } });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <>
      {welcomeOpen && <WelcomeScreen onEnter={enterExperience} />}
      <OpeningSequence />
      <div className="site-shell">
      <Header />
      <main>
        <Hero />
        <ProjectGallery projects={projects} onSelect={setSelectedProject} />
        <Studio />
        <ManifestoStrip />
        <Services services={services} />
        <BehindTheFrame stills={stills} />
      </main>
      <Contact />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </>
  );
}