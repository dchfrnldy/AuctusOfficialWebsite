import divAccount from "../assets/team/div-account.jpg";
import divCreative from "../assets/team/div-creative.jpg";
import divDigitalops from "../assets/team/div-digitalops.jpg";
import divC2c from "../assets/team/div-c2c.jpg";
import divLiveops from "../assets/team/div-liveops.jpg";
import divStoreops from "../assets/team/div-storeops.jpg";
import divHrga from "../assets/team/div-hrga.jpg";
import divFinance from "../assets/team/div-finance.jpg";
import divLivehost from "../assets/team/div-livehost.jpg";
import divInterns from "../assets/team/div-interns.jpg";
import teamAldila from "../assets/team/aldila.jpg";
import teamFirman from "../assets/team/firman.jpg";
import teamJohan from "../assets/team/johan.jpg";
import teamLukas from "../assets/team/lukas.jpg";
import teamDicha from "../assets/team/dicha.jpg";
import archiveMkskin from "../assets/archive-mkskin.jpg";
import archiveBotanical from "../assets/archive-botanical.jpg";
import archiveLezza from "../assets/archive-lezza.jpg";
import archiveBeiersdorf from "../assets/archive-beiersdorf.jpg";
import archiveSignify from "../assets/archive-signify.jpg";
import archiveLiveVixal from "../assets/archive-live-vival.jpg";
import archiveLiveRinso from "../assets/archive-live-rinso.jpg";
import archiveLiveTaro from "../assets/archive-live-taro.jpg";
import archiveLiveMscosmetic from "../assets/archive-live-mscosmetic.jpg";
import engMedia from "../assets/eng-media.jpg";
import engSocial from "../assets/eng-social.jpg";
import engStore from "../assets/eng-store.jpg";
import engC2c from "../assets/eng-c2c.jpg";
import photoWall from "../assets/photo-wall.jpg";
import photoShadow from "../assets/photo-shadow.jpg";
import photoEye from "../assets/photo-eye.jpg";
import photoStudio from "../assets/photo-studio.jpg";
import photoA from "../assets/photo-a.jpg";
import photoB from "../assets/photo-b.jpg";
import photoC from "../assets/photo-c.jpg";
import photoD from "../assets/photo-d.jpg";
import photoE from "../assets/photo-e.jpg";
import mascotStand from "../assets/mascot-stand.png";
import mascotOpen from "../assets/mascot-open.png";
import mascotWave from "../assets/mascot-wave.png";
import mascotThink from "../assets/mascot-think.png";
import illoLobbyWide from "../assets/illo-lobby-wide.png";
import illoLobby from "../assets/illo-lobby.png";

export const img = {
  engMedia, engSocial, engStore, engC2c, photoWall, photoShadow, photoEye, photoStudio,
  photoA, photoB, photoC, photoD, photoE, mascotStand, mascotOpen, mascotWave, mascotThink,
  illoLobbyWide, illoLobby,
};

export type EngineKey = "media" | "social" | "store" | "c2c";

