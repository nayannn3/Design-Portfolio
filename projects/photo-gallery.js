// Gallery (Fun Stuff), opened at #work/photo-gallery. Styles: photo-gallery.css.
// Each photo is assets/photos/<id>.jpg (2000 px) with a 1000 px copy, <id>-small.jpg, for the page.
// To add one, describe it in PHOTOS and place its id in LAYOUT. canvas.js opens the large version when a photo is picked.
(() => {
const PHOTOS = {
  'mirror': {alt: 'A photographer in an orange shirt and face mask, kneeling and aiming a camera at a mirror', tall: true},
  'cow': {alt: 'Close-up of a cow’s eye and ear, with a yellow numbered ear tag'},
  'camera-bag': {alt: 'A Fujifilm X-T200 in front of a black and brown leather camera bag'},
  'bookshop': {alt: 'Rows of paperbacks packed onto wooden shelves'},
  'bokeh': {alt: 'Out-of-focus pink, red and white lights against the dark'},
  'bowl': {alt: 'A water drop falling towards a rippling bowl on a wet stone table'},
  'contrail': {alt: 'A short aircraft trail in a dusk sky fading from blue to orange'},
  'rooftop': {alt: 'A blurred figure holding a glowing red light, with a half-built tower and city lights behind'},
  'portrait': {alt: 'Black and white portrait of a person in a leather jacket, seated on a drum', tall: true}
};
// Columns along the wall: each column's width as a share of the wall's height, then its photos from top to bottom.
// One wide photo is 1.5, one tall photo .667, and two wide photos stacked .75.
const LAYOUT = [
  [.667, 'mirror'],
  [.75, 'cow', 'camera-bag'],
  [1.5, 'bookshop'],
  [.75, 'bokeh', 'bowl'],
  [.667, 'portrait'],
  [.75, 'contrail', 'rooftop']
];

const order = LAYOUT.flatMap(([, ...ids]) => ids);
const photo = id => {
  const {alt, tall} = PHOTOS[id];
  return `<button type="button" class="photo" data-photo="${id}" style="--i:${order.indexOf(id)}" aria-label="Enlarge: ${alt}">
    <img src="assets/photos/${id}-small.jpg" srcset="assets/photos/${id}-small.jpg ${tall ? 667 : 1000}w, assets/photos/${id}.jpg ${tall ? 1333 : 2000}w"
      sizes="(max-width: 720px) ${id === 'bookshop' ? 188 : 94}vw, ${id === 'bookshop' ? 900 : 450}px" alt="" decoding="async" draggable="false">
  </button>`;
};

registerProject({
  id: 'photo-gallery',
  styles: 'projects/photo-gallery.css',
  library: {type: 'photo', folder: 'photos', items: order.map((id, i) => ({id, title: `${i + 1} / ${order.length}`, alt: PHOTOS[id].alt}))},
  html: /* html */ `
<article class="collection photo-gallery" aria-labelledby="pop-title">
  <header>
    <h2 id="pop-title">Gallery</h2>
    <p class="collection-note">My clicks and art</p>
  </header>
  <div class="photo-scroll">
    <div class="photo-wall" data-covers style="--length:${LAYOUT.reduce((sum, [width]) => sum + width, 0)}">
      ${LAYOUT.map(([width, ...ids]) => `<div class="photo-stack" style="--wide:${width}">${ids.map(photo).join('')}</div>`).join('')}
    </div>
  </div>
</article>
`,
  init(article) {
    const scroller = article.querySelector('.photo-scroll');
    // An ordinary mouse wheel moves along the wall too.
    article.addEventListener('wheel', e => {
      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
      e.preventDefault();
      scroller.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? scroller.clientWidth : 1);
    }, {passive: false});
    return e => {
      const by = {ArrowLeft: -1, ArrowRight: 1}[e.key];
      if (!by || article.inert) return false; // inert while a photo is open: the viewer uses the arrows
      e.preventDefault();
      scroller.scrollBy({left: by * scroller.clientWidth * .6, behavior: portfolioMotion.reduced.matches ? 'instant' : 'smooth'});
      return true;
    };
  }
});
})();
