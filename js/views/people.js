// People: population size and growth, the move to towns and cities, and where Indonesians live.

import { html } from '../dom.js';
import { latest } from '../data/national.js';
import { GROUPS, PROVINCES } from '../data/provinces.js';
import { num } from '../format.js';
import { barList, bindCharts } from '../charts.js';
import { bindChartTables, chartCard, indicatorCard, pageHead, sourceLine } from './parts.js';

export const title = () => 'People';

export function render() {
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const total = PROVINCES.reduce((a, p) => a + p.pop, 0);
  const java = PROVINCES.filter((p) => p.group === 'Java').reduce((a, p) => a + p.pop, 0);
  const dense = [...PROVINCES].sort((a, b) => b.density - a.density).slice(0, 6);
  return html`${pageHead('People', 'Population',
    `Indonesia counted ${num(270.2, 1)} million people in the 2020 census and an estimated ${num(latest('population').y, 1)} million by ${latest('population').x}. Growth is slowing as families get smaller, and more than half the country now lives in urban areas.`)}
    <section class="kpis kpis-3" aria-label="Population indicators">
      ${indicatorCard('population', { goodWhen: 'neutral' })}
      ${indicatorCard('popGrowth', { color: 'var(--c2)', goodWhen: 'neutral' })}
      ${indicatorCard('urban', { color: 'var(--c3)', goodWhen: 'neutral' })}
    </section>
    <div class="grid-2">
      ${chartCard('population', { title: 'Population, 2015–2024', note: 'Mid-year estimates rebased on the 2020 census, which counted 270.2 million residents — 32.6 million more than in 2010.' })}
      ${chartCard('urban', { title: 'Share living in urban areas', zeroBased: false })}
    </div>
    <div class="grid-2">
      <section class="card" aria-labelledby="big-h"><h2 id="big-h">Most populous provinces</h2><p class="unit">million people, 2024</p>
        ${barList(top.map((p) => ({ label: p.name, value: p.pop / 1000, href: `#/province/${p.id}` })), { digits: 1, unit: 'm' })}
        <p class="note">Java’s six provinces hold ${num((java / total) * 100, 1)}% of the population on about 7% of the land.</p>
        ${sourceLine('bps', '2024 mid-year estimates')}</section>
      <section class="card" aria-labelledby="den-h"><h2 id="den-h">Most crowded</h2><p class="unit">people per km², 2024</p>
        ${barList(dense.map((p) => ({ label: p.name, value: p.density, href: `#/province/${p.id}` })), { digits: 0 })}
        <p class="note">Jakarta packs about ${num(dense[0].density / 100, 0)} hundred people into every square kilometre; ${GROUPS.length} island groups range from crowded Java to the sparsely settled Papua highlands.</p>
        ${sourceLine('bps', '2024')}</section>
    </div>`;
}

export function bind(root) {
  bindCharts(root);
  bindChartTables(root);
}
