// Sources & methods: every series on the site with its publisher, unit, period and definition, plus notes on how
// the figures were put together and what to be careful of.

import { html } from '../dom.js';
import { INDICATORS, SOURCES } from '../data/national.js';
import { METRICS } from '../data/provinces.js';
import { sourceName } from '../format.js';
import { pageHead } from './parts.js';

export const title = () => 'Sources & methods';

export function render() {
  return html`${pageHead('About the data', 'Sources & methods',
    'Every number on Atlas Angka comes from an official publisher and is bundled with the site, so it works offline and loads nothing from elsewhere. Figures are rounded as shown; for official work, cite the publisher’s own table.')}
    <section class="card" aria-labelledby="pub-h"><h2 id="pub-h">Publishers</h2>
      <dl class="pubs">${Object.values(SOURCES).map((s) => html`<div><dt>${s.name}</dt><dd>${s.note}</dd></div>`)}</dl></section>
    <section class="card" aria-labelledby="ser-h"><h2 id="ser-h">National series</h2>
      <div class="table-wrap"><table class="table">
        <thead><tr><th scope="col">Series</th><th scope="col">Unit</th><th scope="col">Period</th><th scope="col">Source</th><th scope="col">Definition</th></tr></thead>
        <tbody>${Object.values(INDICATORS).map((ind) => html`<tr><th scope="row">${ind.label}</th><td>${ind.unit}</td><td>${ind.points[0].x}–${ind.points.at(-1).x}</td><td>${sourceName(ind.source)}</td><td class="wrap">${ind.detail}</td></tr>`)}</tbody>
      </table></div></section>
    <section class="card" aria-labelledby="prv-h"><h2 id="prv-h">Provincial measures</h2>
      <div class="table-wrap"><table class="table">
        <thead><tr><th scope="col">Measure</th><th scope="col">Unit</th><th scope="col">Year</th><th scope="col">Source</th></tr></thead>
        <tbody>${Object.values(METRICS).map((m) => html`<tr><th scope="row">${m.label}</th><td>${m.unit}</td><td>${m.year}</td><td>${sourceName(m.source)}</td></tr>`)}</tbody>
      </table></div></section>
    <section class="card prose" aria-labelledby="m-h"><h2 id="m-h">Notes on method</h2>
      <ul>
        <li><b>Population</b> between censuses is BPS’s mid-year estimate; the 2020 census used registration data plus field enumeration, so years before 2020 were revised.</li>
        <li><b>Provinces.</b> In 2022 Papua was split into Papua, Central Papua, Highland Papua and South Papua, and Southwest Papua was carved from West Papua — 38 provinces in all. Their series start in 2022–2023.</li>
        <li><b>National levels on regional pages</b> are population-weighted averages of the 38 provinces, so they can differ slightly from BPS’s own national figure.</li>
        <li><b>Poverty</b> uses BPS’s consumption-based poverty line, which differs by province and between towns and villages; it is not the World Bank’s international line.</li>
        <li><b>US-dollar values</b> convert rupiah at each year’s average exchange rate, so they move with the currency as well as the economy.</li>
        <li><b>Transcription.</b> Figures were typed in from published tables and rounded; if one disagrees with the publisher, the publisher is right.</li>
      </ul></section>`;
}
