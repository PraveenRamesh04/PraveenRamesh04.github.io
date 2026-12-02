/* ═══════════════════════════════════════════════════════
   Pro — GitHub-inspired dark theme (Primer-like colours)
   Top bar + tabs → profile sidebar (left) → README → Python & backend →
   Pinned repos → Client work → Experience → Skills → Playground → Contact
   The sidebar sits in column 1 of #site-root's grid; every other section in column 2.
   All text goes in with textContent; only the fixed icon SVGs below use innerHTML.
   ═══════════════════════════════════════════════════════ */

const create = (tag, cls, attrs = {}) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
};

const text = (tag, cls, value, attrs) => {
  const el = create(tag, cls, attrs);
  el.textContent = value || '';
  return el;
};

// Fixed 16px line icons drawn for this site (not GitHub's Octicons).
const ICONS = {
  book: '<path d="M3 2.5h7.5a2 2 0 0 1 2 2V14H5a2 2 0 0 1-2-2z"/><path d="M3 12a2 2 0 0 1 2-2h7.5"/>',
  repo: '<path d="M3.5 2.5h9v10h-9z"/><path d="M5.5 12.5v2l1.25-.9 1.25.9v-2"/><path d="M5.5 2.5v8"/>',
  python: '<path d="M8 1.75c-3 0-3 1.25-3 2.25v1.5h3v.75H3.5C2.25 6.25 1.75 7.5 1.75 9s.5 2.75 1.75 2.75H5V10c0-1 .75-1.75 1.75-1.75h2.5C10.25 8.25 11 7.5 11 6.5V4c0-1-.5-2.25-3-2.25z"/><path d="M8 14.25c3 0 3-1.25 3-2.25v-1.5H8v-.75h4.5c1.25 0 1.75-1.25 1.75-2.75s-.5-2.75-1.75-2.75H11"/>',
  briefcase: '<rect x="1.75" y="4.5" width="12.5" height="9" rx="1.5"/><path d="M5.5 4.5V3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.5M1.75 8.5h12.5"/>',
  history: '<circle cx="8" cy="8" r="6.25"/><path d="M8 4.5V8l2.5 1.5"/>',
  play: '<circle cx="8" cy="8" r="6.25"/><path d="M6.75 5.5v5l4-2.5z"/>',
  mail: '<rect x="1.75" y="3.25" width="12.5" height="9.5" rx="1.5"/><path d="m2.25 4 5.75 4.5L13.75 4"/>',
  pin: '<path d="M8 14.5s4.75-4.25 4.75-7.75a4.75 4.75 0 0 0-9.5 0C3.25 10.25 8 14.5 8 14.5z"/><circle cx="8" cy="6.75" r="1.6"/>',
  link: '<path d="M6.75 9.25a2.5 2.5 0 0 0 3.5 0l2.5-2.5a2.5 2.5 0 0 0-3.5-3.5l-.75.75"/><path d="M9.25 6.75a2.5 2.5 0 0 0-3.5 0l-2.5 2.5a2.5 2.5 0 0 0 3.5 3.5l.75-.75"/>',
  download: '<path d="M8 2v8.25M4.75 7 8 10.25 11.25 7M2.5 12.25v1.5h11v-1.5"/>',
  people: '<circle cx="6" cy="5.5" r="2.25"/><path d="M1.75 13.5a4.25 4.25 0 0 1 8.5 0"/><path d="M10.5 3.5a2.25 2.25 0 0 1 0 4.25M12 9.5a4.25 4.25 0 0 1 2.25 4"/>',
  game: '<rect x="1.5" y="4.5" width="13" height="7.5" rx="3.75"/><path d="M4.75 8.25h2.5M6 7v2.5"/><circle cx="10.5" cy="7.5" r=".6"/><circle cx="11.75" cy="9" r=".6"/>',
  tools: '<path d="M10.5 1.75a3 3 0 0 0-2.8 4.05L2.25 11.25a1.25 1.25 0 0 0 1.75 1.75l5.45-5.45A3 3 0 0 0 13.5 4.75l-1.75 1.75-1.5-.25-.25-1.5 1.75-1.75a3 3 0 0 0-1.25-1.25z"/>',
  terminal: '<rect x="1.75" y="2.75" width="12.5" height="10.5" rx="1.5"/><path d="m4.5 6 2 2-2 2M8 10.5h3.5"/>',
  check: '<circle cx="8" cy="8" r="6.25"/><path d="m5.25 8.25 1.75 1.75 3.75-4"/>'
};

