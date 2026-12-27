// Stable budgets keep the same grains in place when a scroll reverses.
const portfolioMotion = {
  compact: matchMedia('(max-width: 720px), (orientation: landscape) and (max-height: 540px)'),
  constrained: navigator.deviceMemory <= 4 || navigator.hardwareConcurrency <= 4 || !!navigator.connection?.saveData,
  reduced: Object.assign(new EventTarget(), {matches: document.documentElement.dataset.motion === 'reduced'})
};

(() => {
'use strict';
const root = document.documentElement;

/* ---------------- page navigation ---------------- */
const links = [...document.querySelectorAll('.site-nav a')];
const sections = links.map(link => document.getElementById(link.hash.slice(1)));
let current = links[0], starts = [];
function updateNavigation() {
  let index = 0;
  while (index + 1 < starts.length && scrollY >= starts[index + 1]) index++;
  if (current === links[index]) return;
  current.removeAttribute('aria-current');
  current = links[index];
  current.setAttribute('aria-current', 'location');
}
// Measure on layout changes only. The short, reduced-motion footer may never reach mid-screen.
function measureSections() {
  const end = root.scrollHeight - innerHeight - 1;
  starts = sections.map(section => Math.min(end, section.getBoundingClientRect().top + scrollY - innerHeight / 2));
  updateNavigation();
}
new ResizeObserver(measureSections).observe(document.querySelector('.page'));
addEventListener('resize', measureSections);
addEventListener('scroll', updateNavigation, {passive: true});

/* ---------------- motion preference ---------------- */
const {reduced} = portfolioMotion;
const toggle = document.querySelector('.motion-toggle');
toggle.setAttribute('aria-checked', String(reduced.matches));
toggle.hidden = false;

// Keep the current section in view when switching between two different page lengths.
function changeMotion(still) {
  if (reduced.matches === still) return;
  const [hero, work, process, footer] = sections;
  const top = el => el.getBoundingClientRect().top;
  const bottom = root.scrollHeight - innerHeight - scrollY < 2;
  const intro = top(work) > innerHeight / 2;
  const reading = top(process) <= 0 && top(footer) > innerHeight / 2;
  const anchor = intro ? hero : top(footer) <= innerHeight / 2 ? footer : reading ? process : work;
  const offset = top(anchor);
  const fraction = reading ? -offset / Math.max(1, process.offsetHeight - innerHeight) : 0;
  const inStory = intro && hero.getBoundingClientRect().bottom < innerHeight / 2;

  root.dataset.motion = still ? 'reduced' : 'full';
  reduced.matches = still;
  toggle.setAttribute('aria-checked', String(still));
  reduced.dispatchEvent(new Event('change'));

  if (bottom) scrollTo({top: root.scrollHeight, behavior: 'instant'});
  else if (inStory) document.getElementById('growth').scrollIntoView({behavior: 'instant'});
  else {
    const y = reading ? fraction * (process.offsetHeight - innerHeight) : -offset;
    scrollTo({top: scrollY + top(anchor) + y, behavior: 'instant'});
  }
  measureSections();
}
toggle.addEventListener('click', () => {
  const still = !reduced.matches;
  // Switching back to the system default also restores automatic updates.
  motionOverride = still === motionQuery.matches ? null : still ? 'reduced' : 'full';
  try {
    if (motionOverride) localStorage.setItem(motionKey, motionOverride);
    else localStorage.removeItem(motionKey);
  } catch { /* The choice still works for this visit. */ }
  changeMotion(still);
});
motionQuery.addEventListener('change', () => {
  if (!motionOverride) changeMotion(motionQuery.matches);
});

/* ---------------- contact ---------------- */
const email = document.querySelector('.email');
const copy = document.querySelector('.copy-email');
const status = document.querySelector('.copy-status');
let clearStatus;
copy.hidden = false;
copy.addEventListener('click', async () => {
  clearTimeout(clearStatus);
  status.textContent = '';
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    status.textContent = 'Copied!';
  } catch {
    // A blocked clipboard still leaves a selectable address.
    const range = document.createRange(), selection = getSelection();
    range.selectNodeContents(email);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Email selected. Use Copy.';
  }
  clearStatus = setTimeout(() => { status.textContent = ''; }, 2600);
});

/* ---------------- cursor ---------------- */
// A red dot replaces the arrow everywhere on the site. It turns blue over anything that can be clicked or dragged.
const fine = matchMedia('(hover: hover) and (pointer: fine)');
if (fine.matches) {
  const ACTION = 'a[href], button:not(:disabled), [role="button"], summary, label, input, select, textarea, .pcd-pull, .pcd-hit, .bk-book';
  // The brain and the footer flower are canvases. They set an inline cursor over their live areas.
  const live = el => !!el?.closest && (!!el.closest(ACTION) || /pointer|grab/.test(el.style?.cursor));
  // Grain mask for the cursor. CSS supplies the colours.
  const grain = (() => {
    const n = 96, c = document.createElement('canvas');
    c.width = c.height = n;
    const g = c.getContext('2d'), img = g.createImageData(n, n), d = img.data;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const r = Math.hypot(x + .5 - n / 2, y + .5 - n / 2) / (n * .41);
      let a = 0;
      if (r < 1) {
        a = Math.min(1, (1 - r) * 7) * (.5 + Math.random() * .5);
        if (Math.random() < .09) a *= .25;            // pinholes
      } else if (r < 1.2 && Math.random() < .12) a = .55 * Math.random();  // loose grains
      d[4 * (y * n + x) + 3] = a * 255;
    }
    g.putImageData(img, 0, 0);
    return `url(${c.toDataURL()})`;
  })();

  const box = document.createElement('div');
  box.className = 'cursor';
  box.setAttribute('aria-hidden', 'true');
  box.style.setProperty('--grain', grain);
  const sizes = [16, 10, 7, 4];
  const dots = sizes.map((s, k) => {
    const i = document.createElement('i');
    i.style.setProperty('--s', s + 'px');
    i.style.setProperty('--o', k ? (.5 * (1 - k / sizes.length)).toFixed(3) : 1);
    box.append(i);
    return {el: i, x: -100, y: -100};
  });
  document.body.append(box);

  let mx = -100, my = -100, grow = false, down = false, scale = 1, alpha = 1, raf = 0, last = 0, seen = false;
  function hide() {
    if (!seen) return;
    seen = down = false;
    root.classList.remove('custom-pointer');
    box.classList.remove('on');
    dots[0].el.style.opacity = '';
    cancelAnimationFrame(raf);
    raf = last = 0;
  }

  function frame(now) {
    raf = 0;
    const dt = last ? Math.min(.05, (now - last) / 1000) : 1 / 60;
    last = now;
    const kHead = 1, kTrail = portfolioMotion.reduced.matches ? 1 : 1 - Math.exp(-dt * 36);
    let moving = false;
    dots.forEach((p, k) => {
      const tx = k ? dots[k - 1].x : mx, ty = k ? dots[k - 1].y : my, kk = k ? kTrail : kHead;
      p.x += (tx - p.x) * kk; p.y += (ty - p.y) * kk;
      if (Math.abs(tx - p.x) > .08 || Math.abs(ty - p.y) > .08) moving = true; else { p.x = tx; p.y = ty; }
    });
    const wantScale = down ? .7 : grow ? 2.3 : 1, wantAlpha = grow && !down ? .5 : 1;
    const kScale = portfolioMotion.reduced.matches ? 1 : 1 - Math.exp(-dt * 22);
    scale += (wantScale - scale) * kScale; alpha += (wantAlpha - alpha) * kScale;
    if (Math.abs(wantScale - scale) > .002 || Math.abs(wantAlpha - alpha) > .002) moving = true; else { scale = wantScale; alpha = wantAlpha; }
    dots.forEach((p, k) => {
      const s = k ? 1 : scale;
      p.el.style.transform = `translate3d(${p.x.toFixed(2)}px,${p.y.toFixed(2)}px,0) scale(${s.toFixed(3)})`;
    });
    dots[0].el.style.opacity = box.classList.contains('on') ? alpha.toFixed(3) : '';
    if (moving) raf = requestAnimationFrame(frame); else last = 0;
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  function hover(el) {
    box.classList.toggle('on-action', live(el));
    // The dot also swells over the brain. Elsewhere it stays small enough to read the label beneath it.
    grow = el?.id === 'scene' && live(el);
  }

  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !fine.matches) return;
    mx = e.clientX; my = e.clientY;
    if (!seen) {
      seen = true;
      dots.forEach(p => { p.x = mx; p.y = my; });
      root.classList.add('custom-pointer');
      box.classList.add('on');
    }
    hover(e.target);
    kick();
  }, {passive: true});
  // The page can move under a still pointer: scrolling, or a popup opening.
  addEventListener('pointerover', e => { if (seen && e.pointerType === 'mouse') { hover(e.target); kick(); } }, {passive: true});
  addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') hide();
    else if (seen) { down = true; kick(); }
  });
  for (const type of ['pointerup', 'pointercancel']) addEventListener(type, () => { if (seen) { down = false; kick(); } });
  root.addEventListener('pointerleave', hide);
  // The browser draws its own cursor while a link or image is being dragged.
  addEventListener('dragstart', e => { if (!e.defaultPrevented) hide(); });
  addEventListener('blur', hide);
  fine.addEventListener('change', hide);
}
})();
