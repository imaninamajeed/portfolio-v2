/**
 * All portfolio content lives here. Components never hard-code copy.
 * Add or edit case studies in CASES; the archive links to them by `caseId`.
 */

/* ---------- Types ---------- */

/** Lucide icon names used in content. Resolved to components in `components/portfolio/icon.tsx`. */
export type IconName =
  | "code-xml"
  | "boxes"
  | "pen-tool"
  | "route"
  | "wrench"
  | "chart-column"
  | "train-front"
  | "train-track"
  | "traffic-cone"
  | "scan-eye"
  | "cctv"
  | "siren"
  | "megaphone"
  | "plane"
  | "cloud-sun"
  | "layout-template"
  | "chart-line"
  | "server"
  | "git-branch"
  | "briefcase"
  | "graduation-cap"
  | "award"
  | "external-link"
  | "github";

export type ProjectStatus = "Prototype" | "Working prototype" | "Completed" | "In progress" | "Concept";

/** Which animated interface sketch to draw when a case has no screenshot. */
export type SketchKind = "map" | "table" | "periods" | "line" | "anpr" | "nitmc" | "roadperfect" | "isobar" | "cmms-rail" | "road-cmms-lite" | "recoads" | "cmms-plus" | "airmaster";

export type CaseId =
  | "kkr-nitmc-dashboard"
  | "cmms-plus"
  | "cmms-rail"
  | "road-cmms-lite"
  | "recoads"
  | "airmaster"
  | "analytics-presentation"
  | "mrt-operations-monitor"
  | "roadperfect"
  | "isobar"
  | "tvas"
  | "arm-vino-anpr-webview";

export interface Metric {
  v: string;
  l: string;
}

export interface CaseLink {
  label: string;
  href: string;
  icon: IconName;
  primary?: boolean;
}

export interface Role {
  icon: IconName;
  title: string;
  /** Optional qualifier shown smaller after the title, e.g. "Software". */
  qualifier?: string;
  line: string;
  skills: string[];
  /** Case studies that show this role in practice. */
  proof: CaseId[];
}

export interface CaseStudy {
  id: CaseId;
  title: string;
  /** Short label for compact links. */
  short: string;
  icon: IconName;
  domain: string;
  year: number;
  status: ProjectStatus;
  /** No card in "Selected projects"; the case still opens from the archive and its link. */
  archiveOnly?: boolean;
  line: string;
  role: string;
  /** Optional screenshot in `public/`. Without it the animated `sketch` is shown. */
  image?: string;
  sketch: SketchKind;
  links?: CaseLink[];
  metrics: Metric[];
  problem: string;
  did: string[];
  result: string;
  stack: string[];
}

export interface ArchiveEntry {
  year: number;
  title: string;
  desc: string;
  domain: string;
  stack: string;
  status: ProjectStatus;
  /** When set, the row opens that case study. */
  caseId?: CaseId;
  /** Live demo for a project without a case study; opens in a new tab. Ignored when `caseId` is set. */
  demo?: string;
}

export interface TimelineEntry {
  icon: IconName;
  date: string;
  current?: boolean;
  title: string;
  org: string;
  desc: string;
}

/** Self-assessed level, 1 (learning) to 5 (expert). */
export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export interface SkillGroup {
  /** Also the radar axis label. */
  title: string;
  icon: IconName;
  skills: { name: string; level: SkillLevel }[];
}

export interface ToolkitGroup {
  icon: IconName;
  title: string;
  items: string[];
}

export interface Stat {
  /** Number to count up to. Omit for a static `display` value. */
  value?: number;
  suffix?: string;
  /** Static text, with an optional superscript, e.g. `1` + `st`. */
  display?: string;
  sup?: string;
  label: string;
}

/* ---------- Site ---------- */