const icon = (name, cls = 'gh-icon') => {
  const span = create('span', cls, { 'aria-hidden': 'true' });
  span.innerHTML = `<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`;
  return span;
};

// GitHub linguist colours for the languages used here.
const LANG_COLORS = {
  Python: '#3572A5',
  Dart: '#00B4AB',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  'C#': '#178600'
};

const langDot = (language) => {
  const wrap = create('span', 'gh-lang');
  const dot = create('span', 'gh-lang-dot', { 'aria-hidden': 'true' });
  dot.style.background = LANG_COLORS[language] || '#8b949e';
  wrap.appendChild(dot);
  wrap.appendChild(text('span', '', language));
  return wrap;
};

const externalLink = (href, label, cls) => text('a', cls, label, { href, target: '_blank', rel: 'noopener' });

// `code` spans in data strings become <code>; everything else stays plain text.
const inline = (tag, cls, value) => {
  const el = create(tag, cls);
  String(value || '').split('`').forEach((part, i) => {
    if (!part) return;
    el.appendChild(i % 2 ? text('code', '', part) : document.createTextNode(part));
  });
  return el;
};

// A Primer-style box: header strip (icon + label + optional action) and a body.
const box = (iconName, label, cls = '') => {
  const el = create('div', `gh-box ${cls}`.trim());
  const head = create('div', 'gh-box-head');
  head.appendChild(icon(iconName));
  head.appendChild(text('span', 'gh-box-title', label));
  el.appendChild(head);
  const body = create('div', 'gh-box-body');
  el.appendChild(body);
  return { el, head, body };
};

// Section in the main column, headed like GitHub's "Pinned" label.
const section = (id, heading, iconName) => {
  const el = create('section', `gh-section gh-sec-${id}`, { id, 'aria-labelledby': `${id}-heading` });
  const head = create('div', 'gh-section-head');
  const h2 = create('h2', 'gh-h2', { id: `${id}-heading` });
  if (iconName) h2.appendChild(icon(iconName));
  h2.appendChild(document.createTextNode(heading));
  head.appendChild(h2);
  el.appendChild(head);
  return el;
};

const pinnedRepos = (data) => {
  // like GitHub: show the repos listed in data.pinned (up to 6), else every repo with a GitHub link
  const order = data.pinned || [];
  const repos = (data.projects || []).filter((p) => p.links && p.links.github && (!order.length || order.includes(p.repo)));
  const rank = (p) => (order.indexOf(p.repo) === -1 ? order.length : order.indexOf(p.repo));
  return repos.slice().sort((a, b) => rank(a) - rank(b));
};

// Renderer calls these in order, passing the full data object to each.
export const sectionOrder = [
  'renderNav',
  'renderSidebar',
  'renderReadme',
  'renderPython',
  'renderPinned',
  'renderCaseStudies',
  'renderExperience',
  'renderSkills',
  'renderPlayground',
  'renderContact'
];

