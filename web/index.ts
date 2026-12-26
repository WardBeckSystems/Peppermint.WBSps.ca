/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark of its owners. */
/**
 * PEPPERMINT: a Christmas gremlin who plays happy tricks on the console (user, 2026-12-19: "Peppermint is a christmas
 * gremelin that does funny things to the gui", "I really like candy cane mode"). The tricks come from a list of studio
 * pranks the user brought: candy canes hung on the faders, reindeer on the scribble strips, a lighting gel slipped on,
 * a peppermint swirl for the colour bars, a line in the teleprompter, sleigh bells.
 *
 * Rules: every trick is on the screen only and goes away by itself (or with a click). Peppermint never touches the
 * audio, the Tap or a setting. He visits from 1 December to 6 January unless switched off; he can be switched on any
 * day (SETTINGS ▸ THEME ▸ PEPPERMINT). CANE: candy cane mode, kept on (striped fader caps, lit keys and module tops,
 * and the VU meter needles candy canes: user, 2026-12-20: "peppermint should change the VU meter needles to candy canes").
 *
 * He is tiny (40 × 54 pixels; user: "tiny", `"like 100 pixels max"`). He walks along the top of a row of modules and, as he
 * walks, everything under his path goes peppermint (user: "as it walks things go peppermint", "all the lights…" and so on):
 * the keys, the lamps, the fader caps, the meters, the module tops; they go back half a minute after he has passed.
 * Halfway, or when clicked, he plays one trick, then walks off the screen. He strings up Christmas lights as he goes
 * (user: "peppermint also strings up light"): swags of twinkling bulbs along the module tops behind him, taken down
 * half a minute after he has gone. And he hangs onto a VU (Volume Unit) meter (user: "and hangs onto the VU meter as well"): by
 * both hands from its bottom edge, swinging, the meter gone peppermint, until a click or 12 seconds.
 *
 *   xtm.peppermint       'on' | 'off' (unset: the season decides)
 *   xtm.peppermint.cane  '1': candy cane mode stays on
 */

import './peppermint.css';

const KEY = 'xtm.peppermint', CANE = 'xtm.peppermint.cane';
const get = (storageKey: string) => { try { return localStorage.getItem(storageKey); } catch { return null; } };
const put = (storageKey: string, value: string | null) => { try { if (value === null) localStorage.removeItem(storageKey); else localStorage.setItem(storageKey, value); } catch { /* storage blocked */ } };

/** True from 1 December to 6 January. */
function season(date = new Date()): boolean { return date.getMonth() === 11 || (date.getMonth() === 0 && date.getDate() <= 6); }
/** True when Peppermint visits. */
export function peppermintOn(): boolean { const value = get(KEY); return value === 'on' || (value !== 'off' && season()); }
const caneKept = () => get(CANE) === '1';