export const SITE = {
  name: "Imanina Majeed",
  title: "Imanina Majeed — Frontend & Product Engineer",
  tagline: "Complex work, made simple.",
  description:
    "Imanina Majeed is a frontend developer and product engineer in Malaysia who designs and builds clear, fast interfaces for complex data and workflows: dashboards, internal tools and product UI.",
  /** Short bio for the hero and footer. */
  bio: "I’m Imanina, a frontend and product engineer in Malaysia. I turn complex data and workflows into clear, fast interfaces that help teams spot problems early and act with confidence.",
  jobTitle: "Frontend & Product Engineer",
  location: "Subang Jaya, Malaysia",
  timeZone: "Asia/Kuala_Lumpur",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://imanina.vercel.app",
  /** Résumé page (web version, prints to PDF). The original PDF is still in `public/resume/`. */
  resume: "/resume",
  email: "imaninamajeed@gmail.com",
  linkedin: "https://linkedin.com/in/imaninamajeed",
  github: "https://github.com/imaninamajeed",
} as const;

export const NAV = [
  { href: "#roles", label: "What I do" },
  { href: "#work", label: "Projects" },
  { href: "#archive", label: "Archive" },
  { href: "#experience", label: "Experience" },
] as const;

/* ---------- Content ---------- */

export const STATUS_COLOR: Record<ProjectStatus, string> = {
  Prototype: "var(--volt)",
  "Working prototype": "var(--volt)",
  Completed: "var(--ice)",
  "In progress": "var(--violet)",
  Concept: "var(--mute)",
};

export const ROLES: Role[] = [
  {
    icon: "code-xml",
    title: "Frontend Developer",
    line: "Fast, typed interfaces built to grow.",
    skills: ["React", "Next.js", "TypeScript", "Tailwind", "shadcn/ui"],
    proof: ["kkr-nitmc-dashboard", "cmms-plus"],
  },
  {
    icon: "boxes",
    title: "Product Engineer",
    qualifier: "Software",
    line: "Shaping what gets built, not only how.",
    skills: ["Product structure", "API integration", "Prototyping", "FastAPI"],
    proof: ["roadperfect", "cmms-plus"],
  },
  {
    icon: "pen-tool",
    title: "UI/UX Developer",
    line: "Dense data, made easy to act on.",
    skills: ["Dashboard UX", "Design systems", "Data viz", "Info design"],
    proof: ["analytics-presentation", "mrt-operations-monitor"],
  },
];

