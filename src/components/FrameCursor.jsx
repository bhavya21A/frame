import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function FrameCursor() {
  const cursor = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return undefined;

    const node = cursor.current;
    const moveX = gsap.quickTo(node, 'x', { duration: .32, ease: 'power3' });
    const moveY = gsap.quickTo(node, 'y', { duration: .32, ease: 'power3' });
    const onMove = (event) => {
      moveX(event.clientX);
      moveY(event.clientY);
      node.classList.add('is-visible');
      const target = event.target.closest('[data-cursor]');
      const nextLabel = target?.getAttribute('data-cursor') || '';
      if (label.current && label.current.textContent !== nextLabel) label.current.textContent = nextLabel;
      node.classList.toggle('is-active', Boolean(target));
    };
    const onLeave = () => node.classList.remove('is-visible', 'is-active');
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="frame-cursor" ref={cursor} aria-hidden="true">
      <span className="frame-cursor-dot" />
      <span className="frame-cursor-label" ref={label} />
    </div>
  );
}
