/* Subtle one-time contact reveal. No creature animation or hidden contact state. */
(() => {
  const footer = document.querySelector('#forest-contact');
  if (!footer || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;
  let animations = [];
  let observer;
  const settle = () => {
    animations.forEach(animation => { try { animation.finish(); } catch { animation.cancel(); } });
    animations = [];
    document.removeEventListener('visibilitychange', onVisibility);
    reduced.removeEventListener('change', settle);
    removeEventListener('resize', settle);
  };
  const onVisibility = () => { if (document.hidden) settle(); };
  observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    if (reduced.matches) return;
    const content = [footer.querySelector('.contact-story'), ...footer.querySelectorAll('.contact-communities section')];
    // Low-amplitude brightening; no hidden state, click lock, or introductory wait.
    content.forEach((node, index) => animations.push(node.animate([
      {opacity: .65, transform: 'translate3d(0,5px,0)'},
      {opacity: 1, transform: 'translate3d(0,0,0)'}
    ], {duration: 1000, delay: index*450, easing: 'cubic-bezier(.22,.7,.2,1)', fill: 'backwards', iterations: 1})));
    document.addEventListener('visibilitychange', onVisibility);
    reduced.addEventListener('change', settle);
    addEventListener('resize', settle, {once: true});
    Promise.all(animations.map(animation => animation.finished.catch(() => {}))).then(settle);
  }, {threshold: .12});
  observer.observe(footer);
})();
