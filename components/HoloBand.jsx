"use client";
import { useEffect, useRef } from "react";

// Animated holographic foil (WebGL), fixed at the bottom of the screen behind the hero and Work section.
// Follows the mouse (or the phone's tilt) like a holo card. Hidden with "reduce motion".
export const VS = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
export const FS = `precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.02;a*=.5;}return v;}
// Thermal camera (ironbow) palette: deep purple > violet > magenta > orange > yellow > hot white.
// x ping-pongs over 0..1 so the colours loop smoothly with no hard jump.
vec3 pal(float x){x=abs(fract(x*.5)*2.-1.);
 vec3 c=mix(vec3(.20,.05,.45),vec3(.45,.08,.62),smoothstep(0.,.2,x));
 c=mix(c,vec3(.80,.12,.55),smoothstep(.2,.4,x));
 c=mix(c,vec3(.98,.40,.18),smoothstep(.4,.6,x));
 c=mix(c,vec3(1.,.78,.20),smoothstep(.6,.8,x));
 return mix(c,vec3(1.,.97,.75),smoothstep(.8,1.,x));}
void main(){
 vec2 uv=gl_FragCoord.xy/r; vec2 q=(gl_FragCoord.xy-.5*r)/r.y;
 vec2 tilt=(m-.5)*vec2(1.,-1.);
 float e=.004; vec2 s=q*3.2+vec2(t*.03,0.);
 float a=fbm(s), bx=fbm(s+vec2(e,0)), by=fbm(s+vec2(0,e));
 vec2 nrm=vec2(a-bx,a-by)/e*.05;
 float band=dot(q+nrm*1.4,normalize(vec2(.6,1.))+tilt*1.3)*0.9 + t*.03 + a*.6;
 vec3 iri=pal(band);
 float lum=dot(iri,vec3(.299,.587,.114)); iri=mix(vec3(lum),iri,.75); iri=mix(iri,vec3(.96,.96,.97),.55);
 float lines=.5+.5*sin((q.x*cos(.9)+q.y*sin(.9))*260.+a*20.);
 iri+= (pal(band+.25)-.5)*.10*lines;
 float spec=pow(max(0.,1.-length(q-tilt*vec2(1.6,1.)+nrm*2.)),6.)*.55;
 vec2 g=floor(gl_FragCoord.xy/3.); float sp=h(g); float tw=.5+.5*sin(t*3.+sp*40.+dot(tilt,vec2(9.,7.)));
 float spark=step(.9985,sp)*tw*.8;
 vec3 col=iri+spec+spark;
 col+= (h(gl_FragCoord.xy+t)-.5)*.025;
 float wave=.55+.12*sin(uv.x*5.+t*.35)+.08*sin(uv.x*11.-t*.5)+(fbm(vec2(uv.x*3.,t*.05))-.5)*.25;
 float alpha=smoothstep(wave,wave-.45,uv.y);
 alpha*=smoothstep(0.,.08,uv.x)*smoothstep(1.,.92,uv.x)*.9+.1;
 gl_FragColor=vec4(col*alpha,alpha);}`;

// Dark pages: a monochrome dot field instead of the colour foil. Dots on a grid grow and light up
// along slow flowing shapes (waves + noise), brighter near the mouse, quieter behind the hero text.
export const FS_DOTS = `precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
void main(){
 float cell=clamp(r.x/150.,7.,14.);
 vec2 g=floor(gl_FragCoord.xy/cell); vec2 f=fract(gl_FragCoord.xy/cell)-.5;
 vec2 c=(g+.5)*cell; vec2 uv=c/r; vec2 q=(c-.5*r)/r.y;
 float tt=t*.6;
 float warp=fbm(q*1.3+vec2(tt*.05,-tt*.04));
 float w1=sin(q.x*2.6+q.y*1.2+warp*5.+tt*.35);
 float w2=sin(length(q-vec2(-.75,-.45))*7.5-tt*.7+warp*2.);
 float w3=sin(length(q-vec2(.85,.35))*6.-tt*.5-warp*2.5);
 float v=smoothstep(.15,1.,w1*.55+warp*.9)*.9+smoothstep(.55,1.,w2)*.55+smoothstep(.6,1.,w3)*.45;
 v*=.55+.6*fbm(q*3.+tt*.03);
 vec2 mu=vec2(m.x,1.-m.y);
 float md=length((uv-mu)*vec2(r.x/r.y,1.));
 v+=.55*smoothstep(.28,0.,md);
 float cen=smoothstep(.16,.72,length(q*vec2(.72,1.15)-vec2(0.,.04)));
 v*=.1+.9*cen;
 v*=smoothstep(0.,.12,uv.y)*smoothstep(1.,.86,uv.y);
 v=clamp(v,0.,1.);
 float rad=mix(.07,.36,v);
 float a=smoothstep(rad,rad-.14,length(f))*(.1+.8*v);
 a=clamp(a,0.,1.)*.85;
 gl_FragColor=vec4(vec3(a),a);}`;

export default function HoloBand({ dark = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: true, alpha: true });
    if (!gl) return;

    const sh = (type, src) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
      return s;
    };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, dark ? FS_DOTS : FS));
    gl.linkProgram(pr); gl.useProgram(pr);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const ur = gl.getUniformLocation(pr, "r"), ut = gl.getUniformLocation(pr, "t"), um = gl.getUniformLocation(pr, "m");

    let mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5, raf = 0;
    const onMove = (e) => { tx = e.clientX / window.innerWidth; ty = e.clientY / window.innerHeight; };
    const onTilt = (e) => { if (e.gamma != null) { tx = 0.5 + e.gamma / 90; ty = 0.5 + (e.beta - 45) / 90; } };
    const rs = () => {
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; gl.viewport(0, 0, cv.width, cv.height);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("deviceorientation", onTilt);
    window.addEventListener("resize", rs);
    rs();

    // Visible behind the hero and the Work cards, then fades out as that scene leaves the screen.
    let vis = 1;
    const fade = () => {
      const work = document.querySelector("[data-holo-end]") || document.getElementById("work");
      if (!work) { vis = 1; } else {
        const bottom = work.getBoundingClientRect().bottom, vh = window.innerHeight;
        vis = Math.min(1, Math.max(0, (bottom - vh * 0.35) / (vh * 0.45)));
      }
      cv.style.opacity = vis.toFixed(3);
    };
    window.addEventListener("scroll", fade, { passive: true });
    window.addEventListener("resize", fade);
    fade();

    const t0 = performance.now();
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (vis <= 0) return; // nothing to draw while hidden
      mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
      gl.uniform2f(ur, cv.width, cv.height);
      gl.uniform1f(ut, (performance.now() - t0) / 1000);
      gl.uniform2f(um, mx, my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("deviceorientation", onTilt);
      window.removeEventListener("resize", rs);
      window.removeEventListener("scroll", fade);
      window.removeEventListener("resize", fade);
    };
  }, [dark]);

  return <canvas ref={ref} className="hero-holo" aria-hidden="true" />;
}
