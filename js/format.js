// Number formatting shared by the pages and charts: one locale, explicit digits, signed changes.

import { SOURCES } from './data/national.js';

const LOCALE = 'en-GB';
const cache = new Map();

/** A number with a fixed count of decimals and thousands separators. */
export function num(v, digits = 0) {
  const key = digits;
  if (!cache.has(key)) cache.set(key, new Intl.NumberFormat(LOCALE, { minimumFractionDigits: digits, maximumFractionDigits: digits }));
  return cache.get(key).format(v);
}

/** Compact form for axes: 1.2k, 15.4k, 2.1m. */
export function compact(v) {
  return new Intl.NumberFormat(LOCALE, { notation: 'compact', maximumFractionDigits: 1 }).format(v);
}

/** '+0.32' / '−1.05' with a real minus sign. */
export function signed(v, digits = 2) {
  const s = num(Math.abs(v), digits);
  return v > 0 ? `+${s}` : v < 0 ? `−${s}` : s;
}

/** A value in an indicator's own unit, e.g. '281.6 million people'. */
export function withUnit(ind, v) {
  return `${num(v, ind.digits)} ${ind.unit.split(',')[0]}`;
}

export const sourceName = (key) => SOURCES[key]?.short ?? key;
export const sourceFull = (key) => SOURCES[key]?.name ?? key;
