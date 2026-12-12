// PointsPilot core maths. No DOM or network, so it can be tested with node: node tests/core.test.js
(function (root) {
'use strict';

// Today's date as YYYY-MM-DD in local time.
function today(d) {
  d = d || new Date();
  const p = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}

// Bonus % that applies today: a user-entered one wins, then a built-in one that hasn't ended.
function bonusPct(opt, userBonus, day) {
  if (userBonus != null && userBonus !== '' && !isNaN(+userBonus)) return Math.max(0, +userBonus);
  if (opt.bonus && opt.bonus.ends >= (day || today())) return opt.bonus.pct;
  return 0;
}

// Effective ratio including a bonus.
function rate(opt, pct) { return (opt.ratio || 1) * (1 + (pct || 0) / 100); }

// Partner miles you get for `points` of your own points.
function milesFor(points, opt, pct) {
  if (opt.kind !== 'transfer') return 0;
  return Math.floor((+points || 0) * rate(opt, pct) + 1e-9);
}

// Your own points needed to end up with `miles` partner miles, rounded up to the transfer step.
function pointsNeeded(miles, opt, pct, step) {
  step = step || 1000;
  if (opt.kind !== 'transfer') return 0;
  const raw = (+miles || 0) / rate(opt, pct);
  return Math.ceil(raw / step - 1e-9) * step;
}

// Dollar value of `points` used through `opt`, at `value` cents per (partner) point.
function dollars(points, opt, value, pct) {
  const v = value != null ? +value : opt.value;
  if (opt.kind === 'transfer') return milesFor(points, opt, pct) * v / 100;
  return (+points || 0) * v / 100;
}

// Cents per point you get on a booking: cash price you'd otherwise pay (minus award taxes) over points spent.
function cpp(cashPrice, fees, points) {
  const p = +points || 0;
  if (!p) return 0;
  return Math.max(0, (+cashPrice || 0) - (+fees || 0)) / p * 100;
}

// Ranks every option of a source for a balance. vals: {optId: cents}, bonuses: {optId: pct}.
function rank(points, source, vals, bonuses, day) {
  vals = vals || {}; bonuses = bonuses || {};
  return source.options.map(o => {
    const pct = bonusPct(o, bonuses[o.id], day);
    const v = vals[o.id] != null ? +vals[o.id] : o.value;
    return { opt: o, pct, value: v, miles: milesFor(points, o, pct), dollars: dollars(points, o, v, pct),
      perPoint: o.kind === 'transfer' ? rate(o, pct) * v : v };
  }).sort((a, b) => b.dollars - a.dollars || b.perPoint - a.perPoint);
}

// Options for a trip (region + cabin), priced in each source's own points. Cheapest first per source.
function tripOptions(region, cabin, data, bonuses, day) {
  bonuses = bonuses || {};
  const out = [];
  for (const [sid, src] of Object.entries(data.SOURCES)) {
    for (const o of src.options) {
      if (o.kind !== 'transfer') continue;
      for (const a of data.AWARDS) {
        if (a.p !== o.id || a.r !== region || !a[cabin]) continue;
        const pct = bonusPct(o, bonuses[o.id], day);
        out.push({ source: sid, opt: o, award: a, miles: a[cabin], pct, points: pointsNeeded(a[cabin], o, pct) });
      }
    }
  }
  return out.sort((a, b) => a.points - b.points);
}

// How many of a given award your balance covers after transferring.
function howMany(points, opt, miles, pct) {
  if (!miles) return 0;
  return Math.floor(milesFor(points, opt, pct) / miles);
}

// Days until the next due date for a card that's due on day-of-month `d`.
function nextDue(d, now) {
  d = +d; if (!d) return null;
  const t = new Date(now || Date.now()); t.setHours(0, 0, 0, 0);
  const last = (y, m) => new Date(y, m + 1, 0).getDate();
  let x = new Date(t.getFullYear(), t.getMonth(), Math.min(d, last(t.getFullYear(), t.getMonth())));
  if (x < t) x = new Date(t.getFullYear(), t.getMonth() + 1, Math.min(d, last(t.getFullYear(), t.getMonth() + 1)));
  return { date: x, days: Math.round((x - t) / 864e5) };
}

const api = { today, bonusPct, rate, milesFor, pointsNeeded, dollars, cpp, rank, tripOptions, howMany, nextDue };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else root.PointsPilotCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
