import ExamplePost from "@/components/ExamplePost";
import HeroBillboard from "@/components/HeroBillboard";
import SiteNav from "@/components/SiteNav";
import HowTimeline from "@/components/HowTimeline";
import * as CONFIG from "@/config";

const CAMPAIGN_URL = CONFIG.CAMPAIGN_URL || CONFIG.TELEGRAM_URL;
const CONTACT_EMAIL = CONFIG.CONTACT_EMAIL || "";
const NETWORK_URL = CONFIG.NETWORK_URL || "https://t.me/cesarnode";

export default function Home() {
  return (
<div className="m" style={{ background: "#F6F5F2", color: "#111114", fontFamily: "Geist, Inter, system-ui, sans-serif", fontSize: "16px", lineHeight: "1.55", overflowX: "clip" }}>

<div style={{ background: "#111114", color: "#F1F0EE", textAlign: "center", height: "36px", padding: "0 16px", display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", fontSize: "13px", lineHeight: "1.2", whiteSpace: "nowrap", overflow: "hidden" }}>
<a href={NETWORK_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#F1F0EE", fontWeight: "500" }}>Run a meme or news page? <span style={{ color: "#C4F21E", fontWeight: "600" }}>Join the network →</span></a>
</div>
<SiteNav ctaUrl={CAMPAIGN_URL} />

<section id="top" className="hero" style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "flex-end", backgroundColor: "#111114", color: "#FFFFFF" }}>
<HeroBillboard />
<div className="hero-shade" style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(90deg, rgba(17,17,20,.6) 0%, rgba(17,17,20,.35) 35%, rgba(17,17,20,0) 55%)" }} />
<div className="wrap" style={{ position: "relative", zIndex: 2, pointerEvents: "none", paddingTop: "120px", paddingBottom: "80px", boxSizing: "border-box" }}>
<div className="hero-copy" style={{ pointerEvents: "auto", maxWidth: "min(680px, var(--bb-room, 680px))", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "20px", textAlign: "left" }}>
<h1 style={{ margin: "0", fontFamily: "Geist, Inter, sans-serif", fontWeight: "800", fontSize: "clamp(36px, calc(var(--bb-room, 680px) / 8.6), 68px)", lineHeight: "1.02", letterSpacing: "-0.045em", color: "#FFFFFF" }}>Your brand on the pages degens actually read.</h1>
<p className="hero-sub" style={{ margin: "0", color: "rgba(255,255,255,.78)", fontSize: "18px", maxWidth: "520px" }}>Native sponsored posts on big Instagram meme and news pages. Built for crypto and iGaming brands.</p>
<a className="hero-cta" href={CAMPAIGN_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#111114", width: "300px", maxWidth: "100%", height: "64px", borderRadius: "12px", fontWeight: "600", fontSize: "19px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", justifyContent: "center", backgroundColor: "#C4F21E", boxShadow: "inset 0 -4px 0 rgba(17,17,20,.22), 0 6px 18px rgba(196,242,30,.18)", marginTop: "12px" }}>Start a campaign</a>
<p className="hero-note" style={{ margin: "0", fontSize: "14px", color: "rgba(255,255,255,0.75)" }}>Your first test: 120k views guaranteed, or we run an extra post free.</p>
</div>
</div>
</section>

<section id="work" style={{ maxWidth: "1160px", margin: "0 auto", paddingLeft: "24px", paddingRight: "24px", paddingTop: "96px", paddingBottom: "112px" }}>
<h2 style={{ margin: "0", fontFamily: "Geist, Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.035em", fontSize: "clamp(30px, 3.4vw, 42px)", lineHeight: "1.08", maxWidth: "680px" }}>Brands built into the story, not next to it.</h2>
<p style={{ margin: "12px 0 36px", color: "#4B4B52", fontSize: "17px" }}>What your post could look like. Example brands.</p>
<div className="gallery" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ borderRadius: "10px", overflow: "hidden" }}><ExamplePost id="packburst" /></div>
<figcaption style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "0 2px" }}><span style={{ fontSize: "13px", fontWeight: "600", color: "#6B6A72" }}>Card rips</span><span style={{ fontSize: "15px", color: "#111114" }}>A pack rip story with your brand in the headline.</span></figcaption>
</figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ borderRadius: "10px", overflow: "hidden" }}><ExamplePost id="vaultspin" /></div>
<figcaption style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "0 2px" }}><span style={{ fontSize: "13px", fontWeight: "600", color: "#6B6A72" }}>Crypto casino</span><span style={{ fontSize: "15px", color: "#111114" }}>A big win moment, told like news.</span></figcaption>
</figure>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", gap: "10px" }}>
<div style={{ borderRadius: "10px", overflow: "hidden" }}><ExamplePost id="oddline" /></div>
<figcaption style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "0 2px" }}><span style={{ fontSize: "13px", fontWeight: "600", color: "#6B6A72" }}>Prediction market</span><span style={{ fontSize: "15px", color: "#111114" }}>Your odds built right into the story.</span></figcaption>
</figure>
</div>
</section>

