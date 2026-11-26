// The tile map: one square per province, placed roughly where it lies from Aceh in the west to Papua in the east,
// shaded in five steps (quintiles) of the chosen measure. Hover or focus a tile to read it; select to open it.

import { html } from '../dom.js';
import { METRICS, PROVINCES } from '../data/provinces.js';
import { num } from '../format.js';

const COLS = 15;
const ROWS = 7;

/** Five classes by quintile, so the 38 provinces spread evenly across the shades. */
export function quintiles(metric) {
  const vals = PROVINCES.map((p) => p[metric]).sort((a, b) => a - b);
  return [0.2, 0.4, 0.6, 0.8].map((q) => vals[Math.floor(q * (vals.length - 1))]);
}

export const classOf = (v, breaks) => breaks.filter((b) => v > b).length;

export function tileMap(metric, { selected = [] } = {}) {
  const m = METRICS[metric];
  const breaks = quintiles(metric);
  const fmt = (v) => num(v, m.digits > 0 ? Math.min(m.digits, 1) : 0);
  const tiles = PROVINCES.map((p) => {
    const cls = classOf(p[metric], breaks);
    const label = `${p.name}: ${num(p[metric], m.digits)} ${m.unit}`;
    return html`<a class="tile q${cls}${selected.includes(p.id) ? ' sel' : ''}" href="#/province/${p.id}" style="grid-column:${p.tile[0] + 1};grid-row:${p.tile[1] + 1}"
      aria-label="${label}" data-tip="${label}"><b>${p.code}</b><span>${fmt(p[metric])}</span></a>`;
  });
  const lo = PROVINCES.reduce((a, p) => Math.min(a, p[metric]), Infinity);
  const hi = PROVINCES.reduce((a, p) => Math.max(a, p[metric]), -Infinity);
  return html`<div class="tilemap-wrap">
    <div class="tilemap" style="--cols:${COLS};--rows:${ROWS}" role="list" aria-label="Provinces shaded by ${m.label}">${tiles}</div>
    <p class="tile-read" aria-live="polite">Hover or focus a province to read it; select it to open its page.</p>
    <div class="scale" aria-hidden="true"><span>${fmt(lo)}</span>${[0, 1, 2, 3, 4].map((i) => html`<i class="q${i}"></i>`)}<span>${fmt(hi)}</span></div>
  </div>`;
}

export function bindTileMap(root) {
  root.querySelectorAll('.tilemap-wrap').forEach((wrap) => {
    const read = wrap.querySelector('.tile-read');
    const show = (e) => { const t = e.target.closest('.tile'); if (t) read.textContent = t.dataset.tip; };
    wrap.addEventListener('pointerover', show);
    wrap.addEventListener('focusin', show);
  });
}
