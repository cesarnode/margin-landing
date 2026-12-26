"use client";
import { useEffect, useRef, useState } from "react";
import Blister from "@/components/Blister";
import { CAMPAIGN_URL, TELEGRAM_URL } from "@/config";
import HoloSurface from "@/components/HoloSurface";

// Pricing as a pinned scene (desktop): the screen holds while you scroll, the card rises in,
// and the holo foil glows in behind the card, then fades out.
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
          <p style={{ margin: "0", fontFamily: "Inter, system-ui, sans-serif", fontWeight: "700", fontSize: "21px", lineHeight: "1.35", letterSpacing: "-0.02em" }}>2 posts, 120k views guaranteed. If we fall short, we run an extra post for free.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px" }}>
          <div style={{ display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: "0", marginTop: "4px", stroke: "var(--ink, #111114)" }} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.4l3 3 7-7" /></svg><span>Fixed price per post, agreed upfront</span></div>
          <div style={{ display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: "0", marginTop: "4px", stroke: "var(--ink, #111114)" }} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.4l3 3 7-7" /></svg><span>Or fixed + CPA for affiliate teams, with your own promo code</span></div>
          <div style={{ display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: "0", marginTop: "4px", stroke: "var(--ink, #111114)" }} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.4l3 3 7-7" /></svg><span>You approve every post before it goes live</span></div>
          <div style={{ display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: "0", marginTop: "4px", stroke: "var(--ink, #111114)" }} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8.4l3 3 7-7" /></svg><span>Full report after the campaign</span></div>
          </div>
          {/* pricing is shared on Telegram, not on the site */}
          <a href={CAMPAIGN_URL || TELEGRAM_URL} target="_blank" rel="noopener noreferrer"
            style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 12, height: 52, padding: "0 11px 0 22px", borderRadius: 12, boxSizing: "border-box",
              fontFamily: "Inter, system-ui, sans-serif", fontWeight: 600, fontSize: 16, letterSpacing: "-0.01em", lineHeight: 1, whiteSpace: "nowrap", textDecoration: "none",
              background: "var(--btn-bg, linear-gradient(180deg, #2A2A2F 0%, #141417 100%))", color: "var(--btn-fg, #FFFFFF)", border: "var(--btn-border, 1px solid #0B0B0D)",
              boxShadow: "var(--btn-shadow, inset 0 1px 0 rgba(255,255,255,.14), 0 2px 6px rgba(17,17,20,.18), 0 8px 20px rgba(17,17,20,.14))" }}>
            Get pricing
            <span aria-hidden="true" style={{ width: 30, height: 30, borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "var(--btn-chip, rgba(255,255,255,.14))" }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" style={{ stroke: "var(--btn-fg, #FFFFFF)" }} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </a>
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
