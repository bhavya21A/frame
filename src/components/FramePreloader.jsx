import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

export default function FramePreloader() {
  const overlay = useRef(null);
  const numeral = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false);
      return undefined;
    }

    document.body.classList.add('is-preloading');
    const scope = overlay.current;
    const numberNode = numeral.current;
    const ctx = gsap.context(() => {
      gsap.set('.leader-number, .leader-brand, .leader-caption', { autoAlpha: 0 });
      const timeline = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove('is-preloading');
          setVisible(false);
        }
      });

      // Keep each numeral on a fixed, non-overlapping 0.82s beat.
      if (numberNode) numberNode.textContent = '3';
      timeline
        .fromTo(numberNode,
          { autoAlpha: 0, scale: .72, rotate: -8, filter: 'blur(8px)' },
          { autoAlpha: 1, scale: 1, rotate: 0, filter: 'blur(0px)', duration: .24, ease: 'power3.out', immediateRender: false },
          0
        )
        .to(numberNode,
          { autoAlpha: 0, scale: 1.16, filter: 'blur(5px)', duration: .2, ease: 'power2.in' },
          .6
        )
        .fromTo('.leader-sweep',
          { rotation: 0 },
          { rotation: 360, duration: .8, ease: 'none' },
          0
        )
        .call(() => { if (numberNode) numberNode.textContent = '2'; }, [], .82)
        .fromTo(numberNode,
          { autoAlpha: 0, scale: .72, rotate: -8, filter: 'blur(8px)' },
          { autoAlpha: 1, scale: 1, rotate: 0, filter: 'blur(0px)', duration: .24, ease: 'power3.out', immediateRender: false },
          .82
        )
        .to(numberNode,
          { autoAlpha: 0, scale: 1.16, filter: 'blur(5px)', duration: .2, ease: 'power2.in' },
          1.42
        )
        .fromTo('.leader-sweep',
          { rotation: 0 },
          { rotation: 360, duration: .8, ease: 'none' },
          .82
        )
        .call(() => { if (numberNode) numberNode.textContent = '1'; }, [], 1.64)
        .fromTo(numberNode,
          { autoAlpha: 0, scale: .72, rotate: -8, filter: 'blur(8px)' },
          { autoAlpha: 1, scale: 1, rotate: 0, filter: 'blur(0px)', duration: .24, ease: 'power3.out', immediateRender: false },
          1.64
        )
        .to(numberNode,
          { autoAlpha: 0, scale: 1.16, filter: 'blur(5px)', duration: .2, ease: 'power2.in' },
          2.24
        )
        .fromTo('.leader-sweep',
          { rotation: 0 },
          { rotation: 360, duration: .8, ease: 'none' },
          1.64
        );

      timeline
        .fromTo('.leader-brand',
          { autoAlpha: 0, y: 24, letterSpacing: '.28em', scale: .96 },
          { autoAlpha: 1, y: 0, letterSpacing: '-.09em', scale: 1, duration: .62, ease: 'power4.out' },
          2.55
        )
        .fromTo('.leader-caption',
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: .35, ease: 'power2.out' },
          2.88
        )
        .to('.leader-content', { scale: 1.035, opacity: 0, duration: .38, ease: 'power2.in' }, 3.48)
        .to(scope, { yPercent: -100, duration: .78, ease: 'power4.inOut' }, 3.55);
    }, scope);

    return () => {
      ctx.revert();
      document.body.classList.remove('is-preloading');
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="frame-preloader" ref={overlay} role="status" aria-label="FRAME Pictures film countdown">
      <div className="leader-grain" aria-hidden="true" />
      <div className="leader-edge leader-edge-top" aria-hidden="true" />
      <div className="leader-edge leader-edge-bottom" aria-hidden="true" />
      <div className="leader-header mono"><span>FRAME PICTURES</span><span>PICTURE STARTS IN</span><span>35MM / 24 FPS</span></div>
      <div className="leader-content">
        <div className="leader-kicker mono"><i /> PLEASE STAND BY</div>
        <div className="leader-dial" aria-hidden="true">
          <span className="leader-cross leader-cross-v" />
          <span className="leader-cross leader-cross-h" />
          <span className="leader-ring leader-ring-outer" />
          <span className="leader-ring leader-ring-inner" />
          <span className="leader-sweep" />
          <span className="leader-number" ref={numeral}>3</span>
          <span className="leader-centre-dot" />
        </div>
        <div className="leader-brand">FRAME<span>.</span></div>
        <div className="leader-caption mono">A PICTURE IN THE MAKING</div>
      </div>
      <div className="leader-footer mono"><span>ROLL 001 — TAKE 01</span><span>EVERY FRAME STARTS SOMEWHERE</span><span>INDIA</span></div>
    </div>
  );
}