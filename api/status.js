// Master Dashboard status API — pings every tool in the fleet and returns live status
const TOOLS = [
  { id: "agent-dashboard", name: "Agent Dashboard", url: "https://agent-dashboard-teal-psi.vercel.app", group: "fleet", desc: "6-agent fleet status w/ 4-tier failover" },
  { id: "skill-landing", name: "Skill Landing Page", url: "https://openclaw-agent-dashboard-failover.vercel.app", group: "fleet", desc: "Agent Dashboard Failover skill funnel" },
  { id: "agent-ctl", name: "Agent Control API", url: "https://agent-dashboard-teal-psi.vercel.app/api/status", group: "fleet", desc: "Live fleet status (6 agents, 4-tier failover)" },
  { id: "fleet-watch", name: "Fleet Watch", url: "https://fleet-watch-sigma.vercel.app", group: "fleet", desc: "Host-wide gateway/port monitor across all agents" },
  { id: "zarmi", name: "ZarMi Bra Boutique", url: "https://zarmibraboutique.vercel.app", group: "sites", desc: "Client storefront (espresso/mauve/ivory/gold)" },
  { id: "everlasting", name: "Everlasting Memories", url: "https://myeverlastingmemories.com", group: "sites", desc: "Client event business + 35 build tools" },
  { id: "futureready", name: "Future Ready US", url: "https://www.futurereadyus.com", group: "sites", desc: "Client site (IndexNow + GSC fixed)" },
  { id: "sga", name: "SGA Advisers", url: "https://sgadvisers.vercel.app", group: "sites", desc: "Advisory firm site w/ team bios" },
  { id: "pssbl", name: "PSSBL Ventures", url: "https://www.pssblventuresllc.com", group: "sites", desc: "PSSBL Ventures LLC site" },
  { id: "yestomidigital", name: "Yes To Mi Digital", url: "https://yestomidigital.com", group: "sites", desc: "Client site (AEO/SEO/GEO optimized)" },
  { id: "weston-performing-arts", name: "Weston Performing Arts Booster Club", url: "https://westonperformingarts.org", group: "sites", desc: "Weston, CT K-12 music & theatre booster club" },
  { id: "stillform-studio", name: "STILLFORM Studio", url: "https://stillform-studio-rho.vercel.app", group: "sites", desc: "Portrait-first photography studio site (demo brand — real photos/email pending)" },
  { id: "jonneavestudio", name: "Jon Neave Studio", url: "https://jonneavestudio.vercel.app", group: "sites", desc: "Photographer portfolio — portraits & headshots (@jonneavephotography)" },
  { id: "engage360", name: "Engage360", url: "https://engage360-mu.vercel.app", group: "sites", desc: "Sports, entertainment & health marketing agency (Phase 1 site)" },
  { id: "breakout", name: "Breakout AI", url: "https://breakout-ai-one.vercel.app", group: "affiliate", desc: "Affiliate campaign (JVZoo $1,997 FE)" },
  { id: "kdp", name: "KDP Occupied Series", url: "https://kdp-occupied-series.vercel.app", group: "products", desc: "7-book Kindle series dashboard" },
  { id: "audiobooks", name: "Occupied Audiobooks", url: "https://occupied-series-audiobooks.vercel.app", group: "products", desc: "ACX audiobook download page" },
  { id: "finreset", name: "Financial Reset Calculator", url: "https://structuredman-financial-reset.vercel.app", group: "products", desc: "StructuredMan post-divorce money reality check + 90-day plan" },
  { id: "marketing-integration", name: "Marketing Integration LLC", url: "https://marketingintegrationllc.com", group: "sites", desc: "Client site (AEO/SEO/GEO optimized)" },
  { id: "moneymaker-leads", name: "Money Maker Lead Engine", url: "https://moneymaker-leads.vercel.app", group: "products", desc: "Automated marketing-plan engine: research a site, author a plan, render a scored PDF report." },
  { id: "mairket", name: "Mairket Agency", url: "https://mairket-glow.vercel.app/", group: "sites", desc: "Frosted-glass agency site concept (SEO/AEO/GEO landing page)" },
  { id: "trackmint", name: "TrackMint™", url: "https://trackmint-glow.vercel.app", group: "products", desc: "The AI Music Money System™ — turn AI-generated music into real income (8-part system)" },
  { id: "glasslayer", name: "GlassLayer", url: "https://glasslayer.vercel.app", group: "products", desc: "The Glass Skin Protocol — decode PDRN, fix your layering, build real glass skin" },
  { id: "amber-derm", name: "Amber Dermatology", url: "https://amber-dermatology.vercel.app", group: "sites", desc: "Client dermatology site — 32 pages (24 procedures), MedicalProcedure + reviewedBy schema" },
  { id: "aurus-hair-salon", name: "Aurus Hair Salon", url: "https://aurus-hair-salon.vercel.app", group: "sites", desc: "Client hair salon — Fairfield, CT. Cutting/color/balayage/styling, 4 pages, HairSalon + FAQPage schema, OG card, sitemap." },
  { id: "georise", name: "GeoRise™ — The AI Search Visibility System", url: "https://georise.vercel.app", group: "products", desc: "Get cited by ChatGPT, Perplexity & AI Overviews — the 8-part AEO system" },
  { id: "jevline", name: "Jevline™ — The Typed Decision Playbook", url: "https://jevline.vercel.app", group: "products", desc: "The 8-part discipline for shipping TypeSafe Jev typed decisions you can calibrate, gate, and trust" },
  { id: "safegrid", name: "Safegrid™", url: "https://safegrid-glow.vercel.app", group: "products", desc: "The Agent Guardrail System — run autonomous AI agents without getting burned" },
  { id: "spymark", name: "SpyMark Defense™", url: "https://spymark.vercel.app", group: "products", desc: "Detect, strip & seal invisible AI tracking marks — then charge a trust premium." },
  { id: "humanmark", name: "HumanMark™", url: "https://humanmark-glow.vercel.app", group: "products", desc: "The Human-Made Proof System — prove your work is human-made and charge a premium" },
  { id: "agentleash", name: "AgentLeash™", url: "https://agentleash.vercel.app", group: "products", desc: "AI agent containment system: Permission Charter, Kill Switch, Run Log, Incident Scripts" },
  { id: "localloop", name: "LocalLoop", url: "https://localloop-glow.vercel.app", group: "products", desc: "Private AI you own — run a local model on your machine and cut the subscription meter" },
  { id: "agentdeck", name: "AgentDeck™", url: "https://agentdeck-glow.vercel.app", group: "products", desc: "Deploy your own 24/7 AI agent in one weekend (8-part digital system)" },
  { id: "facelessforge", name: "FacelessForge™", url: "https://facelessforge-glow.vercel.app", group: "products", desc: "Launch a faceless AI content channel (Find·Forge·Flood)" },
  { id: "proofmark", name: "ProofMark™", url: "https://proofmark-glow.vercel.app", group: "products", desc: "The Human Edit System — 8-part system that takes AI-assisted writing and makes it unmistakably yours." },
  { id: "reelcraft", name: "ReelCraft™", url: "https://reelcraft-glow.vercel.app", group: "products", desc: "The Faceless Video Profit System — 8-part system to build a faceless AI-video channel that gets watched and paid" },
  { id: "cardvault", name: "CardVault™", url: "https://cardvault-glow.vercel.app", group: "products", desc: "The Card Flipper's Profit System — price, buy, grade & sell cards profitably" },
  { id: "scrollbreak", name: "ScrollBreak™", url: "https://scrollbreak-glow.vercel.app", group: "products", desc: "The 21-day system that breaks the scroll loop" },
  { id: "glazecode", name: "GlazeCode", url: "https://glazecode.vercel.app", group: "products", desc: "The Viral Nail Design System — 25 decoded trends, DESIGN/APPLY/MONETIZE method" },
  { id: "quakeready", name: "QuakeReady™ — 90-Second Earthquake Survival System", url: "https://quakeready-glow.vercel.app", group: "products", desc: "8-PDF earthquake preparedness system — the 4-Phase Quake Protocol (Before→During→After→Recover)" },
  { id: "biteproof", name: "BiteProof", url: "https://biteproof.vercel.app", group: "products", desc: "Mosquito-Proof Home System — 8-PDF 4-Ring Defense for the record 2026 West Nile season" },
  { id: "secondbloom", name: "SecondBloom", url: "https://secondbloom-glow.vercel.app", group: "products", desc: "The Second Bloom Method — 8-tool perimenopause ('second puberty') system, 9" },
  { id: "fallform", name: "FallForm", url: "https://fallform.vercel.app", group: "products", desc: "The 14-Day September Reset System — F.A.L.L. Method for home, routines, food, money & Q4" },
  { id: "gutmap", name: "GutMap — FODMAP Freedom Protocol", url: "https://gutmap.vercel.app", group: "products", desc: "FODMAP/IBS gut protocol (9) — landing + order admin + gated downloads" },
  { id: "voiceshield", name: "VoiceShield Protocol", url: "https://voiceshield-protocol.vercel.app", group: "products", desc: "AI voice-clone scam defense ($27) — landing + gated downloads + admin" },
  { id: "dermcode", name: "DermCode — PDRN Glow Protocol", url: "https://dermcode.vercel.app", group: "products", desc: "PDRN skincare ($19) — landing + order admin + gated downloads" },
  { id: "habitbloom", name: "HabitBloom", url: "https://habitbloom.vercel.app", group: "products", desc: "Habit-building system ($27) — landing + payments + thank-you" },
  { id: "dopamine-reset", name: "Dopamine Reset", url: "https://dopamine-reset-theta.vercel.app", group: "products", desc: "Dopamine detox program ($27) — landing + payments + thank-you" },
  { id: "seo-launchpad", name: "SEO Launchpad", url: "https://seo-launchpad-eta.vercel.app", group: "tools", desc: "Audit · Optimize · Deploy console (permanent Vercel URL via tunnel proxy)" },
  { id: "trade-tracker", name: "Trade Tracker", url: "https://trade-tracker-hq.vercel.app", group: "tools", desc: "Stocks & options portfolio tracker — live prices, charts (RSI/MACD/Coval), P&L & momentum" },
  { id: "empire-stack", name: "Empire Stack", url: "https://empire-stack.vercel.app", group: "tools", desc: "One URL, every tool — the complete local lead-gen machine hub" },
  { id: "empire-hq", name: "Empire HQ", url: "https://empire-hq-beta.vercel.app", group: "tools", desc: "Morning briefing — run-rate, cash, streak, daily move from LeadFlow + Commission Ledger CSVs" },
  { id: "build-index", name: "Master Build Index", url: "https://master-build-index.vercel.app", group: "tools", desc: "Every Vercel project, auto-synced and grouped, with live status checks" },
  { id: "ugc-collector", name: "UGC Collector", url: "https://ugc-collector.vercel.app", group: "tools", desc: "Guided testimonial collection — consent-logged submissions + approval dashboard" },
  { id: "affiliate-launch-radar", name: "Affiliate Launch Radar", url: "https://affiliate-launch-radar.vercel.app", group: "affiliate", desc: "Next 14 days of affiliate launches (Muncheye) — commission math, Claw-wave & whale alerts" },
  { id: "packs-planner", name: "Weekly Planner Template Pack", url: "https://packs-deploy.vercel.app/planner/", group: "products", desc: "Ready-to-sell PDF + editable HTML weekly planner — $6 Stripe checkout, zero COGS" },
  { id: "packs-logos", name: "Niche Logo / Brand Template Pack", url: "https://packs-deploy.vercel.app/logos/", group: "products", desc: "8 SVG logo templates (coffee, fitness, bakery, tech, beauty, real estate, lawn, pets) — $12 Stripe checkout" },
  { id: "ipo-waiting-room", name: "The Waiting Room — IPO Desk", url: "https://ipo-waiting-room.vercel.app", group: "tools", desc: "Every S-1 on file with no pricing date — the IPO queue as a deli counter (471 waiting, median 398 days)" },
  { id: "upd-trigger-clock", name: "UPD Trigger Clock", url: "https://upd-trigger-clock.vercel.app/", group: "tools", desc: "UPD trigger-window countdown" },
  { id: "profitclaw", name: "ProfitClaw Command Center", url: "https://profitclaw-dashboard.vercel.app", group: "products", desc: "Amazon FBA capital allocation & review queue (demo data)" },
];

async function probe(url, timeoutMs = 10000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  const started = Date.now();
  try {
    const res = await fetch(url, { signal: ctrl.signal, redirect: "follow" });
    clearTimeout(t);
    // Only 2xx counts as UP. A 404/401/403/5xx means the link is broken for real visitors,
    // so it must report DOWN (previously any status < 500 was counted as ok).
    return { ok: res.ok, code: res.status, ms: Date.now() - started };
  } catch (e) {
    clearTimeout(t);
    return { ok: false, code: 0, ms: Date.now() - started, err: e.name === "AbortError" ? "timeout" : "unreachable" };
  }
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "no-store");
  try {
    const results = await Promise.all(TOOLS.map(async (t) => {
      const p = await probe(t.url);
      return { id: t.id, name: t.name, url: t.url, group: t.group, desc: t.desc, ...p };
    }));
    const up = results.filter(r => r.ok).length;
    res.status(200).json({ ts: new Date().toISOString(), up, total: results.length, tools: results });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
