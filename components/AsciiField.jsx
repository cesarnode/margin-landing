"use client";
import { useEffect, useRef } from "react";

// Dark page background: white 3D shapes drawn in ASCII characters (WebGL).
// Pass 1 ray-marches the scene (one sample per character cell); pass 2 draws each cell as a character
// picked by how lit the surface is there.
// Eight abstract masses sit evenly around the text and turn slowly along the edges of the screen.
// Each one mixes a soft rounded triangle with one or two soft balls that move around it, so the shapes
// keep changing; their surface ripples like a liquid.
// The mouse moves through the liquid like a hand in water: hovering scoops a crater, a quick swipe cuts
// a line through it that closes back almost at once, and a puff of smoke drifts out in the direction of the movement.
// The middle stays quiet behind the hero text.
// Fixed behind the hero and the Work cards, then fades out. With "reduce motion" it draws one still frame.

const RAMP = " .,:;-=+*7698%$#@"; // light to dense
const NM = 8;            // masses
const NS = NM * 2;       // soft balls (two per mass)
const NT = 16;           // mouse trail points
const ND = 28;           // smoke puffs

const VS = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

// pass 1: scene at one sample per character cell. r = brightness (0 = nothing there)
const FS_SCENE = `precision highp float;
uniform vec2 grid;uniform float aspect;uniform float time;
uniform vec4 tri[${NM}];uniform vec4 ball[${NS}];
uniform vec4 tr[${NT}];uniform vec3 crater;uniform vec4 drop[${ND}];uniform vec2 quiet;
float smin(float a,float c,float k){float h=clamp(.5+.5*(c-a)/k,0.,1.);return mix(c,a,h)-k*h*(1.-h);}
float smax(float a,float c,float k){return -smin(-a,-c,k);}
// equilateral triangle in 2D (negative inside)
float sdTri(vec2 p,float r){const float k=1.7320508;p.x=abs(p.x)-r;p.y=p.y+r/k;
 if(p.x+k*p.y>0.)p=vec2(p.x-k*p.y,-k*p.x-p.y)/2.;p.x-=clamp(p.x,-2.*r,0.);return -length(p)*sign(p.y);}
// soft triangular pebble: the triangle given some thickness, all edges rounded
float sdPebble(vec3 p,vec4 T){
 float c=cos(T.z),s=sin(T.z);vec2 q=mat2(c,-s,s,c)*(p.xy-T.xy);
 float d2=sdTri(q,T.w*.78);vec2 w=vec2(d2,abs(p.z)-T.w*.32);
 return min(max(w.x,w.y),0.)+length(max(w,0.))-T.w*.3;}
float scene(vec3 p){
 float d=1e3;
 for(int i=0;i<${NM};i++){if(tri[i].w>.001)d=smin(d,sdPebble(p,tri[i]),.2);}
 for(int i=0;i<${NS};i++){d=smin(d,length(p-ball[i].xyz)-ball[i].w,.2);}
 d+=.02*sin(p.x*4.3+time*.9)*sin(p.y*3.7-time*.7)+.012*sin((p.x+p.y)*7.-time*1.3);
 // a quick swipe cuts through like a hand through water (each segment closes back fast)
 for(int i=0;i<${NT - 1};i++){
  vec4 a=tr[i],c=tr[i+1];float r=min(a.z,c.z);
  if(r>.002){
   vec2 pa=p.xy-a.xy,ba=c.xy-a.xy;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);
   d=smax(d,-(length(pa-ba*h)-r),.05);
  }
 }
 // hovering scoops a round crater into the front of the liquid
 if(crater.z>.002){d=smax(d,-(length(p-vec3(crater.xy,-.32))-crater.z),.08);}
 return d;}
float map(vec3 p){return scene(p);}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
// smoke thrown out by the mouse: soft puffs (x, y, size, strength) broken into wisps by noise
float smoke(vec2 q){
 float s=0.;
 for(int i=0;i<${ND};i++){vec4 D=drop[i];if(D.w<.01)continue;vec2 dv=q-D.xy;s+=D.w*exp(-dot(dv,dv)/(D.z*D.z));}
 if(s<.01)return 0.;
 float n=vnoise(q*9.+vec2(time*.8,-time*1.1))*.65+vnoise(q*23.-time*1.7)*.35;
 return clamp(s*smoothstep(.3,.85,n),0.,1.);}
vec3 nrm(vec3 p){vec2 e=vec2(.004,-.004);
 return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
void main(){
 vec2 uv=gl_FragCoord.xy/grid;
 vec2 q=(uv-.5)*vec2(2.*aspect,2.);
 vec3 ro=vec3(q,-3.),rd=vec3(0.,0.,1.);
 float t=0.,hit=0.;
 for(int i=0;i<64;i++){float d=map(ro+rd*t);if(d<.002){hit=1.;break;}t+=d*.8;if(t>6.)break;}
 float lum=0.;
 if(hit>.5){
  vec3 p=ro+rd*t,n=nrm(p);
  vec3 L=normalize(vec3(-.35,.75,-.6));
  float dif=clamp(dot(n,L),0.,1.);
  float fres=pow(1.-clamp(-n.z,0.,1.),2.);
  lum=.22+.8*dif+.12*fres;
  float c=length((uv-vec2(.5,.53))/quiet);
  lum*=smoothstep(.85,1.25,c);
  lum*=smoothstep(.88,.8,uv.y);
 }
 // smoke sits in front, made only of light characters
 float sm=smoke(q);
 if(sm>0.){
  float c2=length((uv-vec2(.5,.53))/quiet);
  lum=max(lum,sm*.42*smoothstep(.85,1.25,c2)*smoothstep(.88,.8,uv.y));
 }
 gl_FragColor=vec4(lum,0.,0.,1.);}`;

