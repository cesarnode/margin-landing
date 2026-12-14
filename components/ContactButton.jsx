"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { TELEGRAM_URL, CAMPAIGN_URL, CONTACT_EMAIL } from "@/config";

function Arrow() {
  return (
    <span className="ct-arrow" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#111114" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
    </span>
  );
}

// "Contact us" button. Opens a small window to pick Telegram or email.
export default function ContactButton({ style, className, label = "Start a campaign" }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(CONTACT_EMAIL); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch {}
  };

  const icon = (bg) => ({ width: 40, height: 40, borderRadius: 10, background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 });

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)} style={{ border: "none", cursor: "pointer", fontFamily: "inherit", ...style }}>{label}</button>

      {open && createPortal(
        <div
          onClick={() => setOpen(false)}
          style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(10,10,12,.6)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
        >
          <div
            role="dialog" aria-modal="true" aria-labelledby="contact-title"
            onClick={(e) => e.stopPropagation()}
            style={{ width: "100%", maxWidth: 400, background: "#F6F5F2", color: "#111114", borderRadius: 18, padding: 24, boxSizing: "border-box", boxShadow: "0 30px 80px rgba(0,0,0,.45)", textAlign: "left", fontFamily: "Geist, Inter, system-ui, sans-serif" }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
              <div>
                <h3 id="contact-title" style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em" }}>Contact us</h3>
                <p style={{ margin: "4px 0 0", fontSize: 14, color: "#6B6A72" }}>Pick what works for you. We reply fast.</p>
              </div>
              <button type="button" aria-label="Close" onClick={() => setOpen(false)} style={{ border: "none", background: "transparent", cursor: "pointer", fontSize: 22, lineHeight: 1, color: "#6B6A72", padding: 4 }}>×</button>
            </div>

            <style>{`
              .ct-opt{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;padding:14px 16px;border-radius:12px;
                border:1px solid #E4E2DC;background:#FFFFFF;color:#111114;text-decoration:none;cursor:pointer;
                transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease}
              .ct-opt:hover,.ct-opt:focus-visible{transform:translateY(-2px);border-color:#111114;box-shadow:0 10px 24px -10px rgba(17,17,20,.25);outline:none}
              .ct-arrow{width:30px;height:30px;border-radius:999px;background:#F0EFEB;display:flex;align-items:center;justify-content:center;flex-shrink:0;
                transition:background .18s ease,transform .22s cubic-bezier(.3,.7,.4,1.4)}
              .ct-arrow svg{transition:transform .22s cubic-bezier(.3,.7,.4,1.4)}
              .ct-opt:hover .ct-arrow,.ct-opt:focus-visible .ct-arrow{background:#C4F21E;transform:translateX(3px)}
              .ct-opt:hover .ct-arrow svg,.ct-opt:focus-visible .ct-arrow svg{transform:translateX(2px) rotate(-45deg)}
              .ct-copy{position:absolute;right:58px;top:50%;transform:translateY(-50%);border:1px solid #E4E2DC;background:#F6F5F2;border-radius:8px;
                padding:6px 10px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;color:#111114;transition:background .15s ease}
              .ct-copy:hover{background:#ECEAE4}
              @media (prefers-reduced-motion:reduce){.ct-opt,.ct-arrow,.ct-arrow svg{transition:none}}
            `}</style>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
              <a className="ct-opt" href={CAMPAIGN_URL || TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
                <span style={icon("#229ED9")}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><path d="M21.9 4.3 18.6 19.9c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.2-8.3c.4-.4-.1-.6-.6-.2L6 13.4l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.5 3c.9-.3 1.7.2 1.4 1.3z"/></svg>
                </span>
                <span style={{ flex: 1 }}>
                  <span style={{ display: "block", fontWeight: 600, fontSize: 15 }}>Telegram</span>
                  <span style={{ display: "block", fontSize: 13, color: "#6B6A72" }}>Fastest. DM us directly.</span>
                </span>
                <Arrow />
              </a>

              {CONTACT_EMAIL && (
                <div style={{ position: "relative" }}>
                  <a className="ct-opt" href={"mailto:" + CONTACT_EMAIL}>
                    <span style={icon("#111114")}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C4F21E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
                    </span>
                    <span style={{ flex: 1, minWidth: 0, paddingRight: 64 }}>
                      <span style={{ display: "block", fontWeight: 600, fontSize: 15 }}>Email</span>
                      <span style={{ display: "block", fontSize: 13, color: "#6B6A72", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{CONTACT_EMAIL}</span>
                    </span>
                    <Arrow />
                  </a>
                  <button type="button" className="ct-copy" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
