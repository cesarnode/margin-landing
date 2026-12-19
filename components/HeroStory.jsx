"use client";
import { Children, useEffect, useRef, useState } from "react";
import ScrollWords from "@/components/ScrollWords";

// Hero + Work as one pinned scene, like Fastlane: the screen stays put while you scroll.
// 1. the hero fades up and out, 2. the Work title comes in and lights up word by word,
// 3. the example posts appear one after the other. Then the page scrolls on normally.
// On mobile, or with "reduce motion" on, it's a normal hero followed by the Work section.
const RUN_VH = 300; // scroll length of the scene, in % of the screen height

const clamp = (v) => Math.min(1, Math.max(0, v));

export default function HeroStory({ hero, title, titleStyle, underline, subtitle, subtitleStyle, children }) {
  const items = Children.toArray(children);
  const ref = useRef(null);
  const [pinned, setPinned] = useState(false);
  const [p, setP] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 920px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const run = r.height - window.innerHeight;
      setP(run > 0 ? clamp(-r.top / run) : 1);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [pinned]);

  const gallery = (reveal, maxWidth) => (
    <div className="gallery cards" style={{ display: "grid", gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`, gap: "16px", width: "100%", maxWidth }}>
      {items.map((child, i) => {
        const t = reveal(i);
        return (
          <div key={i} style={{ height: "100%", opacity: t, transform: `translateY(${(1 - t) * 48}px) scale(${0.96 + 0.04 * t})` }}>{child}</div>
        );
      })}
    </div>
  );

  // ---------- mobile / reduced motion: plain sections ----------
  if (!pinned) {
    return (
      <>
        <section id="top" className="hero" style={{ position: "relative", overflow: "hidden", background: "transparent" }}>{hero}</section>
        <section id="work" data-holo-end="">
          <div style={{ maxWidth: "1160px", margin: "0 auto", padding: "96px 24px 112px", boxSizing: "border-box" }}>
            <ScrollWords text={title} style={titleStyle} underline={underline} />
            <p style={subtitleStyle}>{subtitle}</p>
            {gallery(() => 1, "none")}
          </div>
        </section>
      </>
    );
  }

  // ---------- desktop: one pinned scene ----------
  const heroOut = clamp(p / 0.1);
  const workIn = clamp((p - 0.09) / 0.09);
  const titleP = clamp((p - 0.1) / 0.5);
  const reveal = (i) => clamp((p - (0.2 + i * 0.17)) / 0.13);

  return (
    <section id="top" ref={ref} data-holo-end="" style={{ position: "relative", height: `calc(${RUN_VH}vh + 100vh)` }}>
      {/* where the "Work" and "See examples" links land: all posts visible */}
      <div id="work" aria-hidden="true" style={{ position: "absolute", left: 0, top: `calc(${RUN_VH * 0.72}vh + 80px)`, height: 1, width: 1 }} />
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0, display: "flex", flexDirection: "column",
          opacity: 1 - heroOut, transform: `translateY(${-heroOut * 80}px) scale(${1 - heroOut * 0.04})`,
          pointerEvents: heroOut > 0.5 ? "none" : "auto", visibility: heroOut >= 1 ? "hidden" : "visible",
        }}>
          {hero}
        </div>
        <div style={{
          position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center",
          maxWidth: "1160px", margin: "0 auto", padding: "104px 24px 24px", boxSizing: "border-box",
          opacity: workIn, transform: `translateY(${(1 - workIn) * 60}px)`,
          pointerEvents: workIn < 0.5 ? "none" : "auto", visibility: workIn <= 0 ? "hidden" : "visible",
        }}>
          <ScrollWords text={title} style={titleStyle} underline={underline} progress={titleP} />
          <p style={subtitleStyle}>{subtitle}</p>
          {gallery(reveal, "calc((100vh - 430px) * 2.4 + 32px)")}
        </div>
      </div>
    </section>
  );
}
