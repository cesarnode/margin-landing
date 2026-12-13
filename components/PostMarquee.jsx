"use client";
import { useState } from "react";
import { HERO_IMAGES } from "@/config";

const CARD_W = 260; // px, 4:5 cards (200px on mobile)
const GAP = 20;
const SPEED = 40; // px per second

function Card({ im }) {
  const [missing, setMissing] = useState(!im.src);
  if (missing) return null; // a missing file is simply skipped
  return (
    <div className="pm-card">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={im.src} alt={im.alt || ""} loading="lazy" onError={() => setMissing(true)} />
    </div>
  );
}

// Sponsored posts sliding from right to left, in a loop. Pauses on hover.
export default function PostMarquee() {
  const items = HERO_IMAGES.filter((im) => im.src);
  if (!items.length) return null;

  // Repeat the list so one lap is wider than a big screen, then double it for a seamless loop.
  const reps = Math.max(1, Math.ceil(2200 / (items.length * (CARD_W + GAP))));
  const lap = Array.from({ length: reps }, () => items).flat();
  const duration = Math.round((lap.length * (CARD_W + GAP)) / SPEED);

  return (
    <div className="pm" aria-label="Sponsored posts from pages in our network">
      <style>{`
        .pm{width:100vw;margin-left:calc(50% - 50vw);overflow:hidden;padding:56px 0 44px;
          -webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);
          mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
        .pm-track{display:flex;width:max-content;animation:pmScroll ${duration}s linear infinite}
        .pm:hover .pm-track{animation-play-state:paused}
        .pm-lap{display:flex;gap:${GAP}px;padding-right:${GAP}px}
        .pm-card{width:${CARD_W}px;aspect-ratio:4/5;flex-shrink:0;border-radius:16px;overflow:hidden;background:#FFFFFF;
          border:1px solid #DEDCD6;box-shadow:0 1px 2px rgba(17,17,20,.06),0 18px 36px -18px rgba(17,17,20,.30)}
        .pm-card img{width:100%;height:100%;object-fit:cover;display:block}
        @keyframes pmScroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @media (max-width:767px){.pm-card{width:200px}.pm{padding:40px 0 32px}}
        @media (prefers-reduced-motion:reduce){.pm-track{animation:none}}
      `}</style>
      <div className="pm-track">
        {[0, 1].map((copy) => (
          <div className="pm-lap" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
            {lap.map((im, i) => <Card key={copy + "-" + i} im={im} />)}
          </div>
        ))}
      </div>
    </div>
  );
}
