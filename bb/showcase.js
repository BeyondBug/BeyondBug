/* Static editorial data -> safe native DOM. Shared flip controls initialize afterwards. */
(() => {
  const data = window.BeyondBugShowcase;
  if (!data) return;
  const create = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const safeUrl = value => {
    try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password ? url.href : ''; }
    catch { return ''; }
  };
  const external = (label, value) => {
    const url = safeUrl(value);
    if (!url) return null;
    const a = create('a', '', label);
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', label + ' (opens in a new tab)');
    return a;
  };
  const githubIcon = document.querySelector('#swarm .member-socials a[href^="https://github.com/"] svg');
  document.querySelectorAll('#arsenal .project-card').forEach(card => {
    const project = data.projects[card.dataset.tab];
    if (!project) return;
    const back = card.querySelector('.member-back');
    back.append(create('div', 't', project.name), create('p', 'project-summary', project.summary));
    if (project.technologies?.length) {
      const stack = create('p', 'project-stack');
      stack.append(create('span', '', 'Tech stack · '), document.createTextNode(project.technologies.join(' · ')));
      back.append(stack);
    }
    if (project.attribution) back.append(create('p', 'project-attribution', project.attribution));
    const links = create('div', 'member-socials project-links');
    const repository = external('GitHub repository', project.repository);
    if (repository) {
      if (githubIcon) repository.prepend(githubIcon.cloneNode(true));
      links.append(repository);
    }
    if (project.demo) { const demo = external('Live demo', project.demo); if (demo) links.append(demo); }
    const close = create('button', 'member-close', '↩'); close.type = 'button';
    close.setAttribute('aria-label', 'Return to ' + project.name);
    back.append(links, close);
    card.querySelector('.member-open').setAttribute('aria-label', 'Explore ' + project.name);
  });

  const stage = document.querySelector('#foundations');
  const spread = stage?.querySelector('.spread');
  const selectors = stage?.querySelector('.foundation-selectors');
  const panel = document.querySelector('#achievement-detail');
  if (!stage || !spread || !selectors || !panel) return;
  const buttons = [...selectors.querySelectorAll('.achievement-open')];
  const status = create('p', 'detail-status'); status.setAttribute('role', 'status');
  spread.append(status);
  const heading = create('h2', '', ''); heading.id = 'achievement-heading'; heading.tabIndex = -1;
  const close = create('button', 'detail-close', '×'); close.type = 'button'; close.setAttribute('aria-label', 'Close achievement details');
  const label = create('label', 'detail-choice-label'); label.htmlFor = 'achievement-choice';
  const choice = create('select', 'detail-choice'); choice.id = 'achievement-choice';
  const content = create('div', 'detail-content');
  panel.append(heading, close, label, choice, content);
  let selectedButton = null;
  let animation = null;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let ctfRecords = [], listScroll = 0;
  const updatePosition = () => panel.style.setProperty('--detail-top', (selectors.offsetTop + selectors.offsetHeight + 20) + 'px');
  const render = record => {
    animation?.cancel();
    content.replaceChildren();
    if (!record) return;
    content.append(create('p', 'detail-verification', record.verification), create('h3', '', record.title));
    if (record.description) content.append(create('p', '', record.description));
    if (record.ranking || record.recognition) content.append(create('p', 'detail-result', record.ranking || record.recognition));
    // A prize is never inferred from a rank. Only explicitly verified values render.
    if (record.prize?.verified === true && record.prize.label) content.append(create('p', 'detail-result', record.prize.label));
    const facts = create('dl', 'detail-facts');
    for (const [label, value] of [
      ['Event', record.eventName], ['Organizer', record.organizer], ['Date', record.date], ['Location', record.location],
      ['Mode', record.mode], ['Points', Number.isFinite(record.points) ? String(record.points) : ''],
      ['Participating teams', Number.isFinite(record.totalTeams) ? String(record.totalTeams) : ''],
      ['Challenges solved', Number.isFinite(record.challengesSolved) ? String(record.challengesSolved) : ''],
      ['Category', record.winningCategory],
      ['Recognition', record.ranking ? record.recognition : ''], ['Members', record.members?.join(' · ')],
      ['Skills / technologies', record.technologies?.join(' · ')], ['Project / challenge', record.project],
      ['Award / certificate', record.award]
    ]) if (value) facts.append(create('dt', '', label), create('dd', '', value));
    if (facts.children.length) content.append(facts);
    const gallery = create('div', 'detail-gallery');
    for (const image of record.images || []) {
      // No remote images or unapproved photographs. Dimensions reserve layout space.
      if (!image.authorized || !/^bb\/photos\/[a-zA-Z0-9_-]+\.(webp|avif|png|jpe?g)$/.test(image.src) || !image.alt ||
          !Number.isFinite(image.width) || !Number.isFinite(image.height) || image.width <= 0 || image.height <= 0) continue;
      const figure = create('figure'); const img = create('img');
      img.src = image.src; img.alt = image.alt; img.width = image.width; img.height = image.height;
      img.setAttribute('loading', 'lazy'); img.setAttribute('decoding', 'async'); figure.append(img);
      if (image.caption) figure.append(create('figcaption', '', image.caption));
      gallery.append(figure);
    }
    if (gallery.children.length) content.append(gallery);
    const sources = create('div', 'detail-sources');
    const seen = new Set();
    for (const source of [
      ...(record.sources || []),
      ...(record.linkedinUrl ? [{label: 'Original LinkedIn announcement', url: record.linkedinUrl}] : []),
      ...(record.officialUrl ? [{label: 'Official event / result record', url: record.officialUrl}] : []),
      ...(record.competitionUrl ? [{label: 'Competition website', url: record.competitionUrl}] : []),
      ...(record.writeupUrl ? [{label: 'Team write-up / repository', url: record.writeupUrl}] : [])
    ]) {
      const link = external(source.label, source.url);
      if (link && !seen.has(link.href)) { seen.add(link.href); sources.append(link); }
    }
    if (sources.children.length) content.append(sources);
    if (!reduced.matches && content.animate) animation = content.animate(
      [{opacity: 0, transform: 'translateX(16px)'}, {opacity: 1, transform: 'translateX(0)'}],
      {duration: 360, easing: 'cubic-bezier(.22,.7,.2,1)'}
    );
    status.textContent = record.eventName || record.title;
  };
  const hasVerifiedDetail = record => record.resultVerified === true &&
    ['qualified', 'finalist', 'ranked', 'winner'].includes(record.resultStatus) &&
    Boolean(record.ranking || record.recognition) && Boolean(safeUrl(record.officialUrl));
  const renderCtfList = () => {
    animation?.cancel();
    content.replaceChildren();
    content.append(create('p', '', 'Flags chased. Lessons brought home. Explore the verified results below.'));
    const list = create('ul', 'ctf-list');
    for (const record of ctfRecords) {
      const row = create('li');
      const text = create('div');
      text.append(create('h3', '', record.eventName));
      const state = record.resultVerified ? ({qualified: 'Qualified', finalist: 'Finalist', ranked: 'Ranked', winner: 'Winner'}[record.resultStatus] || 'Participated') : record.verification;
      text.append(create('p', '', [state, record.ranking].filter(Boolean).join(' · ')));
      text.append(create('p', '', record.description));
      row.append(text);
      if (hasVerifiedDetail(record)) {
        const arrow = create('button', 'ctf-arrow'); arrow.type = 'button';
        arrow.dataset.achievementId = record.id;
        arrow.setAttribute('aria-label', 'View details for ' + record.eventName);
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', 'M4 12h16m-6-6 6 6-6 6'); path.setAttribute('fill', 'none');
        path.setAttribute('stroke', 'currentColor'); path.setAttribute('stroke-width', '1.5');
        svg.append(path); arrow.append(svg); row.append(arrow);
        arrow.addEventListener('click', event => {
          listScroll = panel.scrollTop;
          render(record);
          const back = create('button', 'ctf-back', '← All CTF competitions'); back.type = 'button';
          back.addEventListener('click', () => {
            renderCtfList(); panel.scrollTop = listScroll;
            [...content.querySelectorAll('.ctf-arrow')].find(button => button.dataset.achievementId === record.id)?.focus({preventScroll: true});
          });
          content.prepend(back);
          if (event.detail === 0) back.focus({preventScroll: true});
        });
      } else {
        // Keep reported records and their evidence visible without verified-result arrows.
        const source = record.sources?.[0];
        const link = source && external('Read the public team report', source.url);
        if (link) {const links = create('div', 'detail-sources'); links.append(link); text.append(links);}
      }
      list.append(row);
    }
    content.append(list);
    if (!reduced.matches && content.animate) animation = content.animate(
      [{opacity: 0, transform: 'translateX(16px)'}, {opacity: 1, transform: 'translateX(0)'}],
      {duration: 360, easing: 'cubic-bezier(.22,.7,.2,1)'}
    );
    status.textContent = 'CTF competition list. Verified results have detail arrows.';
  };
  buttons.forEach(button => {
    const card = button.closest('.achievement-selector');
    const group = data.groups[card.dataset.tab];
    const records = data.achievements.filter(record => record.category === card.dataset.tab);
    if (!group || !records.length) return;
    button.hidden = false;
    button.setAttribute('aria-label', 'Explore ' + group.title);
    button.addEventListener('click', event => {
      selectedButton = button;
      buttons.forEach(other => {
        other.setAttribute('aria-expanded', String(other === button));
        other.closest('.achievement-selector').classList.toggle('is-selected', other === button);
      });
      heading.textContent = group.title; label.textContent = group.label;
      choice.replaceChildren(...records.map(record => {
        const option = create('option', '', record.eventName || record.title); option.value = record.id; return option;
      }));
      panel.hidden = false; panel.inert = false; spread.classList.add('has-selection');
      updatePosition();
      const isCtf = card.dataset.tab === 'ctf';
      label.hidden = isCtf; choice.hidden = isCtf;
      if (isCtf) {ctfRecords = records; renderCtfList();} else render(records[0]);
      if (event.detail === 0) heading.focus({preventScroll: true});
    });
  });
  choice.addEventListener('change', () => render(data.achievements.find(record => record.id === choice.value)));
  const reset = () => {
    animation?.cancel();
    // Move focus out before making the panel inert.
    selectedButton?.focus({preventScroll: true});
    panel.hidden = true; panel.inert = true; spread.classList.remove('has-selection');
    buttons.forEach(button => {button.setAttribute('aria-expanded', 'false'); button.closest('.achievement-selector').classList.remove('is-selected');});
    status.textContent = 'Achievement details closed.';
  };
  close.addEventListener('click', reset);
  panel.addEventListener('keydown', event => {if (event.key === 'Escape') {event.preventDefault(); reset();}});
  addEventListener('resize', updatePosition);
  addEventListener('load', updatePosition);
  document.fonts?.ready.then(updatePosition);
  updatePosition();
})();
