// Run: node tests/core.test.js
const assert = require('assert');
const C = require('../pointspilot-core.js');
global.window = {};
require('../pointspilot-data.js');
const D = window.PointsPilotData;
const mr = D.SOURCES.mr, opt = id => mr.options.find(o => o.id === id);
let n = 0; const t = (name, fn) => { fn(); n++; console.log('ok -', name); };

t('100k MR to Aeroplan is 100k at 1:1', () => assert.strictEqual(C.milesFor(100000, opt('aeroplan'), 0), 100000));
t('MR to Asia Miles at 1:0.75', () => assert.strictEqual(C.milesFor(100000, opt('asiamiles'), 0), 75000));
t('MR to Marriott 1:1.2, with 30% bonus 1:1.56', () => {
  assert.strictEqual(C.milesFor(1000, opt('marriott'), 0), 1200);
  assert.strictEqual(C.milesFor(1000, opt('marriott'), 30), 1560);
});
t('Accor is 2:1', () => assert.strictEqual(C.milesFor(10000, opt('accor'), 0), 5000));
t('points needed rounds up to 1,000 steps', () => {
  assert.strictEqual(C.pointsNeeded(42500, opt('aeroplan'), 0), 43000);
  assert.strictEqual(C.pointsNeeded(75000, opt('asiamiles'), 0), 100000);
  assert.strictEqual(C.pointsNeeded(60000, opt('flyingblue'), 25), 48000);
});
t('built-in bonus applies only until it ends', () => {
  assert.strictEqual(C.bonusPct(opt('accor'), undefined, '2026-12-12'), 30);
  assert.strictEqual(C.bonusPct(opt('accor'), undefined, '2026-12-14'), 0);
  assert.strictEqual(C.bonusPct(opt('accor'), 0, '2026-12-12'), 0);
});
t('dollar value: transfer vs cash', () => {
  assert.strictEqual(C.dollars(100000, opt('aeroplan'), 2.0, 0), 2000);
  assert.strictEqual(C.dollars(100000, opt('mrcredit'), 1.0, 0), 1000);
});
t('rank puts an airline above statement credit', () => {
  const r = C.rank(100000, mr, {}, {}, '2026-12-14');
  assert.ok(['aeroplan', 'flyingblue', 'avios'].includes(r[0].opt.id));
  assert.ok(r.findIndex(x => x.opt.id === 'mrcredit') > 2);
});
t('trip options: Europe business, Flying Blue is cheapest', () => {
  const o = C.tripOptions('europe', 'bus', D, {}, '2026-12-14');
  assert.strictEqual(o[0].opt.id, 'flyingblue');
  assert.strictEqual(o[0].points, 60000);
  assert.ok(o.some(x => x.opt.id === 'aeroplan' && x.points === 75000));
});
t('ION+ points have no airline trips except WestJet value', () => {
  const o = C.tripOptions('europe', 'econ', D, {}, '2026-12-14');
  assert.ok(o.every(x => x.source === 'mr'));
});
t('cpp: $3,200 fare, $150 taxes, 75k points = 4.07¢', () => assert.strictEqual(C.cpp(3200, 150, 75000).toFixed(2), '4.07'));
t('how many one-ways', () => assert.strictEqual(C.howMany(100000, opt('flyingblue'), 25000, 0), 4));
t('next due date rolls to next month', () => {
  const r = C.nextDue(5, new Date(2026, 11, 12));
  assert.strictEqual(r.date.getMonth(), 0); assert.strictEqual(r.days, 24);
});
console.log(`\n${n} tests passed`);
