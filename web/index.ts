/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark of its owners. */
/**
 * PEPPERMINT: a Christmas gremlin who plays happy tricks on the console (user, 2026-12-19: "Peppermint is a christmas
 * gremelin that does funny things to the gui", "I really like candy cane mode"). The tricks come from a list of studio
 * pranks the user brought: candy canes hung on the faders, reindeer on the scribble strips, a lighting gel slipped on,
 * a peppermint swirl for the colour bars, a line in the teleprompter, sleigh bells.
 *
 * Rules: every trick is on the screen only and goes away by itself (or with a click). Peppermint never touches the
 * audio, the Tap or a setting. He visits from 1 December to 6 January unless switched off; he can be switched on any
 * day (SETTINGS ▸ THEME ▸ PEPPERMINT). CANE: candy cane mode, kept on (striped fader caps, lit keys and module tops).
 *
 * He is tiny (40 × 54 px; user: "tiny", "like 100 pixels max"). He walks along the top of a row of modules and, as he
 * walks, everything under his path goes peppermint (user: "as it walks things go peppermint", "all the lights… etc"):
 * the keys, the lamps, the fader caps, the meters, the module tops; they go back half a minute after he has passed.
 * Halfway, or when clicked, he plays one trick, then walks off the screen. He strings up Christmas lights as he goes
 * (user: "peppermint also strings up light"): swags of twinkling bulbs along the module tops behind him, taken down
 * half a minute after he has gone. And he hangs onto a VU meter (user: "and hangs onto the VU meter as well"): by
 * both hands from its bottom edge, swinging, the meter gone peppermint, until a click or 12 s.
 *
 *   xtm.peppermint       'on' | 'off' (unset: the season decides)
 *   xtm.peppermint.cane  '1': candy cane mode stays on
 */

import './peppermint.css';

const KEY = 'xtm.peppermint', CANE = 'xtm.peppermint.cane';
const get = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const put = (k: string, v: string | null) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* storage blocked */ } };

/** True from 1 December to 6 January. */
function season(d = new Date()): boolean { return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6); }
/** True when Peppermint visits. */
export function peppermintOn(): boolean { const v = get(KEY); return v === 'on' || (v !== 'off' && season()); }
const caneKept = () => get(CANE) === '1';

/** Peppermint himself, about 48 px tall: green tunic with a zig-zag hem, striped tights, the floppy hat and its bell. */
const ELF = `<svg viewBox="0 0 60 80" width="40" height="54" aria-hidden="true">
  <defs><pattern id="pepLegs" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="6" height="6" fill="#fff"/><rect width="3" height="6" fill="#d4142a"/></pattern></defs>
  <path d="M18 24 Q22 2 46 6 Q52 8 50 14 Q38 10 40 24Z" fill="#1f8a3b"/><circle cx="50" cy="15" r="3.4" fill="#f4c430" stroke="#a07c10" stroke-width="0.8"/>
  <rect x="16" y="22" width="26" height="4" rx="2" fill="#fff"/>
  <path d="M13 34 L17 30 L17 38Z M45 34 L41 30 L41 38Z" fill="#f2c9a5"/>
  <circle cx="29" cy="34" r="12" fill="#f8d7b8"/><circle cx="24.5" cy="32" r="1.6" fill="#222"/><circle cx="33.5" cy="32" r="1.6" fill="#222"/>
  <circle cx="22" cy="37" r="2.2" fill="#f19a9a" opacity="0.7"/><circle cx="36" cy="37" r="2.2" fill="#f19a9a" opacity="0.7"/>
  <path d="M24 39 Q29 44 34 39" fill="none" stroke="#7a2b2b" stroke-width="1.5" stroke-linecap="round"/>
  <path class="pep-arm-down" d="M16 49 L10 60 M42 49 L48 60" stroke="#1f8a3b" stroke-width="5" stroke-linecap="round"/>
  <path class="pep-arm-up" d="M17 49 L12 30 L12 12 M41 49 L46 30 L46 12" fill="none" stroke="#1f8a3b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle class="pep-arm-up" cx="12" cy="11" r="3" fill="#f8d7b8"/><circle class="pep-arm-up" cx="46" cy="11" r="3" fill="#f8d7b8"/>
  <path d="M15 47 H43 L45 62 L41 59 L37 63 L33 59 L29 63 L25 59 L21 63 L17 59 L13 62Z" fill="#1f8a3b"/>
  <rect x="15" y="53" width="28" height="3.5" fill="#222"/><rect x="26" y="52.5" width="6" height="4.5" fill="none" stroke="#f4c430" stroke-width="1.2"/>
  <rect x="20" y="62" width="6" height="12" fill="url(#pepLegs)"/><rect x="32" y="62" width="6" height="12" fill="url(#pepLegs)"/>
  <path d="M26 74 H16 Q13 74 14 71 M32 74 H42 Q45 74 44 71" fill="none" stroke="#7a1010" stroke-width="3" stroke-linecap="round"/>
</svg>`;
/** A candy cane, hung by its crook. */
const CANE_SVG = `<svg viewBox="0 0 24 60" width="20" height="50" aria-hidden="true">
  <defs><pattern id="pepCaneStripe" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="6" height="6" fill="#fff"/><rect width="3" height="6" fill="#d4142a"/></pattern></defs>
  <path d="M17 58 V14 A8 8 0 0 0 1 14 V18" fill="none" stroke="#7a0c18" stroke-width="7" stroke-linecap="round"/>
  <path d="M17 58 V14 A8 8 0 0 0 1 14 V18" fill="none" stroke="url(#pepCaneStripe)" stroke-width="5.5" stroke-linecap="round"/></svg>`;
