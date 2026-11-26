// Building blocks the pages share: page header, source lines, indicator cards and chart cards with a
// figure / table switch, so every chart's numbers can also be read as a table.

import { html, icon } from '../dom.js';
import { INDICATORS, latest, previous } from '../data/national.js';
import { num, signed, sourceName } from '../format.js';
import { lineChart, sparkline } from '../charts.js';

export function pageHead(kicker, title, lede) {
  return html`<header class="page-head">
    <p class="kicker">${kicker}</p>
    <h1 tabindex="-1">${title}</h1>
    ${lede ? html`<p class="lede">${lede}</p>` : ''}
  </header>`;
}

/** 'Source: BPS · 2024' */
export const sourceLine = (key, period) => html`<p class="src">${icon('book', 'i-xs')}Source: <a href="#/sources">${sourceName(key)}</a>${period ? html` · ${period}` : ''}</p>`;

/** A headline card: latest value, change on the period before, sparkline, source and year. */
export function indicatorCard(id, { color = 'var(--accent)', goodWhen = 'up' } = {}) {
  const ind = INDICATORS[id];
  const now = latest(id);
  const before = previous(id);
  const diff = now.y - before.y;
  const good = goodWhen === 'neutral' ? 'neutral' : (diff >= 0) === (goodWhen === 'up') ? 'good' : 'bad';
  return html`<article class="kpi">
    <h3>${ind.label}</h3>
    <p class="kpi-v">${num(now.y, ind.digits)}<small>${ind.unit.split(',')[0]}</small></p>
    <p class="kpi-d ${diff === 0 ? 'neutral' : good}">${signed(diff, ind.digits)} vs ${before.x}</p>
    ${sparkline(ind.points, color)}
    ${sourceLine(ind.source, now.x)}
  </article>`;
}

/** A card with one indicator charted, its explanation, and a table view of the same points. */
export function chartCard(ids, { title, kind = 'line', colors = ['var(--accent)', 'var(--c2)', 'var(--c3)'], band, zeroBased, height, note } = {}) {
  const list = [].concat(ids);
  const first = INDICATORS[list[0]];
  const series = list.map((id, i) => ({ name: INDICATORS[id].label, color: colors[i], points: INDICATORS[id].points }));
  const unit = first.unit;
  const tableId = `t-${list.join('-')}`;
  return html`<section class="card chart-card" aria-labelledby="${tableId}-h">
    <div class="card-head">
      <div><h2 id="${tableId}-h">${title || first.label}</h2><p class="unit">${unit}</p></div>
      <div class="seg" role="group" aria-label="Show as">
        <button type="button" aria-pressed="true" data-show="chart" data-for="${tableId}">Chart</button>
        <button type="button" aria-pressed="false" data-show="table" data-for="${tableId}">Table</button>
      </div>
    </div>
    <div data-view="chart" data-id="${tableId}">${lineChart(series, { kind, band, zeroBased, height, digits: first.digits, label: `${title || first.label}, ${unit}` })}</div>
    <div data-view="table" data-id="${tableId}" hidden>
      <div class="table-wrap"><table class="table"><thead><tr><th scope="col">Period</th>${series.map((s) => html`<th scope="col" class="num">${s.name}</th>`)}</tr></thead>
      <tbody>${series[0].points.map((p, i) => html`<tr><th scope="row">${p.x}</th>${series.map((s) => html`<td class="num">${num(s.points[i].y, INDICATORS[list[series.indexOf(s)]].digits)}</td>`)}</tr>`)}</tbody></table></div>
    </div>
    <p class="note">${note || first.detail}</p>
    ${sourceLine(first.source, `${series[0].points[0].x}–${latest(list[0]).x}`)}
  </section>`;
}

/** Switch chart cards between their chart and their table. */
export function bindChartTables(root) {
  root.querySelectorAll('[data-show]').forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.for;
    root.querySelectorAll(`[data-for="${id}"]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    root.querySelectorAll(`[data-id="${id}"]`).forEach((v) => { v.hidden = v.dataset.view !== b.dataset.show; });
  }));
}
