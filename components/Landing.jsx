import ExamplePost from "@/components/ExamplePost";
import ContactButton from "@/components/ContactButton";
import HeroStory from "@/components/HeroStory";
import Blister from "@/components/Blister";
import PricingStory from "@/components/PricingStory";
import StatsStory from "@/components/StatsStory";
import ScrollWords from "@/components/ScrollWords";
import HoloBand from "@/components/HoloBand";
import AsciiField from "@/components/AsciiField";
import SiteNav from "@/components/SiteNav";
import * as CONFIG from "@/config";

const CAMPAIGN_URL = CONFIG.CAMPAIGN_URL || CONFIG.TELEGRAM_URL;
const CONTACT_EMAIL = CONFIG.CONTACT_EMAIL || "contact@getmargin.fun";
const NETWORK_URL = CONFIG.NETWORK_URL || "https://docs.google.com/forms/d/e/1FAIpQLSe5BvL5oOmLWBKeScvZWKh-3uYTQbP80KdttWoNCEN__0RM7A/viewform";

// Shared landing. theme="dark" renders the dark version (used by /dark).
export default function Landing({ theme }) {
  return (
<div className="m" data-theme={theme} style={{ background: "var(--bg, #FFFFFF)", color: "var(--ink, #111114)", fontFamily: "Inter, system-ui, sans-serif", fontSize: "16px", lineHeight: "1.55", overflowX: "clip" }}>

<div style={{ background: "var(--bg-2, #F6F5F2)", borderBottom: "1px solid var(--line, #EFEDE8)", color: "var(--ink-2, #4B4B52)", textAlign: "center", height: "36px", padding: "0 16px", display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box", fontSize: "13px", lineHeight: "1.2", whiteSpace: "nowrap", overflow: "hidden" }}>
<a href={NETWORK_URL} target="_blank" rel="noopener noreferrer" style={{ color: "var(--ink-2, #4B4B52)" }}>Run a meme or news page? <span style={{ color: "var(--ink, #111114)", fontWeight: "600", textDecoration: "underline", textUnderlineOffset: "3px", textDecorationColor: "var(--ink, #111114)", textDecorationThickness: "1px" }}>Get brand deals →</span></a>
</div>
{theme === "dark" ? <AsciiField /> : <HoloBand />}
<SiteNav ctaUrl={CAMPAIGN_URL} />

<HeroStory hero={<>
<div className="hero-in">
<div className="hero-chip"><span>3.4M</span>followers across our partner pages</div>
<h1 className="hero-h1">Your brand on the pages degens actually read.</h1>
<p className="hero-sub">Native sponsored posts on big Instagram meme and news pages. Built for crypto and iGaming brands.</p>
<div className="hero-btns">
<ContactButton className="hero-cta" size="lg" />
<a className="hero-alt" href="#work">See examples</a>
</div>
<p className="hero-note">Your first test: 120k views guaranteed, or we run an extra post free.</p>
</div>
</>} title="Brands built into the story, not next to it." underline={["story"]} titleStyle={{ margin: "0", fontFamily: "Inter, system-ui, sans-serif", fontWeight: "600", letterSpacing: "-0.035em", fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: "1.08", maxWidth: "680px" }} subtitle="What your post could look like. Example brands." subtitleStyle={{ margin: "12px 0 36px", color: "var(--ink-2, #4B4B52)", fontSize: "17px" }}>
<Blister className="wcard"><div className="wcard-in">
<h3 className="wcard-t">Card rips</h3>
<div className="wcard-post"><ExamplePost id="packburst" /></div>
<p className="wcard-s">A pack rip story with your brand in the headline.</p>
</div></Blister>
<Blister className="wcard"><div className="wcard-in">
<h3 className="wcard-t">Crypto casino</h3>
<div className="wcard-post"><ExamplePost id="vaultspin" /></div>
<p className="wcard-s">A big win moment, told like news.</p>
</div></Blister>
<Blister className="wcard"><div className="wcard-in">
<h3 className="wcard-t">Prediction market</h3>
<div className="wcard-post"><ExamplePost id="oddline" /></div>
<p className="wcard-s">Your odds built right into the story.</p>
</div></Blister>
</HeroStory>

<StatsStory />

<PricingStory />

<section id="faq" style={{ maxWidth: "1160px", margin: "0 auto", paddingLeft: "24px", paddingRight: "24px", paddingTop: "112px" }}>
<ScrollWords text="FAQ" style={{ margin: "0", fontFamily: "Inter, system-ui, sans-serif", fontWeight: "600", letterSpacing: "-0.035em", fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: "1.08", marginBottom: "24px" }} />
<div className="faq" style={{ borderTop: "1px solid var(--line, #DEDCD6)" }}>
<details style={{ borderBottom: "1px solid var(--line, #DEDCD6)" }}><summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "20px 0", fontSize: "17px", fontWeight: "600", cursor: "pointer", listStyle: "none" }}><span>How do you track results?</span><span className="plus" aria-hidden="true" style={{ fontSize: "22px", fontWeight: "400", lineHeight: "1", color: "var(--ink-2, #4B4B52)", flexShrink: "0" }}>+</span></summary><p style={{ margin: "0", padding: "0 0 22px", color: "var(--ink-2, #4B4B52)", fontSize: "15px", maxWidth: "640px" }}>Posts can carry a dedicated promo code, and we send a full report from native Instagram insights: views, reach, engagement and audience by country.</p></details>
<details style={{ borderBottom: "1px solid var(--line, #DEDCD6)" }}><summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "20px 0", fontSize: "17px", fontWeight: "600", cursor: "pointer", listStyle: "none" }}><span>Which GEOs do you cover?</span><span className="plus" aria-hidden="true" style={{ fontSize: "22px", fontWeight: "400", lineHeight: "1", color: "var(--ink-2, #4B4B52)", flexShrink: "0" }}>+</span></summary><p style={{ margin: "0", padding: "0 0 22px", color: "var(--ink-2, #4B4B52)", fontSize: "15px", maxWidth: "640px" }}>The US is our biggest audience, around 40% on average, and US topics push it higher. Tell us your target GEO and we&apos;ll match the right pages.</p></details>
<details style={{ borderBottom: "1px solid var(--line, #DEDCD6)" }}><summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "20px 0", fontSize: "17px", fontWeight: "600", cursor: "pointer", listStyle: "none" }}><span>How do I pay?</span><span className="plus" aria-hidden="true" style={{ fontSize: "22px", fontWeight: "400", lineHeight: "1", color: "var(--ink-2, #4B4B52)", flexShrink: "0" }}>+</span></summary><p style={{ margin: "0", padding: "0 0 22px", color: "var(--ink-2, #4B4B52)", fontSize: "15px", maxWidth: "640px" }}>USDC or USDT, price agreed upfront. Every payment comes with its tx hash.</p></details>
<details style={{ borderBottom: "1px solid var(--line, #DEDCD6)" }}><summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "20px 0", fontSize: "17px", fontWeight: "600", cursor: "pointer", listStyle: "none" }}><span>Do I approve the content?</span><span className="plus" aria-hidden="true" style={{ fontSize: "22px", fontWeight: "400", lineHeight: "1", color: "var(--ink-2, #4B4B52)", flexShrink: "0" }}>+</span></summary><p style={{ margin: "0", padding: "0 0 22px", color: "var(--ink-2, #4B4B52)", fontSize: "15px", maxWidth: "640px" }}>Always. Nothing goes live without your approval.</p></details>
<details style={{ borderBottom: "1px solid var(--line, #DEDCD6)" }}><summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "20px 0", fontSize: "17px", fontWeight: "600", cursor: "pointer", listStyle: "none" }}><span>Is my campaign kept private?</span><span className="plus" aria-hidden="true" style={{ fontSize: "22px", fontWeight: "400", lineHeight: "1", color: "var(--ink-2, #4B4B52)", flexShrink: "0" }}>+</span></summary><p style={{ margin: "0", padding: "0 0 22px", color: "var(--ink-2, #4B4B52)", fontSize: "15px", maxWidth: "640px" }}>Yes. Campaigns run through Margin never show up in our sales material unless you approve a case study.</p></details>
</div>
</section>

