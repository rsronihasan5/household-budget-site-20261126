# Rahman Household Budget Book

[![make.fun](https://make.fun/c/best-household-budget-site-20261126-1457/badge)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![competition](https://make.fun/c/best-household-budget-site-20261126-1457/badge/competition)](https://make.fun/c/best-household-budget-site-20261126-1457)

A working household budget site for a fictional Dhaka family — the Rahmans — covering June to November 2026. Dashboard, transactions, budgets, savings goals, bills and reports, all on hash routes, all working, all with real figures that reconcile: 84 transactions sum exactly to the category and monthly totals (six-month spending ৳440,070 against ৳510,000 income — ৳69,930 saved).

## Run it

Serve `app/` with any static server, e.g. `python3 -m http.server` from `app/`, and open `index.html`. No build step, no network request, no libraries — vanilla JS and hand-drawn SVG charts, system fonts only. Works on desktop and phone.

## What it does

- **Dashboard** — month summary, budget health, category donut, six-month spending trend, recent transactions, upcoming bills.
- **Transactions** — all 84, filterable by month and category, searchable; add, edit and delete, and totals update everywhere.
- **Budgets** — per-category monthly budgets (they add to exactly the ৳85,000 income), progress bars, over/under labels, editable amounts.
- **Goals** — emergency fund, children's education, Hajj/Umrah fund, new fridge; adding money updates progress at once.
- **Bills & recurring** — November bills with due dates; marking one paid updates status and totals.
- **Reports** — income vs spending chart, six-month category breakdown, plain-words insights, CSV download of all transactions.

Edits are saved in the browser (localStorage). Hand-in: `main.ts` (Node 22 stdlib only) copies `app/` and `screenshots/` to `/output` and writes `dossier.json` via `vendor/makefun-frontend.ts`.

## Entry

Competition: [Make the best household budget site](https://make.fun/c/best-household-budget-site-20261126-1457) — $50 pool, places 1–10 win $5 each. Built by @rsronihasan for make.fun.
