"use client";
import { useEffect, useRef, useState } from "react";

// Edit the steps here. "when" is the small label above each step.
export const STEPS = [
  { when: "Day 0", title: "Brief", text: "Tell us your brand, GEO and budget. We pick the pages and the angle." },
  { when: "Before posting", title: "Approve", text: "We write the post in the page's style. You approve it before it goes live." },
  { when: "Live", title: "Go live", text: "The posts go out on the pages you approved, right in their usual feed.", live: true },
  { when: "After the campaign", title: "Report", text: "Full report from native Instagram insights after the campaign." },
];

const CSS = `
.tl{position:relative;display:grid;grid-template-columns:repeat(${STEPS.length},minmax(0,1fr));gap:32px;margin-top:44px}
.tl-track{position:absolute;left:0;right:0;top:9px;height:2px;background:#E7E5DF;border-radius:2px;overflow:hidden}
.tl-fill{position:absolute;inset:0;background:#111114;transform-origin:0 50%;transform:scaleX(0);transition:transform 1.6s cubic-bezier(.65,0,.35,1)}
.tl.in .tl-fill{transform:scaleX(1)}
.tl-step{position:relative;padding-top:40px}
.tl-dot{position:absolute;left:0;top:0;width:20px;height:20px;border-radius:999px;background:#FFFFFF;border:2px solid #D6D3CC;box-sizing:border-box;
  transition:border-color .3s ease var(--d,0s),background .3s ease var(--d,0s),box-shadow .3s ease var(--d,0s)}
.tl.in .tl-dot,.tl-step.on .tl-dot{border-color:#111114;background:#111114;box-shadow:0 0 0 5px #FFFFFF}
.tl-dot::after{content:"";position:absolute;inset:4px;border-radius:999px;background:#FFFFFF;transform:scale(0);transition:transform .35s cubic-bezier(.3,.7,.4,1.5) calc(var(--d,0s) + .15s)}
.tl.in .tl-dot::after,.tl-step.on .tl-dot::after{transform:scale(1)}
.tl-live .tl-dot::before{content:"";position:absolute;inset:-7px;border-radius:999px;border:2px solid rgba(17,17,20,.35);opacity:0}
.tl.in .tl-live .tl-dot::before,.tl-step.on.tl-live .tl-dot::before{animation:tlPulse 1.8s ease-out .4s infinite}
@keyframes tlPulse{0%{transform:scale(.6);opacity:.9}100%{transform:scale(1.5);opacity:0}}
.tl-body{opacity:0;transform:translateY(14px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.7,.2,1)}
.tl.in .tl-body{opacity:1;transform:none}
.tl-when{display:inline-flex;align-items:center;font-family:'Geist Mono',ui-monospace,monospace;font-size:12px;letter-spacing:.02em;color:#8A8890}
.tl-live .tl-when{color:#FFFFFF;background:#111114;border-radius:999px;padding:3px 9px;margin-left:-9px}
.tl-num{display:none}
.tl-step h3{margin:8px 0 0;font-family:Inter,system-ui,sans-serif;font-weight:600;font-size:20px;letter-spacing:-.02em;color:#111114}
.tl-step p{margin:8px 0 0;color:#4B4B52;font-size:15px;line-height:1.55;max-width:300px}
@media (max-width:920px){
  .tl{grid-template-columns:1fr;gap:36px;margin-top:40px;padding-left:40px}
  .tl-track{left:9px;right:auto;top:6px;bottom:6px;width:2px;height:auto}
  .tl-fill{transform-origin:50% 0;transform:scaleY(0)}
  .tl.in .tl-fill{transform:scaleY(1)}
  .tl-step{padding-top:0}
  .tl-dot{left:-40px}
  .tl-num{display:none}
  .tl-step h3{margin-top:12px}
}
@media (prefers-reduced-motion:reduce){.tl-fill,.tl-dot,.tl-dot::after,.tl-body{transition:none}.tl.in .tl-live .tl-dot::before{animation:none}}
`;

// progress (0 to 1): when given, the line and the steps follow the scroll instead of playing once.
export default function HowTimeline({ progress }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  const driven = progress !== undefined;

  useEffect(() => {
    const el = ref.current;
    if (!el || driven) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [driven]);

  return (
    <div ref={ref} className={"tl" + (!driven && inView ? " in" : "")}>
      <style>{CSS}</style>
      <div className="tl-track" aria-hidden="true"><div className="tl-fill" style={driven ? { transform: `scaleX(${progress})`, transition: "none" } : undefined} /></div>
      {STEPS.map((s, i) => {
        const d = 0.25 + i * 0.4; // each step lights up as the line reaches it
        // scroll-driven: step i lights up when the line reaches its dot, then its text slides in
        const at = i / STEPS.length;
        const on = driven && progress >= at;
        const t = driven ? Math.min(1, Math.max(0, (progress - at) / 0.12)) : 0;
        return (
          <div key={s.title} className={"tl-step" + (s.live ? " tl-live" : "") + (on ? " on" : "")}>
            <span className="tl-dot" aria-hidden="true" style={{ "--d": driven ? "0s" : `${d}s` }} />
            <div className="tl-body" style={driven ? { opacity: t, transform: `translateY(${(1 - t) * 14}px)`, transition: "none" } : { transitionDelay: `${d + 0.05}s` }}>
              <span className="tl-when">{s.when}</span>
              <span className="tl-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