<section style={{ maxWidth: "1160px", margin: "0 auto", paddingLeft: "24px", paddingRight: "24px", paddingTop: "112px", paddingBottom: "24px" }}>
<div style={{ background: "var(--cta-bg, #111114)", border: "1px solid var(--cta-line, #111114)", borderRadius: "22px", padding: "clamp(48px, 7vw, 80px) 24px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" }}>
<ScrollWords text="Launch your campaign this week." underline={["week"]} dim="rgba(255,255,255,.28)" style={{ margin: "0", fontFamily: "Inter, system-ui, sans-serif", fontWeight: "600", letterSpacing: "-0.035em", fontSize: "clamp(32px, 3.6vw, 46px)", lineHeight: "1.08", color: "#FFFFFF", maxWidth: "640px" }} />
<p style={{ margin: "0", fontSize: "17px", color: "#A3A1A8", maxWidth: "480px" }}>Drop your brand, GEO and budget on Telegram. You talk to the founder, not an account manager.</p>
<ContactButton tone="light" />
<p style={{ margin: "0", fontSize: "14px", color: "#A3A1A8" }}>or email <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "#FFFFFF", textDecoration: "underline", textUnderlineOffset: "3px", textDecorationColor: "rgba(255,255,255,.4)" }}>{CONTACT_EMAIL}</a></p>
</div>
</section>

<footer style={{ maxWidth: "1160px", margin: "0 auto", paddingLeft: "24px", paddingRight: "24px", paddingTop: "24px", paddingBottom: "40px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", fontSize: "13px", color: "var(--ink-2, #4B4B52)" }}>
<img className="logo-img" src="/logo.png" alt="Margin" style={{ height: "20px", width: "auto", display: "block" }} />
<a href={NETWORK_URL} target="_blank" rel="noopener noreferrer" style={{ fontWeight: "500", color: "var(--ink, #111114)" }}>Run a meme or news page? Get brand deals →</a>
<div>18+ · © 2026 getmargin.fun · <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--ink, #111114)", textDecoration: "underline", textUnderlineOffset: "3px", textDecorationColor: "var(--dim, #CFCDC7)" }}>{CONTACT_EMAIL}</a></div>
</footer>

</div>
  );
}
