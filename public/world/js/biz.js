// The business behind the world. It keeps score quietly; the street is where you play.
export const NET = 285000 * .03 * (1 - .292); // one closing after split and cost of sales
const KEY = 'agent-openworld-v1';
export const fresh = () => ({ v: 1, week: 1, hour: 8.6, cash: 8100, monthly: 5400, energy: 100, lives: 3, talks: {}, leads: [], deals: [], hire: {}, agents: 0, rentals: 0, wk: 0, total: 0, closed: 0, earned: 0, market: .2, scam: 0, score: 0, log: [], who: 0, name: '', met: {} });
export const fmt = (n) => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
export const B = {
  s: fresh(),
  load() { try { const j = JSON.parse(localStorage.getItem(KEY)); if (j?.v === 1) { this.s = { ...fresh(), ...j }; return true; } } catch { } return false; },
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.s)); } catch { } },
  wipe() { this.s = fresh(); try { localStorage.removeItem(KEY); } catch { } },
  get overhead() { const s = this.s; return s.monthly / 4 + (s.hire.crm ? 25 : 0) + (s.hire.asst ? 450 : 0) + (s.scam > 0 ? 500 : 0); },
  get passive() { return this.s.rentals * 800 + this.s.agents * 900; },
  get runway() { const n = this.overhead - this.passive / 4; return n <= 0 ? 99 : this.s.cash / n; },
  get cap() { return this.s.hire.asst ? 14 : 6; },
  lead(n, who, rate, truth) { if (this.s.leads.some((l) => l.n === n)) return; this.s.leads.push({ n, who, rate, truth, heat: 100, called: 0 }); },
  deal(n, net, weeks, id) { this.s.deals.push({ n, net, weeks, id }); },
  marketName() { const m = this.s.market; return m > .33 ? "Seller's market" : m < -.33 ? "Buyer's market" : 'Balanced market'; },
  tier() { const s = this.s; return this.passive >= s.monthly ? 'Investor' : s.agents ? 'Rainmaker' : s.hire.asst ? 'Team Lead' : 'Solo Agent'; },
  call(l) { l.called = 1; l.heat = Math.min(100, l.heat + 40); this.s.wk++; this.s.total++; this.s.energy = Math.max(0, this.s.energy - 6); this.s.hour += .35; },
  endWeek(rand = Math.random) {
    const s = this.s, log = []; let inc = 0; const add = (t, k = 'info') => log.push({ t, k });
    for (const d of s.deals) d.weeks--; for (const d of s.deals.filter((d) => d.weeks <= 0)) { inc += d.net; s.closed++; s.earned += d.net; add(`${d.n} closed. ${fmt(d.net)} to you.`, 'good'); } s.deals = s.deals.filter((d) => d.weeks > 0);
    const work = s.leads.filter((l) => l.called).length; if (work > this.cap) add(`You tried to work ${work} people at once. Some follow-up slipped. An assistant would have caught it.`, 'bad');
    let n = 0; for (const l of [...s.leads]) {
      const auto = s.hire.crm && l.rate !== 'A', on = l.called || auto; if (l.called) n++;
      if (!on || n > this.cap) { l.heat -= l.truth === 'A' ? 50 : l.truth === 'B' ? 34 : 20; if (l.heat <= 0) { s.leads.splice(s.leads.indexOf(l), 1); add(`${l.n} went with someone who called back.`, 'bad'); } continue; }
      const fit = l.rate === l.truth ? 1 : .55, m = 1 + s.market * .25 + (s.hire.asst ? .12 : 0) + (s.met.linda ? .08 : 0), r = rand();
      if (l.truth === 'A' && r < .52 * fit * m) { s.leads.splice(s.leads.indexOf(l), 1); this.deal(l.n, NET * (.85 + rand() * .35), 4, l.who); add(`${l.n} signed with you. Closing in about a month.`, 'good'); }
      else if (l.truth === 'B' && r < .42 * fit * m) { l.truth = 'A'; if (l.called) l.rate = 'A'; add(`${l.n} is ready now. That's an A.`, 'good'); } else if (l.truth === 'C' && r < .2 * m) { l.truth = 'B'; if (l.called) l.rate = 'B'; add(`${l.n} is getting closer. B now.`); }
      l.called = 0;
    } for (const l of s.leads) l.called = 0;
    if (s.builder) { if (s.hire.asst) { if (--s.builder.wk <= 0 && s.builder.n > 0) { s.builder.n--; s.builder.wk = 3; this.deal("One of Dale's new homes", NET * 1.15, 3); add("A home on Dale's ridge went under contract.", 'good'); } } else if (++s.builder.miss >= 4) { s.builder = null; add("You missed four Monday reports. Dale gave the homes to someone else. The deal was good. The timing wasn't.", 'bad'); } else add("Dale's Monday report was late. You need help on the paperwork.", 'bad'); }
    if (s.scam > 0) { s.scam--; add("The lead package took another $500. Nobody called those leads back in time.", 'bad'); }
    if (!s.wk) add("No lead generation this week. That won't hurt until about a month from now. Then it will.", 'bad'); else add(`${s.wk} real conversation${s.wk > 1 ? 's' : ''} this week.`);
    const pas = this.passive / 4, out = this.overhead; s.cash += inc + pas - out; add(`Living and overhead: ${fmt(out)}.${pas ? ` Passive income: ${fmt(pas)}.` : ''}`);
    s.market = Math.max(-1, Math.min(1, s.market + (rand() - .5) * .35)); s.week++; s.wk = 0; s.hour = 8.6; s.energy = 100; s.score = Math.round(s.closed * 100 + s.total * 5 + this.passive / 10 + Object.values(s.talks).reduce((a, t) => a + (t.pts || 0) * 10, 0)); s.log = log; this.save(); return { log, inc, broke: s.cash < 0, free: this.passive >= s.monthly };
  },
  SHOP: [
    ['crm', 'Contact system', 300, 'Follows up with your B and C leads so they stay warm. $25 a week.', (s) => !s.hire.crm, (s) => s.hire.crm = 1, "Right first buy. Follow-up is what you drop first when you're busy."],
    ['asst', 'Assistant', 5000, 'Work twice the leads and carry builder paperwork. $450 a week.', (s) => !s.hire.asst, (s) => s.hire.asst = 1, 'Leverage. Now your hours go to conversations.', (s) => s.closed < 1 && "Close at least one first. Hiring before you have income is how new agents go broke twice as fast."],
    ['agent', "Buyer's agent", 8000, 'About $900 a month to you from deals you never touch.', (s) => s.agents < 4, (s) => s.agents++, 'Income that does not need you in the car.', (s) => !s.hire.asst && 'You need an assistant first. A team without support is just more people waiting on you.'],
    ['rental', 'Rental duplex', 25000, 'Down payment. Nets about $800 a month.', (s) => s.rentals < 8, (s) => s.rentals++, 'This is the way off the wheel.', (s) => s.cash < 25000 + 5400 && 'Keep a month of living costs after the down payment, or one bad week takes the house and you with it.'],
  ],
};