/* ── Top bar + tabs ── */
export function renderNav(data) {
  const hero = data.hero || {};
  const header = create('header', 'gh-header');

  const top = create('div', 'gh-top');
  const brand = create('a', 'gh-brand', { href: '#top' });
  if (hero.avatar) brand.appendChild(create('img', 'gh-brand-avatar', { src: hero.avatar, alt: '', width: '32', height: '32' }));
  else brand.appendChild(text('span', 'gh-brand-mark', 'PR', { 'aria-hidden': 'true' }));
  brand.appendChild(text('span', 'gh-brand-name', hero.login || hero.name));
  top.appendChild(brand);

  const right = create('div', 'gh-top-actions');
  const links = data.links || {};
  if (links.github) right.appendChild(externalLink(links.github, 'GitHub', 'gh-top-link'));
  if (links.linkedin) right.appendChild(externalLink(links.linkedin, 'LinkedIn', 'gh-top-link'));
  if (links.resume) {
    const cv = create('a', 'gh-btn gh-btn-primary gh-btn-sm', { href: links.resume, download: '' });
    cv.appendChild(icon('download'));
    cv.appendChild(document.createTextNode('Résumé'));
    right.appendChild(cv);
  }
  top.appendChild(right);
  header.appendChild(top);

  const repoCount = pinnedRepos(data).length;
  const tabs = create('nav', 'gh-tabs', { 'aria-label': 'Sections' });
  const list = create('ul', 'gh-tab-list');
  [
    ['Overview', '#top', 'book'],
    ['Python', '#python', 'python'],
    ['Repositories', '#code', 'repo', repoCount],
    ['Client work', '#work', 'briefcase'],
    ['Experience', '#experience', 'history'],
    ['Playground', '#play', 'game'],
    ['Contact', '#contact', 'mail']
  ].forEach(([label, href, iconName, count], i) => {
    const li = create('li');
    const a = create('a', i === 0 ? 'gh-tab is-selected' : 'gh-tab', { href });
    if (i === 0) a.setAttribute('aria-current', 'page');
    a.appendChild(icon(iconName));
    a.appendChild(text('span', '', label));
    if (count) a.appendChild(text('span', 'gh-counter', String(count)));
    li.appendChild(a);
    list.appendChild(li);
  });
  tabs.appendChild(list);
  const select = (a) => {
    tabs.querySelectorAll('.gh-tab').forEach((t) => {
      t.classList.toggle('is-selected', t === a);
      if (t === a) t.setAttribute('aria-current', 'true');
      else t.removeAttribute('aria-current');
    });
  };
  tabs.addEventListener('click', (e) => {
    const a = e.target.closest('a.gh-tab');
    if (a) select(a);
  });
  header.appendChild(tabs);

  // as the page scrolls, select the tab of the last section whose top has passed the tab bar
  setTimeout(() => {
    const links = [...tabs.querySelectorAll('.gh-tab')];
    const targets = links.map((a) => [a, document.getElementById(a.getAttribute('href').slice(1))]).filter(([, t]) => t);
    let queued = false;
    const update = () => {
      queued = false;
      const line = tabs.getBoundingClientRect().bottom + 24;
      let current = targets[0];
      targets.forEach((pair) => {
        if (pair[1].getBoundingClientRect().top <= line) current = pair;
      });
      // at the very bottom the last short sections never reach the line
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = targets[targets.length - 1];
      if (current) select(current[0]);
    };
    window.addEventListener('scroll', () => {
      if (!queued) { queued = true; setTimeout(update, 60); }
    }, { passive: true });
    update();
  }, 0);
  return header;
}

