"use client";
import { useEffect, useState } from "react";

const NAV_H = 72;

// Transparent over the hero. Once the page scrolls, it sticks to the top as a dark blurred bar.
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
        background: scrolled ? "rgba(17,17,20,.82)" : "rgba(17,17,20,0)",
        backdropFilter: scrolled ? "blur(14px) saturate(140%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px) saturate(140%)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,.08)" : "1px solid rgba(255,255,255,0)",
        boxShadow: scrolled ? "0 8px 24px rgba(0,0,0,.18)" : "none",
        transition: "background .25s ease, border-color .25s ease, box-shadow .25s ease",
        boxSizing: "border-box",
      }}
    >
      <div className="navbar wrap" style={{ height: "100%", display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: "16px" }}>
        <a href="#top" aria-label="Margin home" style={{ justifySelf: "start", display: "inline-flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="nav-logo" src="/logo.png" alt="Margin" style={{ height: "30px", width: "auto", display: "block", filter: "invert(1)" }} />
        </a>
        <nav className="navlinks" style={{ display: "flex", gap: "30px", fontSize: "14px", fontWeight: "500" }}>
          <a href="#work" style={{ color: "#FFFFFF" }}>Work</a>
          <a href="#how" style={{ color: "#FFFFFF" }}>How it works</a>
          <a href="#pricing" style={{ color: "#FFFFFF" }}>Pricing</a>
          <a href="#faq" style={{ color: "#FFFFFF" }}>FAQ</a>
        </nav>
        <a href={ctaUrl} target="_blank" rel="noopener noreferrer" style={{ justifySelf: "end", background: "#C4F21E", color: "#111114", borderRadius: "8px", fontWeight: "600", boxSizing: "border-box", display: "inline-flex", alignItems: "center", justifyContent: "center", height: "34px", padding: "0 14px", fontSize: "14px", lineHeight: "1" }}>Start a campaign</a>
      </div>
    </header>
  );
}