<section aria-label="Numbers from our partner pages" style={{ background: "#111114", color: "#F1F0EE" }}>
<div className="nums" style={{ maxWidth: "1160px", margin: "0 auto", paddingLeft: "24px", paddingRight: "24px", paddingTop: "80px", paddingBottom: "80px", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "32px", textAlign: "center" }}>
<div><div style={{ fontFamily: "Geist, Inter, sans-serif", fontWeight: "700", fontSize: "clamp(40px, 5vw, 60px)", letterSpacing: "-0.04em", lineHeight: "1", color: "#FFFFFF" }}>3.4M</div><div style={{ marginTop: "10px", fontSize: "15px", color: "#A3A1A8" }}>followers across our partner pages</div></div>
<div><div style={{ fontFamily: "Geist, Inter, sans-serif", fontWeight: "700", fontSize: "clamp(40px, 5vw, 60px)", letterSpacing: "-0.04em", lineHeight: "1", color: "#FFFFFF" }}>120k</div><div style={{ marginTop: "10px", fontSize: "15px", color: "#A3A1A8" }}>views guaranteed on your first test</div></div>
<div><div style={{ fontFamily: "Geist, Inter, sans-serif", fontWeight: "700", fontSize: "clamp(40px, 5vw, 60px)", letterSpacing: "-0.04em", lineHeight: "1", color: "#FFFFFF" }}>~40%</div><div style={{ marginTop: "10px", fontSize: "15px", color: "#A3A1A8" }}>US audience</div></div>
<div><div style={{ fontFamily: "Geist, Inter, sans-serif", fontWeight: "700", fontSize: "clamp(40px, 5vw, 60px)", letterSpacing: "-0.04em", lineHeight: "1", color: "#FFFFFF" }}>76%</div><div style={{ marginTop: "10px", fontSize: "15px", color: "#A3A1A8" }}>male on our meme pages</div></div>
</div>
</section>

<section id="how" style={{ background: "#FFFFFF", borderBottom: "1px solid #DEDCD6" }}>
<div style={{ maxWidth: "1160px", margin: "0 auto", paddingLeft: "24px", paddingRight: "24px", paddingTop: "104px", paddingBottom: "112px" }}>
<div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "16px 40px" }}>
<div>
<p style={{ margin: "0 0 12px", fontFamily: "'Geist Mono', ui-monospace, monospace", fontSize: "12px", letterSpacing: ".08em", textTransform: "uppercase", color: "#6B6A72" }}>How it works</p>
<h2 style={{ margin: "0", fontFamily: "Geist, Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.035em", fontSize: "clamp(30px, 3.4vw, 42px)", lineHeight: "1.08" }}>Live in days.</h2>
</div>
<p style={{ margin: "0", color: "#4B4B52", fontSize: "16px", maxWidth: "380px" }}>From your brief to posts on real pages, with you approving every post before it goes out.</p>
</div>
<HowTimeline />
</div>
</section>

