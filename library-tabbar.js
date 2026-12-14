/* Megan's Library: the shared app frame.
   Load it in <head> on every Library page:
     <script src="library-tabbar.js" data-theme="paper"></script>
   It adds the bottom tab bar (the four `bar: true` tabs plus a More button that opens a
   menu of every Library page), room for it at the bottom of the page, a frosted strip
   behind the iPhone status bar (so sticky bars can sit just under it instead of padding
   for it), a floating ★ button that opens "What my stars mean" (from RATING_LEGEND
   in reading-data.js, on pages that load it), and a soft fade between pages.
   Themes: night, paper, plum. */
(function () {
  const me = document.currentScript;
  const base = new URL('.', me.src);                 // site root, wherever the page lives
  const theme = me.dataset.theme || 'paper';

  // bar: true = shown in the bottom bar. Every entry is in the More menu.
  // To add a page: add an entry here (and to PAGES in library-sw.js).
  const TABS = [
    { href: 'all-books.html', label: 'Books', bar: true,
      icon: '<path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z"/><path d="M12 6v13.5"/>' },
    { href: 'all-books.html?view=series', label: 'Series', bar: true,
      icon: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>' },
    { href: 'all-books.html?view=favorites', label: 'Favorites', bar: true,
      icon: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>' },
    { href: 'all-books.html?view=owned', label: 'Owned', also: ['shop'], bar: true,   // To Buy lives inside Owned
      icon: '<rect x="4" y="4" width="4" height="15" rx="1"/><rect x="9.5" y="6" width="4" height="13" rx="1"/><path d="M15.2 7.3l3.3-.9 2.9 11.8-3.3.9z"/><path d="M3 21h18"/>' },
    { href: 'quests.html', label: 'Quests',
      icon: '<path d="M9 4.5L4 6.5v13l5-2 6 2 5-2v-13l-5 2z"/><path d="M9 4.5v13M15 6.5v13"/>' },
    { href: 'adaptations.html', label: 'On Screen',
      icon: '<rect x="3.5" y="5.5" width="17" height="11.5" rx="2"/><path d="M8.5 20.5h7M12 17v3.5"/><path d="M10.5 9v5l4-2.5z"/>' },
    { href: '2026-reading-stats.html', label: 'Stats',
      icon: '<path d="M5 20V12M10 20V6M15 20v-9M20 20V9"/>' },
    { href: 'all-books.html?show=club', label: 'Book Club',
      icon: '<path d="M6 9h10v5a5 5 0 0 1-10 0z"/><path d="M16 10.5h1.5a2 2 0 0 1 0 4H16"/><path d="M8.5 3.5c0 1.2 1 1.3 1 2.5M12 3.5c0 1.2 1 1.3 1 2.5"/><path d="M5 21h12"/>' },
    { href: 'library.html', label: 'Bookshelf',
      icon: '<path d="M3.5 20.5h17"/><rect x="5" y="6" width="3.5" height="14.5" rx="0.8"/><rect x="9.5" y="4" width="3.5" height="16.5" rx="0.8"/><path d="M14.5 8.2l3-0.8 3.2 12.4-3 .8z"/>' },
  ];
  const MORE_ICON = '<circle cx="5.5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/>';

  const THEMES = {
    night:     { bg: 'rgba(10,13,24,0.82)',   line: 'rgba(139,144,168,0.18)', fg: '#7d829b', on: '#e2bf83',
                 card: '#12172a', ink: '#e9e7dd', soft: '#8b90a8' },
    paper:     { bg: 'rgba(247,244,239,0.86)', line: '#e4ddd2',               fg: '#8f8778', on: '#b5502f',
                 card: '#ffffff', ink: '#242018', soft: '#6b6455' },
    plum:      { bg: 'rgba(51,25,44,0.86)',    line: 'rgba(217,164,192,0.22)', fg: '#c49ab2', on: '#fdf1f5',
                 card: '#fdf1f5', ink: '#33192c', soft: '#6b3a52' },
  };
  const t = THEMES[theme] || THEMES.paper;

  const css = `
  @view-transition { navigation: auto; }
  :root{ --tabbar-h: 58px; }
  body{ padding-bottom: calc(var(--tabbar-h) + 24px + env(safe-area-inset-bottom)) !important; }
  .lib-tabbar{
    position: fixed; left: 0; right: 0; bottom: 0; z-index: 400;
    display: flex; justify-content: center;
    padding: 0 max(8px, env(safe-area-inset-left)) env(safe-area-inset-bottom) max(8px, env(safe-area-inset-right));
    background: ${t.bg}; border-top: 1px solid ${t.line};
    -webkit-backdrop-filter: saturate(160%) blur(18px); backdrop-filter: saturate(160%) blur(18px);
    font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
    view-transition-name: lib-tabbar;
  }
  .lib-tabbar-inner{ display: flex; width: 100%; max-width: 560px; }
  .lib-statusbar{
    position: fixed; top: 0; left: 0; right: 0; height: env(safe-area-inset-top); z-index: 401;
    background: ${t.bg}; pointer-events: none;
    -webkit-backdrop-filter: saturate(160%) blur(18px); backdrop-filter: saturate(160%) blur(18px);
  }
  .lib-tabbar .lib-tab{
    flex: 1; height: var(--tabbar-h); display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 3px;
    color: ${t.fg}; text-decoration: none; font-size: 10.5px; font-weight: 500; letter-spacing: 0.01em;
    text-transform: none; font-family: inherit; line-height: 1.1; margin: 0; padding: 0;
    -webkit-tap-highlight-color: transparent; transition: color .15s, transform .1s;
  }
  .lib-tab svg{ width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.7;
    stroke-linecap: round; stroke-linejoin: round; }
  .lib-tabbar .lib-tab span{ white-space: nowrap; }
  .lib-tab[aria-current="page"]{ color: ${t.on}; font-weight: 600; }
  .lib-tab[aria-current="page"] svg{ stroke-width: 2.1; }
  .lib-tab:active{ transform: scale(0.92); }
  .lib-tab:focus-visible{ outline: 2px solid ${t.on}; outline-offset: -6px; border-radius: 10px; }
  .lib-tabbar button.lib-tab{ background: none; border: 0; cursor: pointer; }
  /* More menu: a sheet of every Library page */
  .lib-menu-overlay{
    position: fixed; inset: 0; z-index: 600; display: none; align-items: flex-end; justify-content: center;
    background: rgba(0,0,0,0.38); padding: 16px 12px calc(var(--tabbar-h) + env(safe-area-inset-bottom) + 12px);
  }
  .lib-menu-overlay.open{ display: flex; }
  .lib-menu-panel{
    position: relative; width: 100%; max-width: 420px; background: ${t.card}; color: ${t.ink};
    border-radius: 18px; padding: 16px 14px 14px; box-shadow: 0 20px 50px rgba(0,0,0,0.25);
    font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
  }
  .lib-menu-panel h2{ font-size: 16px; font-weight: 700; margin: 2px 4px 12px; }
  .lib-menu-grid{ display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
  .lib-menu-item{
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
    min-height: 76px; padding: 10px 4px; border-radius: 14px; text-decoration: none;
    color: ${t.ink}; border: 1px solid ${t.line}; font-size: 12.5px; font-weight: 500; text-align: center;
    -webkit-tap-highlight-color: transparent;
  }
  .lib-menu-item svg{ width: 26px; height: 26px; fill: none; stroke: ${t.soft}; stroke-width: 1.7;
    stroke-linecap: round; stroke-linejoin: round; }
  .lib-menu-item[aria-current="page"]{ border-color: #b5502f; color: #b5502f; font-weight: 600; }
  .lib-menu-item[aria-current="page"] svg{ stroke: #b5502f; stroke-width: 2.1; }
  .lib-menu-item:active{ transform: scale(0.96); }
  .lib-menu-item:focus-visible{ outline: 2px solid #b5502f; outline-offset: 2px; }
  /* floating ★: opens the rating guide */
  .lib-starbtn{
    position: fixed; right: max(14px, env(safe-area-inset-right)); z-index: 390;
    bottom: calc(var(--tabbar-h) + env(safe-area-inset-bottom) + 14px);
    width: 44px; height: 44px; border-radius: 50%; border: 1px solid ${t.line};
    background: ${t.card}; color: #c8963f; font-size: 21px; line-height: 1; cursor: pointer;
    box-shadow: 0 4px 14px rgba(0,0,0,0.16); -webkit-tap-highlight-color: transparent;
    display: flex; align-items: center; justify-content: center; padding: 0 0 2px;
  }
  .lib-starbtn:active{ transform: scale(0.92); }
  .lib-starbtn:focus-visible{ outline: 2px solid ${t.on}; outline-offset: 2px; }
  .lib-stars-overlay{
    position: fixed; inset: 0; z-index: 600; display: none; align-items: flex-end; justify-content: center;
    background: rgba(0,0,0,0.38); padding: 16px 12px calc(var(--tabbar-h) + env(safe-area-inset-bottom) + 12px);
  }
  .lib-stars-overlay.open{ display: flex; }
  .lib-stars-panel{
    position: relative; width: 100%; max-width: 420px; background: ${t.card}; color: ${t.ink};
    border-radius: 16px; padding: 18px 18px 12px; box-shadow: 0 20px 50px rgba(0,0,0,0.25);
    font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif;
  }
  .lib-stars-panel h2{ font-size: 16px; font-weight: 700; margin: 0 0 8px; padding-right: 40px; }
  .lib-stars-close{ position: absolute; top: 10px; right: 10px; width: 32px; height: 32px; border-radius: 50%;
    border: 0; background: rgba(127,127,127,0.14); color: ${t.soft}; font-size: 13px; cursor: pointer; }
  .lib-stars-row{ display: flex; align-items: center; gap: 12px; padding: 8px 0; border-top: 1px solid ${t.line}; }
  .lib-stars-row .s{ flex: 0 0 92px; color: #c8963f; font-size: 14px; letter-spacing: 1px; }
  .lib-stars-row .s .dim{ color: ${t.line}; }
  .lib-stars-row .x{ font-size: 13px; line-height: 1.35; }
  @media print{ .lib-tabbar, .lib-statusbar, .lib-starbtn, .lib-menu-overlay{ display: none; } }
  @media (prefers-reduced-motion: reduce){
    ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*){ animation: none !important; }
  }`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  function build() {
    const here = location.pathname.split('/').pop() || 'all-books.html';
    // Books, Series and Favorites are one page: ?view= picks the tab (old #series links too)
    const params = new URLSearchParams(location.search);
    const view = params.get('view') || (location.hash === '#series' ? 'series' : '');
    const nav = document.createElement('nav');
    nav.className = 'lib-tabbar';
    nav.setAttribute('aria-label', 'Library');
    const isCurrent = tab => {
      const [tabPage, tabQuery] = tab.href.split('?');
      const samePage = location.href.split(/[?#]/)[0] === new URL(tabPage, base).href ||
        (here === tabPage && location.href.startsWith(base.href));
      const tq = new URLSearchParams(tabQuery || '');
      if (tq.get('show')) return samePage && params.get('show') === tq.get('show');
      if (params.get('show') && tabPage === 'all-books.html') return false;   // Book Club owns ?show=club
      const tabView = tq.get('view') || '';
      return samePage && (tabView === view || (tab.also || []).includes(view));
    };
    const svg = icon => `<svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>`;
    const onMenuPage = TABS.some(tab => !tab.bar && isCurrent(tab));
    nav.innerHTML = '<div class="lib-tabbar-inner">' + TABS.filter(tab => tab.bar).map(tab =>
      `<a class="lib-tab" href="${new URL(tab.href, base).href}"${isCurrent(tab) ? ' aria-current="page"' : ''}>` +
        `${svg(tab.icon)}<span>${tab.label}</span></a>`
    ).join('') +
      `<button type="button" class="lib-tab lib-more" aria-haspopup="dialog" aria-expanded="false"${onMenuPage ? ' aria-current="page"' : ''}>` +
      `${svg(MORE_ICON)}<span>More</span></button></div>`;
    const menu = document.createElement('div');
    menu.className = 'lib-menu-overlay';
    menu.innerHTML = '<div class="lib-menu-panel" role="dialog" aria-modal="true" aria-labelledby="libMenuTitle">' +
      '<h2 id="libMenuTitle">My Library</h2><div class="lib-menu-grid">' +
      TABS.map(tab => `<a class="lib-menu-item" href="${new URL(tab.href, base).href}"${isCurrent(tab) ? ' aria-current="page"' : ''}>` +
        `${svg(tab.icon)}<span>${tab.label}</span></a>`).join('') + '</div></div>';
    const moreBtn = nav.querySelector('.lib-more');
    const closeMenu = () => { menu.classList.remove('open'); moreBtn.setAttribute('aria-expanded', 'false'); };
    moreBtn.addEventListener('click', () => {
      const open = !menu.classList.contains('open');
      menu.classList.toggle('open', open);
      moreBtn.setAttribute('aria-expanded', String(open));
      if (open) (menu.querySelector('[aria-current]') || menu.querySelector('a')).focus({ preventScroll: true });
    });
    menu.addEventListener('click', e => { if (e.target === menu) closeMenu(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { closeMenu(); moreBtn.focus({ preventScroll: true }); } });
    window.addEventListener('pageshow', closeMenu);   // coming Back to a page leaves the menu shut
    document.body.appendChild(menu);
    document.body.appendChild(nav);
    const bar = document.createElement('div');
    bar.className = 'lib-statusbar';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    buildStars();
  }
  function buildStars() {
    if (typeof RATING_LEGEND === 'undefined') return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lib-starbtn';
    btn.setAttribute('aria-label', 'What my stars mean');
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.textContent = '★';
    const overlay = document.createElement('div');
    overlay.className = 'lib-stars-overlay';
    overlay.innerHTML = '<div class="lib-stars-panel" role="dialog" aria-modal="true" aria-labelledby="libStarsTitle">' +
      '<button type="button" class="lib-stars-close" aria-label="Close">✕</button>' +
      '<h2 id="libStarsTitle">★ What my stars mean</h2>' +
      RATING_LEGEND.map(r => {
        const dim = Math.max(5 - r.n, 0);
        return `<div class="lib-stars-row"><div class="s">${'★'.repeat(r.n)}${dim ? `<span class="dim">${'★'.repeat(dim)}</span>` : ''}</div><div class="x">${r.text}</div></div>`;
      }).join('') + '</div>';
    const close = () => { overlay.classList.remove('open'); btn.focus({ preventScroll: true }); };
    btn.addEventListener('click', () => { overlay.classList.add('open'); overlay.querySelector('.lib-stars-close').focus({ preventScroll: true }); });
    overlay.addEventListener('click', e => { if (e.target === overlay || e.target.closest('.lib-stars-close')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && overlay.classList.contains('open')) close(); });
    document.body.appendChild(btn);
    document.body.appendChild(overlay);
  }
  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build);

  // Keep a saved copy of the Library on the phone so it opens fast (see library-sw.js)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register(new URL('library-sw.js', base).href).catch(() => {});
    });
  }
})();