/** The peppermint swirl, for the colour bars. */
const SWIRL = `<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle r="48" fill="#fff" stroke="#d9d9d9" stroke-width="2"/>${
  Array.from({ length: 8 }, (_, i) => `<path d="M0 0 Q20 -10 46 -14 A48 48 0 0 1 40 26 Q18 12 0 0Z" fill="#d4142a" transform="rotate(${i * 45})"/>`).join('')
}<circle r="7" fill="#fff"/></svg>`;
/** The patterns the candy cane mode fills with (the fader caps take url(#pepCaneCap)). */
const DEFS = `<svg id="pep-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <pattern id="pepCaneCap" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#fdfdfd"/><rect width="5" height="10" fill="#d4142a"/></pattern></defs></svg>`;

const REINDEER = ['DASHER', 'DANCER', 'PRANCER', 'VIXEN', 'COMET', 'CUPID', 'DONNER', 'BLITZEN', 'RUDOLPH'];
const PROMPTER = [
  'NORTH POLE BUREAU · and in breaking news: don\'t forget to leave out extra shortbread tonight',
  'NORTH POLE BUREAU · needs more cowbell… or sleigh bell',
  'NORTH POLE BUREAU · the sleigh is go for launch: all reindeer report to the patchbay',
  'NORTH POLE BUREAU · weather: 100% chance of peppermint',
];

/** The modules that are on the screen now. */
function shownMods(): HTMLElement[] {
  const H = innerHeight, W = innerWidth;
  return Array.from(document.querySelectorAll<HTMLElement>('.wbs-mod')).filter((m) => {
    const r = m.getBoundingClientRect();
    return r.width > 40 && r.height > 80 && r.bottom > 0 && r.right > 0 && r.top < H && r.left < W && !m.closest('dialog, [hidden]');
  });
}
const pick = <T>(a: T[]): T | undefined => a[Math.floor(Math.random() * a.length)];
/** Puts a fixed box on the page, gone after `ms` or a click. */
function sticker(cls: string, html: string, ms: number, place: (el: HTMLElement) => void): HTMLElement {
  const el = document.createElement('div');
  el.className = `pep-sticker ${cls}`; el.innerHTML = html; el.title = 'Peppermint was here (click: away)';
  place(el); document.body.append(el);
  const gone = () => el.remove();
  el.addEventListener('click', gone);
  setTimeout(gone, ms);
  return el;
}

