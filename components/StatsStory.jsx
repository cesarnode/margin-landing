"use client";
import { useEffect, useRef, useState } from "react";
import ScrollWords from "@/components/ScrollWords";
import HowTimeline from "@/components/HowTimeline";

// Numbers + "How it works" as one pinned scene (desktop): the screen stays put while you scroll,
// the numbers count up quickly as they appear, then the "Live in days." title lights up and the timeline draws itself.
// On mobile / reduced motion: normal sections; the numbers still count up as they come into view.
const RUN_VH = 220;
const clamp = (v) => Math.min(1, Math.max(0, v));

const NUMBERS = [
  { value: 3.4, decimals: 1, suffix: "M", label: "followers across our partner pages" },
  { value: 120, decimals: 0, suffix: "k", label: "views guaranteed on your first test" },
  { value: 40, decimals: 0, prefix: "~", suffix: "%", label: "US audience" },
  { value: 76, decimals: 0, suffix: "%", label: "male on our meme pages" },
];

// Count-up: starts at 80% of the final value and lands in 0.8s, so it never shows wrong-looking numbers.
const COUNT_MS = 800;
const COUNT_FROM = 0.8;
const ease = (t) => 1 - Math.pow(1 - t, 3);
const fmt = (n, t) => (n.prefix || "") + (n.value * (COUNT_FROM + (1 - COUNT_FROM) * ease(t))).toFixed(n.decimals) + n.suffix;

// Runs the count once, the first time the numbers are half visible.
function useCountUp(ref, motion, deps) {
  const [t, setT] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!motion || !el) { setT(1); return; }
    setT(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / COUNT_MS);
        setT(k);
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); if (raf) cancelAnimationFrame(raf); };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  return t;
}

const NUM_STYLE = { fontFamily: "Inter, system-ui, sans-serif", fontWeight: 600, fontSize: "clamp(44px, 5vw, 64px)", letterSpacing: "-0.045em", lineHeight: 1, color: "var(--ink, #111114)", fontVariantNumeric: "tabular-nums" };
const TITLE_STYLE = { margin: 0, fontFamily: "Inter, system-ui, sans-serif", fontWeight: 600, letterSpacing: "-0.035em", fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: 1.08 };

function Numbers({ t, padding }) {
  return (
    <div className="nums" style={{ maxWidth: "1160px", margin: "0 auto", padding, boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "32px", textAlign: "center" }}>
      {NUMBERS.map((n) => (
        <div key={n.label}>
          <div style={NUM_STYLE} aria-label={fmt(n, 1)}>{fmt(n, t)}</div>
          <div style={{ marginTop: "10px", fontSize: "15px", color: "var(--ink-3, #6B6A72)" }}>{n.label}</div>
        </div>
      ))}
    </div>
  );
}

// "How it works" in a neutral card (thin holo outline on hover, see .how-card in globals.css)
function HowCard({ children, pad }) {
  return <div className="how-card" style={{ padding: pad }}>{children}</div>;
}

function HowHead({ titleP }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px 40px" }}>
      <div>
        <p style={{ margin: "0 0 12px", fontFamily: "'Geist Mono', ui-monospace, monospace", fontSize: "12px", letterSpacing: ".08em", textTransform: "uppercase", color: "var(--ink-3, #6B6A72)" }}>How it works</p>
        <ScrollWords text="Live in days." underline={["days"]} style={TITLE_STYLE} progress={titleP} />
      </div>
      <p style={{ margin: 0, color: "var(--ink-2, #4B4B52)", fontSize: "16px", maxWidth: "380px" }}>From your brief to posts on real pages, with you approving every post before it goes out.</p>
    </div>
  );
}

export default function StatsStory() {
  const ref = useRef(null);
  const numsRef = useRef(null);
  const [pinned, setPinned] = useState(false);
  const [motion, setMotion] = useState(true);
  const [p, setP] = useState(0);
  const numT = useCountUp(numsRef, motion, [pinned, motion]);

  useEffect(() => {
    const big = window.matchMedia("(min-width: 920px) and (prefers-reduced-motion: no-preference)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => { setPinned(big.matches); setMotion(!calm.matches); };
    sync();
    big.addEventListener("change", sync); calm.addEventListener("change", sync);
    return () => { big.removeEventListener("change", sync); calm.removeEventListener("change", sync); };
  }, []);

  useEffect(() => {
    if (!motion || !pinned) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(); const run = r.height - vh;
      setP(run > 0 ? clamp(-r.top / run) : 1);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [pinned, motion]);

  // ---------- mobile / reduced motion ----------
  if (!pinned) {
    return (
      <>
        <section ref={numsRef} aria-label="Numbers from our partner pages" style={{ background: "var(--bg, #FFFFFF)", color: "var(--ink, #111114)", borderTop: "1px solid var(--line, #EFEDE8)", borderBottom: "1px solid var(--line, #EFEDE8)" }}>
          <Numbers t={numT} padding="80px 24px" />
        </section>
        <section id="how" style={{ background: "var(--bg-soft, #FAFAF8)", borderBottom: "1px solid var(--line, #EFEDE8)" }}>
          <div style={{ maxWidth: "1160px", margin: "0 auto", padding: "80px 16px 96px" }}>
            <HowCard pad="28px 22px">
              <HowHead />
              <HowTimeline />
            </HowCard>
          </div>
        </section>
      </>
    );
  }

  // ---------- desktop: one pinned scene ----------
  // numbers on top, "How it works" + timeline below, one balanced block centred in the screen.
  const titleP = clamp((p - 0.12) / 0.25);
  const lineP = clamp((p - 0.3) / 0.5);

  return (
    <section ref={ref} aria-label="Numbers and how it works" style={{ position: "relative", height: `calc(${RUN_VH}vh + 100vh)`, background: "var(--bg, #FFFFFF)" }}>
      <div id="how" aria-hidden="true" style={{ position: "absolute", left: 0, top: `calc(${RUN_VH * 0.92}vh + 80px)`, height: 1, width: 1 }} />
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center", padding: "96px 0 32px", boxSizing: "border-box" }}>
        <div style={{ width: "100%", maxWidth: "1240px", margin: "0 auto", padding: "0 32px", boxSizing: "border-box" }}>
          <div ref={numsRef} className="nums" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", borderTop: "1px solid var(--line, #ECEAE5)", borderBottom: "1px solid var(--line, #ECEAE5)" }}>
            {NUMBERS.map((n, i) => (
              <div key={n.label} style={{ padding: "clamp(20px, 3.4vh, 36px) 24px", borderLeft: i ? "1px solid var(--line, #ECEAE5)" : "none" }}>
                <div style={{ ...NUM_STYLE, fontSize: "clamp(40px, 4.4vw, 64px)" }} aria-label={fmt(n, 1)}>{fmt(n, numT)}</div>
                <div style={{ marginTop: "10px", fontSize: "14px", color: "var(--ink-3, #6B6A72)", whiteSpace: "nowrap" }}>{n.label}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "clamp(24px, 5vh, 56px)" }}>
            <HowCard pad="clamp(22px, 3.6vh, 36px) 36px">
              <HowHead titleP={titleP} />
              <HowTimeline progress={lineP} />
            </HowCard>
          </div>
        </div>
      </div>
    </section>
  );
}
