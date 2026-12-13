// Example sponsored posts for fictional brands (4:5), styled like real Instagram posts:
// full-bleed photo, dark gradient from the bottom, VIRAL tag, big condensed headline
// with key words in orange, "Example" badge.
// Photos live in /public/examples/. Sizes use container units (cqw), so a card looks the same at any width.

const ORANGE = "#FF6A00"; // default highlight color

// Headline parts: plain strings are white, { o: "..." } uses the card's highlight color.
export const EXAMPLE_POSTS = [
  {
    id: "packburst",
    kind: "Card rips",
    photo: "/examples/card-rips.jpg",
    highlight: "#FF6A00",
    alt: "Example sponsored post for PackBurst, a fictional card rip brand",
    headline: ["GUY RIPS A ", { o: "$4,000 CHARIZARD" }, " ON ", { o: "PACKBURST" }, " AT 3AM AND WAKES UP HIS WHOLE BUILDING"],
  },
  {
    id: "vaultspin",
    kind: "Crypto casino",
    photo: "/examples/casino.jpg",
    highlight: "#2EC5FF",
    alt: "Example sponsored post for VaultSpin, a fictional crypto casino",
    headline: ["STREAMER HITS A ", { o: "1,000X" }, " ON ", { o: "VAULTSPIN" }, " LIVE, CHAT GOES INSANE"],
  },
  {
    id: "oddline",
    kind: "Prediction market",
    photo: "/examples/sportsbar.jpg",
    highlight: "#FFE14D",
    alt: "Example sponsored post for Oddline, a fictional prediction market",
    headline: [{ o: "ODDLINE" }, " USERS CALLED THE UPSET ", { o: "3 DAYS" }, " BEFORE THE BOOKIES DID"],
  },
];

const CSS = `
@font-face{font-family:"AntonEx";src:url("/fonts/Anton-Regular.woff") format("woff");font-display:swap}
.xp{container-type:inline-size;position:relative;width:100%;aspect-ratio:4/5;overflow:hidden;background:#0B0B0E;color:#FFFFFF;
  font-family:Geist,Inter,system-ui,sans-serif;isolation:isolate}
.xp-art{position:absolute;inset:0 0 38% 0;overflow:hidden;background:#0B0B0E;-webkit-mask-image:linear-gradient(180deg,#000 70%,transparent);mask-image:linear-gradient(180deg,#000 70%,transparent)}
.xp-photo{position:absolute;inset:0;background-size:cover;background-position:center;filter:saturate(.8)}
.xp-shade{position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.9) 0%,rgba(0,0,0,.72) 28%,rgba(0,0,0,0) 55%)}
.xp-text{position:absolute;left:5cqw;right:5cqw;bottom:6.5cqw;display:flex;flex-direction:column;gap:2.6cqw}
.xp-viral{align-self:flex-start;background:#FFFFFF;color:#0B0B0E;font-family:"AntonEx",Impact,"Arial Narrow",sans-serif;
  font-size:3.6cqw;line-height:1;padding:1cqw 1.8cqw .9cqw;letter-spacing:.04em}
.xp-h{margin:0;font-family:"AntonEx",Impact,"Haettenschweiler","Arial Narrow Bold",sans-serif;font-weight:400;
  font-size:8.6cqw;line-height:1.04;letter-spacing:.005em;text-transform:uppercase}
.xp-badge{position:absolute;top:3.6cqw;right:3.6cqw;z-index:3;font-size:2.9cqw;font-weight:600;letter-spacing:.02em;
  color:rgba(255,255,255,.92);background:rgba(11,11,14,.55);border:1px solid rgba(255,255,255,.28);border-radius:999px;padding:1cqw 2.4cqw}
`;

function Headline({ parts, color }) {
  return (
    <h3 className="xp-h">
      {parts.map((p, i) => (typeof p === "string" ? <span key={i}>{p}</span> : <span key={i} style={{ color }}>{p.o}</span>))}
    </h3>
  );
}

