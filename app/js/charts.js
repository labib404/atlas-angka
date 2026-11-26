// Interactive charts drawn as SVG, no library. Each chart registers its data under an id; bindCharts() then gives
// every chart a crosshair and tooltip that follow the pointer, and arrow-key stepping when it has keyboard focus.

import { esc, safe } from './dom.js';
import { compact, num } from './format.js';

const registry = new Map();
let seq = 0;
const r1 = (n) => Math.round(n * 10) / 10;

function niceScale(min, max, ticks = 5) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  const step0 = span / ticks;
  const mag = 10 ** Math.floor(Math.log10(step0));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= step0);
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const out = [];
  for (let v = lo; v <= hi + step / 2; v += step) out.push(Math.round(v * 1e6) / 1e6);
  return { lo, hi, ticks: out };
}

/**
 * Line chart (or columns with kind: 'bar'). series: [{name, color, points: [{x, y}]}], all series sharing x labels.
 * opts: {height, digits, unit, zeroBased, band: [lo, hi] shaded target range, label}
 */
export function lineChart(series, opts = {}) {
  const id = `c${++seq}`;
  const W = 720;
  const H = opts.height || 280;
  const pad = { t: 18, r: 16, b: 34, l: 52 };
  const xs = series[0].points.map((p) => p.x);
  const all = series.flatMap((s) => s.points.map((p) => p.y));
  const scale = niceScale(Math.min(opts.zeroBased || opts.kind === 'bar' ? 0 : Infinity, ...all), Math.max(...all));
  const w = W - pad.l - pad.r;
  const h = H - pad.t - pad.b;
  const step = w / xs.length;
  const xAt = (i) => pad.l + step * i + step / 2;
  const yAt = (v) => pad.t + h - ((v - scale.lo) / (scale.hi - scale.lo)) * h;

  const grid = scale.ticks.map((t) => `<line class="grid${t === 0 ? ' zero' : ''}" x1="${pad.l}" x2="${W - pad.r}" y1="${r1(yAt(t))}" y2="${r1(yAt(t))}"/>
    <text class="axis" x="${pad.l - 8}" y="${r1(yAt(t) + 4)}" text-anchor="end">${esc(Math.abs(t) >= 1000 ? compact(t) : num(t, Number.isInteger(t) ? 0 : 1))}</text>`).join('');
  const every = Math.ceil(xs.length / 10);
  const labels = xs.map((x, i) => (i % every === 0 || i === xs.length - 1 ? `<text class="axis" x="${r1(xAt(i))}" y="${H - 10}" text-anchor="middle">${esc(x)}</text>` : '')).join('');
  const band = opts.band ? `<rect class="band" x="${pad.l}" width="${w}" y="${r1(yAt(opts.band[1]))}" height="${r1(yAt(opts.band[0]) - yAt(opts.band[1]))}"><title>Target range ${opts.band[0]}–${opts.band[1]}</title></rect>` : '';

  let marks = '';
  if (opts.kind === 'bar') {
    const n = series.length;
    const bw = Math.min(34, (step * 0.7) / n);
    marks = series.map((s, si) => s.points.map((p, i) => {
      const x = xAt(i) - (bw * n) / 2 + si * bw;
      const y0 = yAt(Math.max(0, scale.lo));
      const y = yAt(p.y);
      return `<rect class="bar${p.y < 0 ? ' neg' : ''}" style="--c:${s.color}" x="${r1(x)}" width="${r1(bw - 2)}" y="${r1(Math.min(y, y0))}" height="${r1(Math.abs(y0 - y))}" rx="3"/>`;
    }).join('')).join('');
  } else {
    marks = series.map((s) => {
      const pts = s.points.map((p, i) => `${r1(xAt(i))},${r1(yAt(p.y))}`).join(' ');
      // Shade down to zero when the axis crosses it, otherwise to the bottom of the plot.
      const base = r1(yAt(scale.lo < 0 && scale.hi > 0 ? 0 : scale.lo));
      const area = series.length === 1 ? `<polygon class="area" style="--c:${s.color}" points="${r1(xAt(0))},${base} ${pts} ${r1(xAt(xs.length - 1))},${base}"/>` : '';
      const dots = s.points.map((p, i) => `<circle class="dot" style="--c:${s.color}" cx="${r1(xAt(i))}" cy="${r1(yAt(p.y))}" r="3.5"/>`).join('');
      return `${area}<polyline class="line" style="--c:${s.color}" points="${pts}"/>${dots}`;
    }).join('');
  }

  registry.set(id, { series, xs, xAt, pad, W, H, digits: opts.digits ?? 1, unit: opts.unit || '' });
  const summary = series.map((s) => `${s.name}: ${s.points.map((p) => `${p.x} ${num(p.y, opts.digits ?? 1)}`).join(', ')}`).join('. ');
  return safe(`<figure class="chart">
    <svg viewBox="0 0 ${W} ${H}" data-chart="${id}" tabindex="0" role="img" aria-label="${esc(`${opts.label || 'Chart'}. ${summary}`)}">
      ${band}${grid}${labels}${marks}
      <line class="cross" x1="0" x2="0" y1="${pad.t}" y2="${pad.t + h}" visibility="hidden"/>
    </svg>
    <div class="tip" hidden></div>
    ${series.length > 1 ? `<figcaption class="legend">${series.map((s) => `<span style="--c:${s.color}">${esc(s.name)}</span>`).join('')}</figcaption>` : ''}
  </figure>`);
}

