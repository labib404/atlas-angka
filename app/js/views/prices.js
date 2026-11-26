// Prices: consumer inflation by year and by month against Bank Indonesia's target band, and the policy rate.

import { html } from '../dom.js';
import { latest } from '../data/national.js';
import { num } from '../format.js';
import { bindCharts } from '../charts.js';
import { bindChartTables, chartCard, indicatorCard, pageHead } from './parts.js';

export const title = () => 'Prices';

export function render() {
  const m = latest('inflationMonthly');
  return html`${pageHead('Prices', 'Inflation and interest rates',
    `Consumer prices rose ${num(m.y, 2)}% in the year to ${m.x}, inside Bank Indonesia’s 1.5–3.5% target band. The 2022 spike to 5.51% followed a fuel-price rise; since then inflation has stayed low and the central bank has cut its rate.`)}
    <section class="kpis kpis-3" aria-label="Price indicators">
      ${indicatorCard('inflationMonthly', { color: 'var(--c3)', goodWhen: 'neutral' })}
      ${indicatorCard('inflation', { color: 'var(--c3)', goodWhen: 'neutral' })}
      ${indicatorCard('biRate', { color: 'var(--c4)', goodWhen: 'neutral' })}
    </section>
    <div class="grid-2">
      ${chartCard('inflation', { title: 'Inflation, December to December', band: [1.5, 3.5], zeroBased: true, note: 'The shaded band is Bank Indonesia’s current target, 2.5% ± 1 percentage point (it was 3% ± 1 until 2023).' })}
      ${chartCard('inflationMonthly', { title: 'Inflation in 2025, month by month', band: [1.5, 3.5], note: 'February 2025 saw the first annual deflation in a quarter of a century, as a 50% electricity discount for small households briefly cut the price index.' })}
    </div>
    ${chartCard('biRate', { title: 'BI-Rate, the policy interest rate', zeroBased: true, height: 240 })}`;
}

export function bind(root) {
  bindCharts(root);
  bindChartTables(root);
}