// ---------- placeholder illustrations (shown until the photo files exist; a photo covers them) ----------
function CardsArt() {
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(70% 60% at 55% 45%, #4B2A86 0%, #1E1338 55%, #0B0B0E 100%)" }}>
      <div style={{ position: "absolute", inset: "-20%", background: "conic-gradient(from 200deg at 55% 55%, transparent 0deg, rgba(255,190,80,.18) 12deg, transparent 26deg, rgba(160,120,255,.16) 48deg, transparent 64deg, rgba(255,140,60,.14) 90deg, transparent 110deg)" }} />
      <div style={{ position: "absolute", left: "26%", top: "16%", width: "30%", aspectRatio: "63/88", borderRadius: "2.2cqw", transform: "rotate(-14deg)",
        background: "linear-gradient(160deg,#2A2050,#151029)", border: "0.6cqw solid #3B3070", boxShadow: "0 3cqw 6cqw rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: "40%", top: "10%", width: "33%", aspectRatio: "63/88", borderRadius: "2.2cqw", transform: "rotate(9deg)",
        background: "linear-gradient(135deg,#FFD66B 0%,#FF8A3D 22%,#E54BFF 44%,#4BD6FF 66%,#B6FF6B 86%,#FFD66B 100%)",
        padding: "1.4cqw", boxSizing: "border-box", boxShadow: "0 0 6cqw rgba(255,170,70,.55), 0 3cqw 6cqw rgba(0,0,0,.55)" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: "1.4cqw", background: "radial-gradient(60% 45% at 50% 38%, #FFB347 0%, #FF5E1A 45%, #7A1D0A 100%)", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "12%", right: "12%", bottom: "10%", height: "18%", borderRadius: "1cqw", background: "rgba(255,255,255,.85)" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, transparent 30%, rgba(255,255,255,.55) 45%, transparent 60%)" }} />
        </div>
      </div>
      {[[18, 22, 1.6], [80, 18, 1.2], [74, 62, 1.8], [30, 66, 1], [88, 40, 1]].map(([x, y, s], i) => (
        <span key={i} style={{ position: "absolute", left: x + "%", top: y + "%", width: s + "cqw", height: s + "cqw", borderRadius: 999, background: "#FFE2A8", boxShadow: "0 0 2.5cqw 1cqw rgba(255,200,120,.6)" }} />
      ))}
    </div>
  );
}

function CasinoArt() {
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(80% 70% at 50% 40%, #0F5A3A 0%, #073020 50%, #0B0B0E 100%)" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(40% 30% at 20% 10%, rgba(255,60,90,.35), transparent 70%), radial-gradient(40% 30% at 85% 15%, rgba(80,160,255,.3), transparent 70%)" }} />
      {[[8, 66, 9, -20], [78, 64, 11, 15], [64, 8, 7, 30], [4, 14, 6, -10]].map(([x, y, s, r], i) => (
        <span key={i} style={{ position: "absolute", left: x + "%", top: y + "%", width: s + "cqw", height: s + "cqw", borderRadius: 999, transform: `rotate(${r}deg)`,
          background: "radial-gradient(circle at 35% 30%, #FFF1B0, #F2B530 45%, #A86E0C 100%)", boxShadow: "0 1cqw 3cqw rgba(0,0,0,.5)" }} />
      ))}
    </div>
  );
}

function OddsArt() {
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(80% 70% at 60% 35%, #12305E 0%, #0A1A36 50%, #0B0B0E 100%)" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(30% 22% at 15% 0%, rgba(255,255,255,.35), transparent 70%), radial-gradient(30% 22% at 85% 0%, rgba(255,255,255,.3), transparent 70%)" }} />
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" style={{ position: "absolute", left: "8%", right: "8%", top: "20%", width: "84%", height: "52%" }}>
        {[10, 25, 40, 55].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="rgba(255,255,255,.08)" strokeWidth=".4" />)}
        <path d="M0 48 L10 46 L18 49 L26 44 L34 45 L42 41 L50 43 L58 36 L66 30 L72 31 L80 20 L88 14 L100 6" fill="none" stroke="#3DDC84" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M0 12 L10 14 L18 11 L26 16 L34 15 L42 19 L50 17 L58 24 L66 30 L72 29 L80 40 L88 46 L100 54" fill="none" stroke="#FF4D5E" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="100" cy="6" r="2.2" fill="#3DDC84" />
        <circle cx="100" cy="54" r="2.2" fill="#FF4D5E" />
      </svg>
    </div>
  );
}

const ART = { packburst: CardsArt, vaultspin: CasinoArt, oddline: OddsArt };

export default function ExamplePost({ id, style }) {
  const post = EXAMPLE_POSTS.find((p) => p.id === id) || EXAMPLE_POSTS[0];
  const Art = ART[post.id];
  return (
    <div className="xp" role="img" aria-label={post.alt} style={style}>
      <style>{CSS}</style>
      {Art && <div className="xp-art"><Art /></div>}
      {/* Background photo: covers the illustration once the file exists (a missing file shows nothing) */}
      <div className="xp-photo" style={{ backgroundImage: `url("${post.photo}")` }} />
      <div className="xp-shade" />
      <span className="xp-badge">Example</span>
      <div className="xp-text">
        <span className="xp-viral">VIRAL</span>
        <Headline parts={post.headline} color={post.highlight || ORANGE} />
      </div>
    </div>
  );
}