export const engines: {
  key: EngineKey; n: string; name: string; alias: string; line: string; role: string; body: string;
  channelsIntro: string; channels: string[]; capsIntro: string; caps: string[];
  photo: string; bg: string; fg: string; soft: string;
}[] = [
  {
    key: "media", n: "01", name: "Democratized Media", alias: "Democratized Media",
    line: "Turns attention into demand.", role: "The Attention-to-Demand Engine",
    body: "Managed live, at scale. We turn attention into demand with creators and content people stop for.",
    channelsIntro: "Managed live, at scale:",
    channels: ["KOL / KOC / Affiliate / Clippers", "UGC Production", "Micro / Nano Creators", "Creator Community"],
    capsIntro: "What we handle",
    caps: ["Sample Distribution & Management", "Creative Campaign Strategy", "Community Management"],
    photo: engMedia, bg: "bg-[#FF4C00]", fg: "text-[#000509]", soft: "border-[#000509]/25",
  },
  {
    key: "social", n: "02", name: "Social Commerce", alias: "Social Commerce",
    line: "Turns demand into transactions.", role: "The Demand-to-Transaction Engine",
    body: "We turn content, creators and real-time interaction into purchase, on the platforms where people already shop.",
    channelsIntro: "Turn content, creators and real-time interaction into purchase:",
    channels: ["TikTok Live Streaming", "TikTok Short Video", "Commerce Video (Keranjang Kuning)", "TikTok Shop", "MCN", "Affiliate Management & Integration"],
    capsIntro: "What we handle",
    caps: ["Social Commerce Strategy", "Ads Performance Management", "Live / Host Management", "Talent Management"],
    photo: engSocial, bg: "bg-[#000509]", fg: "text-[#F7F7F7]", soft: "border-[#F7F7F7]/25",
  },
  {
    key: "store", n: "03", name: "Official Store", alias: "Official Store",
    line: "The transaction infrastructure.", role: "The Transaction Infrastructure",
    body: "We own and optimize the brand's digital storefront, so every visit has a clear way to checkout.",
    channelsIntro: "Own and optimize the brand's digital storefront across:",
    channels: ["Shopee", "TikTok Shop", "Tokopedia", "Brand.com", "Quick Commerce"],
    capsIntro: "What we handle",
    caps: ["Store Management", "Marketplace Operations", "Catalog & Merchandising", "Promotion & Pricing", "Fulfillment Integration"],
    photo: engStore, bg: "bg-[#FF4C00]", fg: "text-[#000509]", soft: "border-[#000509]/25",
  },
  {
    key: "c2c", n: "04", name: "Customer-to-Consumer (C2C)", alias: "C2C Business",
    line: "Multiplies reach for digital commerce.", role: "The Physical-to-Digital Commerce Engine",
    body: "We connect offline stores and physical distribution with digital demand, and multiply reach for digital commerce.",
    channelsIntro: "Connect offline stores and physical distribution with digital demand:",
    channels: ["C2C Store Acquisition", "C2C Store Onboarding", "C2C E-Commerce Management"],
    capsIntro: "What we handle",
    caps: ["Marketplace Activation", "Social Commerce Activation", "Store-level Content & Promotion", "Fulfillment", "Store-Performance Management", "Offline-to-Online GMV"],
    photo: engC2c, bg: "bg-[#000509]", fg: "text-[#F7F7F7]", soft: "border-[#F7F7F7]/25",
  },
];

