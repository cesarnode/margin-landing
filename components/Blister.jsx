"use client";
import { useEffect, useRef } from "react";

// Blister card: glass shell around a card (styles in globals.css: .wcard / .wcard-in).
// On hover with a mouse: a light 3D tilt that follows the pointer (max 6deg)
// and a soft white light band sliding across, like glossy plastic.
// Off on touch devices and when the user prefers reduced motion.
const MAX_TILT = 6;

export default function Blister({ as: Tag = "article", className = "", children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let raf = 0, nx = 0.5, ny = 0.5;

    const paint = () => {
      raf = 0;
      el.style.setProperty("--rx", ((0.5 - ny) * 2 * MAX_TILT).toFixed(2) + "deg");
      el.style.setProperty("--ry", ((nx - 0.5) * 2 * MAX_TILT).toFixed(2) + "deg");
      el.style.setProperty("--gx", (nx * 100).toFixed(1) + "%");
      el.style.setProperty("--gy", (ny * 100).toFixed(1) + "%");
    };
    const onMove = (e) => {
      if (!mq.matches || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      nx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      ny = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      el.classList.add("is-hover");
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      el.classList.remove("is-hover");
      nx = 0.5; ny = 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    mq.addEventListener("change", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      mq.removeEventListener("change", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Tag ref={ref} className={("blister " + className).trim()} {...rest}>
      {children}
      <span className="blister-glare" aria-hidden="true" />
    </Tag>
  );
}
