# hearth-household-budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/miuoas47-gif/hearth-household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/miuoas47-gif/hearth-household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Hearth is a household budget planner for a whole family: monthly income and spending at a glance, budget envelopes with progress bars, a spending donut and daily-spending chart, a searchable transactions ledger you can add to, savings goals, recurring bills, and plain-English insights — all in one self-contained page that keeps your data on your own device.

The demo household is the Alvarez family in November 2026 ($6,850 take-home, 31 purchases). Flip months with the arrows: November ships its real ledger, other months are generated deterministically from the same household shape. Add a transaction, tick a bill paid, or nudge a savings goal and it saves in your browser (localStorage); export it any time as JSON, or reset back to the demo.

## Run it

```sh
node main.ts
# writes out/index.html — open it in a browser
```

No build step, no dependencies, no network: `main.ts` copies `site/index.html` byte-for-byte into `$MAKEFUN_OUTPUT_DIR` (or `./out`), so every run produces identical output.

---

<sub>Entered on [make.fun](https://make.fun/?ref=6gvkzysc&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
