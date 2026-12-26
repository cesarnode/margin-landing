"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { TELEGRAM_URL, CAMPAIGN_URL, CONTACT_EMAIL } from "@/config";

function Arrow() {
  return (
    <span className="ct-arrow" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
    </span>
  );
}

const arrowSvg = (color) => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" style={{ stroke: color }} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>;

// Button look: dark (default) or light, with the arrow in a small round chip on the right.
const TONES = {
  dark: {
    background: "var(--btn-bg, linear-gradient(180deg, #2A2A2F 0%, #141417 100%))", color: "var(--btn-fg, #FFFFFF)",
    border: "var(--btn-border, 1px solid #0B0B0D)", boxShadow: "var(--btn-shadow, inset 0 1px 0 rgba(255,255,255,.14), 0 2px 6px rgba(17,17,20,.18), 0 8px 20px rgba(17,17,20,.14))",
    chipBg: "var(--btn-chip, rgba(255,255,255,.14))", arrow: "var(--btn-fg, #FFFFFF)",
  },
  light: {
    background: "linear-gradient(180deg, #FFFFFF 0%, #F1F0EC 100%)", color: "#111114",
    border: "1px solid #FFFFFF", boxShadow: "inset 0 -1px 0 rgba(17,17,20,.06), 0 2px 6px rgba(0,0,0,.2)",
    chipBg: "rgba(17,17,20,.08)", arrow: "#111114",
  },
};
const SIZES = { md: { height: 44, fontSize: 15, chip: 26, pad: "0 9px 0 18px" }, lg: { height: 52, fontSize: 16, chip: 30, pad: "0 11px 0 22px" } };

