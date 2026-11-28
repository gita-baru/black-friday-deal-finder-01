// deal-score.js: the honest "is it really a deal" signal.
// Discounts are always computed from the two prices, never stored, so they add up by construction.
// A verdict of Record low is given only when the deal's own source evidence says the price is a
// lowest-ever or all-time low and carries no caveat (cheaper before, not its best price, re-check).
// The score blends the percentage cut, the dollars saved, and that record-low evidence, so a
// shopper can sort the board best-first and still see why each deal earned its place.

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

const RECORD_LOW = /lowest|all-time low|best (recorded )?price|new low/i;
const CAVEAT = /cheaper|not its best|last year|re-check|listed .* by color/i;

export function isRecordLow(deal) {
  return RECORD_LOW.test(deal.evidence) && !CAVEAT.test(deal.evidence);
}

export function needsRecheck(deal) {
  return /re-check/i.test(deal.evidence);
}

export function verdict(deal) {
  const pct = percentOff(deal);
  if (needsRecheck(deal)) return { label: 'Check again', tone: 'warn' };
  if (isRecordLow(deal) && pct >= 15) return { label: 'Record low', tone: 'best' };
  if (pct >= 45 || (pct >= 35 && dollarsSaved(deal) >= 100)) return { label: 'Strong deal', tone: 'good' };
  if (pct >= 20) return { label: 'Good deal', tone: 'ok' };
  return { label: 'Small cut', tone: 'plain' };
}

export function dealScore(deal) {
  const pctPart = percentOff(deal) * 0.7;
  const savedPart = Math.min(dollarsSaved(deal), 500) / 500 * 20;
  const recordPart = isRecordLow(deal) ? 10 : 0;
  return Math.round(Math.min(100, pctPart + savedPart + recordPart));
}

export function compareDeals(a, b, sort) {
  if (sort === 'percent') return percentOff(b) - percentOff(a) || dealScore(b) - dealScore(a);
  if (sort === 'saved') return dollarsSaved(b) - dollarsSaved(a) || percentOff(b) - percentOff(a);
  if (sort === 'price-asc') return a.price - b.price;
  if (sort === 'price-desc') return b.price - a.price;
  return dealScore(b) - dealScore(a) || percentOff(b) - percentOff(a);
}