/* ── Profile sidebar ── */
export function renderSidebar(data) {
  const hero = data.hero || {};
  const contact = data.contact || {};
  const links = data.links || {};
  const el = create('aside', 'gh-sidebar', { 'aria-label': 'Profile' });

  if (hero.avatar) {
    el.appendChild(create('img', 'gh-avatar', { src: hero.avatar, alt: `${hero.name}, portrait`, width: '296', height: '296' }));
  }
  const names = create('h1', 'gh-names');
  names.appendChild(text('span', 'gh-name', hero.name));
  if (hero.login) names.appendChild(text('span', 'gh-login', hero.login));
  el.appendChild(names);
  if (hero.bio) el.appendChild(text('p', 'gh-bio', hero.bio));

  if (links.resume) {
    const cv = create('a', 'gh-btn gh-btn-block', { href: links.resume, download: '' });
    cv.appendChild(icon('download'));
    cv.appendChild(document.createTextNode('Download résumé (PDF)'));
    el.appendChild(cv);
  }

  const meta = create('ul', 'gh-vcard');
  const row = (iconName, node) => {
    const li = create('li');
    li.appendChild(icon(iconName));
    li.appendChild(node);
    meta.appendChild(li);
  };
  if (contact.location) row('pin', text('span', '', `${contact.location} · open to remote`));
  if (contact.email) row('mail', text('a', '', contact.email, { href: `mailto:${contact.email}` }));
  row('link', text('a', '', 'praveenramesh.work', { href: 'https://praveenramesh.work/' }));
  if (links.linkedin) row('people', externalLink(links.linkedin, 'LinkedIn', ''));
  if (links.itch) row('game', externalLink(links.itch, 'praveenramesh.itch.io', ''));
  el.appendChild(meta);

  // highlights, like the achievements block
  if ((data.impact || []).length) {
    const block = create('div', 'gh-side-block');
    block.appendChild(text('h2', 'gh-side-h', 'Highlights'));
    const ul = create('ul', 'gh-highlights');
    data.impact.forEach((m) => {
      const li = create('li', '', { title: `${m.value} ${m.label}` });
      li.appendChild(text('strong', '', m.value));
      li.appendChild(text('span', '', m.label.split(' — ')[0]));
      ul.appendChild(li);
    });
    block.appendChild(ul);
    el.appendChild(block);
  }

  // language bar across the public repos
  const counts = {};
  pinnedRepos(data).forEach((p) => {
    if (p.language) counts[p.language] = (counts[p.language] || 0) + 1;
  });
  const langs = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  if (langs.length) {
    const total = langs.reduce((n, [, c]) => n + c, 0);
    const block = create('div', 'gh-side-block');
    block.appendChild(text('h2', 'gh-side-h', 'Languages in my public repos'));
    const bar = create('div', 'gh-langbar', { role: 'img', 'aria-label': langs.map(([l, c]) => `${l} ${c}`).join(', ') });
    langs.forEach(([l, c]) => {
      const seg = create('span');
      seg.style.background = LANG_COLORS[l] || '#8b949e';
      seg.style.width = `${(c / total) * 100}%`;
      bar.appendChild(seg);
    });
    block.appendChild(bar);
    const legend = create('ul', 'gh-lang-legend');
    langs.forEach(([l, c]) => {
      const li = create('li');
      li.appendChild(langDot(l));
      li.appendChild(text('span', 'gh-muted', String(c)));
      legend.appendChild(li);
    });
    block.appendChild(legend);
    el.appendChild(block);
  }
  return el;
}

/* ── README (overview) ── */
export function renderReadme(data) {
  const hero = data.hero || {};
  const story = data.story || { beats: [] };
  const el = create('section', 'gh-section gh-sec-readme', { id: 'top', 'aria-labelledby': 'readme-heading' });
  const { el: card, head, body } = box('book', '');
  const crumb = head.querySelector('.gh-box-title');
  crumb.appendChild(text('span', 'gh-muted', `${hero.login || 'readme'} / `));
  crumb.appendChild(text('strong', '', 'README.md'));

  body.classList.add('gh-markdown');
  body.appendChild(text('h2', 'gh-md-h1', "Hi, I'm Praveen 👋", { id: 'readme-heading' }));
  body.appendChild(text('p', 'gh-md-lead', hero.headline));
  body.appendChild(text('p', '', hero.tagline));

  const ctas = create('p', 'gh-cta-row');
  const py = create('a', 'gh-btn gh-btn-primary', { href: '#python' });
  py.appendChild(icon('python'));
  py.appendChild(document.createTextNode('Python & backend'));
  ctas.appendChild(py);
  const repos = create('a', 'gh-btn', { href: '#code' });
  repos.appendChild(icon('repo'));
  repos.appendChild(document.createTextNode('Repositories'));
  ctas.appendChild(repos);
  const work = create('a', 'gh-btn', { href: '#work' });
  work.appendChild(icon('briefcase'));
  work.appendChild(document.createTextNode('Client work'));
  ctas.appendChild(work);
  body.appendChild(ctas);

  if (story.beats.length) {
    body.appendChild(text('h3', 'gh-md-h3', story.title));
    const ul = create('ul', 'gh-md-list');
    story.beats.forEach((b) => {
      const li = create('li');
      li.appendChild(text('strong', '', b.period));
      li.appendChild(document.createTextNode(` — ${b.heading}. ${b.text}`));
      ul.appendChild(li);
    });
    body.appendChild(ul);
  }
  el.appendChild(card);
  return el;
}

