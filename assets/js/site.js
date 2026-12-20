(() => {
  'use strict';
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const root = document.documentElement;
  const theme = one('#theme-switch');
  const syncTheme = () => {
    const target = root.dataset.theme === 'dark' ? 'light' : 'dark';
    theme.setAttribute('aria-label', 'Switch to ' + target + ' theme');
  };
  syncTheme();
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('xf-theme', root.dataset.theme); } catch (_) {}
    syncTheme();
  });

  const menu = one('#menu-switch');
  const nav = one('#navigation');
  const more = one('.more');
  const toggleMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    if (!open) more.open = false;
  };
  menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!more.contains(event.target)) more.open = false;
    if (event.target.closest('a') || !event.target.closest('.masthead')) toggleMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (more.open) {
      more.open = false;
      one('.more summary').focus();
    } else if (nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!more.contains(event.target)) more.open = false;
    if (!event.target.closest('.masthead')) toggleMenu(false);
  });

  // Recognize bookmarks from the previous site.
  const oldSections = {
    'about-me': 'about', profession: 'experience', industry: 'experience', services: 'service', award: 'awards'
  };
  function restoreAnchor() {
    const target = oldSections[location.hash.slice(1)];
    if (typeof target === 'string') location.replace('#' + target);
  }
  window.addEventListener('hashchange', restoreAnchor);
  restoreAnchor();

  // Preserve the clicked link when two sections share a row.
  const links = all('#navigation a');
  const sections = links.map(link => one(link.hash));
  function updateNavigation() {
    const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 3;
    const activeLine = one('.masthead').offsetHeight + 108;
    const target = sections.find(s => '#' + s.id === location.hash);
    const visibleTarget = target && target.getBoundingClientRect().top < innerHeight &&
      target.getBoundingClientRect().bottom > one('.masthead').offsetHeight;
    let current = sections[0];
    for (const section of sections) {
      const top = section.getBoundingClientRect().top;
      if (top <= activeLine && top > current.getBoundingClientRect().top) current = section;
    }
    if (atEnd) current = visibleTarget ? target : one('#contact');
    else if (visibleTarget && Math.abs(target.getBoundingClientRect().top - current.getBoundingClientRect().top) < 5) current = target;
    for (const link of links) {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  for (const event of ['scroll', 'resize', 'hashchange', 'load']) {
    window.addEventListener(event, updateNavigation, {passive:true});
  }

  const toggleNews = one('#news-switch');
  toggleNews?.addEventListener('click', () => {
    const open = one('#news-list').classList.toggle('expanded');
    toggleNews.setAttribute('aria-expanded', open);
    toggleNews.querySelector('span').textContent = open ? 'Show less' : 'View all';
    updateNavigation();
  });

  function bindChoices(selector, select) {
    const choices = all(selector);
    function activate(button) {
      for (const choice of choices) choice.setAttribute('aria-pressed', choice === button);
      select(button.dataset);
    }
    choices.forEach(choice => choice.addEventListener('click', () => activate(choice)));
    activate(choices.find(choice => choice.getAttribute('aria-pressed') === 'true'));
  }
  bindChoices('[data-filter]', ({filter}) => {
    const papers = all('#papers li');
    for (const paper of papers) {
      const show = filter === 'All' || filter === paper.dataset.type ||
          (filter === 'Selected' && paper.dataset.selected === 'true');
      paper.hidden = !show;
    }
    for (const group of all('#papers .paper-group')) {
      group.hidden = !group.querySelector('li:not([hidden])');
      group.querySelector('.paper-group-title').classList.toggle('sr-only', filter !== 'All');
    }
    const count = papers.filter(p => !p.hidden).length;
    one('#filter-result').textContent = count + (count === 1 ? ' publication' : ' publications');
  });

  const viewer = one('#viewer');
  if (viewer.showModal) {
    for (const figure of all('.figure')) {
      figure.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        const source = figure.querySelector('img');
        one('#viewer img').src = source.src;
        one('#viewer img').alt = source.alt;
        one('#caption').textContent = figure.closest('li').querySelector('.paper-info h4').textContent;
        viewer.showModal();
      });
    }
    one('#dismiss').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
  }

  for (const button of all('button[data-email]')) {
    const container = button.parentElement;
    const status = container.querySelector('.copy-result');
    let timer;

    button.addEventListener('click', async () => {
      if (button.getAttribute('aria-busy') === 'true') return;
      button.setAttribute('aria-busy', 'true');
      clearTimeout(timer);
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(button.dataset.email);
        status.textContent = 'Email copied!';
      } catch (_) {
        // Keep the address available when clipboard access is blocked.
        const selection = window.getSelection();
        selection.selectAllChildren(container.querySelector('.email-value'));
        status.textContent = 'Copy manually';
      } finally {
        button.removeAttribute('aria-busy');
        timer = setTimeout(() => { status.textContent = ''; }, 2500);
      }
    });
  }
})();
