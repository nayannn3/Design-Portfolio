// My favourite videogames. Each title has a box cover and widescreen still.
(() => {
// The last value is the horizontal crop position for the widescreen artwork.
const GAMES = [
  ['metro-last-light', 'Metro: Last Light', 2013, 85],
  ['arkham-city', 'Batman: Arkham City', 2011, 12],
  ['max-payne-2', 'Max Payne 2: The Fall of Max Payne', 2003, 77],
  ['god-of-war', 'God of War', 2018, 50],
  ['gta-san-andreas', 'Grand Theft Auto: San Andreas', 2004, 55],
  ['control', 'Control', 2019, 72],
  ['nfs-most-wanted', 'Need for Speed: Most Wanted', 2005, 65],
  ['dead-space', 'Dead Space', 2008, 62],
  ['tomb-raider', 'Tomb Raider', 2013, 72],
  ['battlefield-1', 'Battlefield 1', 2016, 94],
  ['ghost-of-tsushima', 'Ghost of Tsushima', 2020, 51],
  ['cyberpunk-2077', 'Cyberpunk 2077', 2020, 70],
  ['fallout-4', 'Fallout 4', 2015, 50],
  ['mass-effect-2', 'Mass Effect 2', 2010, 50]
];

const icon = path => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;

registerProject({
  id: 'game-library',
  styles: 'projects/game-library.css',
  html: `
<article class="game-room" aria-labelledby="pop-title">
  <h2 id="pop-title">My favourite videogames</h2>
  <div class="game-screen">
    <img class="game-wall" alt="">
    <img class="game-wall outgoing" alt="">
    <div class="game-bar">
      <button aria-pressed="true">Games</button>
      <button aria-pressed="false">Media</button>
      <span class="game-avatar"><img src="assets/nivesh-nayan.jpg" alt="Nivesh Nayan"></span>
      <time></time>
    </div>
    <div class="game-row" role="group" aria-label="Choose a game">
      ${GAMES.map(([id,title])=>`<button aria-label="${title}"><img src="assets/games/${id}.jpg" alt=""></button>`).join('')}
    </div>
    <div class="game-name" aria-live="polite"><span></span><b>PC</b></div>
    <div class="game-brand"></div>
    <img class="game-cover" hidden>
    <div class="game-actions">
      <button class="game-view">View cover</button>
      <span class="game-year">${icon('M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4')}<span></span></span>
    </div>
  </div>
</article>`,
  init(article) {
    const {reduced} = portfolioMotion;
    const q = s => article.querySelector(s);
    const screen = q('.game-screen'), row = q('.game-row');
    const choices = [...row.children];
    const [games,media] = article.querySelectorAll('.game-bar button');
    const view = q('.game-view');
    const backdrop = q('.game-wall'), outgoing = q('.outgoing');
    const brand = q('.game-brand'), cover = q('.game-cover');
    let index = 0;

    function tick() {
      const now = new Date();
      q('time').textContent = now.toTimeString().slice(0,5);
      setTimeout(() => { if (article.isConnected) tick(); }, 60000 - now.getSeconds()*1000);
    }
    tick();

    function showCover(open) {
      screen.classList.toggle('show-cover',open);
      games.setAttribute('aria-pressed',String(!open));
      media.setAttribute('aria-pressed',String(open));
      cover.hidden = !open;
      view.textContent = open ? 'Back to games' : 'View cover';
    }
    games.onclick = () => showCover(false);
    media.onclick = () => showCover(true);
    view.onclick = () => showCover(cover.hidden);

    function select(i, initial = false) {
      index = (i + GAMES.length) % GAMES.length;
      const [id,title,year,focus] = GAMES[index];
      if (!initial && !reduced.matches && backdrop.naturalWidth) {
        outgoing.getAnimations().forEach(a => a.cancel());
        outgoing.src = backdrop.src;
        outgoing.style.objectPosition = backdrop.style.objectPosition;
        outgoing.animate([{opacity:1},{opacity:0}],{duration:380});
      }
      backdrop.src = `assets/games/wide/${id}.jpg`;
      backdrop.style.objectPosition = `${focus}% center`;
      cover.src = `assets/games/${id}.jpg`;
      cover.alt = title + ' cover';
      q('.game-name span').textContent = title;
      q('.game-year span').textContent = year;
      brand.textContent = title;
      if (id !== 'nfs-most-wanted') {
        const logo = new Image();
        logo.alt = '';
        logo.onload = () => {
          if (id === GAMES[index][0]) brand.replaceChildren(logo);
        };
        logo.src = `assets/games/logos/${id}.png`;
      }
      // Wrap the other covers around the selection so the rail stays populated.
      const animate = !initial && !reduced.matches;
      const positions = animate && choices.map(button => button.getBoundingClientRect().left);
      choices.forEach((button,n) => {
        button.style.order = (n - index + choices.length) % choices.length;
        button.tabIndex = index === n ? 0 : -1;
        button.setAttribute('aria-pressed',String(index === n));
      });
      row.scrollLeft = 0;
      if (animate) {
        const offsets = choices.map((button,n) => positions[n] - button.getBoundingClientRect().left);
        choices.forEach((button,n) => {
          button.getAnimations().forEach(a => a.cancel());
          const dx = offsets[n];
          const from = Math.abs(dx) > row.clientWidth / 2 ? {opacity:0} : {transform: `translateX(${dx}px)`};
          button.animate([from, {transform:'none',opacity:1}],{duration:260,easing:'ease-out'});
        });
      }
    }
    row.onscroll = () => { q('.game-name').style.opacity = row.scrollLeft > 5 ? 0 : 1; };
    choices.forEach((button,i) => button.onclick = () => select(i));
    select(0,true);

    // Vertical wheel steps through games. Horizontal trackpad input scrolls the covers.
    let wheel = 0, lastStep = -Infinity, lastWheel = -Infinity;
    screen.addEventListener('wheel', e => {
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (e.timeStamp - lastWheel > 170) wheel = 0;
      lastWheel = e.timeStamp;
      if (lastWheel - lastStep < 320) return;
      wheel += e.deltaY * (e.deltaMode ? 32 : 1);
      if (Math.abs(wheel) >= 50) {
        select(index + Math.sign(wheel));
        lastStep = lastWheel;
        wheel = 0;
      }
    }, {passive:false});

    // The cover row scrolls natively. Swipes on the wallpaper change games.
    let start;
    screen.onpointerdown = e => {
      if (!e.isPrimary || e.button || e.target.closest('button,.game-row')) return;
      screen.setPointerCapture(e.pointerId);
      start = {x:e.clientX,y:e.clientY,id:e.pointerId};
    };
    screen.onpointerup = e => {
      if (start?.id !== e.pointerId) return;
      const dx=e.clientX-start.x, dy=e.clientY-start.y;
      start=null;
      if (Math.abs(dx)>32 && Math.abs(dx)>Math.abs(dy)) select(index + (dx<0 ? 1 : -1));
    };
    screen.onlostpointercapture = () => { start=null; };

    return e => {
      if (e.key === 'Escape' && !cover.hidden) {
        e.preventDefault();
        showCover(false);
        return true;
      }
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return false;
      e.preventDefault();

      select(index + (e.key === 'ArrowLeft' ? -1 : 1));
      if (row.contains(document.activeElement)) choices[index].focus({preventScroll:true});
      return true;
    };
  }
});
})();
