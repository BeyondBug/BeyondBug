/* Static editorial data -> safe native DOM. Shared flip controls initialize afterwards. */
(() => {
  const data = window.BeyondBugShowcase;
  if (!data) return;
  const create = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text && (typeof text !== 'string' || data.isFilled(text))) node.textContent = text;
    return node;
  };
  const safeUrl = value => {
    if (!data.isFilled(value)) return '';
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
  const filled = data.isFilled;
  const portrait = source => {
    const frame = create('div', 'portrait');
    if (filled(source) && /^(Canopy|Understory|Floor|bb)\/[a-zA-Z0-9_./-]+\.(webp|png|avif)$/.test(source) && !source.includes('..')) {
      const image = create('img'); image.src = source; image.alt = ''; image.width = 122; image.height = 122;
      image.setAttribute('loading', 'lazy'); image.setAttribute('decoding', 'async'); frame.append(image);
    }
    return frame;
  };
  const projectGrid = document.querySelector('[data-projects]');
  Object.entries(data.projects).filter(([, project]) => [project.name, project.problem, project.summary].every(filled)).forEach(([id, project], index) => {
    const card = create('div', 'tab project-card'); card.dataset.tab = id;
    const flip = create('div', 'member-flip'), front = create('div', 'member-front'), back = create('div', 'member-back project-back');
    back.id = 'project-' + id; back.inert = true; back.setAttribute('aria-hidden', 'true');
    const body = create('div', 'body'); body.append(create('div', 't', project.name));
    const tags = (project.technologies || []).filter(filled); if (tags.length) body.append(create('div', 'lat', tags.join(' · ')));
    body.append(create('div', 'd', project.problem), create('div', 'd', project.summary));
    const open = create('button', 'member-open'); open.type = 'button'; open.hidden = true;
    open.setAttribute('aria-controls', back.id); open.setAttribute('aria-expanded', 'false'); open.setAttribute('aria-label', 'Explore ' + project.name);
    front.append(portrait(project.image), body, create('div', 'num', String(index + 1).padStart(2, '0')), open);
    flip.append(front, back); card.append(flip); projectGrid?.append(card);
  });

  const contributions = document.querySelector('[data-contributions]');
  (data.contributions || []).filter(item => filled(item.title) && filled(item.description)).forEach(item => {
    const card = create('div', 'tab'); const body = create('div', 'body');
    body.append(create('h3', 't', item.title), create('p', 'd', item.description)); card.append(body); contributions?.append(card);
  });
  Object.entries(data.members || {}).forEach(([id, member]) => {
    const back = document.querySelector(`#swarm [data-tab="${id}"] .member-back`); if (!back) return;
    const results = (member.achievements || []).map(id => data.memberResults?.[id]).filter(item => item && filled(item.title) && safeUrl(item.proofUrl)).slice(0, 3);
    const frontBody = document.querySelector(`#swarm [data-tab="${id}"] .member-front .body`);
    if (results.length && frontBody) {
      const section=create('section','member-results');section.setAttribute('aria-label','Selected achievements');
      const list=create('ul');results.forEach(item=>{const li=create('li');li.append(create('span','result-label',item.label),create('span','result-title',item.title));if(item.verification==='team-reported')li.append(create('span','result-note','Team-reported'));list.append(li);});section.append(list);frontBody.append(section);
    }
    const highlights = results.length ? [] : (member.highlights || []).filter(item => filled(item.label)).slice(0, 3);
    if (highlights.length) {
      const section = create('section', 'member-highlights'); section.append(create('h3', 't', 'Highlights'));
      const list = create('ul'); highlights.forEach(item => {const li = create('li'); const link = item.url && external(item.label, item.url); li.append(link || document.createTextNode(item.label)); list.append(li);});
      section.append(list); back.append(section);
    }
    if (results.length) {
      const section=create('section','member-highlights');section.append(create('h3','t','Selected achievements'));
      const list=create('ul');results.forEach(item=>{const li=create('li');li.append(external(item.title,item.proofUrl),create('span','result-note',`${item.label} · ${item.date} · ${item.verification==='team-reported'?'Public LinkedIn report':'Scoreboard and named team report'}`));list.append(li);});section.append(list);back.append(section);
    }
  });

  const eventCards = [];
  const galleryFor = images => {
    const gallery = create('div', 'detail-gallery');
    (images || []).filter(image => image.authorized && filled(image.alt) && /^bb\/photos\/[\w-]+\.(webp|avif|png|jpe?g)$/.test(image.src) && Number.isFinite(image.width) && Number.isFinite(image.height) && image.width > 0 && image.height > 0).forEach(image => {
      const figure = create('figure'); const img = create('img'); img.src = image.src; img.alt = image.alt; img.width = image.width; img.height = image.height;
      img.setAttribute('loading', 'lazy'); img.setAttribute('decoding', 'async'); figure.append(img);
      if (filled(image.caption)) figure.append(create('figcaption', '', image.caption)); gallery.append(figure);
    });
    return gallery;
  };
  const eventGrid = document.querySelector('[data-events]');
  (data.events || []).filter(event => filled(event.id) && filled(event.title) && filled(event.dateLabel)).forEach(event => {
    const card = create('article', 'tab event-card'); card.id = 'event-' + event.id;
    const body = create('div', 'body'); body.append(create('h3', 't', event.title), create('p', 'lat', event.dateLabel));
    const status = create('p', 'event-status'); status.setAttribute('aria-live', 'polite');
    const countdown = create('p', 'event-countdown'); countdown.hidden = true; countdown.setAttribute('aria-live', 'off');
    body.append(status, countdown);
    if (filled(event.tagline || event.summary)) body.append(create('p', 'd', event.tagline || event.summary));
    if (event.id === 'swarm-2027') {
      body.append(create('p', 'd', `${event.mode} · ${event.venue}`), create('p', 'd', `Hosted by ${event.host}, in association with the ${event.association}.`));
      body.append(create('p', 'd', `${event.teamSize} · ${event.eligibility}`));
      const domains = create('ul', 'event-topics'); (event.domains || []).filter(filled).forEach(topic => domains.append(create('li', '', topic))); body.append(domains);
      if (filled(event.perks)) body.append(create('p', 'event-perks', event.perks));
      const partners = create('dl', 'detail-facts');
      for (const [label, value] of [['Sponsors',event.sponsors?.filter(filled).join(' · ')],['Technical partners',event.technicalPartners?.filter(filled).join(' · ')],['T-shirt partner',event.tshirtPartner]]) {
        if (filled(value)) partners.append(create('dt', '', label),create('dd', '', value));
      }
      body.append(partners); if (filled(event.portalSummary)) body.append(create('p', 'd', event.portalSummary));
    } else {
      if (filled(event.organizer)) body.append(create('p', 'd', 'By ' + event.organizer + '.'));
      const topics = create('ul', 'event-topics'); (event.topics || []).filter(filled).forEach(topic => topics.append(create('li', '', topic))); body.append(topics);
      if (Number.isInteger(event.participantCount) && event.participantCount >= 0) body.append(create('p', 'd', `${event.participantCount} participants`));
    }
    const photos = galleryFor(event.images); if (photos.children.length) body.append(photos);
    const actions = create('div', 'event-actions'); body.append(actions);
    const recap = create('div', 'event-recap'); recap.hidden = true; body.append(recap);
    card.append(body); if(event.id==='swarm-2027'){card.dataset.featured='true';eventGrid?.prepend(card);}else eventGrid?.append(card);
    eventCards.push({event,status,countdown,actions,recap});
  });
  const timeline = document.querySelector('[data-timeline]');
  const renderTimeline = now => {
    if (!timeline) return; timeline.replaceChildren();
    (data.timeline || []).filter(item => filled(item.title) && filled(item.date) && filled(item.description) && safeUrl(item.proofUrl)).forEach(item => {
      const event = data.events.find(event => event.id === item.eventId);
      const label = event && data.eventState(event,now).key !== 'conducted' ? 'Organising' : item.label;
      if (!['Won','Finalist','Organised','Built','Participated','Organising'].includes(label)) return;
      const li = create('li','tab');li.append(create('span','lat',`${item.dateLabel || item.date} · ${label}`),create('h3','t',item.title),create('p','d',item.description));
      li.append(external('View proof ↗', item.proofUrl)); timeline.append(li);
    });
  };
  let clockTimer;
  let lastTimelineStates = '';
  const refreshClock = () => {
    clearTimeout(clockTimer);
    const now = Date.now(); let next = Infinity;
    const stateKeys = [];
    eventCards.forEach(({event,status,countdown,actions,recap}) => {
      const state = data.eventState(event,now);stateKeys.push(state.key);
      if (status.textContent !== state.label) status.textContent = state.label;
      countdown.hidden = !state.countdown;
      if (state.countdown) {
        const minutes = Math.max(0, Math.ceil(state.remaining/60000));
        countdown.textContent = `Closes in ${Math.floor(minutes/1440)}d ${Math.floor(minutes%1440/60)}h ${minutes%60}m · India time`;
      } else countdown.textContent = '';
      if (actions.dataset.state !== state.key) {
        actions.replaceChildren(); actions.dataset.state = state.key;
        if (state.register && safeUrl(event.registrationUrl)) {const link = external('Register for SWARM ↗',event.registrationUrl);link.className = 'join';actions.append(link);}
        if (filled(event.proofUrl) && event.id !== 'swarm-2027') {const link=external('Event announcement ↗',event.proofUrl);if(link)actions.append(link);}
        recap.replaceChildren();recap.hidden = true;
        if (state.key === 'conducted' && event.recap?.verified === true && safeUrl(event.recap.proofUrl)) {
          recap.hidden = false;
          for (const [field,label] of [['teams','teams'],['participants','participants']]) if (Number.isInteger(event.recap[field]) && event.recap[field]>=0) recap.append(create('p','d',`${event.recap[field]} ${label}`));
          if (filled(event.recap.summary)) recap.append(create('p','d',event.recap.summary));
          const photos=galleryFor(event.recap.images);if(photos.children.length)recap.append(photos);recap.append(external('Read the event recap ↗',event.recap.proofUrl));
        }
      }
      for (const boundary of [event.registrationClosesAt,event.startsAt,event.endsAt]) {const date=Date.parse(boundary);if(date>now)next=Math.min(next,date-now+5);}
    });
    const key=stateKeys.join('|');if(key!==lastTimelineStates){renderTimeline(now);lastTimelineStates=key;}
    if (!document.hidden && Number.isFinite(next)) clockTimer=setTimeout(refreshClock,Math.max(25,Math.min(60000,next)));
  };
  document.addEventListener('visibilitychange',refreshClock);addEventListener('pageshow',refreshClock);addEventListener('pagehide',()=>clearTimeout(clockTimer));
  refreshClock();

  // Hash navigation accounts for the already-pinned forest chapters. No wheel interception.
  const navigateTo = (hash, remember) => {
    let id;try{id=decodeURIComponent(hash.slice(1));}catch{return;}
    const target=document.getElementById(id);if(!target)return false;
    const chapter=target.closest('.stage');
    let top=target.getBoundingClientRect().top+scrollY;
    const records=target.closest('.foundation-records');
    if(chapter && !records){const journey=chapter.querySelector('.foundation-journey') || chapter;const progress=id==='swarm'?.15:chapter.id==='foundations'?0:.97;top=journey.getBoundingClientRect().top+scrollY+(journey.offsetHeight-innerHeight)*progress;}
    window.scrollTo({top,behavior:'instant'});
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if(chapter){const spread=target.closest('.spread');if(spread)spread.scrollTop+=target.getBoundingClientRect().top-spread.getBoundingClientRect().top-16;}
      if(!target.hasAttribute('tabindex'))target.tabIndex=-1;target.focus({preventScroll:true});
    }));
    if(remember)history.pushState(null,'',hash);return true;
  };
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#"]');if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    if(navigateTo(link.getAttribute('href'),true))event.preventDefault();
  });
  addEventListener('popstate',()=>{if(location.hash)navigateTo(location.hash,false);});
  addEventListener('load',()=>{if(location.hash)navigateTo(location.hash,false);});
  const additions=[...document.querySelectorAll('[data-chapter-content]')];
  window.BeyondBugContentVisibility=()=>additions.forEach(node=>{
    const chapter=node.closest('.stage');if(!chapter)return;
    const box=chapter.getBoundingClientRect(),range=Math.max(1,chapter.offsetHeight-innerHeight);
    const progress=-box.top/range,ready=progress>=(chapter.id==='swarm'?.78:.94)&&box.bottom>0;
    node.inert=!ready;node.setAttribute('aria-hidden',String(!ready));
  });
  window.BeyondBugContentVisibility();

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
    if (filled(project.attribution)) back.append(create('p', 'project-attribution', project.attribution));
    const links = create('div', 'member-socials project-links');
    const repository = external('GitHub repository', project.repository);
    if (repository) {
      if (githubIcon) repository.prepend(githubIcon.cloneNode(true));
      links.append(repository);
    }
    if (project.website) {const website=external('Project website',project.website);if(website)links.append(website);}
    if (project.demoVerified === true && project.demo) { const demo = external('Live demo', project.demo); if (demo) links.append(demo); }
    const close = create('button', 'member-close', '↩'); close.type = 'button';
    close.setAttribute('aria-label', 'Return to ' + project.name);
    back.append(links, close);
    card.querySelector('.member-open').setAttribute('aria-label', 'Explore ' + project.name);
  });

  const stage = document.querySelector('#foundations');
  const spread = stage?.querySelector('.foundation-records') || stage?.querySelector('.spread');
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