// "Start a campaign" button. Opens a small window to pick Telegram or email.
export default function ContactButton({ style, className, label = "Start a campaign", tone = "dark", size = "md" }) {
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
      <button type="button" className={className} onClick={() => setOpen(true)} style={{
        cursor: "pointer", fontFamily: "inherit", fontWeight: 600, letterSpacing: "-0.01em", lineHeight: 1, whiteSpace: "nowrap",
        display: "inline-flex", alignItems: "center", gap: 12, boxSizing: "border-box", borderRadius: 12,
        height: SIZES[size].height, padding: SIZES[size].pad, fontSize: SIZES[size].fontSize,
        background: TONES[tone].background, color: TONES[tone].color, border: TONES[tone].border, boxShadow: TONES[tone].boxShadow,
        ...style,
      }}>
        {label}
        <span className="ct-chip" style={{ width: SIZES[size].chip, height: SIZES[size].chip, borderRadius: 999, background: TONES[tone].chipBg, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{arrowSvg(TONES[tone].arrow)}</span>
      </button>

      {open && createPortal(
        <div className="ct-overlay" onClick={() => setOpen(false)}>
          <style>{`
            .ct-overlay{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:20px;
              background:rgba(246,245,242,.55);-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);animation:ctFade .2s ease both}
            .ct-modal{width:100%;max-width:420px;height:auto !important;animation:ctPop .32s cubic-bezier(.2,.8,.2,1.05) both}
            .ct-card{background:#FFFFFF;border-radius:22px;padding:24px;box-shadow:0 0 0 1px rgba(17,17,20,.05),0 10px 30px -12px rgba(17,17,20,.2);
              color:#111114;text-align:left;font-family:Inter,system-ui,sans-serif}
            .ct-close{width:32px;height:32px;border-radius:999px;border:none;background:#F3F2EF;color:#4B4B52;cursor:pointer;display:flex;align-items:center;justify-content:center;
              flex-shrink:0;transition:background .15s ease,transform .2s ease}
            .ct-close:hover{background:#E9E7E2;transform:rotate(90deg)}
            .ct-opt{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;padding:14px;border-radius:16px;
              background:linear-gradient(180deg,#FFFFFF,#FBFAF8);color:#111114;text-decoration:none;cursor:pointer;
              box-shadow:0 0 0 1px rgba(17,17,20,.07),0 1px 2px rgba(17,17,20,.04),0 6px 16px -10px rgba(17,17,20,.18);
              transition:transform .2s cubic-bezier(.2,.7,.2,1),box-shadow .2s ease}
            .ct-opt:hover,.ct-opt:focus-visible{transform:translateY(-2px);outline:none;
              box-shadow:0 0 0 1px rgba(17,17,20,.12),0 2px 4px rgba(17,17,20,.05),0 16px 30px -14px rgba(17,17,20,.3)}
            .ct-ico{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0;
              box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 4px 10px -4px rgba(17,17,20,.35)}
            .ct-arrow{width:30px;height:30px;border-radius:999px;display:flex;align-items:center;justify-content:center;flex-shrink:0;
              background:linear-gradient(180deg,#2A2A2F,#141417);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 2px 6px rgba(17,17,20,.2);
              transition:transform .22s cubic-bezier(.3,.7,.4,1.4)}
            .ct-arrow svg{stroke:#FFFFFF;transition:transform .22s cubic-bezier(.3,.7,.4,1.4)}
            .ct-opt:hover .ct-arrow,.ct-opt:focus-visible .ct-arrow{transform:translateX(3px)}
            .ct-opt:hover .ct-arrow svg,.ct-opt:focus-visible .ct-arrow svg{transform:rotate(-45deg)}
            .ct-copy{position:absolute;right:56px;top:50%;transform:translateY(-50%);border:none;border-radius:999px;background:#F3F2EF;
              padding:7px 12px;font-size:12px;font-weight:600;cursor:pointer;font-family:inherit;color:#111114;transition:background .15s ease}
            .ct-copy:hover{background:#E9E7E2}
            .ct-mail{padding-right:64px}
            @media (max-width:440px){.ct-copy{display:none}.ct-mail{padding-right:0}.ct-overlay{padding:12px}.ct-card{padding:20px 16px}.ct-opt{gap:12px;padding:12px}.ct-ico{width:38px;height:38px}}
            @keyframes ctFade{from{opacity:0}to{opacity:1}}
            @keyframes ctPop{from{opacity:0;transform:translateY(10px) scale(.96)}to{opacity:1;transform:none}}
            @media (prefers-reduced-motion:reduce){.ct-overlay,.ct-modal{animation:none}.ct-opt,.ct-arrow,.ct-arrow svg,.ct-close{transition:none}}
          `}</style>
          <div className="wcard ct-modal" role="dialog" aria-modal="true" aria-labelledby="contact-title" onClick={(e) => e.stopPropagation()}>
            <div className="ct-card">
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <h3 id="contact-title" style={{ margin: 0, fontSize: 24, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.1 }}>Contact us</h3>
                  <p style={{ margin: "6px 0 0", fontSize: 14, color: "var(--ink-3, #6B6A72)" }}>Pick what works for you. We reply fast.</p>
                </div>
                <button type="button" className="ct-close" aria-label="Close" onClick={() => setOpen(false)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
                </button>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
                <a className="ct-opt" href={CAMPAIGN_URL || TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
                  <span className="ct-ico" style={{ background: "linear-gradient(180deg,#36B0EA,#1E8FCC)" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><path d="M21.9 4.3 18.6 19.9c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.2-8.3c.4-.4-.1-.6-.6-.2L6 13.4l-4.9-1.5c-1.1-.3-1.1-1.1.2-1.6L20.5 3c.9-.3 1.7.2 1.4 1.3z"/></svg>
                  </span>
                  <span style={{ flex: 1 }}>
                    <span style={{ display: "block", fontWeight: 600, fontSize: 15 }}>Telegram</span>
                    <span style={{ display: "block", fontSize: 13, color: "var(--ink-3, #6B6A72)" }}>Fastest. DM us directly.</span>
                  </span>
                  <Arrow />
                </a>

                {CONTACT_EMAIL && (
                  <div style={{ position: "relative" }}>
                    <a className="ct-opt" href={"mailto:" + CONTACT_EMAIL}>
                      <span className="ct-ico" style={{ background: "linear-gradient(180deg,#2A2A2F,#141417)" }}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
                      </span>
                      <span className="ct-mail" style={{ flex: 1, minWidth: 0 }}>
                        <span style={{ display: "block", fontWeight: 600, fontSize: 15 }}>Email</span>
                        <span style={{ display: "block", fontSize: 13, color: "var(--ink-3, #6B6A72)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{CONTACT_EMAIL}</span>
                      </span>
                      <Arrow />
                    </a>
                    <button type="button" className="ct-copy" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