/* ── Python & backend ── */
export function renderPython(data) {
  const py = data.python;
  const el = section('python', py ? py.title : 'Python & backend', 'python');
  if (!py) return el;
  const { el: card, head, body } = box('terminal', '');
  const crumb = head.querySelector('.gh-box-title');
  crumb.appendChild(text('span', 'gh-muted', 'notes / '));
  crumb.appendChild(text('strong', '', 'python.md'));

  body.classList.add('gh-markdown', 'gh-python');
  const copy = create('div', 'gh-python-copy');
  copy.appendChild(text('p', '', py.intro));
  // group the points under their repo, in first-seen order
  const groups = new Map();
  py.points.forEach((pt) => {
    if (!groups.has(pt.repo)) groups.set(pt.repo, []);
    groups.get(pt.repo).push(pt.text);
  });
  const projects = new Map((data.projects || []).map((p) => [p.repo, p]));
  const repoList = create('div', 'gh-py-repos');
  groups.forEach((points, repo) => {
    const block = create('div', 'gh-py-repo');
    const head = create('h3', 'gh-py-repo-head');
    head.appendChild(icon('repo'));
    head.appendChild(externalLink(`https://github.com/PraveenRamesh04/${repo}`, repo, 'gh-repo-name'));
    const meta = projects.get(repo);
    if (meta && meta.topics && meta.topics.includes('python') && meta.language !== 'Python') {
      head.appendChild(text('span', 'gh-label', `Python tools in a ${meta.language} repo`));
    }
    block.appendChild(head);
    const ul = create('ul', 'gh-checklist');
    points.forEach((t) => {
      const li = create('li');
      li.appendChild(icon('check', 'gh-icon gh-ok'));
      li.appendChild(inline('span', '', t));
      ul.appendChild(li);
    });
    block.appendChild(ul);
    repoList.appendChild(block);
  });
  copy.appendChild(repoList);

  if ((py.apis || []).length) {
    copy.appendChild(text('h3', 'gh-md-h3', 'APIs and backend integration in my app work'));
    const topics = create('ul', 'gh-topics');
    py.apis.forEach((t) => {
      const li = create('li');
      li.appendChild(text('span', 'gh-topic', t));
      topics.appendChild(li);
    });
    copy.appendChild(topics);
  }
  body.appendChild(copy);

  if ((py.terminal || []).length) {
    const term = create('pre', 'gh-term', { 'aria-label': 'Example commands from the Python repos' });
    py.terminal.forEach((line) => {
      const cls = line.startsWith('$') ? 'gh-term-cmd' : line.startsWith('FAIL') ? 'gh-term-fail' : line.startsWith('PASS') ? 'gh-term-pass' : 'gh-term-out';
      term.appendChild(text('span', cls, line));
      term.appendChild(document.createTextNode('\n'));
    });
    body.appendChild(term);
  }
  el.appendChild(card);
  return el;
}

