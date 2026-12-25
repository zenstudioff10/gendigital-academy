/* The moving background. One full-screen shader, drawn from the "Background Colors" and
   "Mood Board" pages of the brand presentation. Every section chooses two things:

     data-sky    the colours:  dawn | night | slate | royal | deep | pale | mist
     data-shape  the gradient: glow | open | edge | tiles | doors | sunrise | disc | folds | flow

   The light builds up while a section is scrolled through, and two sections melt
   into each other exactly where they meet. Leave data-shape out to get "edge". */
(function () {
  const G = window.GEND, root = document.documentElement;
  const cv = document.createElement("canvas");
  cv.id = "sky"; cv.setAttribute("aria-hidden", "true");
  document.body.prepend(cv);
  const gl = cv.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: "low-power" });
  const fail = () => { root.classList.add("no-sky"); cv.remove(); };
  if (!gl) return fail();

  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  /* Four colours per sky from resting to brightest, then how strong the light gets. */
  const skies = {
    /* The guideline's five colours: charcoal, teal, steel, mist, white. Each sky leans on a different one. */
    dawn:  ["#111921", "#1f5070", "#6c98b8", "#dfe8f2", .74],
    night: ["#10141a", "#1a4059", "#6590b0", "#d6e1ec", .78],
    slate: ["#101922", "#194766", "#719cbc", "#e4ebf4", .8],
    royal: ["#12171e", "#1f4f6f", "#5f8cad", "#cddaea", .84],
    deep:  ["#152432", "#235573", "#6b97b7", "#c6d5e5", .68],
    pale:  ["#f6f8fb", "#e3eaf2", "#b7cadc", "#83a9c5", .74],
    mist:  ["#eef2f6", "#d2dde9", "#a3bacf", "#719cbc", .8]
  };
  for (const k in skies) skies[k] = skies[k].map((v) => typeof v === "string" ? hex(v) : v);
  const shapes = ["open", "edge", "tiles", "doors", "sunrise", "disc", "folds", "glow", "flow"];

  const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const fs = `precision highp float;
  uniform vec2 R,M; uniform float T,Y,Edge; uniform vec3 Q; /* Q: the headline's half width, its foot, how much to protect it */
  uniform vec3 a0,a1,a2,a3,b0,b1,b2,b3,ag,bg; /* ag, bg: shape, strength, how far the light has built */
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
    return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){return n(p)*.62+n(p*2.03+7.1)*.28+n(p*4.1+3.7)*.1;}
  /* a curved ridge of light resting on the edge of a box in direction th */
  float ridge(vec2 p,float asp,float th,float w,float reach,float bend){
    vec2 d=vec2(cos(th),sin(th)); float s=clamp(asp*.62,.42,1.);
    float side=dot(p,vec2(-d.y,d.x));
    float k=(dot(p,d)-.53*(abs(d.x)*asp+abs(d.y))+bend*side*side+(w-.5)*.42)/s;
    return k>0.?exp(-k*k*5.):exp(-k*k/(reach*reach));
  }
  float field(vec3 g,vec2 uv,vec2 p,float w){
    float asp=R.x/R.y, k=g.z, tall=step(asp,1.), v=0.;
    if(g.x<.5){ /* open: the sky of the homepage mock-up, dark at the foot, light top right */
      v=clamp(uv.x*.42+uv.y*.7-.1+(w-.5)*.5,0.,1.)*smoothstep(-.02,.46,uv.y+(w-.5)*.16);
      return v*g.y;
    }
    if(g.x<1.5){ /* edge: one crescent of light travelling round the screen */
      float a=.1+.95*sin(Y*.75+.5+T*.03);
      v=ridge(p,asp,a,w,.24+.16*k,.34)+.34*k*ridge(p,asp,a+2.7,1.-w,.3,.2);
      v*=mix(1.,.76,tall);
    } else if(g.x<2.5){ /* tiles: the six panels. Each catches the light in turn. */
      vec2 gr=vec2(mix(3.,2.,tall),3.), q=uv*gr, id=floor(q), f=fract(q)-.5;
      float ta=(R.x/gr.x)/(R.y/gr.y), m=mod(id.x+id.y,2.)*2.-1., r=h(id+3.1);
      vec2 tp=vec2(f.x*ta*m,f.y), d;
      float an=-.7+r*2.2+Y*(.9+r*.6)*m+T*.05; d=vec2(cos(an),sin(an));
      float x=dot(tp,d)/(.5*(abs(d.x)*ta+abs(d.y)))+.55*pow(dot(tp,vec2(-d.y,d.x)),2.)+(w-.5)*.35;
      float on=smoothstep(r*.55,r*.55+.42,k*1.05);
      v=on*(pow(smoothstep(-.55,1.,x),1.7)+.3*smoothstep(-.35,-1.15,x));
      v*=mix(.14,1.,smoothstep(.12,.78,uv.x*.86+uv.y*.4)); /* quiet where the words are */
    } else if(g.x<3.5){ /* doors: two fans of light bars that open from the middle */
      float gap=mix(.05,mix(.56,.34,tall),k)*asp*.72, x=abs(p.x-M.x*.05)-gap;
      float u=max(x,0.)/(asp*.42), bar=floor(u*9.), inb=fract(u*9.);
      float half_=.2+.42*u+.03*sin(bar*1.7+Y*3.);
      float up=smoothstep(half_+.2,half_-.2,abs(p.y));
      v=step(0.,x)*up*exp(-bar*.2)*mix(1.,.42,inb*inb)*smoothstep(0.,.02,x+.004);
    } else if(g.x<4.5){ /* sunrise: a wide arc of light that climbs from the bottom edge */
      float rise=-.98+.72*k, r=1.35+.35*asp;
      float d=length(p-vec2(.16*sin(Y*.6),rise-r))-r+(w-.5)*.22;
      v=d<0.?1.-.28*smoothstep(0.,-.5,d):exp(-d*d/(.05+.09*k))*.95+.16*k*exp(-d*1.6);
    } else if(g.x<5.5){ /* disc: the sheen of a record turning with the scroll */
      vec2 c=vec2(mix(asp*.27,.1,tall),mix(-.02,.12,tall)), q=p-c; float l=length(q), R0=mix(.62,.5,tall);
      float an=atan(q.y,q.x), t=Y*2.1+T*.06;
      float s=1.25*pow(.5+.5*cos(2.*(an-t)+(w-.5)*1.4),5.)+.6*pow(.5+.5*cos(2.*(an-t)-2.1),14.);
      float ring=smoothstep(R0,R0-.012,l)*smoothstep(.165,.18,l);
      v=s*ring*(.55+.45*sin(l*420.)*.12+.2*l)*(.35+.65*k);
      v+=mix(.85,.5,tall)*smoothstep(.166,.155,l)*smoothstep(.03,.04,l)*(.35+.65*k);
      v+=.34*k*exp(-pow(max(l-R0,0.)*3.2,2.))*step(R0,l);
    } else if(g.x>7.5){ /* flow: the Team page. Five sheets of light run side by side, twist and cross, each with one
         clear edge and a long soft fall. They stream over the title towards the top right. */
      float an=mix(.34,.95,tall), t=T*.2+Y*1.6, rim=0.; vec2 c=vec2(cos(an),sin(an)), o=p-mix(vec2(.1,.13+Y*.35),vec2(.02,.2+Y*.3),tall);
      float along=dot(o,c), off=dot(o,vec2(-c.y,c.x))+(w-.5)*.16, dark=1.;
      for(int i=0;i<5;i++){ float f=float(i);
        float line=.13*sin(along*2.1-t+f*.5)+.05*sin(along*4.3+t*.8+f*1.1)+(f-2.)*(.055+.075*sin(along*1.5+t*.55+.6));
        float d=line-off, soft=.012+.075*pow(.5+.5*sin(along*2.4+f*2.1-t*.6),2.);
        float lit=.26+.6*pow(.5+.5*sin(along*2.6-t*1.5+f*1.35),2.);
        dark*=1.-lit*smoothstep(-soft,soft,d)*exp(-max(d,0.)*mix(7.5,3.6,fract(f*.37)));
        float e=(d-soft*.9)/(.03+soft*1.1); rim+=pow(lit,2.6)*exp(-e*e); }
      v=((1.-dark)*.95+rim*.62)*(.66+.5*k)*mix(smoothstep(-.95,.35,p.x+.35*p.y),1.,tall);
      v*=smoothstep(mix(.12,.3,tall),mix(.5,.62,tall),uv.y+.06*(w-.5));
      float cap=mix(.5,1.,smoothstep(.56,.74,uv.y)*smoothstep(1.,.86,uv.y)); v=cap*(1.-exp(-v*1.25/cap)); /* white words stay readable on it */
    } else if(g.x>6.5){ /* glow: the poster on the "Background Colors" page. White light rests on the left
         edge in two swells, a thinner crescent answers on the right, the middle stays dark for the words. */
      float f=min(1.,asp*.72)*mix(mix(.62,1.,smoothstep(1.35,1.62,asp)),1.,tall), up=Y*.42, sw=w-.5; /* narrower screens, narrower light: it never reaches the words */
      float l=p.x+.5*asp+sw*.2*f, a=(p.y-.02-up)/.16, b=(p.y+.42-up*1.3)/.24;
      float x=max(l-f*(.1*exp(-a*a)+(.13+.05*k)*exp(-b*b)-.05),0.)/(.4*f);
      v=exp(-x*x)*smoothstep(.5,.14,p.y-up*.7);
      vec2 q=vec2(p.x-.5*asp-.34*f,(p.y+.06-up)*.8);
      float y=max(length(q)-.34*f+sw*.16*f,0.)/(.32*f);
      v+=(.7+.2*k)*exp(-y*y)*smoothstep(.47,.18,p.y-up*.7)*(1.-v);
      v*=mix(1.,.8,tall); /* the folders nearly fill a phone, so the light stays lower there */
      /* Behind the headline the light never gets brighter than a deep blue, so white words stay readable. */
      float calm=smoothstep(.34,.02,length(max(vec2(abs(p.x)-Q.x+.1,Q.y+.12-p.y),0.)))*Q.z;
      v=mix(v,.42*(1.-exp(-v/.42)),calm);
    } else { /* folds: a curtain of light, fine threads under one long curve, rising */
      float x=p.x+.1*(w-.5);
      float top=-.62+.86*k+.15*sin(x*2.3+Y*1.5+T*.08)+.07*sin(x*5.1-Y*2.+T*.05)+.16*x*k;
      float d=p.y-top, thr=n(vec2(x*26.+Y*3.,p.y*.7+T*.05))*.6+n(vec2(x*9.-Y*2.,3.+T*.03))*.4;
      v=d>0.?exp(-d*mix(15.,4.5,thr)):mix(1.,.62,thr)*exp(d*mix(.9,2.6,thr));
      v*=mix(.55,1.,smoothstep(-.7,.6,sin(x*1.7+Y+.6)));
    }
    return clamp(min(v,1.)*g.y+.05*smoothstep(.25,.8,w),0.,1.);
  }
  vec3 ramp(vec3 c0,vec3 c1,vec3 c2,vec3 c3,float v){
    float s=v<.34?v/.34:v<.68?(v-.34)/.34:(v-.68)/.32; s=mix(s,smoothstep(0.,1.,s),.3);
    return v<.34?mix(c0,c1,s):v<.68?mix(c1,c2,s):mix(c2,c3,s);
  }
  void main(){
    vec2 uv=gl_FragCoord.xy/R, p=(gl_FragCoord.xy-.5*R)/R.y+M*.04;
    float w=fbm(p*.85+vec2(T*.022,-Y*.2));
    float e=smoothstep(Edge-.21,Edge+.21,uv.y+(w-.5)*.3);
    vec3 A=vec3(0.),B=vec3(0.);
    if(e>.001) A=ramp(a0,a1,a2,a3,field(ag,uv,p,w));
    if(e<.999) B=ramp(b0,b1,b2,b3,field(bg,uv,p,w));
    vec3 c=mix(B,A,e);
    /* dark meets light through blue, never through grey */
    if(e>.001&&e<.999) c=mix(c,vec3(.31,.49,.62),pow(4.*e*(1.-e),1.4)*min(.86,abs(dot(A-B,vec3(.36)))));
    gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,1.);
  }`;
  const make = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  const frag = make(gl.FRAGMENT_SHADER, fs);
  gl.attachShader(prog, make(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, frag); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getShaderInfoLog(frag) || gl.getProgramInfoLog(prog)); return fail(); }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const u = {}; ["R", "M", "T", "Y", "Edge", "Q", "a0", "a1", "a2", "a3", "b0", "b1", "b2", "b3", "ag", "bg"].forEach((k) => u[k] = gl.getUniformLocation(prog, k));

  let secs = [], W = 1, H = 1, dirty = true, born = G.still ? 1 : 0, start = 0;
  const words = { w: 0, foot: 9 };
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  function measure() {
    H = innerHeight; W = innerWidth;
    /* Soft light needs few pixels: never more than 800,000, so very large screens stay smooth. */
    const q = Math.min((W < 861 ? .6 : .7), Math.sqrt(8e5 / (W * cv.clientHeight)));
    const w = Math.round(W * q), h = Math.round(cv.clientHeight * q);
    if (w !== cv.width || h !== cv.height) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    secs = [];
    G.$$("[data-sky]").forEach((el) => {
      if (!el.offsetHeight) return;
      const sky = el.dataset.sky, light = +(el.dataset.light || 1), shape = Math.max(0, shapes.indexOf(el.dataset.shape || "edge")), last = secs[secs.length - 1];
      const b = el.getBoundingClientRect(), top = b.top + scrollY, end = b.bottom + scrollY;
      if (last && last.sky === sky && last.shape === shape && last.light === light) last.end = end; else secs.push({ sky, shape, light, top, end });
    });
    const lead = G.$(".hero .lead");
    if (lead) {
      const h = cv.clientHeight, all = [...G.$$(".hero .line > span"), lead];
      words.w = Math.max(...all.map((e) => e.offsetWidth)) / 2 / h;
      words.foot = .5 - (lead.getBoundingClientRect().bottom + scrollY) / h;
    }
    dirty = true;
    if (cv.isConnected) draw(performance.now() / 1000);
  }
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const put = (p, s) => {
    const c = skies[s.sky] || skies.night; for (let i = 0; i < 4; i++) gl.uniform3fv(u[p + i], c[i]);
    /* The light starts when a section comes in and is fully built just before it leaves. */
    const from = Math.max(0, s.top - H * .75), k = clamp((scrollY - from) / Math.max(H * .5, s.end - H * .55 - from));
    gl.uniform3f(u[p + "g"], s.shape, c[4], s.light * (s.top < 4 ? born * (.55 + .45 * k) : .12 + .88 * k));
  };
  function draw(t) {
    if (!secs.length) return;
    const y = scrollY; let i = 0;
    while (i + 1 < secs.length && secs[i + 1].top - y < H * .5) i++;
    /* nearest edge to the middle of the screen decides which pair is shown */
    let edge = -9, A = secs[i], B = A;
    const next = secs[i + 1], up = secs[i].top - y;
    if (next && (i === 0 || next.top - y - H * .5 < H * .5 - up)) { edge = 1 - (next.top - y) / cv.clientHeight; B = next; }
    else if (i > 0) { edge = 1 - up / cv.clientHeight; A = secs[i - 1]; B = secs[i]; }
    put("a", A); put("b", B);
    gl.uniform2f(u.R, cv.width, cv.height); gl.uniform2f(u.M, mouse.x, mouse.y);
    gl.uniform3f(u.Q, words.w, words.foot, clamp(1 - y / (H * .4)));
    gl.uniform1f(u.T, t); gl.uniform1f(u.Y, y / H * .5); gl.uniform1f(u.Edge, edge);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  let ly = -1, lost = false, drawn = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    if (lost || document.hidden) return;
    const moved = scrollY !== ly; ly = scrollY;
    if (G.still) { if (moved || dirty) draw(8); dirty = false; return; }
    if (born < 1) { start = start || now; born = 1 - Math.pow(1 - clamp((now - start) / 2200), 3); }
    mouse.x += (mouse.tx - mouse.x) * .05; mouse.y += (mouse.ty - mouse.y) * .05;
    /* At rest the light only drifts, so half the frames are enough. */
    const busy = moved || dirty || born < 1 || Math.abs(mouse.tx - mouse.x) + Math.abs(mouse.ty - mouse.y) > .004;
    if (!busy && now - drawn < 30) return;
    drawn = now; draw(now / 1000); dirty = false;
  }
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) addEventListener("pointermove", (e) => { mouse.tx = e.clientX / W - .5; mouse.ty = .5 - e.clientY / H; }, { passive: true });
  cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; root.classList.add("no-sky"); });
  G.measureSky = measure;
  addEventListener("load", measure); document.fonts.ready.then(measure); new ResizeObserver(measure).observe(document.body); addEventListener("resize", measure);
  measure(); requestAnimationFrame(frame);
})();
