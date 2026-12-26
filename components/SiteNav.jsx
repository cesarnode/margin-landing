"use client";
import { useEffect, useState } from "react";
import ContactButton from "@/components/ContactButton";

const NAV_H = 72;

// Full width over the hero. Once the page scrolls, it shrinks into a floating white pill at the top.
export default function SiteNav({ ctaUrl }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="site-nav"
      style={{
        position: "sticky", top: 0, zIndex: 50,
        height: NAV_H, marginBottom: -NAV_H,
        boxSizing: "border-box", pointerEvents: "none",
      }}
    >
      <div className={"navbar wrap" + (scrolled ? " nav-pill" : "")} style={{
        pointerEvents: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px",
        height: scrolled ? 60 : NAV_H, transform: scrolled ? "translateY(18px)" : "none",
        maxWidth: scrolled ? 640 : 1288, borderRadius: scrolled ? 999 : 0,
        background: scrolled ? "var(--nav-bg, rgba(255,255,255,.92))" : "rgba(255,255,255,0)",
        backdropFilter: scrolled ? "blur(16px) saturate(160%)" : "none", WebkitBackdropFilter: scrolled ? "blur(16px) saturate(160%)" : "none",
        boxShadow: scrolled ? "var(--nav-shadow, 0 0 0 1px rgba(17,17,20,.07), 0 8px 24px -10px rgba(17,17,20,.2))" : "0 0 0 1px rgba(17,17,20,0)",
        transition: "max-width .45s cubic-bezier(.2,.7,.2,1), height .35s ease, transform .35s ease, border-radius .35s ease, background .3s ease, box-shadow .3s ease",
      }}>
        <a href="#top" aria-label="Margin home" style={{ justifySelf: "start", display: "inline-flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="nav-logo" src="/logo.png" alt="Margin" style={{ height: scrolled ? 24 : 30, width: "auto", display: "block", transition: "height .3s ease" }} />
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: scrolled ? 24 : 28 }}>
        <nav className="navlinks" style={{ display: "flex", gap: scrolled ? 18 : 24, fontSize: scrolled ? 14 : 15, fontWeight: "400", transition: "gap .3s ease" }}>
          <a href="#work" style={{ color: "var(--ink-2, #4B4B52)" }}>Work</a>
          <a href="#how" style={{ color: "var(--ink-2, #4B4B52)" }}>How it works</a>
          <a href="#pricing" style={{ color: "var(--ink-2, #4B4B52)" }}>Pricing</a>
          <a href="#faq" style={{ color: "var(--ink-2, #4B4B52)" }}>FAQ</a>
        </nav>
        <ContactButton className="nav-cta" style={{ borderRadius: 999 }} />
        </div>
      </div>
    </header>
  );
}
