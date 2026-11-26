// Economy: growth year by year and quarter by quarter, the size of the economy, income per person, trade, and
// which sectors people work in. A switch flips the size chart between rupiah and US dollars.

import { html } from '../dom.js';
import { JOBS_BY_SECTOR, latest } from '../data/national.js';
import { num } from '../format.js';
import { barList, bindCharts } from '../charts.js';
import { bindChartTables, chartCard, indicatorCard, pageHead, sourceLine } from './parts.js';

export const title = () => 'Economy';

export function render(params) {
  const cur = params.query.get('in') === 'idr' ? 'idr' : 'usd';
  const ex = latest('exports');
  const im = latest('imports');
  return html`${pageHead('Economy', 'Growth, size and trade',
    `Southeast Asia’s largest economy produced Rp ${num(latest('gdpNominal').y / 1000, 1)} quadrillion (about US$${num(latest('gdpUsd').y / 1000, 2)} trillion) in ${latest('gdpNominal').x}, growing close to 5% a year. Household spending drives about half of it; coal, palm oil and nickel-based steel lead exports.`)}
    <section class="kpis" aria-label="Economic indicators">
      ${indicatorCard('gdpGrowth', { color: 'var(--c2)' })}
      ${indicatorCard('gdpQuarterly', { color: 'var(--c2)' })}
      ${indicatorCard('gdpPerCapita')}
      ${indicatorCard('exports', { color: 'var(--c3)' })}
    </section>
    <div class="grid-2">
      ${chartCard('gdpGrowth', { title: 'Real GDP growth', kind: 'bar' })}
      ${chartCard('gdpQuarterly', { title: 'Growth by quarter', kind: 'bar', note: 'Year-on-year growth of each quarter: steady between 4.9% and 5.1% since 2024.' })}
    </div>
    <div class="grid-2">
      <div class="card-stack">
        <div class="seg seg-wide" role="group" aria-label="Currency for GDP size">
          <a href="#/economy?in=usd" ${cur === 'usd' ? html`aria-current="true"` : ''}>US dollars</a>
          <a href="#/economy?in=idr" ${cur === 'idr' ? html`aria-current="true"` : ''}>Rupiah</a>
        </div>
        ${cur === 'usd' ? chartCard('gdpUsd', { title: 'Size of the economy', kind: 'bar' }) : chartCard('gdpNominal', { title: 'Size of the economy', kind: 'bar' })}
      </div>
      ${chartCard(['exports', 'imports'], { title: 'Merchandise trade', kind: 'bar', note: `A trade surplus every year since 2020: US$${num(ex.y - im.y, 1)} billion in ${ex.x}, after a commodity-price peak in 2022.` })}
    </div>
    <div class="grid-2">
      ${chartCard('gdpPerCapita', { title: 'GDP per person', kind: 'bar' })}
      <section class="card" aria-labelledby="job-h"><h2 id="job-h">Where people work</h2><p class="unit">share of the employed, %, August 2024</p>
        ${barList(JOBS_BY_SECTOR.map((s) => ({ label: s.sector, value: s.share })), { digits: 1, unit: '%', max: 30 })}
        <p class="note">Farming still employs more people than any other sector, though it makes up only about an eighth of GDP.</p>
        ${sourceLine('bps', 'Sakernas, August 2024')}</section>
    </div>`;
}

export function bind(root) {
  bindCharts(root);
  bindChartTables(root);
}