/** Peppermint himself, about 48 pixels tall: green tunic with a zig-zag hem, striped tights, the floppy hat and its bell. */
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
  Array.from({ length: 8 }, (_, swirlIndex) => `<path d="M0 0 Q20 -10 46 -14 A48 48 0 0 1 40 26 Q18 12 0 0Z" fill="#d4142a" transform="rotate(${swirlIndex * 45})"/>`).join('')
}<circle r="7" fill="#fff"/></svg>`;
/** The patterns the candy cane mode fills with (the fader caps take url(#pepCaneCap)). */
const PATTERN_DEFINITIONS = `<svg id="pep-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  <pattern id="pepCaneCap" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#fdfdfd"/><rect width="5" height="10" fill="#d4142a"/></pattern>
  <pattern id="pepCaneNeedle" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="14" height="14" fill="#fdfdfd"/><rect width="7" height="14" fill="#d4142a"/></pattern></defs></svg>`;

const REINDEER = ['DASHER', 'DANCER', 'PRANCER', 'VIXEN', 'COMET', 'CUPID', 'DONNER', 'BLITZEN', 'RUDOLPH'];
const PROMPTER = [
  'NORTH POLE BUREAU · and in breaking news: don\'t forget to leave out extra shortbread tonight',
  'NORTH POLE BUREAU · needs more cowbell… or sleigh bell',
  'NORTH POLE BUREAU · the sleigh is go for launch: all reindeer report to the patchbay',
  'NORTH POLE BUREAU · weather: 100% chance of peppermint',
];

/**
 * The page is being switched for this long after a click, a key or a resize (each view switch of the console ends with a
 * window resize). He waits meanwhile: a box read then would lay out the half-built page (issue #354).
 */
const SWITCH_QUIET_MILLISECONDS = 600;
let switchingUntil = 0;
const switching = () => performance.now() < switchingUntil;
/** Notes a switch of the page. A click on Peppermint's own things switches nothing. */
function noteSwitch(switchEvent: Event): void {
  if (switchEvent.target instanceof Element && switchEvent.target.closest('.pep-elf, .pep-box, .pep-lights, .pep-keys')) return;
  switchingUntil = performance.now() + SWITCH_QUIET_MILLISECONDS;
}

/** The modules that the IntersectionObserver reports on the screen, so that the rest of the page is never measured. */
const onScreen = new Set<HTMLElement>();
let watched = new WeakSet<Element>();
let observer: IntersectionObserver | null = null;
/** Watches each module not watched yet. Gives how many are new: the observer reports them after the next frame. */
function watchModules(): number {
  observer ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) onScreen.add(entry.target as HTMLElement); else onScreen.delete(entry.target as HTMLElement);
    }
  });
  let added = 0;
  for (const module of document.getElementsByClassName('wbs-mod')) {
    if (watched.has(module)) continue;
    watched.add(module); observer.observe(module); added++;
  }
  return added;
}
/** Stops watching (Peppermint switched off). */
function unwatchModules(): void {
  observer?.disconnect(); observer = null;
  onScreen.clear(); watched = new WeakSet<Element>();
}

type ShownModule = { module: HTMLElement; bounds: DOMRect };
/** The modules that are on the screen now, each with its box. Reads only: call it before any change to the page. */
function shownModules(): ShownModule[] {
  watchModules();
  const HEIGHT = innerHeight, WIDTH = innerWidth, shown: ShownModule[] = [];
  for (const module of onScreen) {
    if (!module.isConnected || module.closest('dialog, [hidden]')) continue;
    const bounds = module.getBoundingClientRect();
    if (bounds.width > 40 && bounds.height > 80 && bounds.bottom > 0 && bounds.right > 0 && bounds.top < HEIGHT && bounds.left < WIDTH) shown.push({ module, bounds });
  }
  // from left to right, row by row: neighbours in the list are neighbours on the screen (the two gels)
  return shown.sort((first, second) => first.bounds.top - second.bounds.top || first.bounds.left - second.bounds.left);
}
const pick = <Item>(items: Item[]): Item | undefined => items[Math.floor(Math.random() * items.length)];
/** Puts a fixed box on the page, gone after `milliseconds` or a click. */
function sticker(className: string, html: string, milliseconds: number, place: (box: HTMLElement) => void): HTMLElement {
  const box = document.createElement('div');
  box.className = `pep-box ${className}`; box.innerHTML = html; box.title = 'Peppermint was here (click: away)';
  place(box); document.body.append(box);
  const gone = () => box.remove();
  box.addEventListener('click', gone);
  setTimeout(gone, milliseconds);
  return box;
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
    const caps = Array.from(document.querySelectorAll<HTMLElement>('.pgf-cap')).filter((cap) => { const bounds = cap.getBoundingClientRect(); return bounds.width > 8 && bounds.top > 0 && bounds.bottom < innerHeight; });
    const cap = pick(caps);
    if (!cap) return false;
    const hook = sticker('pep-hook', CANE_SVG, 30_000, () => {});
    const ride = () => {
      if (!hook.isConnected) return;
      if (switching()) { requestAnimationFrame(ride); return; }
      const bounds = cap.getBoundingClientRect();
      hook.style.left = `${bounds.right - 6}px`; hook.style.top = `${bounds.top + bounds.height * 0.3}px`;
      requestAnimationFrame(ride);
    };
    ride();
    return true;
  },
  // the reindeer on the scribble strips (the model numbers on the module tops)
  reindeer: () => {
    const tops = shownModules().map(({ module }) => module.querySelector<HTMLElement>(':scope > .wbs-mod-top > span:last-child')).filter((span): span is HTMLElement => !!span && !span.children.length).slice(0, 9);
    if (!tops.length) return false;
    const was = tops.map((span) => span.textContent ?? '');
    tops.forEach((span, spanIndex) => { span.textContent = REINDEER[spanIndex]; span.classList.add('pep-deer'); });
    setTimeout(() => tops.forEach((span, spanIndex) => { if (span.textContent === REINDEER[spanIndex]) span.textContent = was[spanIndex]; span.classList.remove('pep-deer'); }), 20_000);
    return true;
  },
  // a red gel on one module, a green gel on the next, for ten seconds
  gel: () => {
    const modules = shownModules();
    if (modules.length < 2) return false;
    const first = Math.floor(Math.random() * (modules.length - 1));
    const two = [modules[first].module, modules[first + 1].module];
    two[0].classList.add('pep-gel-red'); two[1].classList.add('pep-gel-green');
    setTimeout(() => two.forEach((module) => module.classList.remove('pep-gel-red', 'pep-gel-green')), 10_000);
    return true;
  },
  // the colour bars swapped for a spinning peppermint swirl
  swirl: () => {
    const shown = pick(shownModules());
    if (!shown) return false;
    const { bounds } = shown, diameter = Math.min(bounds.width, bounds.height, 220) * 0.8;
    sticker('pep-swirl', SWIRL, 12_000, (box) => Object.assign(box.style, { left: `${bounds.left + bounds.width / 2 - diameter / 2}px`, top: `${bounds.top + bounds.height / 2 - diameter / 2}px`, width: `${diameter}px`, height: `${diameter}px` }));
    return true;
  },
  // one line in the teleprompter, crawling along the top
  prompter: () => {
    sticker('pep-prompter', `<span>${pick(PROMPTER)}</span>`, 20_000, () => {});
    return true;
  },
  // sleigh bells: the keys on the screen jingle
  bells: () => {
    const keys = Array.from(document.querySelectorAll<HTMLElement>('.wbs-key')).filter((key) => { const bounds = key.getBoundingClientRect(); return bounds.width > 0 && bounds.top > 0 && bounds.bottom < innerHeight; }).slice(0, 60);
    if (!keys.length) return false;
    keys.forEach((key, keyIndex) => { key.style.animationDelay = `${(keyIndex % 7) * 60}ms`; key.classList.add('pep-jingle'); });
    setTimeout(() => keys.forEach((key) => { key.classList.remove('pep-jingle'); key.style.animationDelay = ''; }), 4_000);
    return true;
  },
};

/** The VU meters on the screen: the rack VUs and the big meters. */
function shownVolumeUnitMeters(): Element[] {
  return Array.from(document.querySelectorAll('.ir-vu-card, .xt-face')).filter((meter) => {
    const bounds = meter.getBoundingClientRect();
    return bounds.width > 40 && bounds.height > 24 && bounds.top > 0 && bounds.bottom < innerHeight - 70 && bounds.left > 0 && bounds.right < innerWidth;
  });
}
/** Peppermint hangs by both hands from the bottom of a VU meter, swinging; the meter goes peppermint meanwhile. */
TRICKS.hang = () => {
  const meter = pick(shownVolumeUnitMeters());
  if (!meter) return false;
  const bounds = meter.getBoundingClientRect();
  meter.classList.add('pep-minted');
  const hanging = sticker('pep-hang', ELF, 12_000, (box) => Object.assign(box.style, { left: `${bounds.left + bounds.width / 2 - 20}px`, top: `${bounds.bottom - 12}px` }));
  hanging.title = 'Peppermint hangs on the VU meter (click: let go)';
  const off = () => meter.classList.remove('pep-minted');
  hanging.addEventListener('click', off);
  setTimeout(off, 12_000);
  return true;
};

/** Plays trick `name`, or one at random that can play now. */
export function peppermintTrick(name?: string): string | null {
  const order = name ? [name] : Object.keys(TRICKS).sort(() => Math.random() - 0.5);
  for (const trickName of order) if (TRICKS[trickName]?.()) return trickName;
  return null;
}

/** What goes peppermint under his feet: the lights and everything that lights. */
const MINT = '.ir-vu-card, .ir-vu-lamp, .xt-face, .wbs-key, .pgf, [class*="lamp"], [class*="-led"], .led, canvas, img, svg, .wbs-mod-top, .wbs-screw, [class*="dot"], .stc-hand';
/**
 * Turns peppermint everything in the modules below `horizontal` (from the row's top at `vertical`) and turns it back 30
 * seconds on. All the boxes are read first, then all the classes are changed: one layout at most, not one an element.
 */
function mintAt(horizontal: number, vertical: number): void {
  const under: Element[] = [];
  for (const { module, bounds } of shownModules()) {
    if (horizontal < bounds.left || horizontal > bounds.right || vertical < bounds.top - 30 || vertical > bounds.bottom) continue;
    for (const element of module.querySelectorAll<Element>(MINT)) {
      if (element.classList.contains('pep-minted') || (element.tagName === 'svg' && element.parentElement?.closest('svg'))) continue;
      const elementBounds = element.getBoundingClientRect();
      if (elementBounds.width && elementBounds.left < horizontal + 14 && elementBounds.right > horizontal - 14) under.push(element);
    }
  }
  for (const element of under) {
    element.classList.add('pep-minted');
    setTimeout(() => element.classList.remove('pep-minted'), 30_000);
  }
}

const BULBS = ['#ff2a3d', '#2adf5a', '#ffd23a', '#3aa8ff', '#ff8a1f', '#ff5ad1'];
/** A string of Christmas lights along `vertical`, from `from` to `to` (swags of 64 pixels, a bulb every 16 pixels). */
function lightsSvg(from: number, to: number, vertical: number): string {
  const left = Math.min(from, to), right = Math.max(from, to), SWAG_WIDTH = 64, swagCount = Math.max(1, Math.round((right - left) / SWAG_WIDTH));
  const swagWidth = (right - left) / swagCount;
  let pathData = `M0 4`, bulbs = '';
  for (let swagIndex = 0; swagIndex < swagCount; swagIndex++) {
    const swagStart = swagIndex * swagWidth;
    pathData += ` Q${(swagStart + swagWidth / 2).toFixed(1)} 22 ${(swagStart + swagWidth).toFixed(1)} 4`;
    for (let bulbIndex = 1; bulbIndex < 4; bulbIndex++) {
      const fraction = bulbIndex / 4, horizontal = swagStart + fraction * swagWidth, height = 4 + 2 * fraction * (1 - fraction) * 18; // the curve's height at `fraction`
      bulbs += `<g transform="translate(${horizontal.toFixed(1)} ${height.toFixed(1)})"><rect x="-1.5" y="0" width="3" height="3" fill="#2a4a2a"/><ellipse class="pep-bulb" cy="6.5" rx="3" ry="4.4" fill="${BULBS[(swagIndex * 3 + bulbIndex) % BULBS.length]}" style="animation-delay:${((swagIndex * 3 + bulbIndex) % 5) * 0.23}s"/></g>`;
    }
  }
  return `<svg width="${(right - left).toFixed(0)}" height="34" style="left:${left.toFixed(0)}px;top:${(vertical - 4).toFixed(0)}px" aria-hidden="true"><path d="${pathData}" fill="none" stroke="#1d3a1d" stroke-width="1.4"/>${bulbs}</svg>`;
}

let elf: HTMLElement | null = null;
/** The visit that waits for a switch of the page to end. */
let visitRetry = 0;
/** Peppermint walks along the top of a row of modules, minting all under him; halfway (or clicked) he plays a trick. */
export function peppermintVisit(options: { ltr?: boolean } = {}): void {
  clearTimeout(visitRetry);
  if (elf || document.hidden) return;
  // not while the page is switched, nor before the observer has reported new modules: a little later
  if (switching() || watchModules()) { visitRetry = window.setTimeout(() => peppermintVisit(options), SWITCH_QUIET_MILLISECONDS); return; }
  const shown = pick(shownModules().filter((candidate) => candidate.bounds.top > 60));
  if (!shown) return;
  const vertical = shown.bounds.top;
  const ltr = options.ltr ?? Math.random() < 0.5, WIDTH = innerWidth, run = 14_000 + Math.random() * 6_000;
  const elfButton = document.createElement('button');
  elfButton.type = 'button'; elfButton.className = `pep-elf${ltr ? '' : ' pep-left'}`; elfButton.innerHTML = ELF;
  elfButton.title = 'Peppermint! (click him)'; elfButton.setAttribute('aria-label', 'Peppermint, the Christmas gremlin');
  elfButton.style.top = `${vertical - 52}px`;
  document.body.append(elfButton);
  elf = elfButton;
  // the lights he strings up behind him; down 30 seconds after he has gone
  const lights = document.createElement('div');
  lights.className = 'pep-lights'; lights.title = 'Peppermint strung these up (click: down)';
  lights.addEventListener('click', () => lights.remove());
  document.body.append(lights);
  const start = ltr ? 0 : WIDTH;
  let played = false, startTime = performance.now(), last = 0, previousFrame = startTime;
  const trick = () => {
    if (played) return;
    played = true;
    const did = (Math.random() < 0.4 && peppermintTrick('hang')) || peppermintTrick();
    elfButton.dataset.says = did ? 'hee hee!' : 'ho ho!';
    setTimeout(() => delete elfButton.dataset.says, 1_800);
  };
  elfButton.addEventListener('click', () => { trick(); elfButton.classList.add('pep-hop'); setTimeout(() => elfButton.classList.remove('pep-hop'), 500); startTime -= run * 0.25; });
  const step = (now: number) => {
    if (!elfButton.isConnected) return;
    const frameDuration = Math.max(0, now - previousFrame);
    previousFrame = now;
    // the page is being switched: he stands still and does nothing, then walks on from there
    if (switching()) { startTime += frameDuration; requestAnimationFrame(step); return; }
    const progress = (now - startTime) / run;
    if (progress >= 1) { elfButton.remove(); if (elf === elfButton) elf = null; setTimeout(() => { lights.classList.add('pep-down'); setTimeout(() => lights.remove(), 1_200); }, 30_000); return; }
    const horizontal = ltr ? -40 + progress * (WIDTH + 80) : WIDTH + 40 - progress * (WIDTH + 80);
    // the boxes are read (mintAt) before he moves and the lights are drawn again
    const due = now - last > 90;
    if (due) { last = now; mintAt(horizontal, vertical); }
    elfButton.style.left = `${horizontal - 20}px`;
    if (due) { lights.innerHTML = lightsSvg(start, Math.max(0, Math.min(WIDTH, horizontal)), vertical); }
    if (progress > 0.5) trick();
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/**
 * Peppermint brings a coffee cup (user, 2026-12-19: "every hour it adds a coffee cup somewhere by peppermint"): he pops
 * up beside the point (`horizontal`, `vertical`) of the screen, says what the hour is, puts the cup down (`drop` runs halfway) and hops off.
 * Gives false when he is not visiting (switched off, or out of season): the caller drops the cup alone.
 */
export function peppermintBrings(horizontal: number, vertical: number, says: string, drop: () => void): boolean {
  if (!peppermintOn() || document.hidden) { return false; }
  const elfButton = document.createElement('button');
  elfButton.type = 'button'; elfButton.className = 'pep-elf pep-brings'; elfButton.innerHTML = ELF;
  elfButton.title = 'Peppermint brings a coffee for the hour'; elfButton.setAttribute('aria-label', 'Peppermint, the Christmas gremlin');
  elfButton.style.left = `${Math.max(0, Math.min(innerWidth - 40, horizontal - 20))}px`; elfButton.style.top = `${Math.max(0, vertical - 54)}px`;
  elfButton.dataset.says = says;
  document.body.append(elfButton);
  const away = () => elfButton.remove();
  elfButton.addEventListener('click', away);
  setTimeout(drop, 900);
  setTimeout(() => { delete elfButton.dataset.says; elfButton.classList.add('pep-hop'); }, 2_600);
  setTimeout(away, 3_200);
  return true;
}

let timer = 0;
/** The next visit: three to seven minutes on. */
function plan(first = false): void {
  clearTimeout(timer);
  if (!peppermintOn()) return;
  watchModules();
  timer = window.setTimeout(() => { peppermintVisit(); plan(); }, first ? 45_000 : (3 + Math.random() * 4) * 60_000);
}

function paintCane(): void { document.documentElement.classList.toggle('pep-cane', caneKept()); }

/** The PEPPERMINT and CANE keys (SETTINGS ▸ THEME). */
export function mountPeppermintKeys(host: HTMLElement): void {
  host.classList.add('pep-keys');
  host.innerHTML = `<button type="button" class="wbs-key set-latch" data-pep="on" title="Peppermint, the Christmas gremlin: lit, he visits now and then and plays a trick on the screen (never on the sound). Unlit outside 1 Dec - 6 Jan unless you light it">PEPPERMINT</button>
    <button type="button" class="wbs-key set-latch" data-pep="cane" title="Candy cane mode: striped fader caps, lit keys and module tops">CANE</button>`;
  const paint = () => host.querySelectorAll<HTMLElement>('[data-pep]').forEach((key) => {
    const on = key.dataset.pep === 'on' ? peppermintOn() : caneKept();
    key.classList.toggle('active', on); key.setAttribute('aria-pressed', String(on));
  });
  host.addEventListener('click', (clickEvent) => {
    const key = (clickEvent.target as Element).closest<HTMLElement>('[data-pep]');
    if (!key) return;
    if (key.dataset.pep === 'on') {
      const on = !peppermintOn();
      put(KEY, on === season() ? null : on ? 'on' : 'off');
      if (on) { plan(); setTimeout(peppermintVisit, 600); } else { clearTimeout(timer); clearTimeout(visitRetry); elf?.remove(); elf = null; unwatchModules(); }
    } else { put(CANE, caneKept() ? null : '1'); paintCane(); }
    paint();
  });
  paint();
}

/** Starts Peppermint: the patterns, candy cane mode if kept, the first visit. */
export function initialisePeppermint(): void {
  if (!document.getElementById('pep-defs')) document.body.insertAdjacentHTML('beforeend', PATTERN_DEFINITIONS);
  paintCane();
  for (const switchType of ['click', 'keydown', 'resize']) addEventListener(switchType, noteSwitch, { capture: true, passive: true });
  plan(true);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !timer) plan(); });
  (window as unknown as { xtmPeppermint?: object }).xtmPeppermint = { visit: peppermintVisit, trick: peppermintTrick, brings: peppermintBrings };
}
