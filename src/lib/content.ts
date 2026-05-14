// Centralized placeholder content for the CO+I (unofficial demo) site.
// All numbers, regions, and quotes here are illustrative and not real Microsoft data.

export const SITE = {
  name: "CO+I",
  longName: "Cloud Operations + Innovation",
  tagline: "Powering the world's cloud.",
  description:
    "Cloud Operations + Innovation designs, builds, and runs the global infrastructure behind Microsoft's cloud — at planetary scale, with sustainability at the core.",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/datacenters", label: "Datacenters" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;

export const HOME_STATS = [
  { value: 60, suffix: "+", label: "Azure regions" },
  { value: 300, suffix: "+", label: "Datacenters worldwide" },
  { value: 5, suffix: "GW", label: "Operational capacity" },
  { value: 25, suffix: "k+", label: "CO+I team members" },
] as const;

export const CAPABILITIES = [
  "Hyperscale",
  "Liquid-cooled",
  "AI-ready",
  "Carbon negative",
  "Water positive",
  "Zero waste",
  "Custom silicon",
  "Confidential compute",
  "Sovereign cloud",
  "24/7 reliability",
  "Submarine-cabled",
  "Edge-distributed",
] as const;

export const REGION_NAMES = [
  "East US",
  "West US 3",
  "Central US",
  "Canada Central",
  "Brazil South",
  "Mexico Central",
  "North Europe",
  "West Europe",
  "Sweden Central",
  "Switzerland North",
  "Italy North",
  "UAE North",
  "South Africa North",
  "Israel Central",
  "India Central",
  "Japan East",
  "Korea Central",
  "Southeast Asia",
  "Australia East",
  "New Zealand North",
] as const;

export const REGIONS_BY_AREA = {
  Americas: [
    "East US",
    "East US 2",
    "West US 3",
    "Central US",
    "South Central US",
    "Canada Central",
    "Brazil South",
    "Mexico Central",
    "Chile Central",
  ],
  EMEA: [
    "North Europe",
    "West Europe",
    "UK South",
    "France Central",
    "Germany West Central",
    "Italy North",
    "Sweden Central",
    "Switzerland North",
    "Norway East",
    "Spain Central",
    "Poland Central",
    "UAE North",
    "Qatar Central",
    "Israel Central",
    "South Africa North",
  ],
  APAC: [
    "Japan East",
    "Japan West",
    "Korea Central",
    "Australia East",
    "Australia Southeast",
    "New Zealand North",
    "Southeast Asia",
    "East Asia",
    "India Central",
    "India South",
    "Indonesia Central",
    "Malaysia West",
  ],
} as const;

export const HOME_FEATURES = [
  {
    title: "Build",
    body: "From greenfield site selection to multi-gigawatt campus delivery — engineered to land in months, not years.",
    span: "md:col-span-2 md:row-span-1",
    accent: "from-zinc-700 to-zinc-900",
  },
  {
    title: "Operate",
    body: "Always-on operations across hundreds of datacenters with autonomous monitoring and human expertise on call.",
    span: "md:col-span-1 md:row-span-2",
    accent: "from-zinc-600 to-zinc-900",
  },
  {
    title: "Innovate",
    body: "Custom silicon, immersion cooling, photonic networking — pushing the edge of what cloud infrastructure can do.",
    span: "md:col-span-1 md:row-span-1",
    accent: "from-zinc-800 to-black",
  },
  {
    title: "Sustain",
    body: "Carbon negative, water positive, zero waste — by 2030. Every watt and every drop accounted for.",
    span: "md:col-span-2 md:row-span-1",
    accent: "from-zinc-500 to-zinc-800",
  },
  {
    title: "AI-scale Infrastructure",
    body: "Purpose-built clusters connecting hundreds of thousands of GPUs with non-blocking networks for the largest model training runs on Earth.",
    span: "md:col-span-3 md:row-span-1",
    accent: "from-zinc-700 via-zinc-900 to-black",
  },
] as const;

export const HOME_STORY = [
  {
    eyebrow: "01 — Plan",
    title: "Choose the land. Plan the grid.",
    body: "Site selection blends fiber, energy, water, climate, and community signals into a single investment thesis — guided by decades of operating experience.",
  },
  {
    eyebrow: "02 — Build",
    title: "Pour, install, light up.",
    body: "Modular construction and prefabricated power blocks let us deliver gigawatts of capacity faster than the industry has ever moved.",
  },
  {
    eyebrow: "03 — Operate",
    title: "Run it like clockwork.",
    body: "Closed-loop telemetry, predictive maintenance, and on-site engineers keep workloads healthy across millions of square feet of compute.",
  },
  {
    eyebrow: "04 — Renew",
    title: "Give back more than we take.",
    body: "Renewable PPAs, water replenishment, and circular hardware programs ensure each region nets out positive for the communities around it.",
  },
] as const;

export const HOME_INNOVATIONS = [
  "Closed-loop liquid cooling deployed across new AI clusters",
  "Modular datacenter blocks delivered in record time",
  "Photonic interconnect prototypes in production trials",
  "Heat reuse warming nearby district networks",
  "Water-positive replenishment in 12 new watersheds",
  "On-site solar + battery microgrids in three new regions",
  "Custom security silicon in every server",
  "Sovereign cloud regions opening across Europe",
  "Submarine cable landings expanding Pacific capacity",
  "Bio-based fuels powering backup generators",
  "Construction waste diverted from landfill at 95%+",
  "AI-driven energy management across the global fleet",
] as const;

export const ABOUT_PILLARS = [
  {
    title: "Trust",
    body: "Every layer of the stack is engineered for security, privacy, and resilience — because the world runs on it.",
    icon: "shield",
  },
  {
    title: "Scale",
    body: "We design for the next order of magnitude — gigawatts of compute, millions of customers, hundreds of regions.",
    icon: "scale",
  },
  {
    title: "Sustainability",
    body: "We measure success in carbon avoided, water replenished, and waste eliminated — not just uptime.",
    icon: "leaf",
  },
] as const;

export const ABOUT_TIMELINE = [
  { year: "2008", title: "First hyperscale region", body: "Azure goes live in the first purpose-built Microsoft cloud region." },
  { year: "2014", title: "100% renewable commitment", body: "Microsoft commits to powering every datacenter with renewable energy." },
  { year: "2018", title: "Underwater experiment", body: "Project Natick proves submerged datacenters can run with extreme reliability." },
  { year: "2020", title: "The 2030 promise", body: "Carbon negative, water positive, and zero waste — by 2030." },
  { year: "2022", title: "AI infrastructure era", body: "First clusters purpose-built for frontier AI training come online." },
  { year: "2024", title: "Closed-loop cooling", body: "Liquid cooling rolls out across new AI regions with near-zero water draw." },
  { year: "2026", title: "Sovereign cloud expansion", body: "Sovereign and confidential regions open across Europe and the Middle East." },
] as const;

export const DATACENTER_STATS = [
  { value: 60, suffix: "+", label: "Azure regions live" },
  { value: 180, suffix: "+", label: "Availability zones" },
  { value: 38, suffix: "", label: "Countries with capacity" },
] as const;

export const DATACENTER_LAYERS = [
  {
    eyebrow: "Cooling",
    title: "Closed-loop liquid cooling",
    body: "Direct-to-chip and immersion cooling cut water use to near zero while letting silicon run hotter, denser, and faster than air ever allowed.",
  },
  {
    eyebrow: "Silicon",
    title: "Custom silicon, end to end",
    body: "From security co-processors to AI accelerators and DPUs, we design the chips that make the cloud trustworthy and ridiculously fast.",
  },
  {
    eyebrow: "Network",
    title: "Photonic-class fabric",
    body: "Non-blocking, low-latency interconnects stitch together hundreds of thousands of GPUs as one gigantic, coherent supercomputer.",
  },
  {
    eyebrow: "Security",
    title: "Defense in every layer",
    body: "Confidential computing, hardware roots of trust, and physical defense-in-depth keep the most sensitive workloads sealed from end to end.",
  },
] as const;

export const SUSTAINABILITY_PILLARS = [
  {
    title: "Carbon negative by 2030",
    body: "Every watt sourced from renewables. Every emission accounted for. Net-negative across scopes 1, 2, and 3.",
  },
  {
    title: "Water positive by 2030",
    body: "Replenishing more water than we consume — across every basin where we operate.",
  },
  {
    title: "Zero waste by 2030",
    body: "Hardware, packaging, construction. Designed to return — not to landfill.",
  },
  {
    title: "Protect more land than we use",
    body: "Conserving and restoring ecosystems on the lands and waters around our sites.",
  },
] as const;

export const SUSTAINABILITY_STATS = [
  { value: 100, suffix: "%", label: "Renewables matched" },
  { value: 1.4, suffix: "B L", label: "Water replenished annually", decimals: 1 },
  { value: 90, suffix: "%", label: "Construction waste diverted" },
  { value: 11, suffix: "k+", label: "Hardware components reused" },
] as const;

export const SUSTAINABILITY_INNOVATIONS = [
  { title: "Heat reuse", body: "Excess server heat warming homes, greenhouses, and district networks across northern Europe." },
  { title: "Adiabatic-free cooling", body: "Closed-loop systems eliminate evaporative water draw in new AI regions." },
  { title: "Battery microgrids", body: "On-site batteries soak up renewables and shave grid peaks for our neighbors." },
  { title: "Biofuel backup", body: "Diesel backup generators transitioning to renewable bio-fuels across the fleet." },
  { title: "Circular hardware", body: "Microsoft Circular Centers recover and reuse 90%+ of decommissioned components." },
  { title: "Watershed restoration", body: "12 new watershed projects restoring more freshwater than we operationally use." },
] as const;

export const CAREER_REASONS = [
  { title: "Impact at planetary scale", body: "Your work powers billions of users, every productivity tool, and the AI revolution itself." },
  { title: "Engineer the unbuilt", body: "We build what doesn't exist yet — silicon, cooling, networks, and energy systems the industry will copy in a decade." },
  { title: "Grow with the mission", body: "World-class mentors, cross-discipline teams, and a culture obsessed with learning, not blame." },
] as const;

export const CAREER_TEAMS = [
  { title: "Site Engineering", body: "Design, deliver, and modernize multi-gigawatt campuses around the world.", span: "md:col-span-2" },
  { title: "Hardware", body: "From custom silicon to rack-scale systems — invent the metal that runs the cloud.", span: "md:col-span-1" },
  { title: "Energy", body: "Power purchase agreements, microgrids, and the next generation of clean firm power.", span: "md:col-span-1" },
  { title: "Construction", body: "Modular delivery and supply chains that move at hyperscale speed.", span: "md:col-span-2" },
  { title: "Security", body: "Physical, network, and supply-chain defense for the most critical infrastructure on the planet.", span: "md:col-span-1" },
  { title: "Software & AI Ops", body: "The autonomous control plane that keeps hundreds of regions humming.", span: "md:col-span-2" },
] as const;

export const CAREER_OPENINGS = [
  { role: "Principal Datacenter Site Engineer", location: "Quincy, WA · USA" },
  { role: "Senior Hardware Reliability Engineer", location: "Redmond, WA · USA" },
  { role: "Energy Sourcing Manager — EMEA", location: "Dublin · Ireland" },
  { role: "Liquid Cooling Mechanical Engineer", location: "Phoenix, AZ · USA" },
  { role: "Datacenter Network Architect", location: "Singapore" },
  { role: "Construction Program Manager", location: "São Paulo · Brazil" },
] as const;

export const CONTACT_OFFICES = [
  { city: "Redmond", country: "USA", note: "Global headquarters" },
  { city: "Dublin", country: "Ireland", note: "EMEA operations" },
  { city: "Singapore", country: "Singapore", note: "APAC operations" },
  { city: "São Paulo", country: "Brazil", note: "Americas region build" },
] as const;

export const CONTACT_TOPICS = [
  "General inquiry",
  "Partnership opportunity",
  "Media & press",
  "Sustainability program",
  "Careers question",
  "Site/community concern",
] as const;