// pass 2: one character per cell, read from the glyph strip
const FS_TEXT = `precision highp float;
uniform sampler2D sceneTex;uniform sampler2D atlas;uniform vec2 cell;uniform vec2 grid;uniform float glyphs;uniform vec3 col;
void main(){
 vec2 c=floor(gl_FragCoord.xy/cell);
 float lum=texture2D(sceneTex,(c+.5)/grid).r;
 float g=floor(clamp(lum,0.,1.)*(glyphs-1.)+.5);
 if(g<1.){gl_FragColor=vec4(0.);return;}
 vec2 f=fract(gl_FragCoord.xy/cell);
 float a=texture2D(atlas,vec2((g+f.x)/glyphs,f.y)).a;
 a*=.92;
 gl_FragColor=vec4(col*a,a);}`;

export default function AsciiField() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const gl = cv.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sh = (type, src) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = (fs) => {
      const p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(p); return p;
    };
    const pScene = prog(FS_SCENE), pText = prog(FS_TEXT);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const bindQuad = (p) => { const l = gl.getAttribLocation(p, "p"); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0); };
    const U = (p, n) => gl.getUniformLocation(p, n);

    const sceneTex = gl.createTexture(), atlasTex = gl.createTexture(), fbo = gl.createFramebuffer();
    const tex = (t) => {
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };

    let W = 0, H = 0, dpr = 1, cwPx = 6, chPx = 10, cols = 1, rows = 1, small = false;
    const rs = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight; small = W < 700;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      // character cell in device pixels
      const fontPx = Math.round((small ? 7 : 8) * dpr);
      const a = document.createElement("canvas"), c = a.getContext("2d");
      c.font = `700 ${fontPx}px ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`;
      cwPx = Math.ceil(c.measureText("0").width); chPx = Math.round(fontPx * 1.15);
      cols = Math.ceil(cv.width / cwPx); rows = Math.ceil(cv.height / chPx);
      // glyph strip: one character per cell, white on transparent
      a.width = cwPx * RAMP.length; a.height = chPx;
      c.font = `700 ${fontPx}px ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`;
      c.fillStyle = "#fff"; c.textBaseline = "middle"; c.textAlign = "center";
      for (let i = 0; i < RAMP.length; i++) c.fillText(RAMP[i], i * cwPx + cwPx / 2, chPx / 2 + 0.5);
      tex(atlasTex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, a);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      // scene target: one pixel per cell
      tex(sceneTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, cols, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sceneTex, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    };
    window.addEventListener("resize", rs);
    rs();

    // masses evenly spaced around the text, on a ring along the edges of the screen that turns slowly.
    // Each mass: a soft triangle (turning) plus two balls orbiting it; every third mass is balls only.
    const rnd = (i, n) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
    const MASSES = Array.from({ length: NM }, (_, i) => ({
      ang: (i / NM) * Math.PI * 2 + 0.35,
      ax: 0.05 + rnd(i, 1) * 0.07, ay: 0.04 + rnd(i, 2) * 0.06,
      fx: 0.12 + rnd(i, 3) * 0.1, fy: 0.1 + rnd(i, 4) * 0.1, px: rnd(i, 5) * 6.28, py: rnd(i, 6) * 6.28,
      tri: i % 3 === 2 ? 0 : 0.26 + rnd(i, 7) * 0.12, spin: (0.08 + rnd(i, 8) * 0.12) * (i % 2 ? -1 : 1), rot: rnd(i, 9) * 6.28,
      balls: [0, 1].map((k) => ({
        orb: 0.16 + rnd(i * 5 + k, 10) * 0.16, spd: (0.12 + rnd(i * 5 + k, 11) * 0.2) * (k ? -1 : 1),
        ph: rnd(i * 5 + k, 12) * 6.28, rad: (i % 3 === 2 ? 0.22 : 0.12) + rnd(i * 5 + k, 13) * 0.1, br: 0.2 + rnd(i * 5 + k, 14) * 0.3,
      })),
    }));
    const triData = new Float32Array(NM * 4), ballData = new Float32Array(NS * 4);

    // mouse: a short trail of recent positions (each cut shrinks to nothing in a fraction of a second),
    // a crater while the mouse is here, and smoke puffs thrown out along the movement
    const trail = [], drops = [];
    const trailData = new Float32Array(NT * 4), dropData = new Float32Array(ND * 4);
    const LIFE = 320; // ms before a cut has closed
    let cx = 9, cy = 9, crater = 0, last = 0, lx = 9, ly = 9, lt = 0;
    const toWorld = (x, y) => [((x / W) - 0.5) * 2 * (W / H), (0.5 - y / H) * 2];
    // rough check that a point is inside the liquid (only splash where there is liquid)
    const inside = (x, y) => {
      for (let i = 0; i < NM; i++) { const r = triData[i * 4 + 3]; if (r > 0 && Math.hypot(x - triData[i * 4], y - triData[i * 4 + 1]) < r * 0.9) return true; }
      for (let i = 0; i < NS; i++) { if (Math.hypot(x - ballData[i * 4], y - ballData[i * 4 + 1]) < ballData[i * 4 + 3]) return true; }
      return false;
    };
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const [x, y] = toWorld(e.clientX, e.clientY);
      const now = performance.now();
      const prev = trail[trail.length - 1];
      if (!prev || Math.hypot(x - prev.x, y - prev.y) > 0.015) trail.push({ x, y, t: now });
      if (trail.length > NT) trail.shift();
      // smoke: a few puffs thrown forward, a little spread, further when the mouse is fast
      if (lx < 8 && now - lt > 30) {
        const dt = Math.max(16, now - lt);
        const vx = (x - lx) / dt, vy = (y - ly) / dt, sp = Math.hypot(vx, vy); // world units per ms
        if (sp > 0.0006 && inside(x, y)) {
          const n = Math.min(5, 2 + Math.floor(sp * 1500));
          for (let k = 0; k < n; k++) {
            const spread = (Math.random() - 0.5) * 1.2, f = 0.5 + Math.random() * 0.9;
            const c = Math.cos(spread), s2 = Math.sin(spread);
            const ux = (vx * c - vy * s2) / sp, uy = (vx * s2 + vy * c) / sp;
            const speed = Math.min(1.6, sp * 1000 * 0.45) * f; // world units per second
            drops.push({ x: x + ux * 0.03, y: y + uy * 0.03, vx: ux * speed, vy: uy * speed,
              r: 0.03 + Math.random() * 0.03, t: now, life: 550 + Math.random() * 450, seed: Math.random() * 6.28 });
          }
          while (drops.length > ND) drops.shift();
        }
        lx = x; ly = y; lt = now;
      } else if (lx > 8) { lx = x; ly = y; lt = now; }
      cx = x; cy = y; last = now;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // fade: quieter once the hero has scrolled away, gone after the Work cards
    let vis = 1;
    const fade = () => {
      const end = document.querySelector("[data-holo-end]");
      const vh = window.innerHeight;
      vis = end ? Math.min(1, Math.max(0, (end.getBoundingClientRect().bottom - vh * 0.35) / (vh * 0.45))) : 1;
      const dim = 1 - 0.6 * Math.min(1, window.scrollY / (vh * 0.6));
      cv.style.opacity = (vis * dim).toFixed(3);
    };
    window.addEventListener("scroll", fade, { passive: true });
    fade();

    const draw = (t, now) => {
      const aspect = W / H;
      const k = small ? 0.5 : 1;
      const ring = t * 0.018; // the ring turns very slowly
      const ex = aspect * (small ? 0.95 : 0.86), ey = small ? 0.86 : 0.8;
      for (let i = 0; i < NM; i++) {
        const M = MASSES[i];
        const a0 = M.ang + ring;
        const x0 = Math.cos(a0) * ex + Math.sin(t * M.fx + M.px) * M.ax * aspect;
        const y0 = Math.sin(a0) * ey + Math.cos(t * M.fy + M.py) * M.ay;
        triData[i * 4] = x0; triData[i * 4 + 1] = y0; triData[i * 4 + 2] = M.rot + t * M.spin;
        triData[i * 4 + 3] = M.tri * k;
        for (let j = 0; j < 2; j++) {
          const B = M.balls[j], a = t * B.spd + B.ph, n = i * 2 + j;
          ballData[n * 4] = x0 + Math.cos(a) * B.orb * k;
          ballData[n * 4 + 1] = y0 + Math.sin(a * 1.3) * B.orb * 0.8 * k;
          ballData[n * 4 + 2] = Math.sin(a * 0.7) * 0.1;
          ballData[n * 4 + 3] = (B.rad + Math.sin(t * B.br + B.ph) * 0.03) * k;
        }
      }
      // trail cuts: thin, fading with age
      while (trail.length && now - trail[0].t > LIFE) trail.shift();
      trailData.fill(0);
      const off = NT - trail.length;
      for (let i = 0; i < trail.length; i++) {
        const age = (now - trail[i].t) / LIFE;
        const r = 0.055 * Math.pow(Math.max(0, 1 - age), 1.5);
        trailData[(off + i) * 4] = trail[i].x; trailData[(off + i) * 4 + 1] = trail[i].y; trailData[(off + i) * 4 + 2] = r;
      }
      // crater while the mouse rests on the page, gone soon after it stops
      const here = now - last < 1200;
      crater += ((here ? 0.17 : 0) - crater) * (here ? 0.2 : 0.15);
      // smoke: drifts out along the movement, slows, spreads, rises a little and fades away
      const dtf = Math.min(0.05, (now - (draw.prev || now)) / 1000); draw.prev = now;
      for (let i = drops.length - 1; i >= 0; i--) { if (now - drops[i].t > drops[i].life) drops.splice(i, 1); }
      dropData.fill(0);
      for (let i = 0; i < drops.length; i++) {
        const D = drops[i], age = (now - D.t) / D.life;
        D.x += D.vx * dtf + Math.sin(t * 3 + D.seed) * 0.04 * dtf;
        D.y += D.vy * dtf + 0.08 * dtf;
        D.vx *= 0.93; D.vy *= 0.93;
        dropData[i * 4] = D.x; dropData[i * 4 + 1] = D.y;
        dropData[i * 4 + 2] = D.r * (1 + age * 2.6);                       // spreads out
        dropData[i * 4 + 3] = Math.min(1, age / 0.1) * Math.pow(1 - age, 1.4) * 1.1; // fades away
      }

      // pass 1
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.viewport(0, 0, cols, rows);
      gl.useProgram(pScene); bindQuad(pScene);
      gl.uniform2f(U(pScene, "grid"), cols, rows);
      gl.uniform1f(U(pScene, "aspect"), (cols * cwPx) / (rows * chPx));
      gl.uniform1f(U(pScene, "time"), t);
      gl.uniform4fv(U(pScene, "tri"), triData);
      gl.uniform4fv(U(pScene, "ball"), ballData);
      gl.uniform4fv(U(pScene, "tr"), trailData);
      gl.uniform3f(U(pScene, "crater"), cx, cy, crater);
      gl.uniform4fv(U(pScene, "drop"), dropData);
      gl.uniform2f(U(pScene, "quiet"), small ? 0.62 : 0.3, small ? 0.34 : 0.36);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // pass 2
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, cv.width, cv.height);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(pText); bindQuad(pText);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sceneTex); gl.uniform1i(U(pText, "sceneTex"), 0);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, atlasTex); gl.uniform1i(U(pText, "atlas"), 1);
      gl.uniform2f(U(pText, "cell"), cwPx, chPx);
      gl.uniform2f(U(pText, "grid"), cols, rows);
      gl.uniform1f(U(pText, "glyphs"), RAMP.length);
      gl.uniform3f(U(pText, "col"), 0.965, 0.96, 0.945);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    let raf = 0;
    const t0 = performance.now();
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      if (vis <= 0) return;
      draw((now - t0) / 1000, now);
    };
    if (still) draw(6, 0); else raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", rs);
      window.removeEventListener("scroll", fade);
    };
  }, []);

  return <canvas ref={ref} className="hero-holo ascii-field" aria-hidden="true" />;
}
