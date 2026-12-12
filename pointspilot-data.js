// PointsPilot reference data: transfer partners, ratios, point values and award prices.
// Checked 2026-12-12. Banks and airlines change these: every value can be overridden in the app's Setup screen.
// Values are Canadian cents per point. Award prices are one-way "starting at" prices.
(function () {
'use strict';

const CHECKED = '2026-12-12';

// Where your points come from (what you hold), and every way to use them.
// kind: 'transfer' = moves to another program at `ratio`; 'cash' = fixed value, `value` cents per point.
const SOURCES = {
  mr: {
    name: 'Amex Membership Rewards', short: 'Amex MR', card: 'amex', unit: 'MR points',
    note: 'From your Amex Gold. The most flexible points in Canada, and the only bank points that move to Aeroplan.',
    options: [
      { id: 'aeroplan',   name: 'Aeroplan',             kind: 'transfer', ratio: 1,    value: 2.0, min: 1000, time: 'Instant', alliance: 'Star Alliance',
        note: 'Air Canada plus Star Alliance partners (Lufthansa, Swiss, ANA, Turkish, EVA and more). Fixed chart by distance.' },
      { id: 'flyingblue', name: 'Air France KLM Flying Blue', kind: 'transfer', ratio: 1, value: 2.0, min: 1000, time: 'Usually instant', alliance: 'SkyTeam',
        note: '1:1 since Jan 3, 2026. Cheapest base prices to Europe, and monthly Promo Rewards at up to 25% off or more.' },
      { id: 'avios',      name: 'British Airways Avios', kind: 'transfer', ratio: 1,    value: 2.0, min: 1000, time: 'Instant', alliance: 'oneworld',
        note: 'Avios move 1:1 to Qatar Privilege Club, which is usually the better way to book (Qatar Qsuites, Alaska, American). British Airways flights carry big fees.' },
      { id: 'asiamiles',  name: 'Cathay Asia Miles',     kind: 'transfer', ratio: 0.75, value: 1.5, min: 1000, time: '1–2 days', alliance: 'oneworld',
        note: 'Weaker ratio. Useful for Cathay Pacific to Hong Kong and Asia.' },
      { id: 'delta',      name: 'Delta SkyMiles',        kind: 'transfer', ratio: 0.75, value: 1.6, min: 1000, time: '1–2 days', alliance: 'SkyTeam',
        note: 'Dynamic prices, weaker ratio. Rarely the best choice.' },
      { id: 'marriott',   name: 'Marriott Bonvoy',       kind: 'transfer', ratio: 1.2,  value: 0.8, min: 1000, time: '1–2 days', hotel: true,
        note: 'Hotels. Amex Canada often runs a 30% bonus (usually January and late summer), which makes it 1:1.56.' },
      { id: 'hilton',     name: 'Hilton Honors',         kind: 'transfer', ratio: 1,    value: 0.7, min: 1000, time: '1–2 days', hotel: true,
        note: 'Hotels. Low value per point.' },
      { id: 'accor',      name: 'ALL Accor',             kind: 'transfer', ratio: 0.5,  value: 3.2, min: 1000, time: 'A few days', hotel: true,
        bonus: { pct: 30, ends: '2026-12-13' },
        note: '2 MR = 1 Accor point. Accor points come off any Accor booking at a fixed rate, so value is predictable but capped.' },
      { id: 'mrfpt',      name: 'Amex Fixed Points Travel', kind: 'cash', value: 1.75,
        note: 'Amex flight chart: a fixed number of points covers a flight up to a set price. Up to about 1.75¢. Check it is offered on your Gold card.' },
      { id: 'mrcredit',   name: 'Statement credit',      kind: 'cash', value: 1.0,
        note: 'The floor: 1,000 points = $10 off your bill. Anything under 1¢ a point is a bad deal.' }
    ]
  },
  avion: {
    name: 'RBC Avion Premium (ION+)', short: 'ION+ Avion', card: 'ion', unit: 'Avion points',
    note: 'ION+ points are the "Premium" tier: they move to WestJet only. Avios, Asia Miles and American AAdvantage transfers need an Avion Elite card (like the RBC Avion Visa Infinite).',
    options: [
      { id: 'westjet',   name: 'WestJet Rewards',    kind: 'transfer', ratio: 1, value: 1.0, min: 1000, time: 'Varies', alliance: 'WestJet',
        note: '1 Avion = 1 WestJet point, and 100 WestJet points = $1 off any WestJet fare. Fixed value, no blackouts.' },
      { id: 'giftcards', name: 'Gift cards',         kind: 'cash', value: 0.71,
        note: '1,400 points = $10 gift card for most brands.' },
      { id: 'aviontrvl', name: 'Avion Rewards travel', kind: 'cash', value: 0.58,
        note: 'Booking travel through Avion with ION points: 172 points per $1. Worst option.' }
    ]
  },
  neo: {
    name: 'Neo cashback', short: 'Neo', card: 'neo', unit: 'dollars',
    note: 'Plain cashback in dollars. Use it like cash for any fare.',
    options: [ { id: 'neocash', name: 'Cashback', kind: 'cash', value: 100, note: 'Already dollars: $1 = $1.' } ]
  }
};

// Trip types, with Calgary as home.
const REGIONS = [
  { id: 'west',   name: 'Western Canada & short flights', eg: 'Calgary to Vancouver, Kelowna, Edmonton (under 500 mi)' },
  { id: 'canada', name: 'Across Canada & US',            eg: 'Calgary to Toronto, Montreal, LA, Las Vegas' },
  { id: 'hawaii', name: 'Hawaii',                          eg: 'Calgary to Honolulu or Maui (about 3,000 mi)' },
  { id: 'europe', name: 'Europe',                          eg: 'London, Paris, Amsterdam, Frankfurt' },
  { id: 'mideast',name: 'Middle East & India',             eg: 'Doha, Dubai, Delhi, Mumbai' },
  { id: 'asia',   name: 'Japan, Korea & East Asia',        eg: 'Tokyo, Seoul, Taipei, Hong Kong' },
  { id: 'southam',name: 'South America',                   eg: 'Bogotá, Lima, Santiago' }
];
const CABINS = [ ['econ', 'Economy'], ['prem', 'Premium economy'], ['bus', 'Business'] ];

// Award prices in the partner's own miles, one-way, starting at (saver space).
const AWARDS = [
  // Aeroplan (Air Canada & select partners), chart effective June 1, 2026. Distances from Calgary.
  { p: 'aeroplan', r: 'west',    econ: 6000,  prem: 10000, bus: 15000, how: 'Air Canada, 0–500 miles' },
  { p: 'aeroplan', r: 'canada',  econ: 12500, prem: 20000, bus: 25000, how: 'Air Canada, 1,501–2,750 miles (Calgary–Toronto is about 1,700). Shorter hops like Calgary–LA: 10,000 / 20,000.' },
  { p: 'aeroplan', r: 'hawaii',  econ: 17500, prem: 30000, bus: 35000, how: 'Air Canada, 2,751+ miles' },
  { p: 'aeroplan', r: 'europe',  econ: 42500, prem: 60000, bus: 75000, how: 'From Calgary (4,001–6,000 miles). From Toronto or Montreal it drops to 32,500 / 50,000 / 60,000.' },
  { p: 'aeroplan', r: 'mideast', econ: 55000, prem: 70000, bus: 90000, how: 'Air Canada or select partners, 6,001–8,000 miles. Other partners: 60,000 economy.' },
  { p: 'aeroplan', r: 'asia',    econ: 45000, prem: 60000, bus: 85000, how: 'Air Canada, 5,001–7,500 miles (Calgary–Tokyo about 5,200). Other partners: 50,000 economy.' },
  { p: 'aeroplan', r: 'southam', econ: 30000, prem: 45000, bus: 50000, how: '2,501–4,500 miles. Closer cities from 20,000 economy; farther ones 40,000.' },
  // Flying Blue: North America to Europe starting prices; Promo Rewards go lower.
  { p: 'flyingblue', r: 'europe', econ: 25000, prem: 40000, bus: 60000, how: 'Air France / KLM to any European city, plus about $200 in taxes. Promo Rewards: 18,750 economy, 45,000 business.' },
  // Avios booked through Qatar Privilege Club (move BA Avios to Qatar 1:1).
  { p: 'avios', r: 'west',    econ: 9500,  bus: 20000, how: 'Qatar Avios on Alaska or American, flights under 650 miles. British Airways charges 12,000.' },
  { p: 'avios', r: 'hawaii',  econ: 16000, how: 'Qatar Avios on Alaska or American flights to Hawaii.' },
  { p: 'avios', r: 'mideast', econ: 35000, bus: 70000, how: 'Qatar Airways Qsuites, North America to Doha, off-peak. Peak: 47,500 / 94,500. Fly from Toronto or Montreal.' }
];

// Point values (CAD cents) for reference, from Prince of Travel's valuations page.
const VALUES_SOURCE = 'https://princeoftravel.com/points-valuations';

// Default earn rates for the card picker (points or % per $1).
const CATS = [['grocery','Groceries'],['dining','Restaurants'],['delivery','Food delivery'],['gas','Gas & EV'],['rides','Rideshare & transit'],['streaming','Streaming & subs'],['recurring','Bills & recurring'],['drugstore','Drugstore'],['travel','Travel'],['superstore','Costco / Walmart'],['shopping','Shopping & retail'],['other','Everything else']];
const mk = (base, o) => Object.fromEntries(CATS.map(([k]) => [k, o[k] != null ? o[k] : base]));
const NEO = { gg: mk(.5, { grocery: 2, gas: 2, recurring: 2, streaming: 2 }), sd: mk(.5, { dining: 2, delivery: 2, shopping: 2 }), ev: mk(1, {}) };
const CARDS = [
  { id: 'amex', name: 'Amex Gold Rewards',    net: 'Amex',       src: 'mr',    rates: mk(1, { grocery: 2, gas: 2, drugstore: 2, travel: 2 }) },
  { id: 'neo',  name: 'Neo World Mastercard', net: 'Mastercard', src: 'neo',   variant: 'sd', rates: Object.assign({}, NEO.sd) },
  { id: 'ion',  name: 'RBC ION+ Visa',        net: 'Visa',       src: 'avion', rates: mk(1, { grocery: 3, dining: 3, delivery: 3, gas: 3, rides: 3, streaming: 3 }) }
];
const CAT_NOTES = {
  grocery: "Amex Gold's 2x only counts at stores whose main business is groceries.",
  superstore: 'Costco in Canada takes Mastercard only. Amex Gold gives just 1x at superstores and warehouse clubs.',
  gas: 'With ION+ linked to Petro-Points you also save 3¢/L at Petro-Canada.',
  recurring: "Neo's boosted rates have monthly spend limits. Check the Neo app.",
  streaming: 'On the Neo Gas & Grocery card, subscriptions count as recurring payments.',
  shopping: 'Neo Shop & Dine gives 2% on shopping. Check the Neo app for which stores count.',
  dining: 'Neo Shop & Dine gives 2% on food and drink. ION+ gives 3x Avion points.',
  travel: 'For trips, Amex MR points are worth about 2¢ each through Aeroplan, so 2x on Amex beats 1x elsewhere.'
};

const PERKS = [
  { id: 'p1', card: 'amex', name: '$100 annual travel credit', val: 100, note: 'Card year', used: false },
  { id: 'p2', card: 'amex', name: 'Plaza Premium lounge visits (4 a year)', val: 0, note: 'Card year', used: false },
  { id: 'p3', card: 'ion',  name: 'Save 3¢/L at Petro-Canada + 20% more points', val: 0, note: 'Link card in Petro-Points', used: false },
  { id: 'p4', card: 'neo',  name: 'Extra cashback at Neo partners', val: 0, note: 'See offers in the Neo app', used: false }
];

const TIPS = [
  'Find the award seat first, then transfer. Transfers can\'t be undone.',
  'Transfer only what the booking needs, in 1,000-point steps.',
  'Watch for transfer bonuses: 25–30% extra makes a big difference.',
  'Business class usually gets far more value per point than economy, because the cash fares are so high. Check the value shown for each option.',
  'Award taxes and fees are paid in cash. Aeroplan partners and Qatar keep them low; British Airways flights don\'t.'
];

window.PointsPilotData = { CHECKED, SOURCES, REGIONS, CABINS, AWARDS, VALUES_SOURCE, CATS, NEO, CARDS, CAT_NOTES, PERKS, TIPS, mk };
})();