/* ── Pinned repositories ── */
export function renderPinned(data) {
  const el = section('code', 'Pinned repositories', 'repo');
  if (data.links && data.links.github) {
    el.querySelector('.gh-section-head').appendChild(externalLink(data.links.github, 'All repositories ↗', 'gh-link-muted'));
  }
  const grid = create('ul', 'gh-pinned');
  pinnedRepos(data).forEach((p) => {
    const li = create('li', 'gh-pin');
    if (p.banner) {
      const shot = create('a', 'gh-pin-banner', { href: p.links.github, target: '_blank', rel: 'noopener', tabindex: '-1', 'aria-hidden': 'true' });
      shot.appendChild(create('img', '', { src: p.banner, alt: '', loading: 'lazy', width: '1200', height: '675' }));
      li.appendChild(shot);
    }
    const body = create('div', 'gh-pin-body');
    const title = create('h3', 'gh-pin-title');
    title.appendChild(icon('repo'));
    title.appendChild(externalLink(p.links.github, p.repo || p.name, 'gh-repo-name'));
    title.appendChild(text('span', 'gh-label', 'Public'));
    body.appendChild(title);
    body.appendChild(text('p', 'gh-pin-desc', p.description));
    if ((p.topics || []).length) {
      const topics = create('ul', 'gh-topics', { 'aria-label': 'Topics' });
      p.topics.forEach((t) => {
        const tli = create('li');
        tli.appendChild(text('span', 'gh-topic', t));
        topics.appendChild(tli);
      });
      body.appendChild(topics);
    }
    if (p.language) {
      const meta = create('p', 'gh-pin-meta');
      meta.appendChild(langDot(p.language));
      body.appendChild(meta);
    }
    li.appendChild(body);
    grid.appendChild(li);
  });
  el.appendChild(grid);
  return el;
}

/* ── Client work (case studies) ── */
export function renderCaseStudies(data) {
  const el = section('work', 'Client work', 'briefcase');
  el.querySelector('.gh-section-head').appendChild(text('span', 'gh-muted gh-small', 'Production Flutter apps under NDA, shown by what they do'));
  const list = create('ul', 'gh-box gh-rows');
  (data.caseStudies || []).forEach((c) => {
    const li = create('li', 'gh-row gh-case');
    li.appendChild(icon('briefcase', 'gh-icon gh-row-icon'));
    const body = create('div', 'gh-row-body');
    const title = create('h3', 'gh-row-title');
    title.appendChild(text('span', '', c.title));
    title.appendChild(text('span', 'gh-label gh-label-accent', c.domain));
    body.appendChild(title);
    body.appendChild(text('p', 'gh-row-text', c.problem));
    const tech = create('ul', 'gh-topics', { 'aria-label': 'Tech stack' });
    (c.tech || []).forEach((t) => {
      const tli = create('li');
      tli.appendChild(text('span', 'gh-topic', t));
      tech.appendChild(tli);
    });
    body.appendChild(tech);
    const details = create('details', 'gh-details');
    details.appendChild(text('summary', '', 'Read the case study'));
    const dl = create('dl', 'gh-dl');
    [['What it does', c.product], ['My role', c.role], ['Outcome', c.outcome]].forEach(([k, v]) => {
      if (!v) return;
      dl.appendChild(text('dt', '', k));
      dl.appendChild(text('dd', '', v));
    });
    details.appendChild(dl);
    body.appendChild(details);
    li.appendChild(body);
    list.appendChild(li);
  });
  el.appendChild(list);
  return el;
}

/* ── Experience (activity timeline) ── */
export function renderExperience(data) {
  const el = section('experience', 'Experience', 'history');
  if (data.links && data.links.resume) {
    el.querySelector('.gh-section-head').appendChild(text('a', 'gh-link-muted', 'Download résumé ↓', { href: data.links.resume, download: '' }));
  }
  const list = create('ol', 'gh-timeline');
  (data.experience || []).forEach((job) => {
    const li = create('li', 'gh-tl-item');
    li.appendChild(icon('briefcase', 'gh-icon gh-tl-badge'));
    const card = create('div', 'gh-box gh-tl-card');
    const head = create('div', 'gh-tl-head');
    head.appendChild(text('h3', 'gh-tl-title', `${job.role} · ${job.company}`));
    head.appendChild(text('span', 'gh-muted gh-small', job.duration));
    card.appendChild(head);
    const ul = create('ul', 'gh-md-list');
    (job.points || []).forEach((p) => ul.appendChild(text('li', '', p)));
    card.appendChild(ul);
    li.appendChild(card);
    list.appendChild(li);
  });
  el.appendChild(list);
  return el;
}

