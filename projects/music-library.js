// My favourite albums. The shared artwork viewer is wired up by canvas.js.
(() => {
  // Staggered ink dots, shared across the different faces of the player.
  function stipple() {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 384;
    const ctx = tile.getContext('2d');
    ctx.fillStyle = '#fff2d9';
    for (let i = 0; i < 64; i++) {
      for (let j = 0; j < 64; j++) {
        ctx.beginPath();
        ctx.globalAlpha = .35 + Math.random() * .65;
        ctx.arc(6*i + 1.5 + 3*(j%2) + Math.random() - .5,
          6*j + 2 + Math.random()*2, 1.1 + Math.random()*1.55, 0, Math.PI*2);
        ctx.fill();
      }
    }
    return `url(${tile.toDataURL()})`;
  }
  let texture;

  registerProject({
    id: 'music-library',
    styles: 'projects/music-library.css',
    html: `
<article class="collection music-library" aria-labelledby="pop-title">
  <h2 id="pop-title">My favourite albums</h2>
  <button class="tt-scene" type="button" aria-label="Close turntable lid" aria-expanded="true">
    <span class="tt-deck" aria-hidden="true">
      <span class="tt-base"></span>
      <span class="tt-side"></span>
      <span class="tt-front"><i></i><i></i><i></i><i></i></span>
      <span class="tt-foot"></span><span class="tt-foot"></span>
      <span class="tt-platter"></span>
      <span class="tt-disc"><span class="tt-vinyl"><img alt="" draggable="false"></span></span>
      <span class="tt-pin"></span>
      <span class="tt-adapter"></span>
      <span class="tt-pivot"></span>
      <span class="tt-arm"><i></i></span>
      <span class="tt-switch"></span>
      <span class="tt-lid">
        <span class="tt-back"></span><span class="tt-glass"></span><span class="tt-lip"></span>
        <span class="tt-edge"></span><span class="tt-edge"></span>
      </span>
    </span>
  </button>
  <div class="tt-info">
    <div class="tt-art" data-covers></div>
    <div class="tt-notes" aria-live="polite" aria-atomic="true">
      <h3></h3><div class="tt-meta"></div><p></p>
    </div>
  </div>
  <div class="tt-picker" role="group" aria-label="Choose an album">
    <button class="tt-prev" aria-label="Previous album"><svg viewBox="0 0 24 24"><path d="M21 12H3m8-8-8 8 8 8"/></svg></button>
    <div class="tt-albums"></div>
    <button class="tt-next" aria-label="Next album"><svg viewBox="0 0 24 24"><path d="M3 12h18m-8-8 8 8-8 8"/></svg></button>
  </div>
</article>`,
    init(article, albums) {
      const scene = article.querySelector('.tt-scene');
      const jackets = [...article.querySelectorAll('[data-album]')];
      const notes = article.querySelector('.tt-notes');
      const label = scene.querySelector('img');
      const picker = article.querySelector('.tt-albums');
      const {reduced} = portfolioMotion;
      texture ??= stipple();
      scene.style.setProperty('--dots', texture);
      let index = 0;
      let opening;

      function setOpen(open) {
        cancelAnimationFrame(opening);
        scene.classList.toggle('open', open);
        scene.setAttribute('aria-expanded', String(open));
        scene.setAttribute('aria-label', open ? 'Close turntable lid' : 'Open turntable lid');
      }
      scene.onclick = () => setOpen(!scene.classList.contains('open'));
      // The popup starts hidden. Paint the closed deck before lifting the lid.
      opening = requestAnimationFrame(() => {
        opening = requestAnimationFrame(() => setOpen(true));
      });

      const choices = albums.map(({title, artist}, i) => {
        const button = document.createElement('button');
        button.setAttribute('aria-label', title + ' by ' + artist);
        button.append(jackets[i].querySelector('img').cloneNode());
        button.onclick = () => select(i);
        picker.append(button);
        return button;
      });

      function select(i, initial = false) {
        index = (i + albums.length) % albums.length;
        const album = albums[index];
        jackets.forEach((button, n) => {
          button.hidden = n !== index;
          choices[n].setAttribute('aria-pressed', String(n === index));
        });
        label.src = jackets[index].querySelector('img').src;
        notes.querySelector('h3').textContent = album.title;
        notes.querySelector('.tt-meta').textContent = album.artist + ' · ' + album.year;
        notes.querySelector('p').textContent = album.description;
        if (initial) return;
        const moving = scene.classList.contains('open');
        setOpen(true);
        if (reduced.matches) return;
        for (const el of [notes, jackets[index]]) {
          el.getAnimations().forEach(a => a.cancel());
          el.animate([{opacity:0, transform:'translateY(8px)'},{opacity:1, transform:'none'}],
            {duration:380, easing:'ease-out'});
        }
        if (!moving) return;
        const arm = scene.querySelector('.tt-arm');
        arm.animate([{rotate:'0deg'},{rotate:'-19deg'},{rotate:'0deg'}], {duration:850, easing:'ease-in-out'});
      }
      select(0, true);
      article.querySelector('.tt-prev').onclick = () => select(index - 1);
      article.querySelector('.tt-next').onclick = () => select(index + 1);
      return e => {
        if (article.inert || !['ArrowLeft','ArrowRight'].includes(e.key)) return false;
        e.preventDefault();
        select(index + (e.key === 'ArrowLeft' ? -1 : 1));
        return true;
      };
    }
  });
})();
