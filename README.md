# PointsPilot

Fly further on your points.

Get the most out of every credit card point, mainly for travel.

Type in your points and PointsPilot shows every way to use them, best first: how many Aeroplan, Flying Blue or Avios points you'd get, what that's worth, and which flights it can actually book from Calgary. It also tells you which card to tap at the till, and keeps track of balances, due dates, sign-up bonuses and perks.

Plain HTML, CSS and JavaScript. No build step. It runs on GitHub Pages and keeps your data in Supabase (the same project and login as [Outflow](https://github.com/FardinSami75/Out-Flow) and [Squared](https://github.com/FardinSami75/Squared)).

## What it does

- **Points:** pick Amex MR, ION+ Avion or Neo and enter your balance. Every transfer partner and cash-out option is ranked by dollar value, with the ratio, transfer time, any live transfer bonus, and a list of what the points can book (for example "Europe · Business · 60,000 points · ×1 one-way").
- **Trips:** pick a region and cabin. PointsPilot lists every way to book it, cheapest first, shows whether you have enough points, and, if you type the cash fare, how many cents per point you'd get. Save any option as a **goal** to track progress and see how much spending gets you there.
- **Which card:** pick a spending category. Cards are ranked by what you get back per dollar, valuing points for travel (Amex MR via Aeroplan, ION+ via WestJet) or for cash.
- **Wallet:** points balances, card balances, utilization, due dates, sign-up bonus progress and card perks.
- **Setup:** edit earn rates, your Neo World version, point values and transfer bonuses. Copy/paste backup.

Try it without signing in: add `?demo` to the URL. Demo data stays in that browser only.

## Your cards and their points (checked 2026-12-12)

| Card | Points | Where they go |
|---|---|---|
| Amex Gold Rewards | Membership Rewards | Aeroplan 1:1, Flying Blue 1:1, British Airways Avios 1:1, Asia Miles 1:0.75, Delta 1:0.75, Marriott 1:1.2, Hilton 1:1, ALL Accor 2:1, statement credit 1¢ |
| RBC ION+ Visa | Avion Premium | WestJet 1:1 (1¢ each). Avios, Asia Miles and AAdvantage need an Avion Elite card |
| Neo World Mastercard | Cashback | Cash |

Award prices are one-way "starting at" prices from Calgary (Aeroplan's June 2026 chart, Flying Blue base prices to Europe, Qatar Avios prices). Point values are typical cents per point from Prince of Travel. Programs change: update [`pointspilot-data.js`](pointspilot-data.js), or override values in the app's Setup screen.

## Setup

Already done for the live site. To set it up again:

1. In the Supabase project (OutFlow), open **SQL Editor**, paste [`setup.sql`](setup.sql) and run it. It creates one table, `pointspilot_state`, with row-level security so each login only sees its own row. It doesn't touch Outflow's or Squared's tables.
2. Put the project URL and publishable key in [`config.js`](config.js). The publishable key is meant to be public; row-level security keeps the data private.
3. GitHub → **Settings → Pages** → Deploy from branch → `main` / root.

## Files

| File | What it is |
|---|---|
| `index.html` | The app (screens, styles, Supabase calls) |
| `pointspilot-data.js` | Transfer partners, ratios, point values, award prices, card earn rates |
| `pointspilot-core.js` | Points maths with no DOM or network |
| `config.js` | Supabase URL and publishable key |
| `setup.sql` | Database table and security rules |
| `tests/core.test.js` | Tests for the maths: `node tests/core.test.js` |
