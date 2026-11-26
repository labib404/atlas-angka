// Overview: Indonesia at a glance — headline indicators with their trend, source and year, the shape of the
// economy, the provinces on a tile map, and where to go next.

import { html, icon } from '../dom.js';
import { FACTS, INDICATORS, ISLAND_GDP_SHARE, latest } from '../data/national.js';
import { GROUPS, PROVINCES } from '../data/provinces.js';
import { num, sourceName } from '../format.js';
import { barList, bindCharts } from '../charts.js';
import { bindChartTables, chartCard, indicatorCard, pageHead, sourceLine } from './parts.js';
import { tileMap, bindTileMap } from './tilemap.js';

export const title = () => 'Indonesia in numbers';

export function render() {
  const pop = latest('population');
  const gdp = latest('gdpGrowth');
  const byGroup = GROUPS.map((g) => ({ g, pop: PROVINCES.filter((p) => p.group === g).reduce((a, p) => a + p.pop, 0) }));
  return html`${pageHead('Republic of Indonesia · Statistics at a glance', 'Indonesia in numbers',
    html`${num(pop.y, 1)} million people on ${FACTS[1].value} islands, the world’s fourth most populous country. The economy grew ${num(gdp.y, 2)}% in ${gdp.x}; here is how it lives, earns and changes — every figure with its source and year.`)}
    <section class="kpis" aria-label="Headline indicators">
      ${indicatorCard('population', { goodWhen: 'neutral' })}
      ${indicatorCard('gdpGrowth', { color: 'var(--c2)' })}
      ${indicatorCard('inflation', { color: 'var(--c3)', goodWhen: 'neutral' })}
      ${indicatorCard('unemployment', { color: 'var(--c4)', goodWhen: 'down' })}
      ${indicatorCard('poverty', { color: 'var(--c5)', goodWhen: 'down' })}
      ${indicatorCard('hdi', { color: 'var(--c2)' })}
    </section>
    <div class="grid-2">
      ${chartCard('gdpGrowth', { title: 'A decade of growth', kind: 'bar', note: 'Growth held near 5% a year for a decade, broken only by the 2020 pandemic contraction of 2.07%.' })}
      <section class="card" aria-labelledby="map-h">
        <div class="card-head"><div><h2 id="map-h">38 provinces, west to east</h2><p class="unit">people per km², 2024</p></div><a class="more" href="#/regions">Explore regions ${icon('arrow', 'i-xs')}</a></div>
        ${tileMap('density')}
        ${sourceLine('bps', '2024 mid-year estimates')}
      </section>
    </div>
    <div class="grid-3">
      <section class="card" aria-labelledby="isl-h"><h2 id="isl-h">Where the economy is</h2><p class="unit">share of GDP, % (2024)</p>
        ${barList(ISLAND_GDP_SHARE.map((r) => ({ label: r.group, value: r.share })), { digits: 1, unit: '%', max: 60 })}
        ${sourceLine('bps', 'regional accounts 2024')}</section>
      <section class="card" aria-labelledby="pp-h"><h2 id="pp-h">Where people live</h2><p class="unit">million people (2024)</p>
        ${barList(byGroup.sort((a, b) => b.pop - a.pop).map((r) => ({ label: r.g, value: r.pop / 1000 })), { digits: 1, unit: 'm', max: 160 })}
        ${sourceLine('bps', '2024 mid-year estimates')}</section>
      <section class="card facts" aria-labelledby="f-h"><h2 id="f-h">Quick facts</h2>
        <dl>${FACTS.map((f) => html`<div><dt>${f.label}</dt><dd><b>${f.value}</b><span>${f.note} · ${sourceName(f.source)} ${f.year}</span></dd></div>`)}</dl></section>
    </div>
    <nav class="next" aria-label="Topics">
      ${[['people', 'People', `${num(INDICATORS.urban.points.at(-1).y, 1)}% now live in towns and cities`],
        ['economy', 'Economy', `GDP of US$${num(latest('gdpUsd').y / 1000, 2)} trillion in ${latest('gdpUsd').x}`],
        ['prices', 'Prices', `inflation ${num(latest('inflationMonthly').y, 2)}% in ${latest('inflationMonthly').x}`],
        ['society', 'Society', `poverty down to ${num(latest('poverty').y, 2)}% in March ${latest('poverty').x}`]]
        .map(([p, t, d]) => html`<a href="#/${p}"><b>${t}</b><span>${d}</span>${icon('arrow')}</a>`)}
    </nav>`;
}

export function bind(root) {
  bindCharts(root);
  bindChartTables(root);
  bindTileMap(root);
}
