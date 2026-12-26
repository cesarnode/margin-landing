// =====================================================================
//  Private stats pages: getmargin.fun/pages/<slug>
//  Not linked anywhere on the site and not indexed by search engines.
//  Edit the numbers here, then push. Only share the link with serious brands.
//  Never put page buying prices or page owner details in this file.
//  Never add: account status, link in bio clicks, translation views.
// =====================================================================

export const PAGES = {
  cursednews4u: {
    handle: "cursednews4u",
    name: "Cursed News",
    niche: "Viral news and memes",
    // "Perfect for" tags under the header. proven: true = already ran on this page (links to Sponsored posts)
    perfectFor: [
      { label: "Card rips", proven: true },
      { label: "Crypto casinos", proven: true },
      { label: "Mystery boxes" },
      { label: "Gaming & skins" },
    ],
    period: "Nov 14 to Dec 13, 2026", // Instagram insights window for every number below
    followers: 452569,
    views30d: 61579824,
    reached30d: 22273823,
    nonFollowerPct: 75,
    menPct: 77.2,
    englishPct: 78.1,
    // follower growth is intentionally not listed for this page
    activeHours: null,
    age: [
      { label: "13-17", pct: 2.2 },
      { label: "18-24", pct: 28.5 },
      { label: "25-34", pct: 35.4 },
      { label: "35-44", pct: 18.5 },
      { label: "45-54", pct: 9.0 },
      { label: "55-64", pct: 4.0 },
      { label: "65+", pct: 2.5 },
    ],
    countries: [
      { label: "United States", pct: 39.3 },
      { label: "India", pct: 11.3 },
      { label: "United Kingdom", pct: 5.5 },
      { label: "Canada", pct: 3.4 },
      { label: "Australia", pct: 2.5 },
    ],
    // Sponsored posts that ran on this page. Brand names stay off this page on purpose.
    sponsored: [
      { label: "Card rip brand", views: 322000 },
      { label: "Crypto casino", views: 125000 },
      { label: "Crypto casino", views: 101000 },
    ],
  },

  arrested: {
    handle: "arrested",
    name: "Arrested",
    niche: "Crime and viral news",
    perfectFor: [
      { label: "Card rips", proven: true },
      { label: "Crypto casinos", proven: true },
      { label: "Sports cards & collectibles" },
      { label: "Crypto exchanges" },
    ],
    period: "Nov 14 to Dec 13, 2026",
    followers: 534822,
    views30d: 49901782,
    reached30d: 15487735,
    nonFollowerPct: 82,
    menPct: 76.5,
    englishPct: 69.2,
    followerGrowth30d: 141878, // shown as "+142k followers in 30 days"
    activeHours: "12pm to 3pm EST",
    age: [
      { label: "13-17", pct: 1.4 },
      { label: "18-24", pct: 8.7 },
      { label: "25-34", pct: 20.8 },
      { label: "35-44", pct: 28.5 },
      { label: "45-54", pct: 22.5 },
      { label: "55-64", pct: 12.4 },
      { label: "65+", pct: 5.7 },
    ],
    countries: [
      { label: "United States", pct: 43.3 },
      { label: "United Kingdom", pct: 8.3 },
      { label: "Italy", pct: 2.9 },
      { label: "Canada", pct: 2.7 },
      { label: "Brazil", pct: 2.6 },
    ],
    sponsored: [
      { label: "Card rip brand", views: 138000 },
      { label: "Crypto casino", views: 67000 },
      { label: "Crypto casino", views: 42000 },
    ],
  },
};