/* Real case studies from the Auctus archive deck */
export const cases: {
  slug: string; brand: string; sector: string; year: string; engines: EngineKey[];
  headline: string; metrics: { v: string; l: string }[]; more: { v: string; l: string }[]; story: string[]; photo: string; pos: string;
}[] = [
  { slug: "mk-skin", brand: "MK SKIN", sector: "Beauty & Personal Care", year: "2026", engines: ["media", "social", "store"], headline: "A new brand out of the shadow of a familiar name, and onto steady, sustained growth.", metrics: [{"v": "+101%", "l": "Avg. GMV uplift"}, {"v": "+57%", "l": "Store visitors"}, {"v": "+27%", "l": "Conversion rate"}], more: [{"v": "+25%", "l": "ROAS uplift"}], story: ["Launched by Urban Beauty in November 2025, MK SKIN struggled to build awareness in the shadow of its already viral predecessor, MS COSMETIC, leaving its founder reliant on agents to bring the new brand to market.", "MK SKIN was new, but its founder was already a familiar face. Together with the brand team, Auctus leveraged Maharani Kemala's recognition to accelerate brand discovery, using founder-led visuals and strategic keywords as algorithm signals, while optimizing product pages and live shopping to build organic traction.", "GMV Max, CPAS and Meta Ads then amplified conversion and sales. In 2026 MK SKIN has achieved steady, sustained growth. All uplifts are averages compared with September 2025."], pos: "object-center", photo: archiveMkskin },
  { slug: "botanical-essentials", brand: "Botanical Essentials", sector: "Beauty & Personal Care", year: "", engines: ["social", "store"], headline: "From struggling to connect, to growing through connection.", metrics: [{"v": "+192%", "l": "Avg. MoM GMV uplift"}, {"v": "+43%", "l": "Avg. MoM AOV uplift"}, {"v": "+76%", "l": "CO rate uplift"}], more: [{"v": "+30%", "l": "Avg. MoM GMV/hour uplift"}, {"v": "+62%", "l": "MoM engagement rate uplift"}, {"v": "+18%", "l": "Avg. MoM viewers uplift"}], story: ["Botanical struggled with low traffic, conversion and engagement across Shopee and TikTok. Auctus helped the brand understand its business and customers, building a stronger foundation for sustainable growth.", "By listening to the people behind the numbers, we reshaped the shopping journey around what mattered to them. Auctus turned audience insights into personal livestream conversations, helping shoppers find products that fit their needs and personalities.", "Together with the brand team, we aligned assortment, product pages, bundles and promotions to create a seamless journey from discovery to purchase. The strategy strengthened awareness, consideration and conversion, driving growth in sales volume, AOV and SKU performance.", "We never let market challenges limit our creativity. Every livestream is an opportunity to innovate through fresh themes, new concepts and engaging experiences, including an on-site live news reporting concept that delivered +4.5x GMV/hour over the average session."], pos: "object-center", photo: archiveBotanical },
  { slug: "lezza", brand: "Lezza", sector: "Frozen Food", year: "2026", engines: ["media", "social", "store"], headline: "How Lezza became TikTok's #1 fastest-growing frozen food brand, and the Auctus playbook behind it.", metrics: [{"v": "Rp882M", "l": "Revenue, up from Rp2.5M"}, {"v": "1 to 16", "l": "Warehouse points"}, {"v": "+72M", "l": "ATL impressions"}], more: [{"v": "3x", "l": "Revenue after scaling to 16 warehouses (Jul to Sep)"}, {"v": "+5.4M", "l": "Engagements"}, {"v": "Rp23", "l": "Cost per view"}, {"v": "5 jt", "l": "Views in September, up from about 1.5 jt in July"}], story: ["Awareness: an ATL activation highlighted by national media publishers delivered +72M impressions, +5.4M engagements and a Rp23 CPV.", "Consideration: in just 7 months, 30-day product views grew from 51 to 4,992,784, product clicks from 548 to 183,559, transactions from 27 to 11,030 and items sold from 95 to 19,062.", "Conversion: more points, more buyers. Demand was already there, we just made it reachable. Scaling from 1 to 16 warehouses tripled revenue between July and September, by optimizing revenue channels and maximizing warehouse points."], pos: "object-center", photo: archiveLezza },
  { slug: "beiersdorf", brand: "Beiersdorf", sector: "Personal Care (Nivea, Hansaplast)", year: "2025-2026", engines: ["c2c"], headline: "Turning a fragmented seller network into incremental revenue.", metrics: [{"v": "+148%", "l": "Year-on-year growth"}, {"v": "136+", "l": "Stores acquired"}, {"v": "34", "l": "Active stores (L3M)"}], more: [{"v": "+13", "l": "New stores"}, {"v": "5", "l": "Cities covered"}, {"v": "3", "l": "Supporting warehouses"}, {"v": "4.5K", "l": "Digital assets produced"}], story: ["Beiersdorf's seller network was fragmented. By combining the right stores, SKU strategy, activation and performance management, we turned it into a scalable, measurable revenue channel.", "Our C2C engine runs on five levers: store acquisition, fulfillment readiness, area expansion, SKU and NPD push, and social commerce activation, all driving incremental in-market sales.", "A structured C2C ecosystem matters: in the Hansaplast program, IMS growth moved from 34.48% to 67.51%, with available channels growing from 3 to 7."], pos: "object-center", photo: archiveBeiersdorf },
  { slug: "signify", brand: "Signify", sector: "Lighting", year: "2025-2026", engines: ["c2c"], headline: "Scaling C2C into a 400-channel growth engine.", metrics: [{"v": "452", "l": "Channels acquired"}, {"v": "65", "l": "Channel activations"}, {"v": "4,608", "l": "PDPs produced"}], more: [{"v": "24", "l": "New SKU listings"}, {"v": "72", "l": "Entities visited per month"}], story: ["Signify's C2C program grew from foundation building in Q1, to ads activation of acceleration-ready channels in Q2, to ads activation across all available channels in Q3.", "We standardised acquisition into a structured cycle: map, visit, pitch, first order, activation. On average it takes 3 days from agreement to first order and 2 weeks from visit to NDA.", "Each area team works from a store distribution map that ranks outlets by sales potential, and a hybrid team combining sales execution with program advisory turns conversations with store owners into commitments."], pos: "object-center", photo: archiveSignify },
  { slug: "vixal", brand: "Vixal", sector: "Home Care", year: "", engines: ["social"], headline: "Turning storytelling into sales performance on live.", metrics: [{"v": "19K", "l": "Peak viewers"}, {"v": "1m 5s", "l": "Avg. watch time"}, {"v": "15%", "l": "Engagement rate"}], more: [{"v": "2.7%", "l": "Click-to-rate"}, {"v": "2%", "l": "Checkout rate"}], story: ["Our Vixal live reached up to 19K viewers with an average watch duration of 1m 5s, 2x longer than the category average: proof that narrative-led storytelling amplifies conversion."], pos: "object-center", photo: archiveLiveVixal },
  { slug: "rinso", brand: "Rinso", sector: "Home Care", year: "", engines: ["social"], headline: "Narrative-led live that keeps viewers watching.", metrics: [{"v": "20K", "l": "Peak viewers"}, {"v": "1m 20s", "l": "Avg. watch time"}, {"v": "20%", "l": "Engagement rate"}], more: [{"v": "5%", "l": "Click-to-rate"}, {"v": "2%", "l": "Checkout rate"}], story: ["Our Rinso live on Unilever Home Care reached up to 20K viewers with an average watch duration of 1m 20s, 2x longer than the category average."], pos: "object-center", photo: archiveLiveRinso },
  { slug: "taro", brand: "Taro", sector: "Snacks", year: "", engines: ["social"], headline: "Fresh live concepts that make every session more than a selling moment.", metrics: [{"v": "29K", "l": "Peak viewers"}, {"v": "4m 51s", "l": "Avg. watch time"}, {"v": "8.5%", "l": "Engagement rate"}], more: [{"v": "2.3%", "l": "Click-to-rate"}, {"v": "0.1%", "l": "Checkout rate"}], story: ["Our Taro live reached up to 29K viewers with an average watch duration of 4m 51s."], pos: "object-center", photo: archiveLiveTaro },
  { slug: "ms-cosmetic", brand: "MS Cosmetic", sector: "Beauty & Personal Care", year: "", engines: ["social"], headline: "Live streaming that turns attention into sales performance.", metrics: [{"v": "10K", "l": "Peak viewers"}, {"v": "41s", "l": "Avg. watch time"}, {"v": "2.2%", "l": "Engagement rate"}], more: [{"v": "3%", "l": "Click-to-rate"}, {"v": "2%", "l": "Checkout rate"}], story: ["Our MS Cosmetic live reached up to 10K viewers with an average watch duration of 41s."], pos: "object-center", photo: archiveLiveMscosmetic },
];

