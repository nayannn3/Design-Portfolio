// GalaxEye: case study, opened at #work/galaxeye.
// Built from the shared blocks in projects/README.md. Its cyan accent is in galaxeye.css.
registerProject({
  id: 'galaxeye',
  styles: 'projects/galaxeye.css',
  html: /* html */ `
<article class="galaxeye-case" aria-labelledby="pop-title">
  <header>
    <p class="pj-eyebrow">Case study</p>
    <h2 id="pop-title">GalaxEye</h2>
    <p class="pj-lede">An earth intelligence platform, from the first visit to an order for satellite imagery</p>
  </header>

  <figure class="pj-fig">
    <img src="assets/galaxeye/cover.webp" width="1454" height="969" alt="GalaxEye, Earth intelligence platform: the admin console with the customer’s map screen in front of it." decoding="async">
  </figure>

  <!-- To add when known: role, timeline, team and year. -->
  <dl class="pj-meta">
    <div><dt>Platform</dt><dd>Web</dd></div>
    <div><dt>Users</dt><dd>Imagery customers, GalaxEye’s operations team</dd></div>
    <div><dt>Scope</dt><dd>Landing page, sign-in, customer dashboard, admin console</dd></div>
  </dl>

  <section>
    <h3>Overview</h3>
    <p>GalaxEye’s satellite, Mission Drishti, carries two kinds of sensor. Radar (SAR) sees through cloud, smoke and darkness. Optical (MSI) gives a picture people can read. The platform is where customers order that imagery and where GalaxEye runs the service behind it.</p>
  </section>

  <section>
    <h3>The challenge</h3>
    <p>Ordering a satellite image involves sensors, resolutions, coverage areas and delivery schedules. The people doing it could work in farming, insurance, defence or disaster response. The design had to make a specialist service clear to all of them, and still give the operations team the detail it needs.</p>
    <dl class="pj-feature">
      <div>
        <dt>The visitor</dt>
        <dd>Needs to understand what the satellite does differently, and whether it fits their work.</dd>
      </div>
      <div>
        <dt>The customer</dt>
        <dd>Needs to mark a place on the map, know what it will use up, and place the order.</dd>
      </div>
      <div>
        <dt>The operator</dt>
        <dd>Needs to see satellites, orders, users and problems at a glance.</dd>
      </div>
    </dl>
  </section>

  <section>
    <h3>See through the storm</h3>
    <p>The landing page opens with the benefit, not the sensor. A before and after slider pulls a storm aside to show the city underneath.</p>
  </section>

  <figure class="pj-fig pj-bleed">
    <a href="assets/galaxeye/hero.webp" target="_blank" rel="noopener noreferrer" aria-label="View full size in a new tab: Landing page hero, See through the storm, with a before and after slider over a city.">
      <img src="assets/galaxeye/hero.webp" width="1440" height="1130" alt="Landing page hero, See through the storm, with a before and after slider over a city." loading="lazy" decoding="async">
    </a>
  </figure>

  <section>
    <h3>Explaining the satellite</h3>
    <p>The technical story comes next, pinned to the satellite itself: 1.8m fused resolution, all-weather capture, and X-band SAR with 7-band MSI. Each feature after that pairs one claim with the imagery that backs it up.</p>
  </section>

  <figure class="pj-fig">
    <a href="assets/galaxeye/satellite.webp" target="_blank" rel="noopener noreferrer" aria-label="View full size in a new tab: Mission Drishti satellite with four callouts: 1.8m fused resolution, 24/7 all-weather capture, 3× more data per pass, and X-band SAR.">
      <img src="assets/galaxeye/satellite.webp" width="1440" height="1070" alt="Mission Drishti satellite with four callouts: 1.8m fused resolution, 24/7 all-weather capture, 3× more data per pass, and X-band SAR." loading="lazy" decoding="async">
    </a>
  </figure>
  <figure class="pj-fig">
    <a href="assets/galaxeye/features.webp" target="_blank" rel="noopener noreferrer" aria-label="View full size in a new tab: Three feature panels: all-weather capture, SyncFused data and data insights, each beside satellite imagery.">
      <img src="assets/galaxeye/features.webp" width="1440" height="1310" alt="Three feature panels: all-weather capture, SyncFused data and data insights, each beside satellite imagery." loading="lazy" decoding="async">
    </a>
  </figure>

  <section>
    <h3>From curious to customer</h3>
    <p>Use cases speak to each sector in its own terms. Three steps show how tasking works, and pricing starts from the one thing a customer already knows: how much ground they need to cover. Turn the dial and the page recommends a plan.</p>
  </section>

  <figure class="pj-fig">
    <a href="assets/galaxeye/usecases.webp" target="_blank" rel="noopener noreferrer" aria-label="View full size in a new tab: Agriculture use case, Monitor crop health through monsoon season, over an aerial view of fields.">
      <img src="assets/galaxeye/usecases.webp" width="1440" height="612" alt="Agriculture use case, Monitor crop health through monsoon season, over an aerial view of fields." loading="lazy" decoding="async">
    </a>
  </figure>
  <figure class="pj-fig">
    <a href="assets/galaxeye/steps.webp" target="_blank" rel="noopener noreferrer" aria-label="View full size in a new tab: Task a satellite in three steps: select your AOI, configure parameters, receive processed insights.">
      <img src="assets/galaxeye/steps.webp" width="1440" height="580" alt="Task a satellite in three steps: select your AOI, configure parameters, receive processed insights." loading="lazy" decoding="async">
    </a>
  </figure>
  <figure class="pj-fig">
    <a href="assets/galaxeye/pricing.webp" target="_blank" rel="noopener noreferrer" aria-label="View full size in a new tab: Pricing dial set to 20,000 square kilometres per month, recommending the Enterprise plan.">
      <img src="assets/galaxeye/pricing.webp" width="1440" height="720" alt="Pricing dial set to 20,000 square kilometres per month, recommending the Enterprise plan." loading="lazy" decoding="async">
    </a>
  </figure>

  <section>
    <h3>Signing in</h3>
    <p>The sign-in screen carries the landing page’s grid, cyan and cut-corner shapes into the product, so the two feel like one place.</p>
  </section>

  <figure class="pj-fig">
    <a href="assets/galaxeye/login.webp" target="_blank" rel="noopener noreferrer" aria-label="View full size in a new tab: Sign-in screen reading Earth intelligence, delivered through any weather, beside the sign-in form.">
      <img src="assets/galaxeye/login.webp" width="1440" height="900" alt="Sign-in screen reading Earth intelligence, delivered through any weather, beside the sign-in form." loading="lazy" decoding="async">
    </a>
  </figure>

  <section>
    <h3>Ordering from the map</h3>
    <p>A new request starts with the whole planet. Search for a place or enter coordinates, then draw around the area you want. The map shows its size as a label on the shape, and the remaining credits, also counted in km², stay in view beside it.</p>
    <p>“Proceed to order” stays dimmed until there’s an area to order.</p>
  </section>

  <figure class="pj-fig pj-bleed">
    <a href="assets/galaxeye/globe.webp" target="_blank" rel="noopener noreferrer" aria-label="View full size in a new tab: New Request screen showing the globe, with location search, map tools and a credits panel.">
      <img src="assets/galaxeye/globe.webp" width="1440" height="900" alt="New Request screen showing the globe, with location search, map tools and a credits panel." loading="lazy" decoding="async">
    </a>
    <figcaption>The starting point: search, or use the tools on the right.</figcaption>
  </figure>
  <figure class="pj-fig pj-bleed">
    <a href="assets/galaxeye/area.webp" target="_blank" rel="noopener noreferrer" aria-label="View full size in a new tab: New Request screen with a shape drawn around an airfield, labelled 130.63 square kilometres.">
      <img src="assets/galaxeye/area.webp" width="1440" height="900" alt="New Request screen with a shape drawn around an airfield, labelled 130.63 square kilometres." loading="lazy" decoding="async">
    </a>
    <figcaption>An area drawn and measured, ready to order.</figcaption>
  </figure>

  <section>
    <h3>Running the service</h3>
    <p>The admin console puts the whole operation on one screen. Satellites sit in their orbits, coloured by status, so an offline one stands out before you read a word. Usage, users, security logs and the tasking queue surround it, each with a way through to the full view.</p>
  </section>

  <figure class="pj-fig pj-bleed">
    <a href="assets/galaxeye/admin.webp" target="_blank" rel="noopener noreferrer" aria-label="View full size in a new tab: Admin console overview with satellite orbits and status, usage analytics, users, security logs, notifications and tasking queue.">
      <img src="assets/galaxeye/admin.webp" width="1440" height="900" alt="Admin console overview with satellite orbits and status, usage analytics, users, security logs, notifications and tasking queue." loading="lazy" decoding="async">
    </a>
  </figure>

  <section>
    <h3>Managing users</h3>
    <p>The full user list keeps the same status colours and turns credits into bars, which makes an account that’s running low easy to spot.</p>
  </section>

  <figure class="pj-fig">
    <a href="assets/galaxeye/users.webp" target="_blank" rel="noopener noreferrer" aria-label="View full size in a new tab: User Management screen listing users with organisation, credits and account status.">
      <img src="assets/galaxeye/users.webp" width="1440" height="900" alt="User Management screen listing users with organisation, credits and account status." loading="lazy" decoding="async">
    </a>
    <figcaption>Names and figures in these screens are sample data.</figcaption>
  </figure>

  <section>
    <h3>One visual language</h3>
    <p>Everything sits on a deep green-black, so the imagery is the brightest thing on screen. Cyan is kept for headings, selections and main actions. Green, amber and red mean status.</p>
  </section>

  <!-- To add when ready: outcome, feedback or a reflection. -->
</article>
`
});