/* ── Skills ── */
export function renderSkills(data) {
  const el = section('skills', 'Skills', 'tools');
  const grid = create('div', 'gh-box gh-skill-grid');
  (data.skillGroups || []).forEach((g) => {
    const group = create('div', 'gh-skill-group');
    group.appendChild(text('h3', 'gh-skill-h', g.name));
    const ul = create('ul', 'gh-topics');
    g.items.forEach((s) => {
      const li = create('li');
      li.appendChild(text('span', 'gh-topic', s));
      ul.appendChild(li);
    });
    group.appendChild(ul);
    grid.appendChild(group);
  });
  el.appendChild(grid);
  return el;
}

/* ── Playground ── */
export function renderPlayground(data) {
  const el = section('play', 'Playground', 'game');
  el.querySelector('.gh-section-head').appendChild(text('span', 'gh-muted gh-small', 'Arcade classics in vanilla JavaScript, plus Unity games on itch.io'));
  const grid = create('ul', 'gh-play-grid');
  (data.playground || []).forEach((g) => {
    const li = create('li');
    let tile;
    if (g.game) {
      // main.js opens [data-game] tiles in the arcade overlay
      tile = create('button', 'gh-box gh-play', { type: 'button', 'data-game': g.game, 'data-label': g.name });
    } else {
      tile = create('a', 'gh-box gh-play', { href: g.url, target: '_blank', rel: 'noopener' });
    }
    tile.appendChild(icon(g.game ? 'play' : 'game'));
    const copy = create('span', 'gh-play-copy');
    copy.appendChild(text('span', 'gh-play-name', g.name));
    copy.appendChild(text('span', 'gh-muted gh-small', g.url ? `${g.note} ↗` : g.note));
    tile.appendChild(copy);
    li.appendChild(tile);
    grid.appendChild(li);
  });
  el.appendChild(grid);
  return el;
}

/* ── Contact + footer ── */
export function renderContact(data) {
  const contact = data.contact || {};
  const links = data.links || {};
  const el = create('section', 'gh-section gh-contact', { id: 'contact', 'aria-labelledby': 'contact-heading' });
  const { el: card, body } = box('mail', 'Contact');
  body.appendChild(text('h2', 'gh-md-h1', 'Hiring for Flutter or Python? Let’s talk.', { id: 'contact-heading' }));
  if (contact.location) body.appendChild(text('p', 'gh-muted', `${contact.location} · open to remote`));
  const actions = create('p', 'gh-cta-row');
  if (contact.email) {
    const mail = create('a', 'gh-btn gh-btn-primary', { href: `mailto:${contact.email}` });
    mail.appendChild(icon('mail'));
    mail.appendChild(document.createTextNode(contact.email));
    actions.appendChild(mail);
  }
  if (links.resume) {
    const cv = create('a', 'gh-btn', { href: links.resume, download: '' });
    cv.appendChild(icon('download'));
    cv.appendChild(document.createTextNode('Résumé (PDF)'));
    actions.appendChild(cv);
  }
  if (links.linkedin) actions.appendChild(externalLink(links.linkedin, 'LinkedIn', 'gh-btn'));
  if (links.github) actions.appendChild(externalLink(links.github, 'GitHub', 'gh-btn'));
  body.appendChild(actions);
  el.appendChild(card);
  el.appendChild(text('p', 'gh-foot', `© ${new Date().getFullYear()} ${data.hero.name} · Styled after GitHub's dark theme; not affiliated with GitHub.`));
  return el;
}
