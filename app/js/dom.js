// Page helpers: an html`` template that escapes what it interpolates, element lookup and the icon sprite.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const SAFE = Symbol('safe');

export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

/** Mark a string as markup that is already safe. */
export const safe = (s) => ({ [SAFE]: true, s: String(s) });

function part(v) {
  if (v == null || v === false) return '';
  if (Array.isArray(v)) return v.map(part).join('');
  if (typeof v === 'object' && v[SAFE]) return v.s;
  return esc(v);
}

/** Tagged template: values are escaped, arrays joined, nested html`` kept as markup. Returns a safe string. */
export function html(strings, ...values) {
  let out = strings[0];
  values.forEach((v, i) => { out += part(v) + strings[i + 1]; });
  return safe(out);
}

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export const icon = (name, cls = '') => safe(`<svg class="i ${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`);
