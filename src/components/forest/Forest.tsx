'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import BugEngine from '@/components/bugs/BugEngine';

/** React adaptation of the reference supplied in reference-forest/forest-parallax. */
export default function Forest({ quiet = false, hero = false, inhabited = true, children }: {
  quiet?: boolean; hero?: boolean; inhabited?: boolean; children?: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || !hero || quiet) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let active = true;
    let revision = 0;
    let dispose = () => {};
    const initialize = async () => {
      const generation = ++revision;
      dispose();
      if (media.matches) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (!active || generation !== revision || media.matches) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('[data-scroll-divisor]', element).forEach(layer => {
          // Pixel offsets preserve the supplied reference's independent layer ratios.
          gsap.to(layer, {
            y: () => innerHeight / Number(layer.dataset.scrollDivisor),
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top top',
              end: () => `+=${innerHeight}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });
      }, element);
      dispose = () => context.revert();
    };
    const change = () => { void initialize(); };
    void initialize();
    media.addEventListener('change', change);
    return () => { active = false; revision++; dispose(); media.removeEventListener('change', change); };
  }, [quiet, hero]);

  return (
    <div ref={root} className={`forest reference-forest${hero ? ' reference-scene' : ''}${quiet ? ' forest-quiet' : ''}`}>
      <div className="forest-layer reference-base" data-scroll-divisor="1.6" aria-hidden="true" />
      {children && <div className="reference-title-layer" data-scroll-divisor="2">{children}</div>}
      <div className="forest-layer reference-middle" data-scroll-divisor="2.5" aria-hidden="true" />
      {inhabited && !quiet && <div className="forest-floor" data-scroll-divisor="2.5" aria-hidden="true"><BugEngine ambient /></div>}
      <div className="forest-layer reference-front" data-scroll-divisor="5.7" aria-hidden="true" />
    </div>
  );
}
