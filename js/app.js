// Atlas Angka's shell: hash routing between pages (each page's module loads on first visit), the theme switch,
// and the site-wide search box. Pages export render(params) returning markup and an optional bind(root, params).

import { $, $$, html, icon } from './dom.js';

export const PAGES = [
  { path: 'overview', label: 'Overview', icon: 'home', load: () => import('./views/overview.js') },
  { path: 'people', label: 'People', icon: 'people', load: () => import('./views/people.js') },
  { path: 'economy', label: 'Economy', icon: 'growth', load: () => import('./views/economy.js') },
  { path: 'prices', label: 'Prices', icon: 'tag', load: () => import('./views/prices.js') },
  { path: 'society', label: 'Society', icon: 'heart', load: () => import('./views/society.js') },
  { path: 'regions', label: 'Regions', icon: 'map', load: () => import('./views/regions.js') },
  { path: 'compare', label: 'Compare', icon: 'compare', load: () => import('./views/compare.js') },
  { path: 'sources', label: 'Sources', icon: 'book', load: () => import('./views/sources.js') },
];
const PROVINCE_PAGE = { path: 'province', label: 'Province', load: () => import('./views/province.js') };

let renderId = 0;

function route() {
  const [path = '', ...rest] = location.hash.replace(/^#\/?/, '').split('?')[0].split('/');
  const query = new URLSearchParams(location.hash.split('?')[1] || '');
  if (path === 'province') return { page: PROVINCE_PAGE, params: { id: rest[0], query }, navPath: 'regions' };
  const page = PAGES.find((p) => p.path === path) || PAGES[0];
  return { page, params: { query }, navPath: page.path };
}

function drawNav(active) {
  const link = (p) => html`<a href="#/${p.path}" ${p.path === active ? html`aria-current="page"` : ''}>${icon(p.icon)}<span>${p.label}</span></a>`;
  $('#nav').innerHTML = html`${PAGES.map(link)}`.s;
}

async function render() {
  const id = ++renderId;
  const { page, params, navPath } = route();
  drawNav(navPath);
  closeSearch();
  const view = await page.load();
  if (id !== renderId) return;
  const root = $('#view');
  root.innerHTML = view.render(params).s;
  view.bind?.(root, params);
  document.title = `${view.title?.(params) || page.label} · Atlas Angka`;
  window.scrollTo(0, 0);
  if (render.started) $('h1', root)?.focus({ preventScroll: true });
  render.started = true;
}

// ---- theme: light, dark, or follow the system ----

const THEMES = ['system', 'light', 'dark'];
function theme() {
  try { return localStorage.getItem('atlas.theme') || 'system'; } catch { return 'system'; }
}
function applyTheme() {
  const t = theme();
  const dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  const btn = $('#theme');
  btn.setAttribute('aria-label', `Theme: ${t}. Switch theme`);
  btn.querySelector('span').textContent = t[0].toUpperCase() + t.slice(1);
  btn.querySelector('use').setAttribute('href', `#i-${dark ? 'moon' : 'sun'}`);
}
function cycleTheme() {
  const next = THEMES[(THEMES.indexOf(theme()) + 1) % THEMES.length];
  try { localStorage.setItem('atlas.theme', next); } catch { /* not remembered */ }
  applyTheme();
}

// ---- search: indicators and provinces, loaded the first time the box is used ----

let searchIndex = null;
async function runSearch(q) {
  if (!searchIndex) searchIndex = await import('./search.js');
  const box = $('#search-results');
  const hits = searchIndex.search(q);
  const input = $('#search');
  if (!q.trim()) { closeSearch(); return; }
  box.innerHTML = hits.length
    ? html`${hits.map((h, i) => html`<li role="option" id="hit-${i}"><a href="${h.href}"><b>${h.title}</b><span>${h.kind} · ${h.detail}</span></a></li>`)}`.s
    : html`<li class="none">No match for “${q}”. Try a province (Bali), a city (Makassar) or a topic (inflation).</li>`.s;
  box.hidden = false;
  input.setAttribute('aria-expanded', 'true');
}
function closeSearch() {
  const box = $('#search-results');
  if (box) box.hidden = true;
  $('#search')?.setAttribute('aria-expanded', 'false');
}

function bindShell() {
  $('#theme').addEventListener('click', cycleTheme);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
  window.addEventListener('hashchange', render);
  const input = $('#search');
  input.addEventListener('input', () => runSearch(input.value));
  input.addEventListener('focus', () => { if (input.value) runSearch(input.value); });
  input.addEventListener('keydown', (e) => {
    const links = $$('#search-results a');
    const at = links.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && links.length) { e.preventDefault(); links[0].focus(); }
    if (e.key === 'Enter' && links.length && at < 0) { e.preventDefault(); location.hash = links[0].getAttribute('href'); input.value = ''; }
    if (e.key === 'Escape') { input.value = ''; closeSearch(); }
  });
  $('#search-results').addEventListener('keydown', (e) => {
    const links = $$('#search-results a');
    const at = links.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); links[Math.min(at + 1, links.length - 1)]?.focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); (at <= 0 ? input : links[at - 1]).focus(); }
    if (e.key === 'Escape') { closeSearch(); input.focus(); }
  });
  $('#search-results').addEventListener('click', () => { input.value = ''; closeSearch(); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.search')) closeSearch(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) { e.preventDefault(); input.focus(); }
  });
}

applyTheme();
bindShell();
render();
