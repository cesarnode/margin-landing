"use client";
import { useEffect, useRef } from "react";
import { VS, FS, FS_DOTS } from "@/components/HoloBand";

// The same holographic foil as the hero, but filling a whole box (no wavy edge).
// Put it as the first child of a box with position: relative and overflow: hidden.
// Only animates while on screen; with "reduce motion" it draws one still frame.
const FS_FULL = FS
  .replace(/float wave=[^;]*;/, "")
  .replace(/float alpha=smoothstep\(wave,wave-\.45,uv\.y\);/, "float alpha=1.;")
  .replace(/alpha\*=smoothstep\(0\.,\.08,uv\.x\)\*smoothstep\(1\.,\.92,uv\.x\)\*\.9\+\.1;/, "col=mix(col,vec3(1.),.3+.4*smoothstep(.35,.75,fbm(uv*1.6+vec2(t*.04,-t*.03))));");

export default function HoloSurface({ style }) {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: true, alpha: true });
    if (!gl) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const sh = (type, src) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
      return s;
    };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); const dark = !!cv.closest('[data-theme="dark"]');
    if (dark) { cv.style.filter = "none"; cv.style.transform = "none"; } // crisp dots, no blur
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, dark ? FS_DOTS : FS_FULL));
    gl.linkProgram(pr); gl.useProgram(pr);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const ur = gl.getUniformLocation(pr, "r"), ut = gl.getUniformLocation(pr, "t"), um = gl.getUniformLocation(pr, "m");

    let mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5, raf = 0, visible = false;
    const t0 = performance.now();
    const rs = () => {
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.max(1, cv.clientWidth * d); cv.height = Math.max(1, cv.clientHeight * d); gl.viewport(0, 0, cv.width, cv.height);
    };
    const draw = () => {
      mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
      gl.uniform2f(ur, cv.width, cv.height);
      gl.uniform1f(ut, still ? 4 : (performance.now() - t0) / 1000);
      gl.uniform2f(um, mx, my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = () => { draw(); raf = visible ? requestAnimationFrame(loop) : 0; };
    const onMove = (e) => { tx = e.clientX / window.innerWidth; ty = e.clientY / window.innerHeight; };
    const onResize = () => { rs(); if (still) draw(); };

    rs();
    window.addEventListener("resize", onResize);
    let io;
    if (still) draw();
    else {
      window.addEventListener("pointermove", onMove);
      io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(loop);
      });
      io.observe(cv);
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (io) io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none", filter: "blur(5px) saturate(1.05)", transform: "scale(1.08)", ...style }} />;
}
