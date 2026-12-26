"use client";
import { useEffect, useRef, useState } from "react";

// A heading whose words light up one by one as you scroll (grey → full colour), like Fastlane.
// Words listed in `underline` get an underline once lit.
// `progress` (0 to 1) can be given by a parent; otherwise it follows the heading's position on screen.
export default function ScrollWords({ text, as: Tag = "h2", style, progress, underline = [], dim = "var(--dim, #CFCDC7)" }) {
  const ref = useRef(null);
  const [own, setOwn] = useState(1);
  const [motion, setMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!motion || progress !== undefined) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const vh = window.innerHeight, top = el.getBoundingClientRect().top;
      // starts when the heading enters the lower part of the screen, done around the middle
      setOwn(Math.min(1, Math.max(0, (vh * 0.9 - top) / (vh * 0.4))));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [motion, progress]);

  const p = !motion ? 1 : progress !== undefined ? progress : own;
  const words = text.split(" ");
  const lit = p * (words.length + 0.5);
  const clean = (w) => w.replace(/[.,!?]/g, "").toLowerCase();
  const marks = underline.map((u) => u.toLowerCase());

  return (
    <Tag ref={ref} style={style} aria-label={text}>
      {words.map((w, i) => {
        const on = i < lit;
        const mark = on && marks.includes(clean(w));
        return (
          <span key={i} aria-hidden="true"><span style={{
            color: on ? undefined : dim, transition: "color .3s ease, background-size .5s ease",
            backgroundImage: marks.includes(clean(w)) ? "linear-gradient(var(--ink, #111114), var(--ink, #111114))" : undefined,
            backgroundRepeat: "no-repeat", backgroundPosition: "0 92%", backgroundSize: mark ? "100% .07em" : "0% .07em",
          }}>{w}</span>{i < words.length - 1 ? " " : ""}</span>
        );
      })}
    </Tag>
  );
}
