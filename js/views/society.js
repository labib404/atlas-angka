// Society: jobs, poverty and human development — national trends and the provinces at either end.

import { html } from '../dom.js';
import { latest } from '../data/national.js';
import { PROVINCES } from '../data/provinces.js';
import { num } from '../format.js';
import { barList, bindCharts } from '../charts.js';
import { bindChartTables, chartCard, indicatorCard, pageHead, sourceLine } from './parts.js';

export const title = () => 'Society';

export function render() {
  const poor = [...PROVINCES].sort((a, b) => b.poverty - a.poverty);
  const hdi = [...PROVINCES].sort((a, b) => b.hdi - a.hdi);
  const bar = (p, key) => ({ label: p.name, value: p[key], href: `#/province/${p.id}` });
  return html`${pageHead('Society', 'Jobs, poverty and wellbeing',
    `Unemployment is back below pre-pandemic levels at ${num(latest('unemployment').y, 2)}%, and the share of people in poverty fell to ${num(latest('poverty').y, 2)}% in March ${latest('poverty').x}. The gap between provinces remains wide: poverty in Highland Papua is eight times Bali’s.`)}
    <section class="kpis kpis-3" aria-label="Social indicators">
      ${indicatorCard('unemployment', { color: 'var(--c4)', goodWhen: 'down' })}
      ${indicatorCard('poverty', { color: 'var(--c5)', goodWhen: 'down' })}
      ${indicatorCard('hdi', { color: 'var(--c2)' })}
    </section>
    <div class="grid-2">
      ${chartCard('unemployment', { title: 'Open unemployment rate', zeroBased: true })}
      ${chartCard('poverty', { title: 'Share of people in poverty', zeroBased: true })}
    </div>
    <div class="grid-3">
      ${chartCard('hdi', { title: 'Human Development Index', kind: 'bar', height: 240 })}
      <section class="card" aria-labelledby="pv-h"><h2 id="pv-h">Highest poverty</h2><p class="unit">% of people, March 2024</p>
        ${barList(poor.slice(0, 6).map((p) => bar(p, 'poverty')), { digits: 1, unit: '%', max: 35 })}
        ${sourceLine('bps', 'Susenas, March 2024')}</section>
      <section class="card" aria-labelledby="lo-h"><h2 id="lo-h">Lowest poverty</h2><p class="unit">% of people, March 2024</p>
        ${barList(poor.slice(-6).reverse().map((p) => bar(p, 'poverty')), { digits: 1, unit: '%', max: 35 })}
        <p class="note">Highest HDI: ${hdi[0].name} (${num(hdi[0].hdi, 2)}); lowest: ${hdi.at(-1).name} (${num(hdi.at(-1).hdi, 2)}).</p>
        ${sourceLine('bps', 'Susenas March 2024; IPM 2024')}</section>
    </div>`;
}

export function bind(root) {
  bindCharts(root);
  bindChartTables(root);
}