// Featured case studies. Projects without a screenshot get an animated interface sketch.
export const CASES: CaseStudy[] = [
  {
    id: "roadperfect",
    title: "RoadPerfect",
    short: "RoadPerfect",
    icon: "scan-eye",
    domain: "AI road maintenance",
    year: 2026,
    status: "In progress",
    line: "From AI-detected road defect to verified repair, without losing the evidence.",
    role: "Product naming, UX direction, frontend engineering, backend features",
    sketch: "roadperfect",
    links: [
      { label: "Live demo", href: "https://cloud.recogine.com:11443/roadperfect/jalur", icon: "external-link", primary: true },
    ],
    metrics: [
      { v: "3", l: "stages: detect, rank, fix" },
      { v: "7", l: "roles, executive to field inspector" },
      { v: "2", l: "data sources: live & sample" },
    ],
    problem: "Defect location, photos and severity got lost between detection and repair planning.",
    did: [
      "Started as RoadOps, a prototype I named and shaped around detect, prioritise, act",
      "Map, alerts and work orders as views of one queue, with the photo evidence attached",
      "A repair is verified only when a later capture at the same spot comes back clear",
      "Every page switches between live and sample data, and never falls back silently",
      "Backend features in FastAPI: agency-scoped roles, highway tagging, alert triage, work orders, field reports",
      "Pothole severity estimated from the detection box, since the model gives none",
    ],
    result: "Recogine’s road-maintenance platform, from the executive overview to the field inspector’s phone.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Zod", "MapLibre", "deck.gl", "Recharts", "FastAPI", "PostgreSQL", "Docker", "Traefik"],
  },
  {
    id: "cmms-rail",
    title: "RailMaster CMMSRail",
    short: "RailMaster CMMSRail",
    icon: "train-track",
    domain: "Rail maintenance",
    year: 2026,
    status: "Working prototype",
    line: "Maintenance for MRT and LRT operators, with the railway’s safety rules built in.",
    role: "Full-stack engineering, UX design, architecture decisions",
    sketch: "cmms-rail",
    links: [
      { label: "Live demo", href: "https://demo.recogine.com:9443/cmms-rail/", icon: "external-link", primary: true },
    ],
    metrics: [
      { v: "12", l: "screens, from line map to yard board" },
      { v: "32", l: "of 35 architecture decisions" },
      { v: "2", l: "MRT lines in the demo data" },
    ],
    problem: "A generic CMMS can’t say when a train may leave the depot, or when work on live track may start.",
    did: [
      "Took over a colleague’s clickable prototype and first app screens, and built them out into a working prototype",
      "Safety rules in the domain code: who may release a train, and a permit live only once a second person proves each isolation",
      "View in 3D: each car’s systems in their condition’s colour and linked to their open work, and each depot drawn from its track plan",
      "My Day for technicians works offline: sign-off, photos and defect reports wait on the device until the network is back",
      "Changes reach every open screen over Server-Sent Events, so the yard board and the bell update without a refresh",
      "Every page checked with axe and for text contrast, in both themes, at phone and desktop widths",
    ],
    result: "A working prototype on demo data for the MRT Kajang and Putrajaya lines, built to run in the operator’s own data centre.",
    stack: ["React", "TypeScript", "Fastify", "PostgreSQL", "Three.js", "Vite", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Zod", "Kysely", "NATS", "Keycloak", "Docker", "Playwright"],
  },
  {
    id: "recoads",
    title: "RecoAds",
    short: "RecoAds",
    icon: "megaphone",
    domain: "Advertising marketplace",
    year: 2026,
    status: "Working prototype",
    line: "A marketplace for digital billboards: advertisers book screens, media owners approve, the platform settles.",
    role: "Product design, full-stack engineering, demo data",
    sketch: "recoads",
    links: [
      { label: "Live demo", href: "https://demo.recogine.com:9443/recoads/login", icon: "external-link", primary: true },
    ],
    metrics: [
      { v: "3", l: "workspaces: advertiser, media owner, platform" },
      { v: "168", l: "simulated screens at 72 locations" },
      { v: "4", l: "booking steps: pay, review, confirm, go live" },
    ],
    problem: "Booking one billboard involves a buyer, a media owner and a platform team, and each needs a different view of the same order and the same money.",
    did: [
      "Rebuilt Recogine’s existing RecoAds product from the ground up in Next.js and FastAPI, in a new codebase",
      "One booking followed through three workspaces: pay, review, confirm, go live",
      "Media map with clustered screens, each with its rate, occupancy and how its figures were estimated",
      "Booking rules in the API: no overlapping dates, no spending past the campaign budget, and unpaid holds expire",
      "Each organisation sees only its own records, and campaign editors can’t see or touch billing",
      "Wallet, invoices, payouts and refunds traced back to the order, with money kept in whole sen",
    ],
    result: "A working prototype anyone can try by picking a persona at sign-in. Screens, rates and audience figures are simulated, and naming a network doesn’t imply a partnership.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Table", "Leaflet", "Recharts", "FastAPI", "Pydantic", "pytest", "Docker"],
  },
  {
    id: "airmaster",
    title: "AirMaster AerOps",
    short: "AirMaster",
    icon: "plane",
    domain: "Air operations",
    year: 2026,
    status: "Working prototype",
    line: "One command-centre view of missions, aircraft, crew and maintenance, so a grounded helicopter shows up everywhere it matters.",
    role: "Product design, full-stack engineering, demo data",
    sketch: "airmaster",
    metrics: [
      { v: "9", l: "roles, commander to maintenance officer" },
      { v: "61", l: "simulated aircraft and drones" },
      { v: "8", l: "bases in the demo data" },
    ],
    problem: "Whether a mission can fly depends on aircraft, crew, weather and maintenance records that usually sit apart.",
    did: [
      "Command centre that brings missions, readiness, alerts, weather and maintenance blockers onto one page",
      "Linked records: an overdue inspection and an open fault on one helicopter lead to its work order, its alert and the mission it delays",
      "Tracking maps that say whether each position is live, delayed or last known, without relying on colour",
      "Missions move through set stages, from draft to completed, and every step is written to the audit log",
      "Nine roles decide which pages each person sees, and the API checks permissions again on every change",
      "Flight logs, weather, emergencies, personnel currency, reports and a briefing room in the same app",
    ],
    result: "A working prototype for an air-operations unit, used to show the whole workflow end to end. All records are fictional, tracking is simulated, and it isn’t connected to any live system.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Leaflet", "Recharts", "FastAPI", "Pydantic", "Docker", "Traefik"],
  },
  {
    id: "kkr-nitmc-dashboard",
    title: "KKR NITMC Dashboard",
    short: "KKR NITMC",
    icon: "route",
    domain: "Traffic & transit",
    year: 2026,
    status: "Prototype",
    line: "One home for Malaysia’s traffic and transit operations data.",
    role: "Frontend engineering, UI/UX direction, dashboard design",
    sketch: "nitmc",
    links: [
      { label: "Live demo", href: "https://kkr-nextjs.vercel.app/", icon: "external-link", primary: true },
    ],
    metrics: [
      { v: "15", l: "dashboard modules" },
      { v: "5", l: "operational areas" },
      { v: "1", l: "shared app shell" },
    ],
    problem: "Teams jumped between separate tools and static reports to answer simple questions.",
    did: [
      "Rebuilt the static prototype in Next.js, one route per dashboard",
      "Shared shell and shadcn/ui so 15 modules feel like one product",
      "Typed mock data, ready to swap for a live feed",
      "Map layer that falls back cleanly when no API key is set",
    ],
    result: "A deployed suite that brings five operational areas into one interface.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "shadcn/ui", "Recharts", "Google Maps"],
  },
  {
    id: "cmms-plus",
    title: "CMMS Plus",
    short: "CMMS Plus",
    icon: "wrench",
    domain: "Maintenance operations",
    year: 2026,
    status: "Prototype",
    line: "Live enterprise maintenance records, kept safely read-only, and an intelligence layer that shows what needs attention next.",
    role: "Frontend engineering, UX architecture, integration design",
    sketch: "cmms-plus",
    links: [
      { label: "Live demo", href: "https://cmms-plus-intelligence.vercel.app/", icon: "external-link", primary: true },
    ],
    metrics: [
      { v: "5", l: "role-based views" },
      { v: "2", l: "prototypes: HxGN EAM & intelligence" },
      { v: "0", l: "write actions to source" },
    ],
    problem:
      "Maintenance data was buried in dense enterprise screens, live records had to stay safe from accidental changes, and nothing showed which assets or sites to deal with first.",
    did: [
      "HxGN EAM workspace: live assets, work orders and maintenance schedules, with views for five roles",
      "Backend proxy that keeps hosts and credentials out of the browser, and a mock/live switch that always labels the source",
      "Intelligence layer: health scores, failure risk and anomaly detection, demonstrated on a synthetic metro line of 15 sites and 600 assets",
      "Executive overview with a network line, the trends behind it and the approvals waiting on a manager",
      "Recommendations to assign, approve or reject, each with its evidence and an audit trail",
      "Every intelligence figure labelled as actual, rule-based, estimated or simulated",
    ],
    result: "Two working prototypes: a read-only view of HxGN EAM records, and a decision-support layer you can try in the live demo, which runs on synthetic data.",
    stack: ["Next.js", "React", "TypeScript", "shadcn/ui", "Recharts", "Zod", "FastAPI", "Docker", "HxGN EAM"],
  },
  {
    id: "road-cmms-lite",
    title: "RoadMaster CMMS Lite",
    short: "CMMS Lite",
    icon: "traffic-cone",
    domain: "Highway maintenance",
    year: 2026,
    status: "Working prototype",
    line: "A light CMMS for highway operators: road and ITS assets, work, stock and contractors in one place.",
    role: "UI/UX redesign, frontend engineering, API endpoints and demo data",
    sketch: "road-cmms-lite",
    links: [
      { label: "Live demo", href: "https://demo.recogine.com:9443/road-cmms-lite/sign-in", icon: "external-link", primary: true },
    ],
    metrics: [
      { v: "13", l: "modules, from map to contracts" },
      { v: "8", l: "user roles, executive to contractor" },
      { v: "3", l: "dashboards: operations, planning, executive" },
    ],
    problem:
      "Highway teams kept road, ITS and IT assets, stock and contractors in separate tools, and an enterprise EAM suite was too heavy for them.",
    did: [
      "Took over a colleague’s first full-stack build and redesigned the interface on shadcn/ui",
      "Dashboards for operations, planning and executives, with a route diagram of each highway by chainage",
      "Highway map with layer controls, clustered assets, faceted filters and a detail panel",
      "Asset register and inventory with quick-view panels, stock levels, stores, suppliers and movements",
      "Sortable tables, filters and exports shared by every module",
      "FastAPI endpoints for map, network and inventory summaries, and realistic demo data for every module",
    ],
    result: "A working prototype that a small team can run with Docker Compose on one server, with demo data in every module.",
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "PostGIS", "Vite", "Tailwind CSS", "shadcn/ui", "TanStack Query", "React Hook Form", "Zod", "Leaflet", "ECharts", "SQLAlchemy", "Docker"],
  },
  {
    id: "analytics-presentation",
    title: "Analytics Presentation",
    short: "Analytics",
    icon: "chart-column",
    domain: "Executive reporting",
    year: 2026,
    status: "Prototype",
    line: "Executive reports where the headline always agrees with the chart.",
    role: "Dashboard UX, data storytelling, frontend prototyping",
    sketch: "periods",
    metrics: [
      { v: "4", l: "periods, daily to quarterly" },
      { v: "1", l: "source for data and headlines" },
      { v: "0", l: "headline–chart contradictions" },
    ],
    problem:
      "Repeated metrics and vague labels made reports feel fake, and headlines could contradict the data.",
    did: [
      "Gave each period its own question, from daily to quarterly",
      "Data, headlines and actions all come from one scenario",
      "Checks stop a headline from contradicting its numbers",
      "Full-screen, export-ready layouts for briefings",
    ],
    result: "Reports where the story, the numbers and the next step stay in sync.",
    stack: ["React", "TypeScript", "Chart.js"],
  },
  {
    id: "mrt-operations-monitor",
    title: "MRT Operations Monitor",
    short: "MRT Monitor",
    icon: "train-front",
    domain: "Rail transit",
    year: 2026,
    status: "Prototype",
    line: "Crowding, fleet and service risk for the MRT Kajang Line, from control room to boardroom.",
    role: "Frontend engineering, information design, dashboard UX",
    sketch: "line",
    metrics: [
      { v: "2", l: "audiences: ops & execs" },
      { v: "4", l: "reporting periods" },
      { v: "6", l: "monitoring workflows" },
    ],
    problem:
      "Operators need detail and executives need the big picture. Both have to read risk in seconds.",
    did: [
      "Separate views for train load, stations and fleet readiness",
      "Every anomaly links straight to its evidence",
      "One layout from daily to quarterly reports",
      "Full-screen summaries made for briefings",
    ],
    result: "One monitoring product that serves operations and leadership.",
    stack: ["Next.js", "React", "TypeScript", "Chart.js", "shadcn/ui"],
  },
  {
    id: "isobar",
    archiveOnly: true,
    title: "Isobar",
    short: "Isobar",
    icon: "cloud-sun",
    domain: "Weather",
    year: 2024,
    status: "Completed",
    line: "Weather for the places you follow: forecasts, official alerts, and how far to trust them.",
    role: "Product design, frontend engineering, 2026 rebuild",
    sketch: "isobar",
    links: [
      { label: "Live demo", href: "https://isobarwx.vercel.app", icon: "external-link", primary: true },
      { label: "Source", href: "https://github.com/imaninamajeed/react-weather-search", icon: "github" },
    ],
    metrics: [
      { v: "3", l: "weather models compared" },
      { v: "254", l: "unit and component tests" },
      { v: "0", l: "accounts or API keys needed" },
    ],
    problem:
      "A forecast looks just as sure on day seven as on day one, and official warnings live on other sites.",
    did: [
      "Began as a bootcamp search app; rebuilt in 2026 as an installable PWA that works offline",
      "Daily confidence rating that flags when ECMWF, GFS and ICON disagree",
      "Official MET Malaysia and US warnings first, forecast signals clearly labelled",
      "End-to-end tests with axe accessibility checks on every page, light and dark",
    ],
    result: "A live weather app in English and Malay. Saved places stay on the device, and opened ones work offline.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Recharts", "MapLibre", "Serwist", "Zod", "Vitest", "Playwright"],
  },
  {
    id: "tvas",
    title: "Traffic Violation Alert System",
    short: "TVAS",
    icon: "siren",
    domain: "Traffic enforcement",
    year: 2023,
    status: "Completed",
    line: "Camera-detected U-turns, illegal parking and zone breaches, alerted live and easy to look up later.",
    role: "Frontend engineering, dashboard design, settings UX",
    sketch: "line",
    metrics: [
      { v: "3", l: "violation types: U-turn, parking, zone" },
      { v: "6", l: "dashboard charts" },
      { v: "2", l: "themes, light and dark" },
    ],
    problem:
      "Detecting a violation is only half the job. Operators need to see it as it happens, find it again later, and adjust the system without waiting for a developer.",
    did: [
      "Dashboard of today’s counts, types and trend, top cameras and monthly comparison",
      "Camera feed page with violation alerts pushed live over MQTT",
      "History searchable by plate number, with date range and type filters",
      "Settings page generated from a JSON Schema, plus light and dark themes",
    ],
    result: "One web app to watch live alerts, review past violations and change settings.",
    stack: ["React", "React Admin", "Material UI", "Recharts", "MQTT", "JSON Schema", "Grafana", "FastAPI", "PostgreSQL", "Docker"],
  },
  {
    id: "arm-vino-anpr-webview",
    title: "ARM VINO ANPR Webview",
    short: "ARM VINO",
    icon: "cctv",
    domain: "Edge AI plate recognition",
    year: 2022,
    status: "Completed",
    line: "Set up a plate-recognition camera from the browser, not the terminal.",
    role: "Frontend development, UI design, 2026 rebuild",
    sketch: "anpr",
    links: [
      { label: "Live demo", href: "https://arm-vino.vercel.app", icon: "external-link", primary: true },
    ],
    metrics: [
      { v: "3", l: "engine controls: start, stop, restart" },
      { v: "6", l: "config sections, validated" },
      { v: "2", l: "languages: English & Malay" },
    ],
    problem:
      "Tuning an ANPR camera meant editing the engine’s JSON config on the device and restarting it from a terminal.",
    did: [
      "Web panel to start, stop and restart the engine on the device",
      "Config forms built from the engine’s JSON Schema, checked before saving",
      "Upload, view and delete the reference plate images",
      "Rebuilt in 2026 in Next.js, with crop and detection zones drawn on a frame",
    ],
    result: "Cameras are set up from a browser. The rebuilt editor runs on Vercel and sends nothing to a server.",
    stack: ["Flask", "jQuery", "JSON Schema", "Bootstrap", "Next.js", "TypeScript", "shadcn/ui"],
  },
];