/** The tricks. Each one is on the screen only and undoes itself. */
const TRICKS: Record<string, () => boolean> = {
  // candy cane mode for half a minute (kept on with the CANE key)
  cane: () => {
    if (caneKept()) return false;
    document.documentElement.classList.add('pep-cane');
    setTimeout(() => { if (!caneKept()) document.documentElement.classList.remove('pep-cane'); }, 30_000);
    return true;
  },
  // a candy cane hung on a fader cap: it rides the cap as the fader moves
  hook: () => {
    const caps = Array.from(document.querySelectorAll<HTMLElement>('.pgf-cap')).filter((c) => { const r = c.getBoundingClientRect(); return r.width > 8 && r.top > 0 && r.bottom < innerHeight; });
    const cap = pick(caps);
    if (!cap) return false;
    const el = sticker('pep-hook', CANE_SVG, 30_000, () => {});
    const ride = () => {
      if (!el.isConnected) return;
      const r = cap.getBoundingClientRect();
      el.style.left = `${r.right - 6}px`; el.style.top = `${r.top + r.height * 0.3}px`;
      requestAnimationFrame(ride);
    };
    ride();
    return true;
  },
  // the reindeer on the scribble strips (the model numbers on the module tops)
  reindeer: () => {
    const tops = shownMods().map((m) => m.querySelector<HTMLElement>(':scope > .wbs-mod-top > span:last-child')).filter((s): s is HTMLElement => !!s && !s.children.length).slice(0, 9);
    if (!tops.length) return false;
    const was = tops.map((s) => s.textContent ?? '');
    tops.forEach((s, i) => { s.textContent = REINDEER[i]; s.classList.add('pep-deer'); });
    setTimeout(() => tops.forEach((s, i) => { if (s.textContent === REINDEER[i]) s.textContent = was[i]; s.classList.remove('pep-deer'); }), 20_000);
    return true;
  },
  // a red gel on one module, a green gel on the next, for ten seconds
  gel: () => {
    const mods = shownMods();
    if (mods.length < 2) return false;
    const i = Math.floor(Math.random() * (mods.length - 1));
    const two = [mods[i], mods[i + 1]];
    two[0].classList.add('pep-gel-red'); two[1].classList.add('pep-gel-green');
    setTimeout(() => two.forEach((m) => m.classList.remove('pep-gel-red', 'pep-gel-green')), 10_000);
    return true;
  },
  // the colour bars swapped for a spinning peppermint swirl
  swirl: () => {
    const m = pick(shownMods());
    if (!m) return false;
    const r = m.getBoundingClientRect(), d = Math.min(r.width, r.height, 220) * 0.8;
    sticker('pep-swirl', SWIRL, 12_000, (el) => Object.assign(el.style, { left: `${r.left + r.width / 2 - d / 2}px`, top: `${r.top + r.height / 2 - d / 2}px`, width: `${d}px`, height: `${d}px` }));
    return true;
  },
  // one line in the teleprompter, crawling along the top
  prompter: () => {
    sticker('pep-prompter', `<span>${pick(PROMPTER)}</span>`, 20_000, () => {});
    return true;
  },
  // sleigh bells: the keys on the screen jingle
  bells: () => {
    const keys = Array.from(document.querySelectorAll<HTMLElement>('.wbs-key')).filter((k) => { const r = k.getBoundingClientRect(); return r.width > 0 && r.top > 0 && r.bottom < innerHeight; }).slice(0, 60);
    if (!keys.length) return false;
    keys.forEach((k, i) => { k.style.animationDelay = `${(i % 7) * 60}ms`; k.classList.add('pep-jingle'); });
    setTimeout(() => keys.forEach((k) => { k.classList.remove('pep-jingle'); k.style.animationDelay = ''; }), 4_000);
    return true;
  },
};

/** The VU meters on the screen: the rack VUs and the big meters. */
function shownVus(): Element[] {
  return Array.from(document.querySelectorAll('.ir-vu-card, .xt-face')).filter((v) => {
    const r = v.getBoundingClientRect();
    return r.width > 40 && r.height > 24 && r.top > 0 && r.bottom < innerHeight - 70 && r.left > 0 && r.right < innerWidth;
  });
}
/** Peppermint hangs by both hands from the bottom of a VU meter, swinging; the meter goes peppermint meanwhile. */
TRICKS.hang = () => {
  const v = pick(shownVus());
  if (!v) return false;
  const r = v.getBoundingClientRect();
  v.classList.add('pep-minted');
  const el = sticker('pep-hang', ELF, 12_000, (e) => Object.assign(e.style, { left: `${r.left + r.width / 2 - 20}px`, top: `${r.bottom - 12}px` }));
  el.title = 'Peppermint hangs on the VU meter (click: let go)';
  const off = () => v.classList.remove('pep-minted');
  el.addEventListener('click', off);
  setTimeout(off, 12_000);
  return true;
};

/** Plays trick `name`, or one at random that can play now. */
export function peppermintTrick(name?: string): string | null {
  const order = name ? [name] : Object.keys(TRICKS).sort(() => Math.random() - 0.5);
  for (const k of order) if (TRICKS[k]?.()) return k;
  return null;
}

