/* Native controls inside the existing scroll-driven profiles. No global transforms. */
(() => {
  const cards = [...document.querySelectorAll('#swarm .team-card, #arsenal .project-card')];
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  const controllers = [];
  cards.forEach(card => {
    const front = card.querySelector('.member-front');
    const back = card.querySelector('.member-back');
    const open = card.querySelector('.member-open');
    const close = card.querySelector('.member-close');
    if (!front || !back || !open || !close) return;
    let isOpen = false;
    const flip = (value, moveFocus = false) => {
      if (isOpen === value) return;
      isOpen = value;
      const hadFocus = card.contains(document.activeElement);
      // Enable the destination before moving focus, then hide the old face.
      const destination = value ? back : front;
      destination.inert = false;
      destination.removeAttribute('aria-hidden');
      open.setAttribute('aria-expanded', String(value));
      card.classList.toggle('is-flipped', value);
      if (moveFocus || hadFocus) (value ? close : open).focus({ preventScroll: true });
      const source = value ? front : back;
      source.inert = true;
      source.setAttribute('aria-hidden', 'true');
    };
    open.hidden = false;
    card.classList.add('is-enhanced');
    card.addEventListener('pointerenter', event => {
      if (hover.matches && event.pointerType === 'mouse') flip(true);
    });
    card.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse' && !card.contains(document.activeElement)) flip(false);
    });
    open.addEventListener('click', event => flip(true, event.detail === 0));
    close.addEventListener('click', () => flip(false, true));
    back.addEventListener('click', event => {
      if (!event.target.closest('a,button')) flip(false, true);
    });
    card.addEventListener('keydown', event => {
      if (event.key === 'Escape' && isOpen) {
        event.preventDefault();
        flip(false, true);
      }
    });
    card.addEventListener('focusout', event => {
      if (!card.contains(event.relatedTarget) && !(hover.matches && card.matches(':hover'))) flip(false);
    });
    controllers.push({ card, flip });
  });
  document.addEventListener('pointerdown', event => {
    controllers.forEach(({ card, flip }) => {
      if (!card.contains(event.target)) flip(false);
    });
  });
  // The original engine reveals each row with opacity. Don't focus or click a
  // profile while it is hidden behind the forest or its chapter is offscreen.
  const selectionRows = [...document.querySelectorAll('#foundations .achievement-selector')];
  const interactiveRows = [...cards, ...selectionRows];
  const syncAvailability = () => {
    const bounds = new Map();
    interactiveRows.forEach(card => {
      const stage = card.closest('.stage');
      if (!bounds.has(stage)) bounds.set(stage, stage.getBoundingClientRect());
      const rect = bounds.get(stage);
      // Revealed rows in a scrollable spread remain keyboard reachable.
      const available = Number(getComputedStyle(card).opacity) >= .98 && rect.bottom > 0 && rect.top < innerHeight;
      if (!available) controllers.find(controller => controller.card === card)?.flip(false);
      card.inert = !available;
      card.dataset.available = String(available);
    });
    const panel = document.querySelector('#achievement-detail');
    if (panel && !panel.hidden) {
      const bounds = document.querySelector('#foundations').getBoundingClientRect();
      panel.inert = !(bounds.bottom > 0 && bounds.top < innerHeight &&
        selectionRows.some(row => Number(getComputedStyle(row).opacity) >= .98));
    }
  };
  let pending = false;
  const queueAvailability = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; syncAvailability(); });
  };
  addEventListener('scroll', queueAvailability, { passive: true, capture: true });
  addEventListener('resize', queueAvailability);
  addEventListener('load', queueAvailability);
  syncAvailability();
})();
