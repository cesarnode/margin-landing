"use client";
import { Children, useEffect, useRef, useState } from "react";
import ScrollWords from "@/components/ScrollWords";

// Work section: on desktop the section pins to the screen while you scroll,
// the title lights up word by word and the example posts appear one after the other (fade + slide up).
// On mobile, or with "reduce motion" on, the posts are simply shown.
export default function WorkStage({ title, titleStyle, underline, subtitle, subtitleStyle, children }) {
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
      setP(run > 0 ? -r.top / run : 1);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [pinned]);

  // Card i shows between these points of the scroll (0 = section pinned, 1 = end).
  const reveal = (i) => {
    if (!pinned) return 1;
    const start = -0.12 + i * 0.24;
    return Math.min(1, Math.max(0, (p - start) / 0.2));
  };

  return (
    <div ref={ref} style={{ height: pinned ? "260vh" : "auto", position: "relative" }}>
      <div style={{
        position: pinned ? "sticky" : "relative", top: 0, height: pinned ? "100vh" : "auto",
        display: "flex", flexDirection: "column", justifyContent: "center",
        maxWidth: "1160px", margin: "0 auto", padding: pinned ? "72px 24px 24px" : "96px 24px 112px", boxSizing: "border-box",
      }}>
        <ScrollWords text={title} style={titleStyle} underline={underline} progress={pinned ? Math.min(1, Math.max(0, (p + 0.25) / 0.75)) : undefined} />
        <p style={subtitleStyle}>{subtitle}</p>
        <div className="gallery" style={{
          display: "grid", gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`, gap: "16px",
          width: "100%", maxWidth: pinned ? "calc((100vh - 340px) * 2.4 + 32px)" : "none",
        }}>
          {items.map((child, i) => {
            const t = reveal(i);
            return (
              <div key={i} style={{
                opacity: t, transform: `translateY(${(1 - t) * 48}px) scale(${0.96 + 0.04 * t})`,
                transition: pinned ? "none" : undefined, willChange: pinned ? "opacity, transform" : undefined,
              }}>
                {child}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
