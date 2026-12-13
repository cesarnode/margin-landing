"use client";
import { useEffect, useRef, useState } from "react";
import ExamplePost from "@/components/ExamplePost";

// Native size of /hero_blank.png. The billboard transform below is measured in these pixels.
const STAGE_W = 1916;
const STAGE_H = 821;

// Feed shown on the billboard: the example posts drawn in components/ExamplePost.jsx.
const FEED = ["packburst", "vaultspin", "oddline"];

const POST_H = 450; // each post is 360 x 450 (4:5) inside the 360 x 600 screen
const GAP = 8;
const STEP = POST_H + GAP;
const SECONDS_PER_POST = 6;

// Keyframes: hold on each post, then a short ease-in-out "thumb scroll" to the next one.
function feedKeyframes(n) {
  const seg = 100 / n;
  let k = "";
  for (let i = 0; i < n; i++) {
    const start = (i * seg).toFixed(3);
    const hold = (i * seg + seg * 0.72).toFixed(3);
    k += `${start}%{transform:translateY(${-i * STEP}px);animation-timing-function:linear}`;
    k += `${hold}%{transform:translateY(${-i * STEP}px);animation-timing-function:cubic-bezier(.45,0,.2,1)}`;
  }
  k += `100%{transform:translateY(${-n * STEP}px)}`;
  return `@keyframes billboardFeed{${k}}`;
}

function Post({ id }) {
  return (
    <div style={{ width: "100%", height: POST_H, flexShrink: 0, background: "#17171B", overflow: "hidden" }}>
      <ExamplePost id={id} />
    </div>
  );
}

export default function HeroBillboard() {
  const wrap = useRef(null);
  const [box, setBox] = useState({ s: 1, x: 0, y: 0, ready: false });

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const fit = () => {
      const W = el.clientWidth, H = el.clientHeight;
      const s = Math.max(W / STAGE_W, H / STAGE_H); // cover
      if (W < 768) {
        // Mobile: the photo is a block above the text, cropped on the billboard (centred horizontally).
        const mx = Math.min(0, Math.max(W - STAGE_W * s, W / 2 - 1358 * s));
        const my = Math.min(0, Math.max(H - STAGE_H * s, H / 2 - 375 * s));
        setBox({ s, x: mx, y: my, ready: true });
        return;
      }
      // Text column (.wrap: 1328px max, 64px gutters, same as the nav).
      const gutter = Math.max(64, (W - 1328) / 2);
      // Horizontal: billboard (x 1190 to 1527 in the photo) right edge on the column edge (under the nav button),
      // without ever leaving an empty strip on the left.
      const x = Math.min(0, Math.max(W - STAGE_W * s, W - gutter - 1527 * s));
      // Vertical: billboard (y 78 to 673) as low as possible under the nav, but the photo always
      // starts at the top of the hero (never a dark strip above it).
      const NAV = 72;
      const y = Math.min(0, Math.max(H - STAGE_H * s, NAV + (H - NAV) / 2 - 375 * s));
      setBox({ s, x, y, ready: true });
      // Room left for the hero text between the column's left edge and the billboard.
      if (el.parentElement) el.parentElement.style.setProperty("--bb-room", Math.round(x + 1190 * s - gutter - 56) + "px");
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => { ro.disconnect(); window.removeEventListener("resize", fit); };
  }, []);

  const feed = [...FEED, ...FEED];

  return (
    <div ref={wrap} className="hero-bb" aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#111114" }}>
      <style>{feedKeyframes(FEED.length) + `
        .bb-feed{animation:billboardFeed ${FEED.length * SECONDS_PER_POST}s infinite}
        .bb-screen:hover .bb-feed{animation-play-state:paused}
        @media (prefers-reduced-motion: reduce){.bb-feed{animation:none}}
        .bb-mcards{display:none}
        @media (max-width: 767px){
          .hero-bb{position:relative !important;inset:auto !important;height:250px;margin:90px 0 22px;flex-shrink:0;width:100%;overflow:visible !important;background:transparent !important}
          .bb-stage{display:none !important}
          .bb-mcards{display:flex;position:absolute;inset:0;align-items:center;justify-content:center}
          .bb-mcard{position:absolute;width:190px;aspect-ratio:4/5;border-radius:14px;overflow:hidden;transform:rotate(-3deg);
            box-shadow:0 20px 50px rgba(0,0,0,.5);opacity:0;animation:bbFade 9s linear infinite both}
          @keyframes bbFade{0%{opacity:0}6%{opacity:1}33.3%{opacity:1}39.3%{opacity:0}100%{opacity:0}}
        }
        @media (max-width: 767px) and (prefers-reduced-motion: reduce){.bb-mcard{animation:none}.bb-mcard:first-of-type{opacity:1}}
      `}</style>
      <div
        className="bb-stage"
        style={{
          position: "absolute", left: 0, top: 0, width: STAGE_W, height: STAGE_H,
          transformOrigin: "0 0",
          transform: `translate(${box.x}px, ${box.y}px) scale(${box.s})`,
          visibility: box.ready ? "visible" : "hidden",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero_blank.png" alt="" width={STAGE_W} height={STAGE_H} style={{ position: "absolute", inset: 0, width: STAGE_W, height: STAGE_H, display: "block" }} />
        <div
          className="bb-screen"
          style={{
            position: "absolute", left: 0, top: 0, width: 360, height: 600, overflow: "hidden",
            transformOrigin: "0 0",
            // Fitted to the white panel of hero_blank.png (corners ~1192,140 / 1517,78 / 1527,648 / 1190,673) with a 1.5px bleed.
            // The first matrix (…1197,143,0,1) sat ~5px inside the panel and left a white rim.
            transform: "matrix3d(0.634331,-0.186975,0,-0.000182691,-0.0676812,0.856388,0,-5.42349e-05,0,0,1,0,1190.78,138.948,0,1)",
            background: "#000",
            boxShadow: "inset 0 0 40px rgba(255,255,255,.08)",
          }}
        >
          <div className="bb-feed" style={{ display: "flex", flexDirection: "column", gap: GAP, background: "#0B0B0D", willChange: "transform" }}>
            {feed.map((id, i) => <Post key={i} id={id} />)}
          </div>
          <div style={{ position: "absolute", inset: 0, pointerEvents: "none", boxShadow: "inset 0 0 40px rgba(255,255,255,.08)", background: "linear-gradient(160deg, rgba(255,255,255,.06), rgba(255,255,255,0) 55%)" }} />
        </div>
      </div>
      {/* Mobile only: one example post at a time, crossfading every 3s */}
      <div className="bb-mcards">
        {FEED.map((id, i) => (
          <div key={id} className="bb-mcard" style={{ animationDelay: `${i * 3 - 0.54}s` }}>
            <ExamplePost id={id} />
          </div>
        ))}
      </div>
    </div>
  );
}
