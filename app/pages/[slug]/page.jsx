import { notFound } from "next/navigation";
import { PAGES } from "@/data/pages";
import { CAMPAIGN_URL, TELEGRAM_URL } from "@/config";
import HoloBand from "@/components/HoloBand";
import { PAGE_MEDIA } from "@/data/pageMedia";

// Private stats pages: /pages/cursednews4u, /pages/arrested ...
// Not linked from the site, not in the sitemap, not indexed by search engines.
// Same look as the landing: Inter, white page, holo foil behind the header, glass "blister" cards
// (without the tilt), dark gradient buttons. Every number comes from data/pages.js,
// the profile picture and recent posts from data/pageMedia.js.

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = PAGES[slug];
  const robots = { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } };
  if (!p) return { title: "Margin", robots };
  // Link preview of this page (the image comes from opengraph-image.jsx next to this file)
  const title = `@${p.handle} | Margin media kit`;
  const description = [
    `${fmtK(p.views30d)} views in 30 days`,
    `${fmtK(p.reached30d)} accounts reached`,
    `${Math.round(p.menPct)}% men`,
    ...(() => { const us = p.countries.find((c) => c.label === "United States"); return us ? [`${Math.round(us.pct)}% US`] : []; })(),
  ].join(" · ");
  return {
    title,
    description,
    robots,
    alternates: { canonical: null },
    openGraph: { type: "website", siteName: "Margin", url: `/pages/${slug}`, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

const INK = "#111114";
const INK2 = "#4B4B52";
const INK3 = "#6B6A72";
const MONO = "'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace";

// 61579824 -> "61.6M", 452569 -> "453k"
const fmtK = (n) => (n >= 1000000 ? (n / 1000000).toFixed(1).replace(/\.0$/, "") + "M" : Math.round(n / 1000) + "k");
// 77.2 -> "77.2%", 75 -> "75%", 51.0 -> "51%"
const fmtPct = (n) => { const r = Math.round(n * 10) / 10; return (Number.isInteger(r) ? r : r.toFixed(1)) + "%"; };

// Best pair of neighbouring age groups, e.g. "18-34" or "35-54".
function coreAge(age) {
  let best = { i: 0, sum: 0 };
  for (let i = 0; i < age.length - 1; i++) {
    const sum = age[i].pct + age[i + 1].pct;
    if (sum > best.sum) best = { i, sum };
  }
  const from = age[best.i].label.split("-")[0];
  const to = age[best.i + 1].label.split("-")[1] || "+";
  return { range: `${from}-${to}`, pct: best.sum, labels: [age[best.i].label, age[best.i + 1].label] };
}

const Arrow = ({ color }) => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" style={{ stroke: color }} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

// Verified badge, shown next to the handle when the account is verified on Instagram (set in data/pageMedia.js)
const Verified = () => (
  <svg className="mk-verified" viewBox="0 0 40 40" role="img" aria-label="Verified on Instagram">
    <path fill="#0095F6" d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Z" />
    <path fill="none" stroke="#FFFFFF" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" d="m13 20.5 4.6 4.6L27.5 15" />
  </svg>
);

// Three example formats. Each page has its own images in public/pages/examples/<slug>/.
const EXAMPLES = [
  { name: "Story", file: "example-story.png", hook: "MAN UNBOXES A ROLEX IN HIS UBER, TIPS THE DRIVER WITH IT" },
  { name: "Game", file: "example-game.png", hook: "GTA 5: CALLING A TAXI / GTA 6: RIPPING GOD PACKS" },
  { name: "News", file: "example-news.png", hook: "COPS CALLED AFTER MAN OPENS 40 MYSTERY BOXES ON HIS PORCH" },
];

function Kpi({ value, text, d }) {
  return (
    <div className="mk-in" style={{ "--d": d }}>
      <div className="wcard">
        <div className="wcard-in mk-kpi">
          <div className="mk-kpi-v">{value}</div>
          <div className="mk-kpi-t">{text}</div>
        </div>
      </div>
    </div>
  );
}

function Bars({ rows, highlight }) {
  const top = Math.max(...rows.map((r) => r.pct));
  return (
    <div className="mk-bars">
      {rows.map((r, i) => (
        <div key={r.label} className="mk-row">
          <span className="mk-row-l">{r.label}</span>
          <div className="mk-track">
            <div className={"mk-bar" + (highlight.includes(r.label) ? " on" : "")} style={{ width: `${(r.pct / top) * 100}%`, "--d": `${0.25 + i * 0.05}s` }} />
          </div>
          <span className="mk-row-v">{r.pct.toFixed(1)}%</span>
        </div>
      ))}
    </div>
  );
}

export default async function MediaKit({ params }) {
  const { slug } = await params;
  const p = PAGES[slug];
  if (!p) notFound();

  const core = coreAge(p.age);
  const us = p.countries.find((c) => c.label === "United States");
  const maxViews = Math.max(...p.sponsored.map((s) => s.views));
  const media = PAGE_MEDIA[slug] || {};
  const posts = media.posts || [];

  return (
    <div className="m" style={{ background: "#FFFFFF", color: INK, fontFamily: "Inter, system-ui, sans-serif", minHeight: "100vh", overflowX: "clip" }}>
      <style>{`
        .mk-label{margin:0;font-family:${MONO};font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:${INK3}}
        .mk-h2{margin:2px 4px 14px;font-size:22px;font-weight:600;letter-spacing:-.03em;line-height:1.1;color:${INK}}
        .mk-grid4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
        .mk-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
        .mk-kpi{gap:10px;padding:20px 20px 22px}
        .mk-kpi-v{font-size:clamp(34px,4vw,48px);font-weight:600;letter-spacing:-.045em;line-height:1;color:${INK};font-variant-numeric:tabular-nums}
        .mk-kpi-t{font-size:14px;color:${INK3};line-height:1.35}
        .mk-card-in{padding:20px 20px 22px;gap:0}
        html{scroll-behavior:smooth}
        .mk-fit{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:14px}
        .mk-fit-l{font-family:${MONO};font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:${INK3};margin-right:4px}
        .mk-tag{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:99px;font-size:13px;color:${INK2};background:rgba(255,255,255,.7);border:1px solid #E7E5DF;white-space:nowrap;text-decoration:none}
        .mk-tag.on{color:${INK};font-weight:500;border-color:#D6D3CC;background:#FFFFFF;transition:border-color .2s ease,transform .2s ease}
        .mk-tag.on:hover{border-color:${INK};transform:translateY(-1px)}
        .mk-ex{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:0 4px}
        .mk-ex-card{margin:0;display:flex;flex-direction:column;gap:12px;min-width:0}
        .mk-ex-img{position:relative;aspect-ratio:4/5;border-radius:14px;overflow:hidden;background:linear-gradient(160deg,#E9E7E2,#DAD7D0);box-shadow:0 0 0 1px rgba(17,17,20,.06)}
        .mk-ex-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block};color:#FFFFFF;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;box-shadow:0 2px 8px rgba(0,0,0,.25)}
        .mk-ex-name{font-size:17px;font-weight:600;letter-spacing:-.02em;color:${INK}}
        .mk-ex-hook{margin-top:4px;font-size:13.5px;line-height:1.45;color:${INK2}}
        .mk-reach{margin-top:18px;padding:0 4px}
        .mk-reach-main{margin:0;font-size:17px;line-height:1.5;color:${INK2};max-width:720px}
        .mk-reach-main strong{color:${INK};font-weight:600}
        .mk-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
        .mk-chip{display:inline-flex;align-items:center;padding:7px 13px;border-radius:99px;background:#FFFFFF;border:1px solid #E7E5DF;font-size:13.5px;color:${INK};font-weight:500;white-space:nowrap}
        .mk-proof{margin:12px 0 0;font-size:13px;color:${INK3}}
        .mk-bars{display:grid;gap:12px;margin:0 4px}
        .mk-row{display:grid;grid-template-columns:120px 1fr 56px;align-items:center;gap:12px}
        .mk-row-l{font-size:14px;color:${INK2};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .mk-row-v{font-size:14px;font-weight:600;color:${INK};text-align:right;font-variant-numeric:tabular-nums}
        .mk-track{height:10px;border-radius:99px;background:#F1EFEA;overflow:hidden}
        .mk-bar{height:100%;border-radius:99px;background:#D6D3CC;transform-origin:left center;animation:mkBar 1s cubic-bezier(.2,.7,.2,1) var(--d,.3s) both}
        .mk-bar.on{background:linear-gradient(90deg,#2A2A2F,#111114)}
        .mk-sp{display:grid;gap:16px;margin:0 4px}
        .mk-sp-row{display:grid;grid-template-columns:minmax(0,200px) 1fr 96px;align-items:center;gap:14px}
        .mk-sp-l{font-size:15px;color:${INK}}
        .mk-sp-v{font-size:15px;font-weight:600;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
        .mk-sp .mk-track{height:12px}
        .mk-note{margin:16px 4px 0;font-size:13px;color:${INK3}}
        .mk-btn{display:inline-flex;align-items:center;justify-content:center;gap:12px;height:52px;padding:0 10px 0 22px;border-radius:12px;
          font-weight:600;font-size:16px;letter-spacing:-.01em;text-decoration:none;white-space:nowrap;box-sizing:border-box;
          transition:transform .2s cubic-bezier(.2,.7,.2,1),box-shadow .2s ease}
        .mk-btn:hover{transform:translateY(-1px)}
        .mk-btn-chip{width:32px;height:32px;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;transition:transform .22s cubic-bezier(.3,.7,.4,1.4)}
        .mk-btn:hover .mk-btn-chip{transform:translateX(3px)}
        .mk-btn-light{background:linear-gradient(180deg,#FFFFFF,#E9E8E4);color:${INK};border:1px solid #FFFFFF;box-shadow:0 2px 6px rgba(0,0,0,.3),0 8px 24px rgba(0,0,0,.25)}
        .mk-btn-light .mk-btn-chip{background:rgba(17,17,20,.1)}
        .mk-btn-ghost{padding:0 22px;color:#FFFFFF;border:1px solid #3A3A42;background:rgba(255,255,255,.04)}
        .mk-btn-ghost:hover{background:rgba(255,255,255,.08)}
        .mk-offer{background:${INK};color:#fff;border-radius:22px;padding:36px;box-sizing:border-box}
        .mk-offer-i{font-size:28px;font-weight:600;letter-spacing:-.03em;line-height:1}
        .mk-offer-t{margin-top:8px;font-size:14px;color:#C9C8CF;line-height:1.45}
        .mk-id{display:flex;align-items:center;gap:16px;margin-top:14px}
        .mk-handle{margin:0;min-width:0;display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:clamp(28px,3.6vw,44px);font-weight:600;letter-spacing:-.04em;line-height:1.05;word-break:break-word}
        .mk-verified{width:.62em;height:.62em;flex-shrink:0;display:block;transform:translateY(.04em)}
        .mk-avatar{width:68px;height:68px;border-radius:999px;object-fit:cover;flex-shrink:0;display:block;
          box-shadow:0 0 0 3px #FFFFFF,0 0 0 4px #E4E2DC,0 10px 24px -10px rgba(17,17,20,.35)}
        .mk-ig{font-size:14px;color:${INK2};text-decoration:underline;text-underline-offset:3px;text-decoration-color:#CFCDC7;white-space:nowrap;margin-right:4px}
        /* carousel: glides to the last post and back on its own, always full (never an empty strip),
           pauses on hover or touch. 100cqw = the visible width of the strip. */
        .mk-car{overflow:hidden;container-type:inline-size;margin:0 -4px;padding:2px 4px 6px;
          -webkit-mask-image:linear-gradient(90deg,transparent,#000 3%,#000 97%,transparent);mask-image:linear-gradient(90deg,transparent,#000 3%,#000 97%,transparent)}
        .mk-car-track{display:flex;gap:12px;width:max-content;animation:mkGlide calc(var(--n) * 1.5s) linear .2s infinite alternate}
        .mk-car:hover .mk-car-track,.mk-car:active .mk-car-track{animation-play-state:paused}
        @keyframes mkGlide{0%,4%{transform:translateX(0)}96%,100%{transform:translateX(min(0px, calc(100cqw - 100%)))}}
        @supports not (width:1cqw){.mk-car{overflow-x:auto}.mk-car-track{animation:none}}
        .mk-post{flex:0 0 auto;width:220px;aspect-ratio:1688/2188;border-radius:14px;overflow:hidden;background:#F1EFEA;
          box-shadow:0 0 0 1px rgba(17,17,20,.06)}
        .mk-post a,.mk-post img{display:block;width:100%;height:100%}
        .mk-post img{object-fit:cover}
        .mk-in{animation:mkUp .8s cubic-bezier(.2,.7,.2,1) var(--d,0s) both}
        @keyframes mkUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
        @keyframes mkBar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        @media (prefers-reduced-motion: reduce){
          .mk-in,.mk-bar{animation:none}
          .mk-car{overflow-x:auto;-webkit-mask-image:none;mask-image:none}
          .mk-car-track{animation:none}
        }
        @media (max-width: 860px){
          .mk-grid4{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
          .mk-grid2{grid-template-columns:1fr;gap:12px}
        }
        @media (max-width: 560px){
          .mk-kpi{padding:16px 14px 18px}
          .mk-id{gap:12px}
          .mk-avatar{width:52px;height:52px}
          .mk-handle{font-size:28px;gap:8px}
          .mk-date{font-size:12.5px !important;white-space:nowrap}
          .mk-reach-main{font-size:15.5px}
          .mk-ex{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;margin:0 -16px;padding:0 16px 6px;scroll-padding:0 16px;scrollbar-width:none}
          .mk-ex::-webkit-scrollbar{display:none}
          .mk-ex-card{flex:0 0 72%;scroll-snap-align:start}
          .mk-chip{font-size:12.5px;white-space:normal}
          .mk-post{width:68vw;max-width:260px}
          .mk-ig{display:none}
          .mk-kpi-v{font-size:32px}
          .mk-kpi-t{font-size:13px}
          .mk-row{grid-template-columns:112px 1fr 46px;gap:10px}
          .mk-row-l,.mk-row-v{font-size:13.5px}
          .mk-sp-row{grid-template-columns:1fr auto;row-gap:8px}
          .mk-sp-row .mk-track{grid-column:1 / -1;grid-row:2}
          .mk-offer{padding:26px 20px}
          .mk-offer-i{font-size:24px}
          .mk-btns{flex-direction:column;align-items:stretch}
          .mk-btn{width:100%}
        }
      `}</style>

      <HoloBand />

      {/* Header (the holo foil fades out once it has scrolled away) */}
      <section data-holo-end="">
        {/* same bar as the landing's menu: the logo sits exactly where it does there and goes back to it */}
        <div className="wrap" style={{ height: 72, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <a href="/" aria-label="Margin home" style={{ display: "inline-flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="nav-logo" src="/logo.png" alt="Margin" style={{ height: 30, width: "auto", display: "block" }} />
          </a>
          <span style={{ fontSize: 13, color: INK2, border: "1px solid #E4E2DC", background: "rgba(255,255,255,.85)", borderRadius: 99, padding: "7px 14px", whiteSpace: "nowrap" }}>Private media kit</span>
        </div>
        <div className="wrap">

          <div className="mk-in" style={{ marginTop: "clamp(36px, 8vh, 80px)", "--d": "0s" }}>
            <p className="mk-label">Partner page on Instagram</p>
            <div className="mk-id">
              {media.avatar && (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="mk-avatar" src={media.avatar} alt={`@${p.handle} profile picture`} width="68" height="68" />
              )}
              <h1 className="mk-handle">
                @{p.handle}
                {media.verified && <Verified />}
              </h1>
            </div>
            <p style={{ margin: "14px 0 0", fontSize: "clamp(16px, 2vw, 19px)", color: INK2, lineHeight: 1.45 }}>{p.niche}</p>
            <div className="mk-date" style={{ marginTop: 18, display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 14px", background: "#FFFFFF", border: "1px solid #E7E5DF", borderRadius: 99, fontSize: 14, color: INK2 }}>
              <span style={{ width: 7, height: 7, borderRadius: 99, background: INK, flexShrink: 0 }} />
              Instagram insights, {p.period}
            </div>
            {p.perfectFor?.length > 0 && (
              <div className="mk-fit">
                <span className="mk-fit-l">Perfect for</span>
                {p.perfectFor.map((t) => t.proven ? (
                  <a key={t.label} className="mk-tag on" href="#sponsored" title="Already ran on this page">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                    {t.label}
                  </a>
                ) : (
                  <span key={t.label} className="mk-tag">{t.label}</span>
                ))}
              </div>
            )}
          </div>

          {/* Key numbers */}
          <div className="mk-grid4" style={{ marginTop: 36 }}>
            <Kpi d=".06s" value={fmtK(p.views30d)} text="views in 30 days" />
            <Kpi d=".1s" value={fmtK(p.reached30d)} text="accounts reached in 30 days" />
            <Kpi d=".14s" value={fmtK(p.followers)} text="followers" />
            <Kpi d=".18s" value={fmtPct(p.menPct)} text="men" />
            <Kpi d=".22s" value={fmtPct(core.pct)} text={`aged ${core.range}`} />
            <Kpi d=".26s" value={us ? fmtPct(us.pct) : "n/a"} text="United States" />
            <Kpi d=".3s" value={fmtPct(p.englishPct)} text="English speaking" />
            <Kpi d=".34s" value={fmtPct(p.nonFollowerPct)} text="of views from non-followers" />
          </div>
          <div className="mk-in mk-reach" style={{ "--d": ".38s" }}>
            <p className="mk-reach-main">
              <strong>{fmtPct(p.nonFollowerPct)} of views come from non-followers</strong>, your post reaches far beyond the follower count.
            </p>
            {(p.followerGrowth30d || p.activeHours) && (
              <div className="mk-chips">
                {p.followerGrowth30d ? <span className="mk-chip">+{fmtK(p.followerGrowth30d)} followers in 30 days</span> : null}
                {p.activeHours ? <span className="mk-chip">Followers most active {p.activeHours}</span> : null}
              </div>
            )}
            <p className="mk-proof">Insights screen recording available on request.</p>
          </div>
          <div style={{ height: 16 }} />
        </div>
      </section>

      {/* Proof, formats, audience, recent posts */}
      <section>
        <div className="wrap">
          {/* Sponsored results */}
          <div id="sponsored" className="mk-in" style={{ "--d": ".38s", scrollMarginTop: 24 }}>
            <div className="wcard">
              <div className="wcard-in mk-card-in">
                <h2 className="mk-h2">Sponsored posts on this page</h2>
                <div className="mk-sp">
                  {p.sponsored.map((s, i) => (
                    <div key={i} className="mk-sp-row">
                      <span className="mk-sp-l">{s.label}</span>
                      <div className="mk-track">
                        <div className="mk-bar on" style={{ width: `${(s.views / maxViews) * 100}%`, "--d": `${0.5 + i * 0.08}s` }} />
                      </div>
                      <span className="mk-sp-v">{fmtK(s.views)} views</span>
                    </div>
                  ))}
                </div>
                <p className="mk-note">Views from Instagram post insights. Brand names kept private.</p>
              </div>
            </div>
          </div>
          {/* Example formats: what a post for your brand can look like */}
          <div className="mk-in" style={{ marginTop: 16, "--d": ".42s" }}>
            <div className="wcard">
              <div className="wcard-in mk-card-in">
                <h2 className="mk-h2">Example formats</h2>
                <div className="mk-ex">
                  {EXAMPLES.map((ex) => (
                    <figure key={ex.name} className="mk-ex-card">
                      <div className="mk-ex-img">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/pages/examples/${slug}/${ex.file}`} alt={`${ex.name} format example`} loading="lazy" />
                      </div>
                      <figcaption>
                        <div className="mk-ex-name">{ex.name}</div>
                        <div className="mk-ex-hook">{ex.hook}</div>
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <p className="mk-note">Every post is written for the page&apos;s audience. You approve it before it goes live.</p>
              </div>
            </div>
          </div>
          <div className="mk-grid2" style={{ marginTop: 16 }}>
            <div className="mk-in" style={{ "--d": ".3s" }}>
              <div className="wcard">
                <div className="wcard-in mk-card-in">
                  <h2 className="mk-h2">Age</h2>
                  <Bars rows={p.age} highlight={core.labels} />
                </div>
              </div>
            </div>
            <div className="mk-in" style={{ "--d": ".36s" }}>
              <div className="wcard">
                <div className="wcard-in mk-card-in">
                  <h2 className="mk-h2">Top countries</h2>
                  <Bars rows={p.countries} highlight={["United States"]} />
                </div>
              </div>
            </div>
          </div>

          {/* Recent posts: glide on their own (paused on hover or touch) */}
          {posts.length > 0 && (
            <div className="mk-in" style={{ marginTop: 16, "--d": ".4s" }}>
              <div className="wcard">
                <div className="wcard-in mk-card-in">
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
                    <h2 className="mk-h2">Recent posts</h2>
                    <a className="mk-ig" href={`https://www.instagram.com/${p.handle}/`} target="_blank" rel="noopener noreferrer">See the page on Instagram</a>
                  </div>
                  <div className="mk-car">
                    <div className="mk-car-track" style={{ "--n": posts.length }}>
                    {posts.map((post, i) => {
                      const img = (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={post.src} alt={`Recent post ${i + 1} from @${p.handle}`} />
                      );
                      return (
                        <div key={post.src} className="mk-post">
                          {post.href ? <a href={post.href} target="_blank" rel="noopener noreferrer">{img}</a> : img}
                        </div>
                      );
                    })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Offer */}
      <section>
        <div className="wrap" style={{ marginTop: 16 }}>
          <div className="mk-offer mk-in" style={{ "--d": ".5s" }}>
            <p className="mk-label" style={{ color: "#A9A8B0" }}>First test</p>
            <h2 style={{ margin: "12px 0 0", fontSize: "clamp(26px, 3.4vw, 38px)", fontWeight: 600, letterSpacing: "-.035em", lineHeight: 1.1 }}>
              Native posts that read like content, not ads.
            </h2>
            <div className="mk-grid4" style={{ marginTop: 28 }}>
              {[
                ["2 posts", "on partner pages"],
                ["120k", "views guaranteed, or the next post is on us"],
                ["1 code", "per page, so you track your own signups"],
                ["7 days", "then a full report"],
              ].map(([a, b]) => (
                <div key={a}>
                  <div className="mk-offer-i">{a}</div>
                  <div className="mk-offer-t">{b}</div>
                </div>
              ))}
            </div>
            <div className="mk-btns" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 32 }}>
              <a className="mk-btn mk-btn-light" href={CAMPAIGN_URL} target="_blank" rel="noopener noreferrer">
                Book a test
                <span className="mk-btn-chip"><Arrow color={INK} /></span>
              </a>
              <a className="mk-btn mk-btn-ghost" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">
                Telegram @cesarnode
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <p style={{ margin: 0, padding: "28px 16px 48px", fontSize: 13, color: INK3, textAlign: "center" }}>
          Private page shared by Margin. Please don't forward this link.
        </p>
      </footer>
    </div>
  );
}
