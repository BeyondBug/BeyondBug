'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { createBugs, drawBug, stepBug, species, type Bug } from './engine';

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

type Mode = 'Normal' | 'Skeleton' | 'Reduced' | 'Paused' | 'Disabled';
const facts = [
  'Beetles protect delicate flight wings beneath hard forewings called elytra.',
  'Ants coordinate as a colony. Four minds, one swarm: a fitting neighbour for BeyondBug.',
  'Ladybugs are beetles. Many species eat aphids and help protect woodland plants.',
  'Spiders have eight legs and belong to the arachnids, rather than the insects.',
  'Fireflies are beetles whose light comes from a chemical reaction called bioluminescence.',
  'Centipedes have one pair of legs on each leg-bearing body segment.',
];

export default function BugEngine({ exhibit = false, ambient = false }: { exhibit?: boolean; ambient?: boolean }) {
  const mounted = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bugs = useRef<Bug[]>([]);
  const dimensions = useRef({ width: 0, height: 0 });
  const nextCreature = useRef(0);
  const [mode, setMode] = useState<Mode>('Normal');
  const [fact, setFact] = useState('');

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const context = el.getContext('2d');
    if (!context) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const weak = (navigator.hardwareConcurrency || 4) <= 4;
    let width = 0, height = 0, frame = 0, last = 0, lastPaint = 0;
    let visible = true;
    let boundsTimer: ReturnType<typeof setTimeout> | undefined;
    let obstacles: DOMRect[] = [];
    const pointer = { x: -1000, y: -1000 };

    const measureObstacles = () => {
      if (exhibit || ambient) return;
      const origin = el.getBoundingClientRect();
      const container = ambient ? document : el.parentElement?.parentElement;
      obstacles = Array.from(container?.querySelectorAll('h1,h2,h3,p,a,button,input,textarea,select') || [])
        .map(node => node.getBoundingClientRect())
        .filter(rect => rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight)
        .slice(0, 100)
        .map(rect => new DOMRect(rect.left - origin.left, rect.top - origin.top, rect.width, rect.height));
    };
    const scheduleBounds = () => {
      if (boundsTimer) return;
      boundsTimer = setTimeout(() => { boundsTimer = undefined; measureObstacles(); }, 120);
    };
    const resize = () => {
      const rect = el.getBoundingClientRect();
      width = rect.width; height = rect.height;
      const dpr = Math.min(devicePixelRatio || 1, weak ? 1.25 : 1.5);
      el.width = Math.round(width * dpr); el.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = mode === 'Reduced' ? (exhibit ? 8 : ambient ? 2 : 4) : exhibit ? (width < 700 ? 20 : weak ? 30 : 48) : (width < 700 ? 3 : weak ? 5 : 7);
      const old = dimensions.current;
      if (old.width && old.height && (old.width !== width || old.height !== height)) {
        for (const bug of bugs.current) {
          const dx = bug.x * width / old.width - bug.x;
          const dy = bug.y * height / old.height - bug.y;
          bug.x += dx; bug.y += dy;
          for (const leg of bug.legs) for (const point of [leg.foot, leg.from, leg.to]) { point.x += dx; point.y += dy; }
        }
      }
      bugs.current = bugs.current.slice(0, count);
      if (bugs.current.length < count) {
        const extra = createBugs(count, width, height).slice(bugs.current.length);
        if (exhibit || ambient) extra.forEach(bug => {
          const factor = ambient ? 0.4 + bug.variation * 0.2 : 1.35;
          for (const leg of bug.legs) for (const point of [leg.foot, leg.from, leg.to]) {
            point.x = bug.x + (point.x - bug.x) * factor;
            point.y = bug.y + (point.y - bug.y) * factor;
          }
          bug.scale *= factor;
          if (ambient) bug.speed *= 0.65;
        });
        bugs.current.push(...extra);
      }
      dimensions.current = { width, height };
      measureObstacles();
    };
    const render = (time: number) => {
      frame = 0;
      if (document.hidden || !visible) return;
      if (mode === 'Disabled') { context.clearRect(0, 0, width, height); return; }
      const paused = mode === 'Paused' || media.matches;
      const dt = Math.min((time - last) / 1000 || 0, 0.05);
      last = time;
      if (!paused) for (const bug of bugs.current) stepBug(bug, dt, width, height, pointer, obstacles);
      if (paused || time - lastPaint >= (weak ? 1000 / 30 : 1000 / 50)) {
        context.clearRect(0, 0, width, height);
        for (const bug of bugs.current) {
          const radius = 23 * bug.scale;
          const underContent = !exhibit && obstacles.some(rect => bug.x + radius > rect.left && bug.x - radius < rect.right && bug.y + radius > rect.top && bug.y - radius < rect.bottom);
          if (!underContent) drawBug(context, bug, mode === 'Skeleton');
        }
        lastPaint = time;
      }
      if (!paused) frame = requestAnimationFrame(render);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      last = performance.now(); lastPaint = 0;
      frame = requestAnimationFrame(render);
    };
    const ro = new ResizeObserver(() => { resize(); restart(); });
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; restart(); });
    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top;
    };
    const meet = (event: PointerEvent) => {
      if (!exhibit) return;
      move(event);
      const bug = bugs.current.find(bug => Math.hypot(bug.x - pointer.x, bug.y - pointer.y) < 32 * bug.scale);
      if (bug) setFact(`${species[bug.kind]}: ${facts[bug.kind]}`);
    };
    ro.observe(el); io.observe(el);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', scheduleBounds, { passive: true });
    el.addEventListener('pointerdown', meet);
    document.addEventListener('visibilitychange', restart);
    media.addEventListener('change', restart);
    resize(); restart();
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(boundsTimer);
      ro.disconnect(); io.disconnect();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', scheduleBounds);
      el.removeEventListener('pointerdown', meet);
      document.removeEventListener('visibilitychange', restart);
      media.removeEventListener('change', restart);
    };
  }, [mode, exhibit, ambient]);

  const controls = (
    <div className={`bug-controls${ambient ? ' forest-controls' : ''}`}>
      <label htmlFor={exhibit ? 'exhibit-mode' : 'bug-mode'}>
        Forest life
        <select id={exhibit ? 'exhibit-mode' : 'bug-mode'} value={mode} onChange={event => setMode(event.target.value as Mode)}>
          {['Normal', 'Skeleton', 'Reduced', 'Paused', 'Disabled'].map(value => <option key={value}>{value}</option>)}
        </select>
      </label>
      {exhibit && <button type="button" onClick={() => {
        const kind = nextCreature.current++ % species.length;
        setFact(`${species[kind]}: ${facts[kind]}`);
      }}>Meet an inhabitant</button>}
    </div>
  );

  return (
    <div className={exhibit ? 'bug-exhibit' : 'bug-overlay'}>
      <canvas ref={canvas} aria-hidden="true" style={{ pointerEvents: exhibit ? 'auto' : 'none' }} />
      {ambient ? (mounted ? createPortal(controls, document.body) : null) : controls}
      {exhibit && <p className="bug-fact" role="status">{fact || 'Tap an inhabitant, or use “Meet an inhabitant” to discover the forest.'}</p>}
    </div>
  );
}