/** What goes peppermint under his feet: the lights and everything that lights. */
const MINT = '.ir-vu-card, .ir-vu-lamp, .xt-face, .wbs-key, .pgf, [class*="lamp"], [class*="-led"], .led, canvas, img, svg, .wbs-mod-top, .wbs-screw, [class*="dot"], .stc-hand';
/** Turns peppermint everything in the modules below `x` (from the row's top at `y`) and turns it back 30 s on. */
function mintAt(x: number, y: number): void {
  for (const m of shownMods()) {
    const r = m.getBoundingClientRect();
    if (x < r.left || x > r.right || y < r.top - 30 || y > r.bottom) continue;
    m.querySelectorAll<Element>(MINT).forEach((e) => {
      if (e.classList.contains('pep-minted') || (e.tagName === 'svg' && e.parentElement?.closest('svg'))) return;
      const q = e.getBoundingClientRect();
      if (q.width && q.left < x + 14 && q.right > x - 14) {
        e.classList.add('pep-minted');
        setTimeout(() => e.classList.remove('pep-minted'), 30_000);
      }
    });
  }
}

const BULBS = ['#ff2a3d', '#2adf5a', '#ffd23a', '#3aa8ff', '#ff8a1f', '#ff5ad1'];
/** A string of Christmas lights along `y`, from `a` to `b` (swags of 64 px, a bulb every 16 px). */
function lightsSvg(a: number, b: number, y: number): string {
  const x0 = Math.min(a, b), x1 = Math.max(a, b), SW = 64, n = Math.max(1, Math.round((x1 - x0) / SW));
  const w = (x1 - x0) / n;
  let d = `M0 4`, bulbs = '';
  for (let i = 0; i < n; i++) {
    const s = i * w;
    d += ` Q${(s + w / 2).toFixed(1)} 22 ${(s + w).toFixed(1)} 4`;
    for (let j = 1; j < 4; j++) {
      const t = j / 4, x = s + t * w, yy = 4 + 2 * t * (1 - t) * 18; // the curve's height at t
      bulbs += `<g transform="translate(${x.toFixed(1)} ${yy.toFixed(1)})"><rect x="-1.5" y="0" width="3" height="3" fill="#2a4a2a"/><ellipse class="pep-bulb" cy="6.5" rx="3" ry="4.4" fill="${BULBS[(i * 3 + j) % BULBS.length]}" style="animation-delay:${((i * 3 + j) % 5) * 0.23}s"/></g>`;
    }
  }
  return `<svg width="${(x1 - x0).toFixed(0)}" height="34" style="left:${x0.toFixed(0)}px;top:${(y - 4).toFixed(0)}px" aria-hidden="true"><path d="${d}" fill="none" stroke="#1d3a1d" stroke-width="1.4"/>${bulbs}</svg>`;
}

