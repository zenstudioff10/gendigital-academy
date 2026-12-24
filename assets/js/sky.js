/* The moving background. One full-screen shader; each section picks a sky
   with data-sky="dawn | night | deep | pale" and the shader blends them exactly
   where two sections meet, so text always sits on the sky it was drawn for. */
(function () {
  const G = window.GEND, root = document.documentElement;
  const cv = document.createElement("canvas");
  cv.id = "sky"; cv.setAttribute("aria-hidden", "true");
  const grain = document.createElement("div"); grain.className = "grain";
  document.body.prepend(cv, grain);
  const gl = cv.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: "low-power" });
  const fail = () => { root.classList.add("no-sky"); cv.remove(); };
  if (!gl) return fail();

  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  /* shadow, middle, light, strength of the light sweeps, then the pool of light: x, y, strength */
  const skies = {
    dawn:  ["#0b1620", "#1a527a", "#8fbbdc", .85, .5, 1.04, 1],
    night: ["#070d13", "#10293d", "#7fb0d4", .92, 1.08, .16, .5],
    deep:  ["#0d2a41", "#1a5682", "#86b6d9", .72, -.08, .1, .42],
    pale:  ["#9fb8d3", "#d3e0ec", "#ffffff", 1,   .9, .9, .55]
  };
  for (const k in skies) skies[k] = skies[k].map((v) => typeof v === "string" ? hex(v) : v);

  const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const fs = `precision highp float;
  uniform vec2 R,M,O; uniform float T,Y,Edge,Star,Rot;
  uniform vec3 a0,a1,a2,b0,b1,b2,ag,bg; uniform float ak,bk;
  float pool(vec2 uv,vec3 g,float w){vec2 d=(uv-g.xy-vec2(.05*sin(T*.11),.08*sin(Y*1.7+T*.07)))*vec2(R.x/R.y*.8,1.);return g.z*exp(-dot(d,d)*(3.4+w*2.2));}
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
    return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){return n(p)*.6+n(p*2.03+7.1)*.28+n(p*4.1+3.7)*.12;}
  void main(){
    vec2 uv=gl_FragCoord.xy/R, p=(gl_FragCoord.xy-.5*R)/R.y+M*.035;
    float w=fbm(p*.9+vec2(T*.025,-Y*.22));
    float ca=cos(-.42),sa=sin(-.42); vec2 r=vec2(ca*p.x-sa*p.y,sa*p.x+ca*p.y);
    float light=0.;
    for(int i=0;i<3;i++){float k=float(i);
      float c=sin(r.x*(1.05+k*.3)+k*2.4+T*.05+Y*.55)*.3+(k-1.)*.62+(w-.5)*.55;
      float d=r.y-c;
      light+=smoothstep(-.012-.05*k,.02+.03*k,d)*exp(-max(d,0.)*(2.7+k*1.1))*(.62-.13*k)*(.45+.55*n(vec2(r.x*.8+k*4.,Y*.4+T*.03)));
    }
    float body=smoothstep(.22,.8,w+.22*uv.y);
    vec2 q=p-O; float star=0.;
    if(Star>.001){for(int i=0;i<3;i++){
      float an=Rot+float(i)*1.04719755; vec2 dir=vec2(cos(an),sin(an));
      float al=dot(q,dir), pe=abs(dot(q,vec2(-dir.y,dir.x)));
      float len=(i==0&&al>0.)?1.35:.17;
      float wd=.011+max(al,0.)*((i==0)?.075:.0);
      star+=exp(-pe*pe/(wd*wd))*exp(-abs(al)/len)*((i==0&&al>0.)?.85:.9);}
      star+=.10*exp(-dot(q,q)*7.);}
    float e=smoothstep(Edge-.16,Edge+.16,uv.y+(w-.5)*.12);
    vec3 A=mix(mix(a0,a1,body),a2,clamp(light*ak,0.,1.));
    vec3 B=mix(mix(b0,b1,body),b2,clamp(light*bk,0.,1.));
    vec3 hot=vec3(.90,.95,1.);
    float pa=pool(uv,ag,w), pb=pool(uv,bg,w);
    A=mix(mix(A,a2,clamp(pa*1.25,0.,1.)),hot,smoothstep(.45,1.,pa));
    B=mix(mix(B,b2,clamp(pb*1.25,0.,1.)),hot,smoothstep(.45,1.,pb));
    vec3 c=mix(B,A,e);
    c=mix(c,vec3(.86,.93,.99),clamp(star*Star,0.,1.));
    gl_FragColor=vec4(c,1.);
  }`;
  const make = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, make(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, make(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(prog)); return fail(); }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
  const u = {}; ["R", "M", "O", "T", "Y", "Edge", "Star", "Rot", "a0", "a1", "a2", "b0", "b1", "b2", "ak", "bk", "ag", "bg"].forEach((k) => u[k] = gl.getUniformLocation(prog, k));

  let secs = [], W = 1, H = 1, dirty = true;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const star = G.star = { power: 0, rot: .62, x: .1, y: .1 };
  function measure() {
    H = innerHeight; W = innerWidth;
    const q = Math.min(1, devicePixelRatio) * (W < 861 ? .6 : .7);
    const w = Math.round(W * q), h = Math.round(cv.clientHeight * q);
    if (w !== cv.width || h !== cv.height) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    secs = [];
    G.$$("[data-sky]").forEach((el) => {
      const sky = el.dataset.sky, last = secs[secs.length - 1];
      if (!last || last.sky !== sky) secs.push({ sky, top: el.getBoundingClientRect().top + scrollY });
    });
    dirty = true;
    if (cv.isConnected) draw(performance.now() / 1000);
  }
  const put = (p, s) => { for (let i = 0; i < 3; i++) gl.uniform3fv(u[p + i], s[i]); gl.uniform1f(u[p + "k"], s[3]); gl.uniform3f(u[p + "g"], s[4], s[5], s[6]); };
  function draw(t) {
    if (!secs.length) return;
    const y = scrollY; let i = 0;
    while (i + 1 < secs.length && secs[i + 1].top - y < H * .5) i++;
    /* nearest edge to the middle of the screen decides which pair is shown */
    let edge = -9, A = secs[i].sky, B = A;
    const next = secs[i + 1], up = secs[i].top - y;
    if (next && (i === 0 || next.top - y - H * .5 < H * .5 - up)) { edge = 1 - (next.top - y) / cv.clientHeight; B = next.sky; }
    else if (i > 0) { edge = 1 - up / cv.clientHeight; A = secs[i - 1].sky; B = secs[i].sky; }
    put("a", skies[A]); put("b", skies[B]);
    gl.uniform2f(u.R, cv.width, cv.height); gl.uniform2f(u.M, mouse.x, mouse.y); gl.uniform2f(u.O, star.x * W / H, star.y);
    gl.uniform1f(u.T, t); gl.uniform1f(u.Y, y / H * .5); gl.uniform1f(u.Edge, edge);
    gl.uniform1f(u.Star, star.power); gl.uniform1f(u.Rot, star.rot);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  let ly = -1, lost = false;
  function frame(now) {
    requestAnimationFrame(frame);
    if (lost || document.hidden) return;
    const moved = scrollY !== ly; ly = scrollY;
    if (G.still) { if (moved || dirty) draw(8); dirty = false; return; }
    mouse.x += (mouse.tx - mouse.x) * .05; mouse.y += (mouse.ty - mouse.y) * .05;
    draw(now / 1000); dirty = false;
  }
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) addEventListener("pointermove", (e) => { mouse.tx = e.clientX / W - .5; mouse.ty = .5 - e.clientY / H; }, { passive: true });
  cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; root.classList.add("no-sky"); });
  G.measureSky = measure;
  addEventListener("load", measure); new ResizeObserver(measure).observe(document.body); addEventListener("resize", measure);
  measure(); requestAnimationFrame(frame);
})();