/* DUMMY team: all names and titles are made up */
export const team = [
  { name: "Aldila Septiadi", role: "Co-Founder", photo: teamAldila, lead: true },
  { name: "Firman Subekti", role: "General Manager", photo: teamFirman, lead: true },
  { name: "Johan Ari Wicaksono", role: "Head of HRGA", photo: teamJohan, lead: true },
  { name: "Lukas Cahyadi Gunawan", role: "Creative Director", photo: teamLukas, lead: true },
  { name: "Dicha \"Doch!\" Fernaldi", role: "Creative Director", photo: teamDicha, lead: true },
  { name: "Account", role: "", photo: divAccount },
  { name: "Creative", role: "", photo: divCreative },
  { name: "Performance & Digital Ops", role: "", photo: divDigitalops },
  { name: "C2C", role: "", photo: divC2c },
  { name: "Live Ops", role: "", photo: divLiveops },
  { name: "E-Commerce Store Ops & Data", role: "", photo: divStoreops },
  { name: "HRGA", role: "", photo: divHrga },
  { name: "Finance", role: "", photo: divFinance },
  { name: "Live Host", role: "", photo: divLivehost },
  { name: "Interns", role: "", photo: divInterns },
] as { name: string; role: string; photo: string; lead?: boolean; contain?: boolean }[];