export const ARCHIVE: ArchiveEntry[] = [
  { year: 2026, title: "RoadPerfect", desc: "AI road inspection to verified repair", domain: "Operations", stack: "Next.js, FastAPI, MapLibre", status: "In progress", caseId: "roadperfect" },
  { year: 2026, title: "RailMaster CMMSRail", desc: "Rail maintenance with safety rules built in", domain: "Operations", stack: "React, Fastify, PostgreSQL", status: "Working prototype", caseId: "cmms-rail" },
  { year: 2026, title: "RecoAds", desc: "Digital billboards, booked and settled", domain: "Marketplace", stack: "Next.js, FastAPI, Leaflet", status: "Working prototype", caseId: "recoads" },
  { year: 2026, title: "AirMaster AerOps", desc: "Missions, aircraft and maintenance in one view", domain: "Operations", stack: "Next.js, FastAPI, Leaflet", status: "Working prototype", caseId: "airmaster" },
  { year: 2026, title: "KKR NITMC Dashboard", desc: "Traffic & transit operations in one place", domain: "Operations", stack: "Next.js, TS, Recharts", status: "Prototype", caseId: "kkr-nitmc-dashboard" },
  { year: 2026, title: "CMMS Plus", desc: "Maintenance views on read-only HxGN EAM data", domain: "Operations", stack: "Next.js, TS, FastAPI", status: "Prototype", caseId: "cmms-plus" },
  { year: 2026, title: "RoadMaster CMMS Lite", desc: "Highway assets, work and stock in one place", domain: "Operations", stack: "React, FastAPI, Leaflet", status: "Working prototype", caseId: "road-cmms-lite" },
  { year: 2026, title: "Analytics Presentation", desc: "Executive reports that stay consistent", domain: "Analytics", stack: "React, TS, Chart.js", status: "Prototype", caseId: "analytics-presentation" },
  { year: 2026, title: "MRT Operations Monitor", desc: "Rail crowding, fleet & forecasts", domain: "Transport", stack: "Next.js, TS, Chart.js", status: "Prototype", caseId: "mrt-operations-monitor" },
  { year: 2026, title: "Image Analysis Builder", desc: "Guided setup for image-analysis jobs", domain: "Computer vision", stack: "React, TS, AI", status: "Prototype" },
  { year: 2026, title: "Visual Analytics Interfaces", desc: "Camera output turned into evidence", domain: "Computer vision", stack: "React, TS, CV", status: "Prototype" },
  { year: 2026, title: "ANPR Vision", desc: "Plate-recognition monitoring and search", domain: "Computer vision", stack: "Next.js, TS, MQTT", status: "Prototype", demo: "https://demo.recogine.com:9443/anpr/login" },
  { year: 2026, title: "Developer Source Viewer", desc: "Inspect API responses in-product", domain: "Dev tools", stack: "Next.js, TS, JSON", status: "Concept" },
  { year: 2026, title: "Recogine Company Site", desc: "Products and capabilities, clearly told", domain: "Web", stack: "HTML, CSS, JS", status: "In progress" },
  { year: 2024, title: "Isobar", desc: "Weather, alerts and forecast confidence", domain: "Web", stack: "Next.js, TS, MapLibre", status: "Completed", caseId: "isobar" },
  { year: 2024, title: "Train Load Indicator", desc: "Train crowding at a glance", domain: "Transport", stack: "React, Chart.js", status: "Completed" },
  { year: 2023, title: "Traffic Violation Alert System", desc: "Live alerts for camera-detected violations", domain: "Computer vision", stack: "React, React Admin, MQTT", status: "Completed", caseId: "tvas" },
  { year: 2022, title: "ARM VINO ANPR Webview", desc: "Plate-recognition camera setup in the browser", domain: "Computer vision", stack: "Flask, jQuery, Next.js", status: "Completed", caseId: "arm-vino-anpr-webview" },
  { year: 2021, title: "Traffic Vehicle Analytics", desc: "Public traffic data dashboard", domain: "Analytics", stack: "React, JS", status: "Completed" },
];

