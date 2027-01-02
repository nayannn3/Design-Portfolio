// Smarak: case study, opened at #work/smarak.
// Built from the shared blocks in projects/README.md. Its accent and one-off pieces (sm-*) are in smarak.css.
registerProject({
  id: 'smarak',
  styles: 'projects/smarak.css',
  html: /* html */ `
<article class="smarak-case pj-light" aria-labelledby="pop-title">
  <header>
    <p class="pj-eyebrow">Case study</p>
    <h2 id="pop-title">Smarak</h2>
    <p class="pj-lede">A digital home for India’s monuments, including the ones that have already disappeared</p>
  </header>

  <figure class="pj-fig">
    <img src="assets/smarak/cover.webp" width="1600" height="1067" alt="Smarak splash screen on a phone: the name in Hindi above a grainy, sandstone-coloured India Gate." decoding="async">
  </figure>

  <!-- To add when known: role, timeline, team and year. -->
  <dl class="pj-meta">
    <div><dt>Platform</dt><dd>Mobile app</dd></div>
    <div><dt>Focus</dt><dd>Heritage, education</dd></div>
    <div><dt>Scope</dt><dd>Research, information architecture, wireframes, visual design</dd></div>
  </dl>

  <section>
    <h3>Overview</h3>
    <p>Smarak (<span class="sm-hindi" lang="hi">स्मारक</span>) means memorial or monument in Hindi. It’s an app for exploring India’s heritage sites, learning their history and getting involved in protecting them.</p>
  </section>

  <figure class="pj-fig sm-paper">
    <img src="assets/smarak/skyline.webp" width="1600" height="307" alt="Line drawing of Indian monuments in a row, including the Taj Mahal, Qutub Minar and Gateway of India." loading="lazy" decoding="async">
  </figure>

  <div class="pj-split">
    <section>
      <h3>The case of the missing monuments</h3>
      <p>The Archaeological Survey of India announced plans to delist 18 centrally protected monuments because nobody could find them. Among them were Kos Minar No. 13 in Haryana, Barakhamba Cemetery in Delhi and the Telia Nala Buddhist ruins in Varanasi.</p>
      <p>Some were lost to redevelopment. For others, the exact location is no longer known. What they could have told us went with them.</p>
    </section>
    <figure class="pj-fig sm-photo">
      <img src="assets/smarak/missing.webp" width="640" height="977" alt="An old domed stone structure hemmed in by corrugated sheets, rubble and plastic drums." loading="lazy" decoding="async">
    </figure>
  </div>

  <section>
    <h3>What’s at stake</h3>
    <ul class="pj-stats">
      <li><span>43</span> UNESCO World Heritage Sites</li>
      <li><span>3,684</span> monuments of national importance</li>
      <li><span>4,506</span> state-protected monuments</li>
    </ul>
    <p>Counts as of the research. Looking after all of this runs into short staffing, tight budgets, environmental damage and public indifference.</p>
  </section>

  <section>
    <h3>What people told me</h3>
    <p>I ran a survey to see whether people care, and whether caring turns into anything.</p>
    <ul class="pj-stats">
      <li><span>96.6%</span> feel empathy towards preserving monuments</li>
      <li><span>93.1%</span> have never joined an effort to protect one</li>
      <li><span>55.2%</span> would “maybe” volunteer, and 37.9% said yes</li>
    </ul>
    <p>Empathy wasn’t the gap. Participation was. And 72.4% wanted to learn more about the history and culture of these sites, so there was interest to build on.</p>
    <p>Virtual visits split the room: 37.9% said yes, 37.9% said maybe if it feels similar, and 24.1% said it would ruin the experience. That made virtual tours one way in, not the whole product.</p>
  </section>

  <blockquote class="pj-quote">
    <p>It feels horrible that an ancient structure carrying so many secrets and stories [of] the world that happened before us is losing that evidence!</p>
    <footer>Survey respondent, on vandalised and disappearing monuments</footer>
  </blockquote>

  <section>
    <h3>Who it’s for</h3>
    <p>An empathy map and three personas kept the features tied to real needs.</p>
    <dl class="pj-feature">
      <div>
        <dt>The teacher</dt>
        <dd>Aditi, 28, teaches history in Jaipur. She needs interactive material that makes conservation matter to younger students.</dd>
      </div>
      <div>
        <dt>The traveller</dt>
        <dd>Mihir, 35, blogs about travel from Mumbai. He wants reliable information on lesser-known sites, and people to share them with.</dd>
      </div>
      <div>
        <dt>The activist</dt>
        <dd>Anjali, 50, works with local NGOs in Ahmedabad. She needs to reach more people and bring them to events.</dd>
      </div>
    </dl>
  </section>

  <section>
    <h3>From scribbles to structure</h3>
    <p>The research pointed to four goals: digital preservation, education, accessibility and community engagement. On paper, those settled into three places: Explore, Learn and Community.</p>
  </section>

  <figure class="pj-fig sm-paper">
    <img src="assets/smarak/brainstorm.webp" width="1500" height="1219" alt="Handwritten brainstorm with ideas branching from three boxes: Explore, Learn and Community." loading="lazy" decoding="async">
    <figcaption>The first brainstorm. The three boxes became the three tabs.</figcaption>
  </figure>

  <figure class="pj-fig sm-paper">
    <img src="assets/smarak/ia.webp" width="1500" height="1254" alt="Information architecture: splash and sign-up lead to Explore, Learning and Community, each with its own features." loading="lazy" decoding="async">
    <figcaption>Information architecture.</figcaption>
  </figure>

  <figure class="pj-fig pj-bleed sm-paper">
    <img src="assets/smarak/wireframes.webp" width="1800" height="1990" alt="Seven greyscale wireframes laid out diagonally, covering home, learning, monument details and community screens." loading="lazy" decoding="async">
    <figcaption>Wireframes.</figcaption>
  </figure>

  <section>
    <h3>Visual style</h3>
    <p>The logo is the name itself, set in Devanagari. A near-black background lets the photography lead, and one sandstone tone marks what you can act on. The type is Roboto throughout.</p>
  </section>

  <figure class="pj-fig">
    <img src="assets/smarak/logo.webp" width="1500" height="454" alt="Smarak logo: the word in Devanagari script, sandstone on near-black." loading="lazy" decoding="async">
    <ul class="sm-swatches" aria-label="Colour palette">
      <li style="--swatch:#0d0400">#0D0400</li>
      <li style="--swatch:#2a2a2a">#2A2A2A</li>
      <li style="--swatch:#c99274">#C99274</li>
    </ul>
  </figure>

  <section>
    <h3>Explore</h3>
    <p>Home brings together featured stories, popular sites, travel diaries and places nearby. The lead story is a 3D tour of the Telia Nala ruins, one of the sites that have disappeared.</p>
  </section>

  <figure class="pj-fig pj-bleed">
    <img src="assets/smarak/home.webp" width="1700" height="1919" alt="Annotated home screen showing search, profile, featured content, popular sites, travel diaries, favourites, nearby, virtual tour and upload monument." loading="lazy" decoding="async">
  </figure>

  <div class="pj-split">
    <section>
      <h3>Tour from anywhere</h3>
      <p>Pick a monument by state, period or architecture and walk through it in 3D. Notes along the way explain what you’re looking at.</p>
    </section>
    <figure class="pj-fig">
      <img src="assets/smarak/tour.webp" width="1300" height="1284" alt="Virtual tour list, and a tour of Vittala Temple with a note about its musical pillars." loading="lazy" decoding="async">
    </figure>
  </div>

  <div class="pj-split pj-flip">
    <section>
      <h3>Add what’s missing</h3>
      <p>Anyone can upload an unregistered monument with photos, a description and its coordinates. A site is harder to lose once its location is on record.</p>
    </section>
    <figure class="pj-fig">
      <img src="assets/smarak/add.webp" width="1300" height="1579" alt="An A to Z list of monuments beside the Upload monument form." loading="lazy" decoding="async">
    </figure>
  </div>

  <div class="pj-split">
    <section>
      <h3>One page per monument</h3>
      <p>History, visitor stories and events sit together. You can also place a 3D model of the monument in your room with AR.</p>
    </section>
    <figure class="pj-fig">
      <img src="assets/smarak/monument.webp" width="1300" height="1822" alt="Taj Mahal page with details, travel diaries and events, beside an AR model of it on a wooden floor." loading="lazy" decoding="async">
    </figure>
  </div>

  <section>
    <h3>Learn</h3>
    <p>Resources gathers official sites, books, courses and archives in one list. Games covers the same ground through jigsaws, timelines and trivia, which suits a classroom like Aditi’s.</p>
  </section>

  <figure class="pj-fig">
    <img src="assets/smarak/learn.webp" width="1500" height="1530" alt="Learning screens: a list of resources, and a list of games such as Jigsaw Restoration and Memory Match." loading="lazy" decoding="async">
  </figure>

  <section>
    <h3>Community</h3>
    <p>This is where interest can turn into participation. Latest carries news and travel diaries, Local lists events near you and lets you add your own, and Initiatives points to established programmes.</p>
  </section>

  <figure class="pj-fig pj-bleed">
    <img src="assets/smarak/community.webp" width="1800" height="1261" alt="Three Community screens: Latest, Local and Initiatives." loading="lazy" decoding="async">
  </figure>

  <div class="pj-split pj-flip">
    <section>
      <h3>Travel Diaries</h3>
      <p>A social feed for photos, sketches and longer writing about the places people visit.</p>
    </section>
    <figure class="pj-fig">
      <img src="assets/smarak/diaries.webp" width="1300" height="1612" alt="Travel diaries feed, and an open post about India’s cultural heritage." loading="lazy" decoding="async">
    </figure>
  </div>

  <!-- To add when ready: outcome, usability feedback or a reflection. The source board ends at the final screens. -->
</article>
`
});
