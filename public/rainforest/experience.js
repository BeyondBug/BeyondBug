/* Progressive enhancement: all content is readable before this script runs. */
(() => {
  'use strict';
  const root = document.documentElement;
  const stages = [...document.querySelectorAll('.stage')];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const large = window.matchMedia('(min-width: 1100px) and (min-height: 900px)');
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const segment = (progress, start, end) => clamp((progress - start) / (end - start), 0, 1);
  const ease = value => value * value * (3 - 2 * value);
  const base = document.querySelector('.l-base');
  const middle = document.querySelector('.l-mid');
  const front = document.querySelector('.l-front');
  const moving = [...document.querySelectorAll('.hero-bg,.plane,.band,.brush,.door,.dhead,.tab,.dintro')];
  let enhanced = false;
  let frame = 0;

  const scenes = stages.map(stage => {
    const planes = [...stage.querySelectorAll('.plane')];
    const band = stage.querySelector('.band');
    const leftBrush = stage.querySelector('.brush-l');
    const rightBrush = stage.querySelector('.brush-r');
    const leftDoor = stage.querySelector('.door-l');
    const rightDoor = stage.querySelector('.door-r');
    const heading = stage.querySelector('.dhead');
    const tabs = [...stage.querySelectorAll('.tab')];
    const intro = stage.querySelector('.dintro');
    const windows = JSON.parse(stage.dataset.windows);
    return rect => {
      const progress = clamp(-rect.top / Math.max(1, stage.offsetHeight - window.innerHeight), 0, 1);
      const painting = clamp(progress / 0.34, 0, 1);
      planes.forEach(plane => { plane.style.transform = `scale(${plane.dataset.scale}) translateY(${painting * Number(plane.dataset.depth)}px)`; });
      band.style.transform = `translateY(${-segment(progress, 0.34, 0.56) * 112}vh)`;
      const descent = segment(progress, 0.52, 1);
      intro.style.opacity = String(Math.min(segment(descent, 0, 0.06), 1 - segment(descent, 0.20, 0.32)));
      const door = ease(segment(descent, 0.22, 0.54));
      leftDoor.style.transform = `translateX(${-door * 44}%) rotate(${-door * 34}deg)`;
      rightDoor.style.transform = `translateX(${door * 44}%) rotate(${door * 34}deg)`;
      const brush = ease(segment(descent, 0.28, 0.62));
      leftBrush.style.transform = `translateX(${-brush * 42}%) rotate(${-brush * 13}deg)`;
      rightBrush.style.transform = `translateX(${brush * 42}%) rotate(${brush * 13}deg)`;
      const title = ease(segment(descent, 0.36, 0.52));
      heading.style.opacity = String(title);
      heading.style.transform = `translateY(${(1 - title) * 16}px)`;
      tabs.forEach((tab, index) => {
        const [start, end] = windows[index];
        const amount = ease(segment(descent, start, end));
        tab.style.opacity = String(amount);
        tab.style.transform = `translateY(${(1 - amount) * 34}px) rotateX(${-(1 - amount) * 80}deg) scale(${0.95 + 0.05 * amount})`;
      });
    };
  });

  function render() {
    frame = 0;
    if (!enhanced || document.hidden) return;
    stages.forEach((stage, index) => {
      const rect = stage.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) scenes[index](rect);
    });
    if (window.scrollY <= window.innerHeight * 1.1) {
      if (base) base.style.transform = `translateY(${window.scrollY / 1.6}px)`;
      if (middle) middle.style.transform = `translateY(${window.scrollY / 2.5}px)`;
      if (front) front.style.transform = `translateY(${window.scrollY / 5.7}px)`;
    }
  }

  function schedule() {
    if (enhanced && !document.hidden && !frame) frame = window.requestAnimationFrame(render);
  }

  function contentFits() {
    return stages.every(stage => {
      const spread = stage.querySelector('.spread');
      const style = window.getComputedStyle(spread);
      const number = value => parseFloat(value) || 0;
      const children = [...spread.children];
      const required = children.reduce((sum, child) => {
        const childStyle = window.getComputedStyle(child);
        return sum + child.offsetHeight + number(childStyle.marginTop) + number(childStyle.marginBottom);
      }, number(style.paddingTop) + number(style.paddingBottom) + Math.max(0, children.length - 1) * number(style.rowGap));
      return required <= window.innerHeight - 16;
    });
  }

  function configure() {
    window.cancelAnimationFrame(frame);
    frame = 0;
    moving.forEach(node => { node.style.removeProperty('transform'); node.style.removeProperty('opacity'); });
    enhanced = !reduced.matches && large.matches;
    root.classList.toggle('motion-tour', enhanced);
    // Font loading, zoom, translated copy and short screens can change the fit.
    if (enhanced && !contentFits()) {
      enhanced = false;
      root.classList.remove('motion-tour');
    }
    schedule();
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', configure);
  reduced.addEventListener('change', configure);
  large.addEventListener('change', configure);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { window.cancelAnimationFrame(frame); frame = 0; }
    else schedule();
  });
  if (document.fonts) document.fonts.ready.then(configure);
  configure();
})();