/** Horizontal ranked bars: rows [{label, value, color?, href?, highlight?}]. */
export function barList(rows, { digits = 0, unit = '', max } = {}) {
  const top = max ?? Math.max(...rows.map((r) => r.value));
  return safe(`<ol class="barlist">${rows.map((r) => `<li${r.highlight ? ' class="hl"' : ''}>
    <span class="bl-label">${r.href ? `<a href="${esc(r.href)}">${esc(r.label)}</a>` : esc(r.label)}</span>
    <span class="bl-track"><span class="bl-fill" style="width:${r1((r.value / top) * 100)}%;${r.color ? `--c:${esc(r.color)}` : ''}"></span></span>
    <span class="bl-val">${esc(num(r.value, digits))}${esc(unit)}</span></li>`).join('')}</ol>`);
}

/** A tiny trend line for indicator cards. */
export function sparkline(points, color = 'var(--accent)') {
  const ys = points.map((p) => p.y);
  const lo = Math.min(...ys);
  const hi = Math.max(...ys);
  const W = 120;
  const H = 36;
  const pts = ys.map((y, i) => `${r1((i / (ys.length - 1)) * (W - 4) + 2)},${r1(H - 3 - ((y - lo) / (hi - lo || 1)) * (H - 6))}`).join(' ');
  return safe(`<svg class="spark" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline points="${pts}" style="--c:${color}"/></svg>`);
}

function showAt(svg, i) {
  const c = registry.get(svg.dataset.chart);
  if (!c) return;
  const fig = svg.closest('.chart');
  const tip = fig.querySelector('.tip');
  const cross = svg.querySelector('.cross');
  const x = c.xAt(i);
  cross.setAttribute('x1', x);
  cross.setAttribute('x2', x);
  cross.setAttribute('visibility', 'visible');
  svg.querySelectorAll('.dot').forEach((d, k) => d.classList.toggle('on', k % c.xs.length === i));
  tip.innerHTML = `<b>${esc(c.xs[i])}</b>${c.series.map((s) => `<span style="--c:${s.color}">${esc(s.name)}<em>${esc(num(s.points[i].y, c.digits))}${esc(c.unit)}</em></span>`).join('')}`;
  tip.hidden = false;
  const box = svg.getBoundingClientRect();
  const px = (x / c.W) * box.width;
  tip.style.left = `${Math.min(Math.max(px, 70), box.width - 70)}px`;
  svg.dataset.at = i;
}

function hide(svg) {
  svg.querySelector('.cross')?.setAttribute('visibility', 'hidden');
  svg.closest('.chart').querySelector('.tip').hidden = true;
  svg.querySelectorAll('.dot.on').forEach((d) => d.classList.remove('on'));
}

/** Attach pointer and keyboard reading to every chart inside root. */
export function bindCharts(root) {
  root.querySelectorAll('svg[data-chart]').forEach((svg) => {
    const c = registry.get(svg.dataset.chart);
    const indexAt = (e) => {
      const box = svg.getBoundingClientRect();
      const vx = ((e.clientX - box.left) / box.width) * c.W;
      const step = (c.W - c.pad.l - c.pad.r) / c.xs.length;
      return Math.max(0, Math.min(c.xs.length - 1, Math.floor((vx - c.pad.l) / step)));
    };
    svg.addEventListener('pointermove', (e) => showAt(svg, indexAt(e)));
    svg.addEventListener('pointerleave', () => hide(svg));
    svg.addEventListener('focus', () => showAt(svg, c.xs.length - 1));
    svg.addEventListener('blur', () => hide(svg));
    svg.addEventListener('keydown', (e) => {
      const at = Number(svg.dataset.at ?? c.xs.length - 1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        showAt(svg, Math.max(0, Math.min(c.xs.length - 1, at + (e.key === 'ArrowLeft' ? -1 : 1))));
      }
    });
  });
}
