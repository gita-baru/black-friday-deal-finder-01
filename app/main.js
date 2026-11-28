// main.js: TrueDeal routing. The board and one page per deal, on hash routes, all from local files.
//   #/                     the board, filters in the hash query (#/?cat=Audio&min=50&sort=percent)
//   #/deal/<id>            one deal with its evidence and cross-store prices
// Filter changes rewrite the hash, so back/forward and shared links keep the same view.
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { deals } from './data.js';
import { applyFilters, boardHash, parseBoardQuery } from './filters.js';
import { board, dealPage, missing } from './views.js';

const app = document.getElementById('app');

function wireFilters() {
  const form = document.getElementById('filters');
  if (!form) return;
  const read = () => ({
    q: form.elements.q.value,
    cat: form.elements.cat.value,
    store: form.elements.store.value,
    min: Number(form.elements.min.value),
    sort: form.elements.sort.value,
  });
  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('input', () => {
    const next = boardHash(read());
    if (next !== location.hash) history.replaceState(null, '', next);
    renderBoard(read(), true);
  });
  form.addEventListener('change', () => {
    const next = boardHash(read());
    if (next !== location.hash) history.replaceState(null, '', next);
    renderBoard(read(), true);
  });
}

function renderBoard(state, keepFocus) {
  const shown = applyFilters(deals, state);
  const active = keepFocus ? document.activeElement?.name : null;
  app.innerHTML = board(deals, shown, state);
  wireFilters();
  if (active) {
    const field = document.querySelector(`[name="${active}"]`);
    if (field) {
      field.focus();
      if (field.setSelectionRange && field.type === 'search') {
        const end = field.value.length;
        field.setSelectionRange(end, end);
      }
    }
  }
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | TrueDeal`;
    app.innerHTML = found ? dealPage(found, deals) : missing();
  } else {
    document.title = 'TrueDeal: Real Black Friday deals, checked';
    renderBoard(parseBoardQuery(location.hash), false);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
