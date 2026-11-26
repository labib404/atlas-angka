// Site search over indicators, provinces (by name, capital or island group) and pages.

import { INDICATORS, latest } from './data/national.js';
import { PROVINCES } from './data/provinces.js';
import { num } from './format.js';

const TOPIC_PAGE = { people: 'people', economy: 'economy', prices: 'prices', society: 'society' };
const EXTRA = [
  { title: 'Compare provinces', kind: 'Page', detail: 'side by side, up to three', href: '#/compare', words: 'compare versus vs side by side' },
  { title: 'Sources & methods', kind: 'Page', detail: 'where every figure comes from', href: '#/sources', words: 'sources method bps data download' },
  { title: 'Provincial map', kind: 'Page', detail: '38 provinces by any measure', href: '#/regions', words: 'regions provinces map tile' },
];

const entries = [
  ...Object.entries(INDICATORS).map(([id, ind]) => ({
    title: ind.label, kind: 'Indicator', detail: `${num(latest(id).y, ind.digits)} ${ind.unit} (${latest(id).x})`,
    href: `#/${TOPIC_PAGE[ind.topic]}`, words: `${ind.label} ${ind.unit} ${ind.detail} ${ind.topic}`,
  })),
  ...PROVINCES.map((p) => ({
    title: p.name, kind: 'Province', detail: `${p.capital} · ${p.group} · ${num(p.pop / 1000, 1)}m people`,
    href: `#/province/${p.id}`, words: `${p.name} ${p.capital} ${p.group} ${p.id}`,
  })),
  ...EXTRA,
];

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Best matches first: a title starting with the query beats a word inside the description. */
export function search(query, limit = 8) {
  const words = norm(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return entries
    .map((e) => {
      const title = norm(e.title);
      const hay = norm(`${e.title} ${e.words}`);
      if (!words.every((w) => hay.includes(w))) return null;
      const score = (title.startsWith(words[0]) ? 3 : 0) + (title.includes(words[0]) ? 2 : 0) + (e.kind === 'Province' ? 0.5 : 0);
      return { ...e, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
