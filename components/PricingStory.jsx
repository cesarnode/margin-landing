"use client";
import { useEffect, useRef, useState } from "react";
import Blister from "@/components/Blister";
import ScrollWords from "@/components/ScrollWords";
import ContactButton from "@/components/ContactButton";
import HoloSurface from "@/components/HoloSurface";

// Pricing as a pinned scene (desktop): the screen holds while you scroll, the card rises in,
// "Tests start at $1k." lights up, and the holo foil glows in behind the card, then fades out.
// On mobile / reduced motion: a normal section with the same card.
const RUN_VH = 110;
const clamp = (v) => Math.min(1, Math.max(0, v));

export default function PricingStory() {
  const ref = useRef(null);
  const [pinned, setPinned] = useState(false);
  const [p, setP] = useState(0);

  useEffect(() => {
    const big = window.matchMedia("(min-width: 920px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setPinned(big.matches);
    sync();
    big.addEventListener("change", sync);
    return () => big.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(); const run = r.height - window.innerHeight;
      setP(run > 0 ? clamp(-r.top / run) : 1);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [pinned]);

  const card = (titleP) => (
    <Blister as="div" className="wcard price-card">
      <div className="wcard-in price-in">
          <ScrollWords progress={titleP} text="Tests start at $1k." underline={["$1k"]} style={{ margin: "0", fontFamily: "Inter, system-ui, sans-serif", fontWeight: "600", letterSpacing: "-0.035em", fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: "1.08" }} />
          <p style={{ margin: "0", fontFamily: "Inter, system-ui, sans-serif", fontWeight: "700", fontSize: "21px", lineHeight: "1.35", letterSpacing: "-0.02em" }}>2 posts, 120k views guaranteed. If we fall short, we run an extra post for free.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px" }}>
          <div style={{ display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: "0", marginTop: "4px", stroke: "var(--ink, #111114)" }} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.4l3 3 7-7" /></svg><span>Fixed price per post, agreed upfront</span></div>
          <div style={{ display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: "0", marginTop: "4px", stroke: "var(--ink, #111114)" }} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.4l3 3 7-7" /></svg><span>Or fixed + CPA for affiliate teams, with your own promo code</span></div>
          <div style={{ display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: "0", marginTop: "4px", stroke: "var(--ink, #111114)" }} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.4l3 3 7-7" /></svg><span>You approve every post before it goes live</span></div>
          <div style={{ display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: "0", marginTop: "4px", stroke: "var(--ink, #111114)" }} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.4l3 3 7-7" /></svg><span>Full report after the campaign</span></div>
          </div>
          <ContactButton style={{ alignSelf: "flex-start" }} />
      </div>
    </Blister>
  );

  if (!pinned) {
    return (
      <section id="pricing" style={{ maxWidth: "1160px", margin: "0 auto", padding: "112px 24px 0", display: "flex", justifyContent: "center" }}>
        {card(undefined)}
      </section>
    );
  }

  // before pinning the card is already rising (it starts below the screen centre), then holds
  const cardIn = clamp((p + 0.15) / 0.4);
  const titleP = clamp((p - 0.05) / 0.35);
  const glow = clamp(p / 0.3) * (1 - clamp((p - 0.82) / 0.18));

  return (
    <section ref={ref} aria-label="Pricing" style={{ position: "relative", height: `calc(${RUN_VH}vh + 100vh)` }}>
      <div id="pricing" aria-hidden="true" style={{ position: "absolute", left: 0, top: `calc(${RUN_VH * 0.4}vh + 104px)`, height: 1, width: 1 }} />
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", padding: "96px 24px 32px", boxSizing: "border-box" }}>
        <div aria-hidden="true" style={{
          position: "absolute", left: 0, right: 0, bottom: 0, height: "70%", opacity: glow, pointerEvents: "none",
          WebkitMaskImage: "linear-gradient(to top, #000 15%, transparent 100%)", maskImage: "linear-gradient(to top, #000 15%, transparent 100%)",
        }}>
          <HoloSurface />
        </div>
        <div style={{ position: "relative", width: "100%", display: "flex", justifyContent: "center", opacity: cardIn, transform: `translateY(${(1 - cardIn) * 70}px) scale(${0.95 + 0.05 * cardIn})` }}>
          {card(titleP)}
        </div>
      </div>
    </section>
  );
}