let elf: HTMLElement | null = null;
/** Peppermint walks along the top of a row of modules, minting all under him; halfway (or clicked) he plays a trick. */
export function peppermintVisit(opts: { ltr?: boolean } = {}): void {
  if (elf || document.hidden) return;
  const m = pick(shownMods().filter((x) => x.getBoundingClientRect().top > 60));
  if (!m) return;
  const y = m.getBoundingClientRect().top;
  const ltr = opts.ltr ?? Math.random() < 0.5, W = innerWidth, run = 14_000 + Math.random() * 6_000;
  const el = document.createElement('button');
  el.type = 'button'; el.className = `pep-elf${ltr ? '' : ' pep-left'}`; el.innerHTML = ELF;
  el.title = 'Peppermint! (click him)'; el.setAttribute('aria-label', 'Peppermint, the Christmas gremlin');
  el.style.top = `${y - 52}px`;
  document.body.append(el);
  elf = el;
  // the lights he strings up behind him; down 30 s after he has gone
  const lights = document.createElement('div');
  lights.className = 'pep-lights'; lights.title = 'Peppermint strung these up (click: down)';
  lights.addEventListener('click', () => lights.remove());
  document.body.append(lights);
  const x0 = ltr ? 0 : W;
  let played = false, t0 = performance.now(), last = 0;
  const trick = () => {
    if (played) return;
    played = true;
    const did = (Math.random() < 0.4 && peppermintTrick('hang')) || peppermintTrick();
    el.dataset.says = did ? 'hee hee!' : 'ho ho!';
    setTimeout(() => delete el.dataset.says, 1_800);
  };
  el.addEventListener('click', () => { trick(); el.classList.add('pep-hop'); setTimeout(() => el.classList.remove('pep-hop'), 500); t0 -= run * 0.25; });
  const step = (now: number) => {
    if (!el.isConnected) return;
    const k = (now - t0) / run;
    if (k >= 1) { el.remove(); if (elf === el) elf = null; setTimeout(() => { lights.classList.add('pep-down'); setTimeout(() => lights.remove(), 1_200); }, 30_000); return; }
    const x = ltr ? -40 + k * (W + 80) : W + 40 - k * (W + 80);
    el.style.left = `${x - 20}px`;
    if (now - last > 90) { last = now; mintAt(x, y); lights.innerHTML = lightsSvg(x0, Math.max(0, Math.min(W, x)), y); }
    if (k > 0.5) trick();
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/**
 * Peppermint brings a coffee cup (user, 2026-12-19: "every hour it adds a coffee cup somewhere by peppermint"): he pops
 * up beside the point (x, y) of the screen, says what the hour is, puts the cup down (`drop` runs halfway) and hops off.
 * Gives false when he is not visiting (switched off, or out of season): the caller drops the cup alone.
 */
export function peppermintBrings(x: number, y: number, says: string, drop: () => void): boolean {
  if (!peppermintOn() || document.hidden) { return false; }
  const el = document.createElement('button');
  el.type = 'button'; el.className = 'pep-elf pep-brings'; el.innerHTML = ELF;
  el.title = 'Peppermint brings a coffee for the hour'; el.setAttribute('aria-label', 'Peppermint, the Christmas gremlin');
  el.style.left = `${Math.max(0, Math.min(innerWidth - 40, x - 20))}px`; el.style.top = `${Math.max(0, y - 54)}px`;
  el.dataset.says = says;
  document.body.append(el);
  const away = () => el.remove();
  el.addEventListener('click', away);
  setTimeout(drop, 900);
  setTimeout(() => { delete el.dataset.says; el.classList.add('pep-hop'); }, 2_600);
  setTimeout(away, 3_200);
  return true;
}

let timer = 0;
/** The next visit: three to seven minutes on. */
function plan(first = false): void {
  clearTimeout(timer);
  if (!peppermintOn()) return;
  timer = window.setTimeout(() => { peppermintVisit(); plan(); }, first ? 45_000 : (3 + Math.random() * 4) * 60_000);
}

function paintCane(): void { document.documentElement.classList.toggle('pep-cane', caneKept()); }

/** The PEPPERMINT and CANE keys (SETTINGS ▸ THEME). */
export function mountPeppermintKeys(host: HTMLElement): void {
  host.classList.add('pep-keys');
  host.innerHTML = `<button type="button" class="wbs-key set-latch" data-pep="on" title="Peppermint, the Christmas gremlin: lit, he visits now and then and plays a trick on the screen (never on the sound). Unlit outside 1 Dec - 6 Jan unless you light it">PEPPERMINT</button>
    <button type="button" class="wbs-key set-latch" data-pep="cane" title="Candy cane mode: striped fader caps, lit keys and module tops">CANE</button>`;
  const paint = () => host.querySelectorAll<HTMLElement>('[data-pep]').forEach((b) => {
    const on = b.dataset.pep === 'on' ? peppermintOn() : caneKept();
    b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on));
  });
  host.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-pep]');
    if (!b) return;
    if (b.dataset.pep === 'on') {
      const on = !peppermintOn();
      put(KEY, on === season() ? null : on ? 'on' : 'off');
      if (on) { plan(); setTimeout(peppermintVisit, 600); } else { clearTimeout(timer); elf?.remove(); elf = null; }
    } else { put(CANE, caneKept() ? null : '1'); paintCane(); }
    paint();
  });
  paint();
}

/** Starts Peppermint: the patterns, candy cane mode if kept, the first visit. */
export function initPeppermint(): void {
  if (!document.getElementById('pep-defs')) document.body.insertAdjacentHTML('beforeend', DEFS);
  paintCane();
  plan(true);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !timer) plan(); });
  (window as unknown as { xtmPeppermint?: object }).xtmPeppermint = { visit: peppermintVisit, trick: peppermintTrick, brings: peppermintBrings };
}
