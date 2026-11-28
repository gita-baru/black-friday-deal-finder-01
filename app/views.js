// views.js: HTML for the deal board and each deal page, built only from deal data.
// Every value is escaped before it goes into the page. A card shows what a shopper needs to act:
// product, store, sale price, usual price, discount, verdict, score, check time and source.
// The deal page adds the evidence behind the verdict and the same product at other stores.

import { dealScore, dollarsSaved, percentOff, verdict } from './deal-score.js';
import { MIN_DISCOUNTS, SORTS, facetValues, siblingsOf } from './filters.js';

const escape = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';

function verdictBadge(deal) {
  const v = verdict(deal);
  return `<span class="badge tone-${v.tone}">${escape(v.label)}</span>`;
}

export function dealCard(deal) {
  const pct = percentOff(deal);
  return `<article class="card">
  <div class="card-top"><span class="store">${escape(deal.store)}</span>${verdictBadge(deal)}<span class="score" title="Deal score">${dealScore(deal)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(deal.id)}">${escape(deal.title)}</a></h3>
  <p class="prices"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s> <span class="off">${pct}% off</span></p>
  <p class="save">Save ${usd(dollarsSaved(deal))} &middot; ${escape(deal.category)}</p>
  <p class="meta">Checked ${day(deal.checked)}</p>
  <p class="card-links"><a href="#/deal/${encodeURIComponent(deal.id)}">Why this deal</a> <a href="${escape(deal.url)}" rel="noopener">At ${escape(deal.store)} &rarr;</a></p>
</article>`;
}

function options(values, current, allLabel) {
  const all = `<option value="All"${current === 'All' ? ' selected' : ''}>${escape(allLabel)}</option>`;
  return all + values.map((v) => `<option value="${escape(v)}"${v === current ? ' selected' : ''}>${escape(v)}</option>`).join('');
}

export function board(deals, shown, state) {
  const recordLows = deals.filter((d) => verdict(d).label === 'Record low').length;
  const biggest = Math.max(...deals.map(percentOff));
  const minOptions = MIN_DISCOUNTS.map((m) =>
    `<option value="${m}"${state.min === m ? ' selected' : ''}>${m === 0 ? 'Any discount' : m + '% off or more'}</option>`).join('');
  const sortOptions = SORTS.map((s) =>
    `<option value="${s.id}"${state.sort === s.id ? ' selected' : ''}>${escape(s.label)}</option>`).join('');
  const cards = shown.length
    ? shown.map(dealCard).join('')
    : '<p class="empty">No deal matches those filters. <a href="#/">Clear filters</a></p>';
  return `<section class="hero">
  <h1>Real Black Friday deals, checked</h1>
  <p>${deals.length} deals found Nov 28, 2026 from Black Friday price checks on Nov 27 &middot; ${recordLows} at record lows &middot; up to ${biggest}% off. Every price shows its usual price, its source, and when it was checked.</p>
</section>
<form class="filters" id="filters">
  <label>Search <input type="search" name="q" value="${escape(state.q)}" placeholder="Product, store, category"></label>
  <label>Category <select name="cat">${options(facetValues(deals, 'category'), state.cat, 'All categories')}</select></label>
  <label>Store <select name="store">${options(facetValues(deals, 'store'), state.store, 'All stores')}</select></label>
  <label>Discount <select name="min">${minOptions}</select></label>
  <label>Sort <select name="sort">${sortOptions}</select></label>
</form>
<p class="count" role="status">Showing ${shown.length} of ${deals.length} deals</p>
<section class="grid">${cards}</section>`;
}

export function dealPage(deal, deals) {
  const pct = percentOff(deal);
  const siblings = siblingsOf(deal, deals);
  const siblingHtml = siblings.length
    ? `<h2>Same product at other stores</h2><ul class="siblings">${siblings.map((s) =>
        `<li><a href="#/deal/${encodeURIComponent(s.id)}">${escape(s.store)}</a>: ${usd(s.price)} (usually ${usd(s.was)}, ${percentOff(s)}% off)</li>`).join('')}</ul>`
    : '';
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${escape(deal.title)}</h1>
<p class="prices big"><strong>${usd(deal.price)}</strong> <s>${usd(deal.was)}</s> <span class="off">${pct}% off</span> ${verdictBadge(deal)} <span class="score" title="Deal score">${dealScore(deal)}</span></p>
<dl>
  <dt>Store</dt><dd>${escape(deal.store)}</dd>
  <dt>Category</dt><dd>${escape(deal.category)}</dd>
  <dt>You save</dt><dd>${usd(dollarsSaved(deal))} off the usual price</dd>
  <dt>Really a deal?</dt><dd>${escape(deal.evidence)}</dd>
  <dt>Price checked</dt><dd>${day(deal.checked)}</dd>
  <dt>Read in</dt><dd>${escape(deal.source)}</dd>
</dl>
<p><a class="cta" href="${escape(deal.url)}" rel="noopener">Find it at ${escape(deal.store)} &rarr;</a></p>
${siblingHtml}
<p class="note">Prices move fast on Black Friday weekend. The price above is the one read at the check time; the store page has the live price.</p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