export const SKILL_LEVELS: Record<SkillLevel, string> = {
  1: "Learning",
  2: "Working",
  3: "Proficient",
  4: "Advanced",
  5: "Expert",
};

// Self-assessment. Adjust levels honestly; the meters and the radar both render from this.
// Each group is one radar axis, plotted at the average of its skills.
export const SKILLS: SkillGroup[] = [
  {
    title: "Frontend",
    icon: "code-xml",
    skills: [
      { name: "HTML & CSS", level: 5 },
      { name: "React & Next.js", level: 4 },
      { name: "TypeScript", level: 4 },
    ],
  },
  {
    title: "UI/UX",
    icon: "pen-tool",
    skills: [
      { name: "Dashboard UX", level: 5 },
      { name: "Information design", level: 4 },
      { name: "Design systems", level: 4 },
    ],
  },
  {
    title: "Product",
    icon: "boxes",
    skills: [
      { name: "Prototyping", level: 5 },
      { name: "Product structure", level: 4 },
      { name: "Naming & storytelling", level: 4 },
    ],
  },
  {
    title: "Data & viz",
    icon: "chart-line",
    skills: [
      { name: "Data visualisation", level: 4 },
      { name: "Analytics reporting", level: 4 },
      { name: "SQL & PostgreSQL", level: 3 },
    ],
  },
  {
    title: "Backend",
    icon: "server",
    skills: [
      { name: "REST API integration", level: 4 },
      { name: "FastAPI", level: 3 },
      { name: "Node.js & Express", level: 3 },
    ],
  },
  {
    title: "Delivery",
    icon: "git-branch",
    skills: [
      { name: "Git workflow", level: 4 },
      { name: "Docker", level: 3 },
      { name: "Deployment", level: 3 },
    ],
  },
];