<section id="pricing" style={{ maxWidth: "1160px", margin: "0 auto", paddingLeft: "24px", paddingRight: "24px", paddingTop: "112px", paddingBottom: "112px", display: "flex", justifyContent: "center" }}>
<div style={{ width: "100%", maxWidth: "560px", background: "#FFFFFF", border: "1px solid #DEDCD6", borderRadius: "18px", padding: "40px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "20px" }}>
<h2 style={{ margin: "0", fontFamily: "Geist, Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.035em", fontSize: "clamp(30px, 3.4vw, 42px)", lineHeight: "1.08" }}>Tests start at $1k.</h2>
<p style={{ margin: "0", fontFamily: "Geist, Inter, sans-serif", fontWeight: "700", fontSize: "21px", lineHeight: "1.35", letterSpacing: "-0.02em" }}>2 posts, 120k views guaranteed. If we fall short, we run an extra post for free.</p>
<div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px" }}>
<div style={{ display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#111114" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "4px" }}><path d="M3 8.4l3 3 7-7" /></svg><span>Fixed price per post, agreed upfront</span></div>
<div style={{ display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#111114" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "4px" }}><path d="M3 8.4l3 3 7-7" /></svg><span>Or fixed + CPA for affiliate teams, with your own promo code</span></div>
<div style={{ display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#111114" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "4px" }}><path d="M3 8.4l3 3 7-7" /></svg><span>You approve every post before it goes live</span></div>
<div style={{ display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#111114" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "4px" }}><path d="M3 8.4l3 3 7-7" /></svg><span>Full report after the campaign</span></div>
</div>
<a href={CAMPAIGN_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#111114", padding: "14px 22px", borderRadius: "10px", fontWeight: "600", fontSize: "15px", minHeight: "48px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 0 rgba(255,255,255,.2) inset, 0 2px 6px rgba(17,17,20,.12)", backgroundColor: "#C4F21E", marginTop: "4px" }}>Start a campaign</a>
</div>
</section>

<section id="compare" style={{ background: "#FFFFFF", borderTop: "1px solid #DEDCD6", borderBottom: "1px solid #DEDCD6" }}>
<div style={{ maxWidth: "760px", margin: "0 auto", paddingLeft: "24px", paddingRight: "24px", paddingTop: "96px", paddingBottom: "96px" }}>
<h2 style={{ margin: "0", fontFamily: "Geist, Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.035em", fontSize: "clamp(30px, 3.4vw, 42px)", lineHeight: "1.08", marginBottom: "32px" }}>Not clip farms. Real pages.</h2>
<div style={{ border: "1px solid #DEDCD6", borderRadius: "14px", overflow: "hidden" }}>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", background: "#F6F5F2", borderBottom: "1px solid #DEDCD6", fontSize: "13px", fontWeight: "600" }}><div style={{ padding: "12px 18px", color: "#111114", background: "#EEECE7" }}>Margin</div><div style={{ padding: "12px 18px", color: "#4B4B52", borderLeft: "1px solid #DEDCD6" }}>Clip farms</div></div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid #DEDCD6" }}><div style={{ padding: "16px 18px", fontSize: "15px", fontWeight: "500", background: "#FAFAF8", display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#111114" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "4px" }}><path d="M3 8.4l3 3 7-7" /></svg><span>Established pages with verified insights</span></div><div style={{ padding: "16px 18px", fontSize: "15px", color: "#4B4B52", borderLeft: "1px solid #DEDCD6" }}>Thousands of burner accounts</div></div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid #DEDCD6" }}><div style={{ padding: "16px 18px", fontSize: "15px", fontWeight: "500", background: "#FAFAF8", display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#111114" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "4px" }}><path d="M3 8.4l3 3 7-7" /></svg><span>Posts written in the page&apos;s own style</span></div><div style={{ padding: "16px 18px", fontSize: "15px", color: "#4B4B52", borderLeft: "1px solid #DEDCD6" }}>Recycled clips spammed on repeat</div></div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid #DEDCD6" }}><div style={{ padding: "16px 18px", fontSize: "15px", fontWeight: "500", background: "#FAFAF8", display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#111114" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "4px" }}><path d="M3 8.4l3 3 7-7" /></svg><span>You approve every post</span></div><div style={{ padding: "16px 18px", fontSize: "15px", color: "#4B4B52", borderLeft: "1px solid #DEDCD6" }}>Posted blind</div></div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}><div style={{ padding: "16px 18px", fontSize: "15px", fontWeight: "500", background: "#FAFAF8", display: "flex", gap: "10px" }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#111114" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: "0", marginTop: "4px" }}><path d="M3 8.4l3 3 7-7" /></svg><span>Views guaranteed</span></div><div style={{ padding: "16px 18px", fontSize: "15px", color: "#4B4B52", borderLeft: "1px solid #DEDCD6" }}>Unverifiable numbers</div></div>
</div>
</div>
</section>

<section id="faq" style={{ maxWidth: "1160px", margin: "0 auto", paddingLeft: "24px", paddingRight: "24px", paddingTop: "112px" }}>
<h2 style={{ margin: "0", fontFamily: "Geist, Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.035em", fontSize: "clamp(30px, 3.4vw, 42px)", lineHeight: "1.08", marginBottom: "24px" }}>FAQ</h2>
<div className="faq" style={{ borderTop: "1px solid #DEDCD6" }}>
<details style={{ borderBottom: "1px solid #DEDCD6" }}><summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "20px 0", fontSize: "17px", fontWeight: "600", cursor: "pointer", listStyle: "none" }}><span>How do you track results?</span><span className="plus" aria-hidden="true" style={{ fontSize: "22px", fontWeight: "400", lineHeight: "1", color: "#4B4B52", flexShrink: "0" }}>+</span></summary><p style={{ margin: "0", padding: "0 0 22px", color: "#4B4B52", fontSize: "15px", maxWidth: "640px" }}>Posts can carry a dedicated promo code, and we send a full report from native Instagram insights: views, reach, engagement and audience by country.</p></details>
<details style={{ borderBottom: "1px solid #DEDCD6" }}><summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "20px 0", fontSize: "17px", fontWeight: "600", cursor: "pointer", listStyle: "none" }}><span>Which GEOs do you cover?</span><span className="plus" aria-hidden="true" style={{ fontSize: "22px", fontWeight: "400", lineHeight: "1", color: "#4B4B52", flexShrink: "0" }}>+</span></summary><p style={{ margin: "0", padding: "0 0 22px", color: "#4B4B52", fontSize: "15px", maxWidth: "640px" }}>The US is our biggest audience, around 40% on average, and US topics push it higher. Tell us your target GEO and we&apos;ll match the right pages.</p></details>
<details style={{ borderBottom: "1px solid #DEDCD6" }}><summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "20px 0", fontSize: "17px", fontWeight: "600", cursor: "pointer", listStyle: "none" }}><span>How do I pay?</span><span className="plus" aria-hidden="true" style={{ fontSize: "22px", fontWeight: "400", lineHeight: "1", color: "#4B4B52", flexShrink: "0" }}>+</span></summary><p style={{ margin: "0", padding: "0 0 22px", color: "#4B4B52", fontSize: "15px", maxWidth: "640px" }}>USDC or USDT, price agreed upfront. Every payment comes with its tx hash.</p></details>
<details style={{ borderBottom: "1px solid #DEDCD6" }}><summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "20px 0", fontSize: "17px", fontWeight: "600", cursor: "pointer", listStyle: "none" }}><span>Do I approve the content?</span><span className="plus" aria-hidden="true" style={{ fontSize: "22px", fontWeight: "400", lineHeight: "1", color: "#4B4B52", flexShrink: "0" }}>+</span></summary><p style={{ margin: "0", padding: "0 0 22px", color: "#4B4B52", fontSize: "15px", maxWidth: "640px" }}>Always. Nothing goes live without your approval.</p></details>
<details style={{ borderBottom: "1px solid #DEDCD6" }}><summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "20px 0", fontSize: "17px", fontWeight: "600", cursor: "pointer", listStyle: "none" }}><span>Is my campaign kept private?</span><span className="plus" aria-hidden="true" style={{ fontSize: "22px", fontWeight: "400", lineHeight: "1", color: "#4B4B52", flexShrink: "0" }}>+</span></summary><p style={{ margin: "0", padding: "0 0 22px", color: "#4B4B52", fontSize: "15px", maxWidth: "640px" }}>Yes. Campaigns run through Margin never show up in our sales material unless you approve a case study.</p></details>
</div>
</section>

<section style={{ maxWidth: "1160px", margin: "0 auto", paddingLeft: "24px", paddingRight: "24px", paddingTop: "112px", paddingBottom: "24px" }}>
<div style={{ background: "#111114", borderRadius: "22px", padding: "clamp(48px, 7vw, 80px) 24px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" }}>
<h2 style={{ margin: "0", fontFamily: "Geist, Inter, sans-serif", fontWeight: "700", letterSpacing: "-0.035em", fontSize: "clamp(30px, 3.4vw, 42px)", lineHeight: "1.08", color: "#FFFFFF", maxWidth: "640px" }}>Launch your campaign this week.</h2>
<p style={{ margin: "0", fontSize: "17px", color: "#A3A1A8", maxWidth: "480px" }}>Drop your brand, GEO and budget on Telegram. You talk to the founder, not an account manager.</p>
<a href={CAMPAIGN_URL} target="_blank" rel="noopener noreferrer" style={{ color: "#111114", padding: "14px 22px", borderRadius: "10px", fontWeight: "600", fontSize: "15px", minHeight: "48px", boxSizing: "border-box", display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 0 rgba(255,255,255,.2) inset, 0 2px 6px rgba(17,17,20,.12)", backgroundColor: "#C4F21E", marginTop: "4px" }}>Start a campaign</a>
</div>
</section>

<footer style={{ maxWidth: "1160px", margin: "0 auto", paddingLeft: "24px", paddingRight: "24px", paddingTop: "24px", paddingBottom: "40px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", fontSize: "13px", color: "#4B4B52" }}>
<img src="/logo.png" alt="Margin" style={{ height: "20px", width: "auto", display: "block" }} />
<a href={NETWORK_URL} target="_blank" rel="noopener noreferrer" style={{ fontWeight: "500", color: "#111114" }}>Run a meme or news page? Join the network →</a>
<div>18+ · © 2026 getmargin.fun</div>
</footer>

</div>
  );
}
