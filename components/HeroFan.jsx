"use client";
import { useState } from "react";
import { HERO_IMAGES } from "@/config";

const TILT = [-9, -3, 3, 9];
const LIFT = [26, 6, 6, 26];

function Shot({ im, i }) {
  const [missing, setMissing] = useState(!im.src);
  return (
    <div className="fan-item" style={{ transform: `translateY(${LIFT[i] || 0}px) rotate(${TILT[i] || 0}deg)`, zIndex: i === 1 || i === 2 ? 2 : 1 }}>
      <div style={{ position: "relative", width: "100%", aspectRatio: "9 / 16", borderRadius: 18, overflow: "hidden", background: "#FFFFFF", border: "1px solid #DEDCD6", boxShadow: "0 1px 2px rgba(17,17,20,.06), 0 24px 48px -18px rgba(17,17,20,.35)" }}>
        {!missing && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={im.src} alt={im.alt || ""} onError={() => setMissing(true)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        )}
        {missing && (
          <div style={{ position: "absolute", inset: 8, border: "1.5px dashed #C4C1B9", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#6B6A72", fontFamily: "'Geist Mono', monospace", fontSize: 11 }}>
            {String(im.src || `hero-${i + 1}.jpg`).split("/").pop()}
          </div>
        )}
      </div>
    </div>
  );
}

export default function HeroFan() {
  return (
    <div className="fan" aria-label="Sponsored posts from pages in our network">
      {HERO_IMAGES.slice(0, 4).map((im, i) => <Shot key={im.id} im={im} i={i} />)}
    </div>
  );
}
