(() => {
  const films = [
    ['No Country for Old Men', 2007, 'no-country-for-old-men', '#749ca6'],
    ['Rocket Singh: Salesman of the Year', 2009, 'rocket-singh', '#d4a586'],
    ['Eternal Sunshine of the Spotless Mind', 2004, 'eternal-sunshine', '#9bbec4'],
    ['Mad Max: Fury Road', 2015, 'fury-road', '#efa75c'],
    ['Jab We Met', 2007, 'jab-we-met', '#829886'],
    ['Rockstar', 2011, 'rockstar', '#db753b'],
    ['Andhadhun', 2018, 'andhadhun', '#eab252'],
    ['Dune', 2021, 'dune', '#d79b64'],
    ['Iron Man 3', 2013, 'iron-man-3', '#799caf'],
    ['Thor: Ragnarok', 2017, 'thor-ragnarok', '#8cacef'],
    ['The Odyssey', 2026, 'the-odyssey', '#69aabd']
  ];

  // Model space is centered on the lens. Positive z faces the viewer.
  // Each point carries a surface normal for the warm overhead light.
  function projector(canvas, reduced) {
    const ctx = canvas.getContext('2d');
    const still = [], parts = [];
    const tau = 2 * Math.PI;
    let seed = 31;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    function point(list, x, y, z, nx, ny, nz, tone = 1) {
      list.push({x,y,z,nx,ny,nz,tone: tone * (.72 + random() * .45), size:.67 + random() * .46});
    }

    // Low-discrepancy samples keep adjacent dots separated on the metal panels.
    const sample = (i,shift) => (i*shift+random()*.001)%1;
    // Rounded housings, sampled on the front, right and upper faces.
    function casework(x,y,z,w,h,d,r,tone) {
      const area = w*h + w*d + 2*h*d;
      for (let i=0; i<area/4; i++) {
        const side = sample(i,.754877666)*area;
        const row = sample(i,.569840291);
        const a = side < w*h ? side/h : side < w*h+w*d ? (side-w*h)/d : side < area-h*d ? w : 0;
        const b = side < w*h ? row*h : side < w*h+w*d ? 0 : row*h;
        const c = side < w*h ? d : side < w*h+w*d ? row*d : ((side-w*h-w*d)/h)%d;
        const dx = a - Math.max(r,Math.min(w-r,a));
        const dy = b - Math.max(r,Math.min(h-r,b));
        const dz = c - Math.max(r,Math.min(d-r,c));
        const length = Math.hypot(dx,dy,dz);
        const t = r/length - 1;
        point(still,x+a+dx*t,y+b+dy*t,z+c+dz*t,dx/length,dy/length,dz/length,tone);
      }
    }

    function barrel(x, length, radius, tone) {
      for (let i=0; i<radius*length*1.8; i++) {
        const a = random()*tau;
        point(still,x+random()*length,radius*Math.sin(a),radius*Math.cos(a),
          0,Math.sin(a),Math.cos(a),tone);
      }
    }

    function strut(x,y,endX,endY,z,w,tone) {
      const length = Math.hypot(endX-x,endY-y);
      for (let i=0; i<length*w*.42; i++) {
        const t = random(), a=random()*tau;
        point(still,x+(endX-x)*t+w*Math.sin(a)/2,y+(endY-y)*t,z+w*Math.cos(a)/2,
          Math.sin(a),0,Math.cos(a),tone);
      }
    }

    function wheel(x,y,z,r,speed,spokes) {
      const points = [];
      parts.push({x,y,z,speed,points});
      const thickness = r*.16;
      for (let i=0; i<r*r*1.45; i++) {
        const a = i*2.39996323, u = Math.cos(a), v = Math.sin(a);
        const radius = Math.sqrt(i/(r*r*1.45));
        const spoke = Math.abs(Math.sin(a*spokes/2))*radius;
        if (radius < .88 && radius > .292 && spoke > .145) continue;
        const front = i%3 !== 0;
        if (r<32 && radius>.87 && Math.cos(a*spokes*3)<0) continue;
        const rim = radius > .96 || (radius > .26 && radius < .29);
        point(points,u*r*radius,v*r*radius,front ? 0 : -thickness,0,0,1,
          (front ? 1 : .43)*(rim ? 1.8 : 1));
      }
      for (const [radius,depth,start,tone] of [[r,thickness,-thickness,.9],[r*.22,thickness,0,1.1],[r*.095,thickness,thickness,1.5]]) {
        for (let i=0; i<radius*depth*2; i++) {
          const a=random()*tau, u=Math.cos(a), v=Math.sin(a);
          point(points,u*radius,v*radius,start+random()*depth,u,v,0,tone);
        }
      }
    }

    // Film runs from the supply reel, past the gate and onto the take-up reel.
    function filmPath(x,y,endX,endY) {
      const length=Math.hypot(endX-x,endY-y);
      for (let i=0;i<length;i++) {
        const t=i/length;
        for(let edge=0;edge<=8;edge+=2) {
          if ((edge===2 || edge===6) && i%6<3) continue;
          point(still,x+(endX-x)*t,y+(endY-y)*t,42+edge,0,-.65,.76,.82);
        }
      }
    }
    filmPath(-345,-120,-287,-30);
    filmPath(-7,-144,-68,-24);
    casework(-372,-55,-88,283,228,146,24,.73);
    casework(-330,-28,58,201,176,42,17,.62);
    casework(-135,-48,-53,62,200,130,13,.85);
    casework(-321,170,-63,218,24,116,7,.8);
    casework(-280,193,-35,140,40,82,6,.63);
    casework(-362,229,-85,304,23,164,8,.87);
    for (let i=0; i<9; i++) casework(-303+i*10,1,100,5,46,5,2,1.5);
    for (let i=0; i<6; i++) casework(-117+i*6,-51,-26,3,4,72,1,1.55);
    casework(-298,78,100,61,24,6,3,1.2);
    strut(-259,-166,-218,-29,15,23,.85);
    strut(-66,-155,-108,-28,12,18,1);
    for (let i=0;i<6;i++) casework(-291+i*9,83,106,4,12,2,1,.22);
    for (let i=0;i<90;i++) {
      const a=random()*tau,r=3.5*Math.sqrt(random());
      point(still,-224+r*Math.cos(a),89+r*Math.sin(a),104,0,0,1,2);
      still[still.length-1].red=true;
    }
    barrel(-86,42,39,.68);
    barrel(-46,41,28,.9);
    for (let i=0; i<6; i++) barrel(-44+i*7,2.6,31,1.38);
    barrel(-6,7,33,1.6);
    wheel(-260,-166,54,102,.36,5);
    wheel(-66,-155,42,72,.51,4);
    wheel(-172,72,112,27,-1.1,6);
    wheel(-172,20,111,15,1.98,5);

    // Bake the stationary cloud once. A depth buffer hides points on the
    // far faces without flattening the rotating parts into image layers.
    const width=canvas.width, height=canvas.height;
    const background = ctx.createImageData(width,height);
    const frame = ctx.createImageData(width,height);
    const depth = new Float32Array(width*height);
    const fixedDepth = new Float32Array(depth.length);
    let yaw=.51, pitch=.18, aimX=0, aimY=0, boost=0;
    function draw(points, pixels, x=0, y=0, z=0, angle=0) {
      const c=Math.cos(angle), s=Math.sin(angle), cy=Math.cos(yaw), sy=Math.sin(yaw);
      for (const p of points) {
        const X=x+c*p.x-s*p.y, Y=y+s*p.x+c*p.y, Z=z+p.z;
        const distance=cy*Z-sy*X;
        const scale=2*1100/(1100-distance);
        const u=Math.round(740+.87*(X*cy+Z*sy)*scale);
        const v=Math.round(666+.89*(Y+pitch*distance)*scale);
        if (u<4 || v<4 || u>=width-4 || v>=height-4) continue;
        const nx=c*p.nx-s*p.ny, ny=s*p.nx+c*p.ny;
        const light=Math.max(0,.44*nx-.84*ny+.31*p.nz);
        const falloff=Math.max(.42,1-.0018*Math.max(0,Y+20)+.00065*X);
        const intensity=Math.min(255,(34+212*light+51*p.nz)*p.tone*falloff);
        const radius=Math.min(3,Math.max(1,Math.round(p.size*scale*.73)));
        const d=distance+150;
        for (let j=-radius;j<=radius;j++) {
          for (let i=-radius;i<=radius;i++) {
            if (i*i+j*j>radius*radius) continue;
            const k=(v+j)*width+u+i;
            if (depth[k]>d) continue;
            depth[k]=d;
            const offset=k*4;
            pixels[offset]=p.red ? 255 : intensity;
            pixels[offset+1]=p.red ? 45 : intensity*.952;
            pixels[offset+2]=p.red ? 32 : intensity*.87;
            pixels[offset+3]=255;
          }
        }
      }
    }
    // Rebuild the stationary surfaces only when the camera moves.
    let last, phase=0;
    const stage=canvas.parentElement;
    stage.addEventListener('pointermove', e=>{
      if (e.pointerType!=='mouse' || reduced.matches) return;
      const rect=stage.getBoundingClientRect();
      aimX=((e.clientX-rect.left)/rect.width-.5)*.10;
      aimY=((e.clientY-rect.top)/rect.height-.5)*.075;
    });
    stage.addEventListener('pointerleave',()=>{aimX=aimY=0;});
    function animate(time) {
      if (!canvas.isConnected) return;
      if (last===undefined || (time-last>=32 && !document.hidden)) {
        const dt=last===undefined ? 0 : Math.min(.07,(time-last)/1000);
        const dx=.51+aimX-yaw, dy=.18+aimY-pitch;
        if (last===undefined || Math.abs(dx)+Math.abs(dy)>.001) {
          yaw+=dx*.22;
          pitch+=dy*.22;
          depth.fill(0);
          background.data.fill(0);
          draw(still,background.data);
          fixedDepth.set(depth);
        }
        last=time;
        phase+=dt*(1+boost);
        boost*=Math.exp(-dt*6);
        frame.data.set(background.data);
        depth.set(fixedDepth);
        for (const part of parts) {
          draw(part.points,frame.data,part.x,part.y,part.z,phase*part.speed);
        }
        ctx.putImageData(frame,0,0);
      }
      if (!reduced.matches) requestAnimationFrame(animate);
    }
    animate(performance.now());
    return ()=>{boost=6;};
  }

  const dust=Array.from({length:36},(_,i)=>{
    const spread=(i*.618)%1;
    const height=(i*.371)%1;
    return `<i style="--x:${spread};--y:${height};animation-delay:-${i*.73}s"></i>`;
  }).join('');

  registerProject({
    id: 'movie-library',
    styles: 'projects/movie-library.css',
    html: `
<article class="cinema" aria-labelledby="pop-title">
  <h2 id="pop-title">Films I like</h2>
  <canvas width="900" height="1120" aria-hidden="true"></canvas>
  <div class="cinema-beam" aria-hidden="true">${dust}</div>
  <div class="cinema-screen" aria-hidden="true">
    ${films.map(([, ,file],i) => `<img src="assets/films/${file}.jpg" alt="" draggable="false" class="${i ? '' : 'lit'}">`).join('')}
  </div>
  <div class="cinema-controls">
    <button aria-label="Previous film"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H3m8-8-8 8 8 8"/></svg></button>
    <button aria-label="Next film"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-8-8 8 8-8 8"/></svg></button>
  </div>
  <output aria-atomic="true"></output>
</article>`,
    init(article) {
      const reduced=matchMedia('(prefers-reduced-motion: reduce)');
      const images=article.querySelectorAll('img');
      const [prev,next]=article.querySelectorAll('button');
      const caption=article.querySelector('output');
      const advance=projector(article.querySelector('canvas'),reduced);
      const screen=article.querySelector('.cinema-screen');
      const beam=article.querySelector('.cinema-beam');
      let index=0, drag, wheel=0, lastWheel=-Infinity, lastStep=-Infinity;
      function show(direction) {
        images[index].classList.remove('lit');
        index=(index+direction+films.length)%films.length;
        images[index].classList.add('lit');
        const [title,year,,light]=films[index];
        article.style.setProperty('--spill',light);
        if (direction && !reduced.matches) {
          advance();
          for (const el of [screen,beam,caption]) el.getAnimations().forEach(anim=>anim.cancel());
          screen.animate({filter:['brightness(1)','brightness(.35)','brightness(1.06)','brightness(1)'],
            offset:[0,.26,.73,1]}, {duration:480,easing:'ease-out'});
          beam.animate({opacity:[1,.42,1]},{duration:390});
          caption.animate({opacity:[0,0,1],transform:['translateY(5px)','translateY(0)']},
            {duration:420,easing:'ease-out'});
        }
        caption.innerHTML=`${title}<small>${year}</small>`;
      }
      show(0);
      prev.onclick=()=>show(-1);
      next.onclick=()=>show(1);
      article.onpointerdown=e=>{
        if (e.button || !e.isPrimary || e.target.closest('button')) return;
        article.setPointerCapture(e.pointerId);
        drag={id:e.pointerId,x:e.clientX};
      };
      article.onpointermove=e=>{
        if (drag?.id!==e.pointerId) return;
        const delta=drag.x-e.clientX;
        if (Math.abs(delta)>Math.min(100,article.clientWidth*.15)) {
          show(Math.sign(delta));
          drag.x=e.clientX;
        }
      };
      article.onlostpointercapture=()=>{drag=null;};
      const scroll=article.closest('.pop-scroll');
      article.addEventListener('wheel',e=>{
        if (e.ctrlKey || e.metaKey) return;
        const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY);
        if (!horizontal && scroll.scrollHeight>scroll.clientHeight) return;
        e.preventDefault();
        if (e.timeStamp-lastWheel>160) wheel=0;
        lastWheel=e.timeStamp;
        if (lastWheel-lastStep<340) return;
        wheel+=(horizontal ? e.deltaX : e.deltaY)*(e.deltaMode ? 32 : 1);
        if (Math.abs(wheel)>=48) {
          show(Math.sign(wheel));
          lastStep=lastWheel;
          wheel=0;
        }
      },{passive:false});
      return e=>{
        if (e.key!=='ArrowLeft' && e.key!=='ArrowRight') return false;
        e.preventDefault();
        show(e.key==='ArrowLeft' ? -1 : 1);
        return true;
      };
    }
  });
})();
