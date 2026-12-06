import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import lottie from 'lottie-web';
import reelAnimation from '../assets/frame-reel-loader.json';

export default function FramePreloader() {
  const overlay = useRef(null);
  const reel = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setVisible(false);
      return undefined;
    }

    document.body.classList.add('is-preloading');
    const player = lottie.loadAnimation({
      container: reel.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: reelAnimation,
      rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: true }
    });

    const timeline = gsap.timeline({
      delay: 1.55,
      onComplete: () => {
        document.body.classList.remove('is-preloading');
        setVisible(false);
      }
    });

    timeline
      .to('.frame-loader-filmstrip', { xPercent: 0, duration: .75, ease: 'power4.out' }, 0)
      .fromTo('.frame-loader-kicker', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: 'power3.out' }, .18)
      .fromTo('.frame-loader-letter', { yPercent: 115, rotate: 5 }, { yPercent: 0, rotate: 0, duration: .72, stagger: .075, ease: 'power4.out' }, .28)
      .fromTo('.frame-loader-meta', { opacity: 0, y: 9 }, { opacity: 1, y: 0, duration: .45, stagger: .08 }, .72)
      .to('.frame-loader-progress span', { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, .15)
      .to('.frame-loader-content', { y: -28, opacity: 0, duration: .42, ease: 'power2.in' }, 2.05)
      .to(overlay.current, { yPercent: -100, duration: .85, ease: 'power4.inOut' }, 2.2);

    return () => {
      timeline.kill();
      player.destroy();
      document.body.classList.remove('is-preloading');
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="frame-preloader" ref={overlay} role="status" aria-label="Entering FRAME Pictures">
      <div className="frame-loader-grain" />
      <div className="frame-loader-top mono"><span>FRAME PICTURES</span><span>AN INDEPENDENT CREATIVE STUDIO</span><span>INDIA / 2026</span></div>
      <div className="frame-loader-content">
        <div className="frame-loader-kicker mono"><i /> A PICTURE IN THE MAKING</div>
        <div className="frame-loader-lockup">
          <div className="frame-loader-reel" ref={reel} aria-hidden="true" />
          <div className="frame-loader-word">
            <div className="frame-loader-title" aria-label="FRAME"><span className="frame-loader-letter">F</span><span className="frame-loader-letter">R</span><span className="frame-loader-letter">A</span><span className="frame-loader-letter">M</span><span className="frame-loader-letter">E</span><b>.</b></div>
            <p className="frame-loader-sub mono">PICTURES PRESENTS</p>
          </div>
        </div>
        <div className="frame-loader-filmstrip" aria-hidden="true">
          {Array.from({ length: 18 }, (_, index) => <i key={index} />)}
        </div>
        <div className="frame-loader-bottom">
          <span className="frame-loader-meta mono">STORY / MOTION / MEANING</span>
          <div className="frame-loader-progress"><span /></div>
          <span className="frame-loader-meta mono">ROLLING — 001</span>
        </div>
      </div>
      <div className="frame-loader-footer mono"><span>EVERY FRAME STARTS SOMEWHERE</span><span>35MM · 24 FPS</span></div>
    </div>
  );
}