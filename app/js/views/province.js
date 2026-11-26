// One province: its figures against the national level, its rank among 38, and its neighbours in the same
// island group, with a shortcut into the comparison page.

import { html, icon } from '../dom.js';
import { METRICS, PROVINCES, byId, nationalOf, rankOf } from '../data/provinces.js';
import { num, signed, sourceName } from '../format.js';
import { barList } from '../charts.js';
import { pageHead } from './parts.js';
import { bindTileMap, tileMap } from './tilemap.js';

export const title = (params) => byId(params.id)?.name || 'Province';

function stat(p, key) {
  const m = METRICS[key];
  const nat = nationalOf(key);
  const rank = rankOf(p.id, key);
  const d = p[key] - nat;
  const verdict = m.higherIs === 'neutral' ? '' : (d > 0) === (m.higherIs === 'better') ? 'good' : 'bad';
  return html`<article class="kpi">
    <h3>${m.label}</h3>
    <p class="kpi-v">${num(p[key], m.digits)}<small>${m.unit}</small></p>
    ${key === 'pop' || key === 'area'
    ? html`<p class="kpi-d neutral">${num((p[key] / nat) * 100, 1)}% of Indonesia · rank ${rank} of 38</p>`
    : html`<p class="kpi-d ${verdict}">${signed(d, m.digits)} vs Indonesia (${num(nat, m.digits)}) · rank ${rank} of 38</p>`}
    <p class="src">${icon('book', 'i-xs')}Source: ${sourceName(m.source)} · ${m.year}</p>
  </article>`;
}

export function render(params) {
  const p = byId(params.id);
  if (!p) {
    return html`${pageHead('Regions', 'Province not found', 'There is no province at that address.')}<p><a class="btn" href="#/regions">See all 38 provinces</a></p>`;
  }
  const peers = PROVINCES.filter((x) => x.group === p.group).sort((a, b) => b.hdi - a.hdi);
  const others = PROVINCES.filter((x) => x.id !== p.id && x.group === p.group).slice(0, 2).map((x) => x.id);
  return html`${pageHead(`${p.group} · capital ${p.capital}`, p.name,
    `${p.name} is home to ${num(p.pop / 1000, 2)} million people on ${num(p.area)} km² — ${num(p.density)} people per km², against ${num(nationalOf('density'))} nationally.`)}
    <section class="kpis" aria-label="${p.name} figures">${['pop', 'density', 'poverty', 'hdi'].map((k) => stat(p, k))}</section>
    <div class="grid-2">
      <section class="card" aria-labelledby="pe-h"><h2 id="pe-h">Human development in ${p.group}</h2><p class="unit">HDI 2024, index 0–100</p>
        ${barList(peers.map((x) => ({ label: x.name, value: x.hdi, href: `#/province/${x.id}`, highlight: x.id === p.id })), { digits: 2, max: 85 })}
        <p class="src">${icon('book', 'i-xs')}Source: BPS · IPM 2024</p></section>
      <section class="card" aria-labelledby="pm-h"><h2 id="pm-h">On the map</h2><p class="unit">poverty rate, % of people, March 2024</p>
        ${tileMap('poverty', { selected: [p.id] })}</section>
    </div>
    <p class="actions"><a class="btn btn-primary" href="#/compare?p=${[p.id, ...others].join(',')}">${icon('compare')} Compare ${p.name} with its neighbours</a>
      <a class="btn" href="#/regions?g=${encodeURIComponent(p.group)}">All of ${p.group}</a></p>`;
}

export function bind(root) {
  bindTileMap(root);
}
