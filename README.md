# PointsPilot

Fly further on your points.

Get the most out of every credit card point, mainly for travel.

Type in your points and PointsPilot shows every way to use them, best first: how many Aeroplan, Flying Blue or Avios points you'd get, what that's worth, and which flights it can actually book from Calgary. It also tells you which card to tap at the till, and keeps track of balances, due dates, sign-up bonuses and perks.

Plain HTML, CSS and JavaScript. No build step. It runs on GitHub Pages and keeps your data in Supabase.

> **This is a personal app.** The live site is connected to my own Supabase project, and new sign-ups are turned off. If you'd like to use PointsPilot, download or fork the repo and connect it to **your own** free Supabase project (steps below).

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

## Use it yourself

You need a free [Supabase](https://supabase.com) account and a free GitHub account. No coding needed.

1. **Get the code.** Click **Fork** at the top of this page (or **Code → Download ZIP** and upload the files to a new repo of your own).
2. **Create a Supabase project** at [supabase.com](https://supabase.com) → New project. Any name and region.
3. **Create the table.** In your project, open **SQL Editor**, paste everything from [`setup.sql`](setup.sql) and click **Run**. It creates one table, `pointspilot_state`, with row-level security so each login can only see its own data.
4. **Create your login.** Go to **Authentication → Users → Add user → Create new user**, enter your email and a password, and tick **Auto Confirm User**. The app has no sign-up button on purpose.
5. **Turn off sign-ups** so nobody else can make an account: **Authentication → Sign In / Providers →** switch off **Allow new users to sign up**.
6. **Connect the app to your project.** In Supabase, open **Project Settings → API**. Copy the **Project URL** and the **publishable key** (starts with `sb_publishable_`), and paste them into [`config.js`](config.js), replacing mine:
   ```js
   window.POINTSPILOT_CONFIG = {
     SUPABASE_URL: 'https://YOUR-PROJECT.supabase.co',
     SUPABASE_ANON_KEY: 'sb_publishable_...'
   };
   ```
   The publishable key is meant to be public; row-level security keeps your data private. Never put the `service_role` or secret key in this file.
7. **Put it online.** In your repo, go to **Settings → Pages → Deploy from branch →** `main` / root. After a minute your copy is live at `https://YOUR-USERNAME.github.io/PointsPilot/`. Sign in with the login from step 4.

On iPhone: open it in Safari → Share → **Add to Home Screen**.

Just want to look around? Add `?demo` to the end of the address. Demo data stays in that browser only, with no account needed.

The earn rates, transfer partners and point values are set up for my three cards (Amex Gold, Neo World Mastercard, RBC ION+). You can change them in the app's **Setup** screen, or edit [`pointspilot-data.js`](pointspilot-data.js) to add your own cards.

## Files

| File | What it is |
|---|---|
| `index.html` | The app (screens, styles, Supabase calls) |
| `pointspilot-data.js` | Transfer partners, ratios, point values, award prices, card earn rates |
| `pointspilot-core.js` | Points maths with no DOM or network |
| `config.js` | Supabase URL and publishable key |
| `setup.sql` | Database table and security rules |
| `tests/core.test.js` | Tests for the maths: `node tests/core.test.js` |