/** Average level of a group, rounded to one decimal: the group's radar value. */
export const groupScore = (g: SkillGroup) =>
  Math.round((g.skills.reduce((sum, s) => sum + s.level, 0) / g.skills.length) * 10) / 10;


/** Tech stack, shown beside the timeline. Not rated; see SKILLS for the self-assessment. */
export const TOOLKIT: ToolkitGroup[] = [
  { icon: "layout-template", title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"] },
  { icon: "chart-line", title: "Data & viz", items: ["Recharts", "Chart.js", "Grafana", "PostgreSQL", "SQL"] },
  { icon: "server", title: "Backend", items: ["Python", "FastAPI", "Flask", "Node.js", "Express", "REST APIs"] },
  { icon: "git-branch", title: "Delivery", items: ["Docker", "Git", "GitHub", "GitLab", "Vercel"] },
];

/** First day of full-time work (Recogine, Jan 2022). Years of experience count from here. */
export const CAREER_START = new Date(2022, 0, 1);

/** Whole years since CAREER_START. Worked out when the site is built, so a rebuild picks up a new year. */
export const YEARS_EXPERIENCE = (() => {
  const now = new Date();
  const months = (now.getFullYear() - CAREER_START.getFullYear()) * 12 + now.getMonth() - CAREER_START.getMonth();
  return Math.floor(months / 12);
})();

export const TIMELINE: TimelineEntry[] = [
  {
    icon: "briefcase",
    date: "Jan 2022 — Present",
    current: true,
    title: "Engineer, Analytics / R&D",
    org: "Recogine Digital Sdn Bhd",
    desc: "I build dashboards and product UI for traffic, transit, maintenance and computer-vision products, from first idea to working prototype.",
  },
  {
    icon: "briefcase",
    date: "Mar 2021 — Aug 2021",
    title: "Research Intern",
    org: "IT Centre, Universiti Kebangsaan Malaysia",
    desc: "Researched Microsoft products and features, and helped write technical documentation and research reports.",
  },
  {
    icon: "graduation-cap",
    date: "2018 — 2021",
    title: "B.Sc. Computer Science (Hons.)",
    org: "Universiti Teknologi MARA",
    desc: "First Class Honours, CGPA 3.51",
  },
  {
    icon: "graduation-cap",
    date: "2015 — 2018",
    title: "Diploma in Computer Science",
    org: "Universiti Teknologi MARA, Kelantan",
    desc: "CGPA 3.62, mentor in the C++ Peer Mentoring programme",
  },
];

/** Dashboard modules in the KKR NITMC prototype; shown in the hero chip and the stats row. */
export const KKR_MODULES = 15;

export const STATS: Stat[] = [
  { value: YEARS_EXPERIENCE, suffix: "+", label: "years building dashboards" },
  { value: ARCHIVE.length, label: "products & prototypes" },
  { value: KKR_MODULES, label: "modules in one product" },
  { display: "1", sup: "st", label: "Class Hons., Computer Science" },
];

/* ---------- Helpers ---------- */

/** Cases with a card in "Selected projects". */
export const FEATURED = CASES.filter((c) => !c.archiveOnly);

export const CASE_BY_ID = Object.fromEntries(CASES.map((c) => [c.id, c])) as Record<CaseId, CaseStudy>;

export const isCaseId = (id: string): id is CaseId => Object.hasOwn(CASE_BY_ID, id);

/** Former case ids, so links shared before a rename still open the case. */
const CASE_ALIASES: Partial<Record<string, CaseId>> = { roadops: "roadperfect" };

/** The case a `#case/<id>` hash names, following former ids; null if none. */
export const resolveCaseId = (id: string): CaseId | null => {
  const current = Object.hasOwn(CASE_ALIASES, id) ? CASE_ALIASES[id]! : id;
  return isCaseId(current) ? current : null;
};

export const caseHref = (id: CaseId) => `#case/${id}`;

/** "Product Engineer (Software)" from a title and optional qualifier. */
export const roleName = (r: Role) => (r.qualifier ? `${r.title} (${r.qualifier})` : r.title);

export const pad = (n: number) => String(n).padStart(2, "0");
