'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export default function Forest({ quiet = false, children }: { quiet?: boolean; children?: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let alive = true, revision = 0;
    let dispose = () => {};

    const initialize = async () => {
      const generation = ++revision;
      dispose();
      if (media.matches || quiet) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (!alive || generation !== revision || media.matches) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-depth]', el).forEach(layer => {
          gsap.to(layer, {
            yPercent: Number(layer.dataset.depth) * 30,
            scale: 1 + Number(layer.dataset.depth) * 0.06,
            ease: 'none',
            scrollTrigger: {
              start: 0,
              end: () => innerHeight * 1.6,
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
        });
      }, el);
      const move = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;
        el.style.setProperty('--mx', `${(event.clientX / innerWidth - 0.5) * 20}px`);
        el.style.setProperty('--my', `${(event.clientY / innerHeight - 0.5) * 10}px`);
      };
      window.addEventListener('pointermove', move, { passive: true });
      dispose = () => {
        context.revert();
        window.removeEventListener('pointermove', move);
        el.style.removeProperty('--mx'); el.style.removeProperty('--my');
      };
    };
    const change = () => { void initialize(); };
    void initialize();
    media.addEventListener('change', change);
    return () => { alive = false; revision++; dispose(); media.removeEventListener('change', change); };
  }, [quiet]);

  return (
    <div className={`forest forest-v2${quiet ? ' forest-quiet' : ''}`} ref={root} aria-hidden="true">
      <div className="forest-sky" />
      <div className="forest-layer forest-landscape" data-depth="0.18" />
      <div className="forest-layer forest-distant-trunks" data-depth="0.28" />
      <div className="forest-layer forest-depth-veil" data-depth="0.35" />
      <div className="forest-rays" />
      <div className="forest-fog" data-depth="0.55" />
      <div className="forest-layer forest-middle-trunks" data-depth="0.65" />
      <div className="forest-floor" data-depth="0.75">{children}</div>
      <div className="forest-layer forest-near-canopy" data-depth="0.85" />
      <div className="forest-layer forest-fern-edge" data-depth="1.1" />
      <div className="forest-vignette" />
      {!quiet && Array.from({ length: 20 }, (_, index) => (
        <i key={index} className="firefly" style={{ left: `${(index * 43 + 9) % 100}%`, top: `${(index * 23 + 21) % 90}%`, animationDelay: `${-index * 1.4}s` }} />
      ))}
    </div>
  );
}
