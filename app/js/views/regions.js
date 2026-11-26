// Regions: the 38 provinces on the tile map by any measure, and a table that filters by island group, searches
// by name or capital and sorts by any column. Choices live in the URL, so a view can be shared or bookmarked.

import { $, html, icon } from '../dom.js';
import { GROUPS, METRICS, PROVINCES, nationalOf } from '../data/provinces.js';
import { num, sourceName } from '../format.js';
import { barList } from '../charts.js';
import { bindTileMap, tileMap } from './tilemap.js';
import { pageHead } from './parts.js';

const COLUMNS = ['pop', 'density', 'poverty', 'hdi', 'area'];

function state(query) {
  const metric = METRICS[query.get('m')] ? query.get('m') : 'poverty';
  const sort = COLUMNS.includes(query.get('sort')) || query.get('sort') === 'name' ? query.get('sort') : metric;
  return { metric, sort, dir: query.get('dir') === 'asc' ? 'asc' : sort === 'name' ? 'asc' : 'desc', group: GROUPS.includes(query.get('g')) ? query.get('g') : '', q: query.get('q') || '' };
}

const link = (s, patch) => {
  const n = { ...s, ...patch };
  const q = new URLSearchParams({ m: n.metric, sort: n.sort, dir: n.dir, ...(n.group ? { g: n.group } : {}), ...(n.q ? { q: n.q } : {}) });
  return `#/regions?${q}`;
};

function rows(s) {
  const q = s.q.toLowerCase();
  const list = PROVINCES.filter((p) => (!s.group || p.group === s.group) && (!q || `${p.name} ${p.capital}`.toLowerCase().includes(q)));
  const dir = s.dir === 'asc' ? 1 : -1;
  return list.sort((a, b) => (s.sort === 'name' ? a.name.localeCompare(b.name) : a[s.sort] - b[s.sort]) * dir);
}

function table(s) {
  const list = rows(s);
  const head = (key, label) => {
    const active = s.sort === key;
    const next = active && s.dir === 'desc' ? 'asc' : 'desc';
    return html`<th scope="col" class="${key === 'name' ? '' : 'num'}" aria-sort="${active ? (s.dir === 'asc' ? 'ascending' : 'descending') : 'none'}">
      <a href="${link(s, { sort: key, dir: key === 'name' && !active ? 'asc' : next })}">${label}${active ? icon(s.dir === 'asc' ? 'up' : 'down', 'i-xs') : ''}</a></th>`;
  };
  return html`<p class="result-count" aria-live="polite">${list.length} of 38 provinces${s.group ? ` in ${s.group}` : ''}${s.q ? ` matching “${s.q}”` : ''}</p>
    <div class="table-wrap"><table class="table table-regions">
      <thead><tr>${head('name', 'Province')}<th scope="col">Island group</th>${COLUMNS.map((c) => head(c, METRICS[c].label))}</tr></thead>
      <tbody>${list.map((p) => html`<tr${p.id === 'jakarta' ? html` class="cap"` : ''}>
        <th scope="row"><a href="#/province/${p.id}">${p.name}</a><small>${p.capital}</small></th><td>${p.group}</td>
        ${COLUMNS.map((c) => html`<td class="num${c === s.metric ? ' focus' : ''}">${num(p[c], c === 'pop' || c === 'area' || c === 'density' ? 0 : 2)}</td>`)}</tr>`)}</tbody>
      <tfoot><tr><th scope="row">Indonesia</th><td></td>${COLUMNS.map((c) => html`<td class="num">${num(nationalOf(c), c === 'poverty' || c === 'hdi' ? 2 : 0)}</td>`)}</tr></tfoot>
    </table></div>`;
}

export const title = () => 'Regions';

export function render(params) {
  const s = state(params.query);
  const m = METRICS[s.metric];
  return html`${pageHead('Regions', '38 provinces compared',
    'From Aceh on the northern tip of Sumatra to the new highland provinces of Papua, each tile is one province. Pick a measure to shade the map, then filter, search and sort the table below.')}
    <section class="card" aria-labelledby="rm-h">
      <div class="card-head"><div><h2 id="rm-h">${m.label} by province</h2><p class="unit">${m.unit}, ${m.year} · ${sourceName(m.source)} · darker = higher</p></div>
        <label class="pick">Measure <select id="metric">${Object.entries(METRICS).map(([k, v]) => html`<option value="${k}" ${k === s.metric ? 'selected' : ''}>${v.label}</option>`)}</select></label></div>
      <div class="map-split">
        ${tileMap(s.metric)}
        <aside aria-labelledby="rk-h"><h3 id="rk-h">Highest ${m.label.toLowerCase()}</h3>
          ${barList([...PROVINCES].sort((a, b) => b[s.metric] - a[s.metric]).slice(0, 8).map((p) => ({ label: p.name, value: p[s.metric], href: `#/province/${p.id}` })), { digits: s.metric === 'poverty' || s.metric === 'hdi' ? 1 : 0 })}
          <p class="note">Indonesia: ${num(nationalOf(s.metric), m.digits)} ${m.unit}${m.higherIs !== 'neutral' ? ` · higher is ${m.higherIs}` : ''}.</p></aside>
      </div>
    </section>
    <section class="card" aria-labelledby="rt-h">
      <div class="card-head"><h2 id="rt-h">Province table</h2><a class="more" href="#/compare">Compare provinces ${icon('arrow', 'i-xs')}</a></div>
      <form class="filters" role="search" aria-label="Filter provinces">
        <label class="search-in">${icon('search', 'i-xs')}<span class="sr-only">Search provinces</span><input id="rq" type="search" value="${s.q}" placeholder="Search a province or capital" autocomplete="off"></label>
        <div class="chips" role="group" aria-label="Island group">
          <a href="${link(s, { group: '' })}" ${!s.group ? html`aria-current="true"` : ''}>All</a>
          ${GROUPS.map((g) => html`<a href="${link(s, { group: g })}" ${s.group === g ? html`aria-current="true"` : ''}>${g}</a>`)}
        </div>
      </form>
      <div id="rtable">${table(s)}</div>
      <p class="src">Sources: BPS 2024 population projections, land area (Statistik Indonesia 2024), Susenas March 2024 poverty, IPM 2024. The Indonesia row weights poverty and HDI by population.</p>
    </section>`;
}

export function bind(root, params) {
  const s = state(params.query);
  bindTileMap(root);
  $('#metric', root).addEventListener('change', (e) => { location.hash = link(s, { metric: e.target.value, sort: e.target.value, dir: 'desc' }); });
  const input = $('#rq', root);
  $('.filters', root).addEventListener('submit', (e) => e.preventDefault());
  input.addEventListener('input', () => {
    s.q = input.value.trim();
    $('#rtable', root).innerHTML = table(s).s;
    history.replaceState(null, '', link(s, {}));
  });
}
