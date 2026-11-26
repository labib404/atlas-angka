// Compare: up to three provinces side by side on every measure, with the national figure as a reference line.
// The chosen provinces live in the URL (#/compare?p=bali,ntb,ntt).

import { $$, html, icon } from '../dom.js';
import { METRICS, PROVINCES, byId, nationalOf } from '../data/provinces.js';
import { num, sourceName } from '../format.js';
import { pageHead } from './parts.js';

const COLORS = ['var(--accent)', 'var(--c2)', 'var(--c4)'];
const DEFAULT = ['jakarta', 'bali', 'pp'];

function chosen(query) {
  const ids = (query.get('p') || '').split(',').filter((id) => byId(id));
  return [...new Set(ids)].slice(0, 3).length ? [...new Set(ids)].slice(0, 3) : DEFAULT;
}

function metricBlock(key, picks) {
  const m = METRICS[key];
  const nat = nationalOf(key);
  const max = Math.max(nat, ...picks.map((p) => p[key])) * 1.08;
  return html`<section class="card cmp" aria-labelledby="cm-${key}">
    <h2 id="cm-${key}">${m.label}</h2><p class="unit">${m.unit}, ${m.year} · ${sourceName(m.source)}${m.higherIs !== 'neutral' ? ` · higher is ${m.higherIs}` : ''}</p>
    <ul class="cmp-bars">${picks.map((p, i) => html`<li style="--c:${COLORS[i]}">
      <span class="cmp-name">${p.name}</span>
      <span class="cmp-track"><span class="cmp-fill" style="width:${(p[key] / max) * 100}%"></span><span class="cmp-nat" style="left:${(nat / max) * 100}%" title="Indonesia ${num(nat, m.digits)}"></span></span>
      <b>${num(p[key], m.digits)}</b></li>`)}</ul>
    <p class="note">Marker: Indonesia, ${num(nat, m.digits)}.</p>
  </section>`;
}

export const title = () => 'Compare provinces';

export function render(params) {
  const ids = chosen(params.query);
  const picks = ids.map(byId);
  const select = (i) => html`<label class="pick" style="--c:${COLORS[i]}"><span><i></i>Province ${i + 1}</span>
    <select data-slot="${i}">${i > 0 ? html`<option value="">— none —</option>` : ''}${PROVINCES.map((p) => html`<option value="${p.id}" ${ids[i] === p.id ? 'selected' : ''}>${p.name}</option>`)}</select></label>`;
  return html`${pageHead('Regions', 'Compare provinces',
    'Choose up to three provinces. Each bar is a province, the thin marker is the national level, and every measure comes from the same BPS year so the comparison is like for like.')}
    <section class="card pickers" aria-label="Choose provinces">${[0, 1, 2].map(select)}
      <p class="note">${icon('spark', 'i-xs')} Try <a href="#/compare?p=jakarta,jabar,banten">Greater Jakarta</a>, <a href="#/compare?p=bali,ntb,ntt">Bali & Nusa Tenggara</a> or <a href="#/compare?p=papua,pt,pp">the Papua split</a>.</p></section>
    <div class="grid-2">${Object.keys(METRICS).map((k) => metricBlock(k, picks))}</div>
    <section class="card" aria-labelledby="ct-h"><h2 id="ct-h">The same figures as a table</h2>
      <div class="table-wrap"><table class="table"><thead><tr><th scope="col">Measure</th>${picks.map((p) => html`<th scope="col" class="num"><a href="#/province/${p.id}">${p.name}</a></th>`)}<th scope="col" class="num">Indonesia</th></tr></thead>
      <tbody>${Object.entries(METRICS).map(([k, m]) => html`<tr><th scope="row">${m.label} <small>${m.unit}</small></th>${picks.map((p) => html`<td class="num">${num(p[k], m.digits)}</td>`)}<td class="num">${num(nationalOf(k), m.digits)}</td></tr>`)}</tbody></table></div>
    </section>`;
}

export function bind(root, params) {
  const ids = chosen(params.query);
  $$('select[data-slot]', root).forEach((sel) => sel.addEventListener('change', () => {
    const next = [...ids];
    next[Number(sel.dataset.slot)] = sel.value;
    location.hash = `#/compare?p=${next.filter(Boolean).join(',')}`;
  }));
}
