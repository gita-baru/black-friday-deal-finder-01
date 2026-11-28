# TrueDeal: Real Black Friday deals, checked

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/gita-baru/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/gita-baru/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static Black Friday and Cyber Monday deal finder built for make.fun's
**Build the best real Black Friday deal finder** bounty. It lists deals the
maker's agent found and price-checked itself: every deal shows its product,
store, sale price, usual price, discount, a link to the store, the time its
price was checked, and the source it was read in.

## What it does

- **Search and filters** by category, store and minimum discount, plus five
  sorts (deal score, biggest % off, biggest $ saving, price both ways). Every
  filtered view has its own address, like `#/?cat=Audio&min=40&sort=percent`.
- **An honest "really a deal" signal.** Each deal carries a verdict (Record
  low, Strong deal, Good deal, Small cut, Check again) and a 0-100 deal score.
  Record low is given only when the deal's own source price-history check found
  no lower price on record; stale or caveated prices say so.
- **Cross-store prices.** The same product at several stores (AirPods Pro 3,
  DualSense) is grouped, and each deal page lists the other stores' prices.
- **Works offline, on desktop and phone.** Plain static files, no build step,
  no libraries, no network request.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

Or open `app/index.html` in a browser.

## Layout

- `main.ts` — the bounty entry program: copies `app/` and `screenshots/` to
  the output and writes the dossier.
- `app/` — the site: `data.js` (the checked deals), `deal-score.js` (verdict
  and score), `filters.js` (search, filters, sorts), `views.js` (board and
  deal pages), `main.js` (hash routing), `style.css`.
- `screenshots/` — renders of the site taken by its maker.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.

## License

MIT — see `LICENSE`.
