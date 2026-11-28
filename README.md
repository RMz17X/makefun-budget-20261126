# makefun-budget-20261126

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/RMz17X/makefun-budget-20261126/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/RMz17X/makefun-budget-20261126/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

HomeBudget — a household budget site that runs fully offline in a web browser, on a
desktop and on a phone, from its own static files. No network requests,
no build step.

## What it does

- **Dashboard** — income, spending, savings and balance at a glance,
  budget vs actual per category, upcoming bills, recent transactions.
- **Transactions** — add, filter by category, search, and delete
  transactions; totals and category spending update immediately.
- **Budgets** — monthly budget per category with progress bars; edit any
  budget and the bar updates at once.
- **Goals** — savings goals with progress and a one-tap +$50 contribution.
- **Reports** — six months of spending as a chart, where November went,
  and the five biggest expenses.

Figures are a real household month (November 2026, USD) and are stored in
the browser's localStorage, so changes survive a reload and nothing leaves
the machine.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or open `app/index.html` directly from the files.

## Entry

Built for the make.fun bounty
[Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457)
($50, 10 places). Hand in with the kit's CLI:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=n83vnd8x&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
