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
  /* Four colours per sky, darkest to brightest, taken from the brand presentation.
     Then: 1 = open gradient (hero), 0 = one crescent of light at the edge of the screen;
     how strong the light is; how much colour the dark part keeps. */
  const skies = {
    dawn:  ["#1a2338", "#1d5b95", "#3f8bc8", "#94c5ea", 1, 1,   0],
    night: ["#080d18", "#14416d", "#5798ca", "#dce8f7", 0, .84, .08],
    deep:  ["#0d1a30", "#1b558f", "#4f98d2", "#c4def5", 0, .6, .32],
    pale:  ["#f6f9fd", "#e2edf9", "#abd0f0", "#6aaee2", 0, .72, .16]
  };
  for (const k in skies) skies[k] = skies[k].map((v) => typeof v === "string" ? hex(v) : v);

  const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const fs = `precision highp float;
  uniform vec2 R,M,O; uniform float T,Y,Edge,Star,Rot;
  uniform vec3 a0,a1,a2,a3,b0,b1,b2,b3,ag,bg;
  float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
    return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){return n(p)*.62+n(p*2.03+7.1)*.28+n(p*4.1+3.7)*.1;}
  /* a curved ridge of light resting on the edge of the screen in direction th */
  float ridge(vec2 p,float th,float w,float reach,float bend){
    vec2 d=vec2(cos(th),sin(th)); float asp=R.x/R.y, s=clamp(asp*.62,.42,1.);
    float side=dot(p,vec2(-d.y,d.x));
    float k=(dot(p,d)-.53*(abs(d.x)*asp+abs(d.y))+bend*side*side+(w-.5)*.42)/s;
    return k>0.?exp(-k*k*5.):exp(-k*k/(reach*reach));
  }
  float field(vec3 g,vec2 uv,vec2 p,float w){
    if(g.x>.5) return clamp(uv.x*.42+uv.y*.7-.1+(w-.5)*.5,0.,1.)*smoothstep(-.02,.46,uv.y+(w-.5)*.16);
    float a=.1+.95*sin(Y*.75+.5+T*.03);
    float v=ridge(p,a,w,.36,.34)+.34*ridge(p,a+2.7,1.-w,.3,.2);
    return clamp(v*g.y*(R.x<R.y?.74:1.)+g.z*smoothstep(.25,.8,w),0.,1.);
  }
  vec3 ramp(vec3 c0,vec3 c1,vec3 c2,vec3 c3,float v){
    return v<.34?mix(c0,c1,smoothstep(0.,.34,v)):v<.68?mix(c1,c2,smoothstep(.34,.68,v)):mix(c2,c3,smoothstep(.68,1.,v));
  }
  void main(){
    vec2 uv=gl_FragCoord.xy/R, p=(gl_FragCoord.xy-.5*R)/R.y+M*.04;
    float w=fbm(p*.85+vec2(T*.022,-Y*.2));
    vec2 q=p-O; float star=0.;
    if(Star>.001){for(int i=0;i<3;i++){
      float an=Rot+float(i)*1.04719755; vec2 dir=vec2(cos(an),sin(an));
      float al=dot(q,dir), pe=abs(dot(q,vec2(-dir.y,dir.x)));
      float len=(i==0&&al>0.)?1.35:.17;
      float wd=.011+max(al,0.)*((i==0)?.075:.0);
      star+=exp(-pe*pe/(wd*wd))*exp(-abs(al)/len)*((i==0&&al>0.)?.85:.9);}
      star+=.10*exp(-dot(q,q)*7.);}
    float e=smoothstep(Edge-.21,Edge+.21,uv.y+(w-.5)*.3);
    vec3 A=ramp(a0,a1,a2,a3,field(ag,uv,p,w));
    vec3 B=ramp(b0,b1,b2,b3,field(bg,uv,p,w));
    vec3 c=mix(B,A,e);
    /* dark meets light through blue, never through grey */
    c=mix(c,vec3(.19,.51,.80),pow(4.*e*(1.-e),1.4)*min(.86,abs(dot(A-B,vec3(.36)))));
    c=mix(c,vec3(.88,.94,1.),clamp(star*Star,0.,1.));
    gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)/255.,1.);
  }`;
  const make = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, make(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, make(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(prog)); return fail(); }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
  const u = {}; ["R", "M", "O", "T", "Y", "Edge", "Star", "Rot", "a0", "a1", "a2", "a3", "b0", "b1", "b2", "b3", "ag", "bg"].forEach((k) => u[k] = gl.getUniformLocation(prog, k));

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
  const put = (p, s) => { for (let i = 0; i < 4; i++) gl.uniform3fv(u[p + i], s[i]); gl.uniform3f(u[p + "g"], s[4], s[5], s[6]); };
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
