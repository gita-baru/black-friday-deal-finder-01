// filters.js: search, category, store, minimum-discount filtering and sorting for the deal board.
// State lives in the hash query (#/?q=..&cat=..&store=..&min=..&sort=..) so every filtered view
// has its own address a shopper can share, and screenshots can show a filter actually applied.

import { compareDeals, percentOff } from './deal-score.js';

export const SORTS = [
  { id: 'score', label: 'Best deal score' },
  { id: 'percent', label: 'Biggest % off' },
  { id: 'saved', label: 'Biggest $ saving' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
];

export const MIN_DISCOUNTS = [0, 20, 30, 40, 50];

export function parseBoardQuery(hash) {
  const qIndex = hash.indexOf('?');
  const params = new URLSearchParams(qIndex === -1 ? '' : hash.slice(qIndex + 1));
  return {
    q: params.get('q') || '',
    cat: params.get('cat') || 'All',
    store: params.get('store') || 'All',
    min: Number(params.get('min') || 0),
    sort: params.get('sort') || 'score',
  };
}

export function boardHash(state) {
  const params = new URLSearchParams();
  if (state.q) params.set('q', state.q);
  if (state.cat !== 'All') params.set('cat', state.cat);
  if (state.store !== 'All') params.set('store', state.store);
  if (state.min > 0) params.set('min', String(state.min));
  if (state.sort !== 'score') params.set('sort', state.sort);
  const query = params.toString();
  return query ? `#/?${query}` : '#/';
}

export function applyFilters(deals, state) {
  const needle = state.q.trim().toLowerCase();
  const shown = deals.filter((d) => {
    if (state.cat !== 'All' && d.category !== state.cat) return false;
    if (state.store !== 'All' && d.store !== state.store) return false;
    if (percentOff(d) < state.min) return false;
    if (needle && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(needle)) return false;
    return true;
  });
  return shown.sort((a, b) => compareDeals(a, b, state.sort));
}

export function facetValues(deals, key) {
  return [...new Set(deals.map((d) => d[key]))].sort();
}

export function siblingsOf(deal, deals) {
  if (!deal.group) return [];
  return deals.filter((d) => d.group === deal.group && d.id !== deal.id);
}
