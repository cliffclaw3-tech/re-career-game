// Hands-on walkthrough: Ray names one control, waits for you to do it, then moves on. Plus the controls card.
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { } } };
const K = (s) => `<kbd>${s}</kbd>`;
export function controls(touch) {
  const row = (k, t) => `<div><span>${k}</span><p>${t}</p></div>`;
  if (touch) return `<h3>Getting around</h3><div class="keys">${row('Left thumb', 'Walk. Push all the way to run.')}${row('Drag right side', 'Look around.')}${row(K('Act'), 'Talk, knock, pick up, shove, get in the car.')}${row(K('Phone'), 'Your people, money and map.')}</div><h3>Sign War</h3><div class="keys">${row(K('Act'), 'Plant, pull or guard a sign. Shove or swing at a rival.')}${row(K('Horn'), 'Air horn. Rivals nearby run off.')}</div>`;
  return `<h3>Getting around</h3><div class="keys">${row(K('←') + K('→'), 'Look left and right')}${row(K('↑'), 'Walk forward')}${row(K('↓'), 'Turn around')}${row(K('Shift'), 'Hold to run')}${row(K('Space'), 'Jump, or skip a line someone is saying')}${row(K('E'), 'Talk, knock, pick up, get in the car')}${row('Drag mouse', 'Look anywhere')}</div>
  <h3>Your phone</h3><div class="keys">${row(K('Tab'), 'Open or close it')}${row(K('M'), 'Go straight to the map')}${row('Style', 'Change clothes. A phone tab, or the Cloth & Thread shop.')}${row(K('N'), 'Sound on or off')}${row(K('?'), 'This screen')}</div>
  <h3>Talking</h3><div class="keys">${row(K('1') + K('2') + K('3'), 'Pick what to say, or click it')}</div>
  <h3>Driving</h3><div class="keys">${row(K('↑') + K('↓'), 'Gas and brake')}${row(K('←') + K('→'), 'Steer')}${row(K('Space'), 'Handbrake')}${row(K('H'), 'Horn')}${row(K('E'), 'Get out, once stopped')}</div>
  <h3>Sign War</h3><div class="keys">${row(K('E'), 'Shove a rival. Plant, pull or guard a sign. Pick up a weapon.')}${row(K('X') + ' or click', 'Swing your weapon')}${row(K('Q'), 'Air horn')}${row(K('F'), 'Set a sprinkler at your own sign')}</div>`;
}
export function makeGuide(c) { // c: { G, $, me, ctl, audio, touch, keys, pressed }
  const { G, $, audio, touch } = c, el = $('guide'), g = { on: false }; let L = [], i = 0, s = {}, wait = 0, voice = null, end = null;
  const me = () => G.me, moved = () => Math.hypot(me().p.x - s.x, me().p.z - s.z);
  const basics = [
    { v: 'turn', t: touch ? 'Drag the right side of the screen to look around' : `Look around with ${K('←')} and ${K('→')}`, ok: () => s.turn > 1 },
    { v: 'walk', t: touch ? 'Push the left circle to walk' : `Walk forward with ${K('↑')}`, ok: () => s.dist > 3 },
    ...(touch ? [] : [{ v: 'back', t: `Turn around with ${K('↓')}`, ok: () => s.back > .7 }]),
  ];
  const career = [...basics,
    { v: 'run', t: touch ? 'Push the circle all the way out to run' : `Hold ${K('Shift')} while you walk to run`, ok: () => s.run > .8 },
    { v: 'phone', t: touch ? 'Tap Phone. Then tap Close to put it away' : `Press ${K('Tab')} for your phone, then ${K('Tab')} again to put it away`, ok: () => s.phone && G.mode === 'walk' },
    { v: 'ray', t: touch ? 'Follow the red marker to Ray and tap Act' : `Follow the red marker to Ray and press ${K('E')}`, ok: () => G.mode === 'talk', skip: () => G.B.s.met.ray },
    { v: 'car', t: touch ? 'Walk to your blue car and tap Act' : `Walk to your blue car and press ${K('E')}`, ok: () => G.mode === 'drive', mark: () => [G.car.p.x, 0, G.car.p.z] },
    { v: 'drive', t: touch ? 'Drive with the circle. Stop, then tap Act to get out' : `${K('↑')} gas, ${K('↓')} brake, ${K('←')}${K('→')} steer. Stop, then ${K('E')} to get out`, ok: () => G.mode === 'walk' && s.t > 1 },
    { v: 'done', t: touch ? 'You know the controls. Go meet somebody' : `That's it. Press ${K('?')} any time to see the controls`, ok: () => s.t > 7 }];
  const vince = () => G.war.rivals[0], war = [...basics,
    { v: 'w_shove', t: touch ? 'Walk up to Vince and tap Act to shove him' : `Walk up to Vince and press ${K('E')} to shove him`, ok: () => G.war.checks > 0 || G.war.hits > 0, mark: () => [vince().p.x, 0, vince().p.z], begin: () => G.war.stage('shove') },
    { v: 'w_pick', t: touch ? 'Stand on the glowing ring and tap Act' : `Stand on the glowing ring and press ${K('E')} to pick up the weapon`, ok: () => me().weapon, mark: () => G.war.stage('bat') },
    { v: 'w_swing', t: touch ? 'Get close to Vince and tap Act to swing' : `Click the mouse or press ${K('X')} to swing`, ok: () => me().swing > 0, begin: () => touch && G.war.stage('shove') },
    { v: 'w_yard', t: touch ? 'Follow the marker to your sign, tap Act, and answer the homeowner' : `Press ${K('E')} at your sign and answer the homeowner`, ok: () => G.war.notes.length > 0 && !G.war.asking, mark: () => G.war.stage('yard') },
    { v: 'w_horn', t: touch ? 'Tap Horn to scare off anyone close' : `Press ${K('Q')} for the air horn`, ok: () => s.horn },
    { v: 'w_car', t: `Steal their signs and get them to your car for 25 points. ${touch ? '' : `Press ${K('Enter')} when you're ready`}`, go: 1, ok: () => s.go }];
  const show = () => { const n = L[i]; s = { x: me().p.x, z: me().p.z, a: c.ctl.yaw, turn: 0, dist: 0, back: 0, run: 0, t: 0, horn: 0, go: 0, phone: 0 }; n.begin?.(); el.classList.remove('ok'); $('gText').innerHTML = n.t; $('gDots').innerHTML = L.map((_, k) => `<i class="${k < i ? 'd' : k === i ? 'n' : ''}"></i>`).join(''); $('gGo').hidden = !n.go; el.hidden = false; voice?.stop(); voice = null; if (!touch && audio.ok) { const at = i; audio.say('guide', n.v, '').then((h) => { if (g.on && at === i) voice = h; else h.stop(); }); } };
  const stop = () => { g.on = false; el.hidden = true; voice?.stop(); voice = null; store.set('agent-tut-' + g.kind, '1'); store.set('agent-tut-moves', '1'); const f = end; end = null; f?.(); };
  g.seen = (k) => store.get('agent-tut-' + k) === '1';
  g.start = (kind, done) => { g.kind = kind; end = done; L = (kind === 'war' ? war : career).filter((n) => !n.skip?.() && !(kind === 'war' && basics.includes(n) && g.seen('moves'))); i = 0; wait = 0; g.on = true; show(); };
  g.mark = () => g.on ? L[i].mark?.() || null : null;
  g.step = (dt) => {
    if (!g.on) return; const hide = ['talk', 'card', 'phone', 'wait'].includes(G.mode) && L[i].v !== 'phone' || G.mode === 'card'; el.hidden = hide; const n = L[i], k = c.keys; if (wait > 0) { if ((wait -= dt) <= 0) { if (++i >= L.length) return stop(); show(); } return; }
    if (G.mode !== 'card') s.t += dt; s.turn += Math.abs(Math.atan2(Math.sin(c.ctl.yaw - s.a), Math.cos(c.ctl.yaw - s.a))); s.a = c.ctl.yaw; const m = moved(); if (m > 0 && m < 3) s.dist += m; s.x = me().p.x; s.z = me().p.z; if (k.ArrowDown || k.KeyS) s.back += dt; if (G.mode === 'walk' && c.ctl.sp > 3) s.run += dt; if (G.mode === 'phone') s.phone = 1; if (c.pressed.has('KeyQ')) s.horn = 1; if (n.go && (c.pressed.has('Enter') || c.pressed.has('NumpadEnter'))) s.go = 1;
    if (n.ok()) { el.classList.add('ok'); audio.chime(); wait = n.go || n.v === 'done' ? .05 : .9; }
  };
  $('gSkip').onclick = () => stop(); $('gGo').onclick = () => { s.go = 1; };
  return g;
}