export const values = [
  { t: "We Stay Curious", d: "When something gets in the way, we see it as a reason to push further and try something new. We keep experimenting, keep learning and keep surprising people.", bg: "bg-[#FF4C00] text-[#000509]", pic: mascotThink },
  { t: "We Sweat the Details", d: "Great ideas mean nothing if the execution slips. We back up our boldest moves by checking the small things, owning our work from start to finish, and getting better every round.", bg: "bg-[#FF4C00] text-[#000509]", pic: mascotStand },
  { t: "We Listen First", d: "Behind every number is a person with a need, a habit, a reason to buy. We take the time to understand what's true for them before we create anything.", bg: "bg-[#012E56] text-[#F7F7F7]", pic: mascotOpen },
  { t: "We Grow Together", d: "We work beside our partners as one team. We keep things clear and honest; their wins are our wins, and we figure out the hard parts together.", bg: "bg-[#F7F7F7] text-[#000509] border-2 border-[#000509]", pic: mascotWave },
];

/* DUMMY journal posts: all titles and dates are made up */
export type PostCategory = "Company Updates" | "Insights" | "Playbooks";
export const posts: {
  slug: string; title: string; category: PostCategory; date: string; read: string;
  excerpt: string; photo: string;
}[] = [
  { slug: "why-we-built-auctus", title: "Why We Built a 360 Revenue Partner", category: "Company Updates", date: "12 Jan 2026", read: "4 min",
    excerpt: "Brands do not need another vendor. They need one team that owns the number.", photo: photoWall },
  { slug: "live-selling-indonesia", title: "Live Selling in Indonesia: What Actually Converts", category: "Insights", date: "28 Dec 2025", read: "6 min",
    excerpt: "Hosts, timing and offers: the patterns we see across hundreds of live sessions.", photo: photoStudio },
  { slug: "marketplace-store-checklist", title: "The Official Store Checklist for Marketplaces", category: "Playbooks", date: "15 Dec 2025", read: "5 min",
    excerpt: "Catalog, content, pricing and service: the basics that lift every store rating.", photo: photoA },
  { slug: "creator-briefs-that-work", title: "Creator Briefs That Creators Actually Follow", category: "Playbooks", date: "02 Dec 2025", read: "5 min",
    excerpt: "A short brief beats a long one. Here is the template we use with our creators.", photo: photoC },
  { slug: "new-jakarta-office", title: "We Moved: Say Hello to Our New Jakarta Office", category: "Company Updates", date: "18 Nov 2025", read: "2 min",
    excerpt: "More room for the team, the studio and the occasional client lunch.", photo: photoE },
  { slug: "offline-to-online", title: "Taking Neighborhood Stores Online", category: "Insights", date: "05 Nov 2025", read: "7 min",
    excerpt: "What we learned onboarding 120 offline shops to the digital shelf.", photo: photoB },
];

/* DUMMY article bodies, keyed by post slug */
export const postBodies: Record<string, string[]> = {
  "why-we-built-auctus": ["Most brands we met were juggling agencies, marketplaces and creators, each reporting a different number. Nobody owned the revenue.", "Auctus was built to change that: one partner across attention, demand, checkout and reach, accountable for growth rather than activity.", "This is the first of a series on how we work, what we have learned and where we are heading next."],
  "live-selling-indonesia": ["Live selling works when the host, the offer and the timing line up. Miss one and viewers scroll on.", "Across hundreds of sessions we saw the strongest conversion in the first ten minutes, with a clear hero product and a limited-time offer.", "Consistency matters too: a fixed weekly slot builds an audience faster than occasional big events."],
  "marketplace-store-checklist": ["A strong official store starts with a clean catalog: consistent titles, complete attributes and honest photography.", "Next comes pricing and promotions that stay predictable, followed by fast, friendly customer service.", "Run through this checklist monthly. Small fixes compound into better ratings and better visibility."],
  "creator-briefs-that-work": ["Creators know their audience better than we do. A brief should set the goal and the guardrails, not script every word.", "Our template fits on one page: the objective, the one message, must-haves, and examples of what good looks like.", "Shorter briefs get more authentic content and fewer revision rounds."],
  "new-jakarta-office": ["We have moved to a new Jakarta office with more room for the team and a proper content studio.", "It is built for collaboration: open desks, a shooting corner and a space to host clients and creators.", "Come say hello. The coffee is on us."],
  "offline-to-online": ["Neighborhood stores have loyal customers but little online presence. Our job was to bring the shelf to the screen.", "We onboarded shops in batches, standardized their catalogs and trained owners on simple daily routines.", "The lesson: keep the tools simple and the support close, and adoption follows."],
};
