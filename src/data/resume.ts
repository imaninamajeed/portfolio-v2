/**
 * Résumé content for /resume (and its printed PDF).
 * Written for recruiters and ATS parsers: standard section names, action-verb bullets,
 * verified numbers only, prototypes labelled as prototypes.
 */

import { ARCHIVE, KKR_MODULES, SITE, YEARS_EXPERIENCE, type CaseId, type IconName } from "./portfolio";

export type ResumeProjectStatus = "Live demo" | "Prototype" | "Working prototype" | "In development" | "Concept";

export interface ResumeRole {
  title: string;
  org: string;
  place: string;
  dates: string;
  bullets: string[];
}

export interface ResumeSkillGroup {
  icon: IconName;
  title: string;
  items: string[];
}

export interface ResumeProject {
  title: string;
  subtitle: string;
  year: number;
  status: ResumeProjectStatus;
  stack: string[];
  bullets: string[];
  /** Public link; printed as plain text in the PDF. */
  link?: { label: string; href: string };
  /** Portfolio case study, if there is one (screen only). */
  caseId?: CaseId;
  /** False leaves it out of the portfolio-style PDFs, whose 3×2 grid holds six projects. */
  portfolioPdf?: false;
  /** False leaves it out of the ATS PDF, to keep that to two pages. */
  atsPdf?: false;
}

export const RESUME = {
  name: "Nur Imanina Binti Abdul Majeed",
  /** One plain job title line: what ATS and recruiters search for. */
  title: "Software Engineer — Frontend & Product UI/UX",
  location: "Subang Jaya, Selangor, Malaysia",
  email: SITE.email,
  /** Printed PDF only; never rendered into the page HTML (see PrintPhone). */
  phone: "+60 18-388 5790",
  /** Portrait in `public/`, used as-is, top right of the portfolio-style PDFs only (not the web page or the ATS PDF). */
  photo: "/images/IMG_0336.JPG",
  links: [
    { label: "imanina.vercel.app", href: "https://imanina.vercel.app" },
    { label: "linkedin.com/in/imaninamajeed", href: "https://linkedin.com/in/imaninamajeed" },
    { label: "github.com/imaninamajeed", href: "https://github.com/imaninamajeed" },
  ],

  /** At-a-glance strip on the page (not printed; the summary carries the same facts). */
  highlights: [
    { value: `${YEARS_EXPERIENCE}+ yrs`, label: "building web products" },
    { value: String(KKR_MODULES), label: "modules in one deployed dashboard" },
    // Same count as the home page's stats row.
    { value: String(ARCHIVE.length), label: "products & prototypes" },
    { value: "1st", label: "Class Honours, Computer Science" },
  ],

  summary: `Software engineer with ${YEARS_EXPERIENCE}+ years of experience building web applications, operational dashboards and product prototypes for intelligent transportation, traffic intelligence and asset-management teams. Combines frontend engineering in React, Next.js and TypeScript with product thinking and UI/UX design to turn complex operational data into clear, responsive interfaces. Experienced with REST API integration, SQL and PostgreSQL, data visualisation and Docker-based delivery. First Class Honours in Computer Science.`,

  skills: [
    {
      icon: "layout-template",
      title: "Frontend",
      items: ["React", "Next.js (App Router)", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "shadcn/ui", "Material UI", "Bootstrap", "React Admin"],
    },
    {
      icon: "pen-tool",
      title: "Product & UI/UX",
      items: [
        "Requirements analysis",
        "Information architecture",
        "User flows",
        "Role-based workflows",
        "Wireframes & storyboarding",
        "Prototyping",
        "Dashboard UX",
        "Design systems",
        "Usability refinement",
        "Stakeholder demos",
        "Agile/Scrum",
      ],
    },
    {
      icon: "chart-line",
      title: "Data & visualisation",
      items: ["SQL", "PostgreSQL", "MySQL", "Grafana", "Recharts", "Chart.js", "Power BI", "KPI reporting", "Geospatial views"],
    },
    {
      icon: "server",
      title: "Backend & integration",
      items: ["Python", "REST APIs", "FastAPI", "SQLAlchemy", "Alembic", "Flask", "Node.js", "Express.js", "Axios", "MQTT", "JWT authentication", "pytest", "Postman"],
    },
    {
      icon: "git-branch",
      title: "Tools & delivery",
      items: ["Git", "GitHub", "GitLab", "Docker", "Docker Compose", "Traefik", "pnpm", "Turborepo", "Vercel", "Netlify", "Linux/Ubuntu", "API testing", "QA", "Technical writing"],
    },
    {
      icon: "route",
      title: "Domain",
      items: ["Intelligent Transportation Systems (ITS)", "ANPR/LPR", "Computer-vision interfaces", "Road asset monitoring", "CMMS/EAM"],
    },
  ] satisfies ResumeSkillGroup[],

  experience: [
    {
      title: "Engineer, Analytics / Research & Development",
      org: "Recogine Digital Sdn Bhd (Recovision)",
      place: "Putra Heights, Subang Jaya, Selangor",
      dates: "Jan 2022 – Present",
      bullets: [
        "Build and maintain responsive web dashboards and operational interfaces for transportation, traffic-intelligence, road-inspection and maintenance products using React, Next.js, TypeScript and Tailwind CSS.",
        "Rebuilt the KKR NITMC traffic and transit dashboard from a static Vite prototype into a Next.js App Router application: 15 modules sharing one layout shell and a typed data layer, deployed on Vercel.",
        "Designed the frontend integration for CMMS Plus’s read-only HxGN EAM workspace, using a same-origin API proxy to keep backend hosts and credentials server-side, with clearly labelled mock and live data modes.",
        "Built agency-scoped roles, alert triage and work-order history into the RoadPerfect FastAPI and PostgreSQL backend, with migrations and tests.",
        "Standardised reusable UI patterns for tables, filters, exports, statuses and priorities across maintenance (CMMS) and highway-operations interfaces.",
        "Translate stakeholder requirements into user flows, information architecture, wireframes and interactive prototypes for client demonstrations.",
        "Integrate interfaces with REST APIs and FastAPI services; query and present operational data with SQL, PostgreSQL and Grafana.",
        "Contribute to computer-vision and ANPR/LPR product interfaces, including evidence review, camera and system status, vehicle search and geospatial views.",
        "Support delivery with Git, pnpm and Turborepo monorepos, Docker, Docker Compose, Traefik and Linux; take part in requirements reviews, QA checks and user-facing documentation.",
      ],
    },
    {
      title: "Research Intern",
      org: "IT Centre (Pusat Teknologi Maklumat), Universiti Kebangsaan Malaysia",
      place: "Bangi, Selangor",
      dates: "Mar 2021 – Aug 2021",
      bullets: [
        "Researched Microsoft products and features, contributing findings toward feature enhancements.",
        "Assisted with technical documentation and research reports.",
      ],
    },
  ] satisfies ResumeRole[],

  // Newest year first; within a year, strongest and most verifiable first.
  projects: [
    {
      title: "KKR NITMC Dashboard",
      subtitle: "Traffic & transit operations",
      year: 2026,
      status: "Prototype",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Recharts", "Google Maps API"],
      bullets: [
        "Unified executive, operations, traffic, transit and planning views into 15 dashboard modules within one navigable interface, deployed on Vercel.",
        "Added a Google Maps traffic layer with a clear fallback state when no API key is configured.",
      ],
      link: { label: "kkr-nextjs.vercel.app", href: "https://kkr-nextjs.vercel.app/" },
      caseId: "kkr-nitmc-dashboard",
    },
    {
      title: "RailMaster CMMSRail",
      subtitle: "Rail maintenance management for MRT/LRT operators",
      year: 2026,
      status: "Working prototype",
      stack: ["React", "TypeScript", "Three.js", "Fastify", "PostgreSQL", "Docker"],
      bullets: [
        "Built a colleague’s clickable prototype and first screens into a working prototype.",
        "Encoded safety rules in TypeScript: who may release a train, and when a track permit goes live.",
        "Built Three.js 3D views, an offline PWA flow for technicians and live updates over Server-Sent Events.",
      ],
      caseId: "cmms-rail",
    },
    {
      title: "CMMS Plus",
      subtitle: "Maintenance operations, with a read-only HxGN EAM workspace",
      year: 2026,
      status: "Prototype",
      stack: ["Next.js", "React", "TypeScript", "shadcn/ui", "FastAPI", "Docker"],
      bullets: [
        "Designed five role-based views (management, technician, control room, asset, incident) with shared table, filter, export and notification patterns.",
        "Built a FastAPI proxy for read-only HxGN EAM assets, work orders and maintenance schedules, plus a mock demo.",
      ],
      caseId: "cmms-plus",
    },
    {
      title: "RoadPerfect",
      subtitle: "AI road inspection & maintenance platform",
      year: 2026,
      status: "In development",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Zod", "MapLibre", "Recharts", "FastAPI", "PostgreSQL", "Docker", "Traefik"],
      bullets: [
        "Named and shaped the product, first prototyped as RoadOps, around a detect, prioritise, act workflow.",
        "Designed KPI dashboards, detection review, hotspot maps, a severity-ranked priority queue and mobile-capture flows.",
        "Worked on Live/Sample data modes, health checks, API connectivity validation and reverse-proxy deployment.",
        "Added OpenStreetMap highway tagging, field-report intake and pothole severity estimation to the FastAPI backend.",
      ],
      caseId: "roadperfect",
    },
    {
      title: "MRT Operations Monitor & Analytics Presentation",
      subtitle: "Rail operations & executive reporting",
      year: 2026,
      status: "Prototype",
      stack: ["Next.js", "React", "TypeScript", "Chart.js", "shadcn/ui"],
      bullets: [
        "Designed monitoring and executive views for MRT Kajang Line operations: train and station load, fleet readiness, anomalies and forecasts.",
        "Generated report data, headlines and recommendations from a single scenario source, with checks so headlines stay consistent with charts.",
      ],
      caseId: "mrt-operations-monitor",
      atsPdf: false,
    },
    {
      title: "RoadMaster CMMS Lite",
      subtitle: "Highway maintenance management",
      year: 2026,
      status: "Working prototype",
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "shadcn/ui", "TanStack Query", "React Hook Form", "Zod", "Leaflet", "ECharts", "FastAPI", "SQLAlchemy", "PostgreSQL", "PostGIS", "Docker"],
      bullets: [
        "Redesigned the interface of a first full-stack build by a colleague on shadcn/ui, including operations, planning and executive dashboards with a route diagram of each highway by chainage.",
        "Built a highway map with layer controls, asset clustering and faceted filters, and an asset register and inventory (stock levels, stores, suppliers, movements) on shared sortable tables, filters and exports.",
        "Added FastAPI endpoints for map, network and inventory summaries, and realistic demo data for every module.",
      ],
      caseId: "road-cmms-lite",
      portfolioPdf: false,
      atsPdf: false,
    },
    {
      title: "RecoAds",
      subtitle: "Digital billboard marketplace",
      year: 2026,
      status: "Working prototype",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Leaflet", "Recharts", "FastAPI", "pytest", "Docker"],
      bullets: [
        "Rebuilt an existing company product from the ground up as a full-stack prototype, with advertiser, media-owner and platform workspaces.",
        "Built the booking flow in FastAPI, from payment and review to going live, with checks for overlapping dates, campaign budgets and expired holds.",
        "Designed the media map, wallet, invoices, payouts and refunds on simulated data, with role-based access and records kept separate for each organisation.",
      ],
      link: { label: "demo.recogine.com", href: "https://demo.recogine.com:9443/recoads/login" },
      caseId: "recoads",
      portfolioPdf: false,
      atsPdf: false,
    },
    {
      title: "AirMaster AerOps",
      subtitle: "Air operations & aircraft maintenance",
      year: 2026,
      status: "Working prototype",
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Leaflet", "Recharts", "FastAPI", "Docker"],
      bullets: [
        "Built a full-stack prototype linking missions, aircraft, crew, weather and maintenance on fictional data.",
        "Added nine-role access checks in FastAPI, mission approval with an audit log, and aircraft tracking maps.",
      ],
      caseId: "airmaster",
      portfolioPdf: false,
    },
    {
      title: "ANPR Vision",
      subtitle: "Plate-recognition interfaces",
      year: 2026,
      status: "Prototype",
      stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "MQTT", "Docker"],
      bullets: ["Designed ANPR/LPR interfaces for camera monitoring, evidence search, traffic flow and journey analytics."],
      link: { label: "demo.recogine.com", href: "https://demo.recogine.com:9443/anpr/login" },
      portfolioPdf: false,
      atsPdf: false,
    },
    {
      title: "ARM VINO ANPR Webview",
      subtitle: "ANPR camera control panel",
      year: 2022,
      status: "Live demo",
      stack: ["Flask", "jQuery", "Bootstrap", "JSON Schema", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
      bullets: [
        "Built a web control panel for an edge ANPR engine: start, stop and restart it, edit its configuration through JSON Schema forms validated before saving, and manage reference plate images.",
        "Rebuilt it in 2026 as a browser-only Next.js editor with drag-to-draw crop and detection zones, English and Malay, and config import/export; deployed on Vercel.",
      ],
      link: { label: "arm-vino.vercel.app", href: "https://arm-vino.vercel.app" },
      caseId: "arm-vino-anpr-webview",
      atsPdf: false,
    },
  ] satisfies ResumeProject[],

  education: [
    {
      title: "Bachelor of Computer Science (Hons.)",
      org: "Universiti Teknologi MARA (UiTM), Shah Alam",
      dates: "Mar 2018 – Sep 2021",
      notes: ["First Class Honours, CGPA 3.51", "Final year project: Sentiment Classification for Online Statements"],
    },
    {
      title: "Diploma in Computer Science",
      org: "Universiti Teknologi MARA (UiTM), Kelantan",
      dates: "Jun 2015 – Feb 2018",
      notes: ["CGPA 3.62", "Mentor, C++ Peer Mentoring"],
    },
  ],

  certifications: [
    { title: "SheCodes Plus: Responsive Web Development & React Development", issuer: "SheCodes", date: "May 2024" },
    { title: "Certified Data Analyst", issuer: "Asia Pacific University of Technology & Innovation (APU)", date: "Dec 2021" },
    { title: "Intel AI Academy 2020", issuer: "Malaysia Digital Economy Corporation (MDEC)", date: "Aug 2020" },
  ],

  languages: "English and Malay (bilingual)",
};

/** Section order follows common ATS/recruiter expectations. */
export const RESUME_SECTIONS = [
  { id: "cv-summary", label: "Summary" },
  { id: "cv-skills", label: "Skills" },
  { id: "cv-experience", label: "Experience" },
  { id: "cv-projects", label: "Projects" },
  { id: "cv-education", label: "Education" },
  { id: "cv-certifications", label: "Certifications" },
  { id: "cv-additional", label: "Additional" },
] as const;

/** Downloadable PDFs, generated at build time by app/resume/[file]/route.ts. */
export const RESUME_PDFS = {
  /** ATS-friendly: plain single column. */
  ats: { file: "Imanina-Majeed-Resume.pdf" },
  /** Portfolio style, in the site's dark or light theme. */
  dark: { file: "Imanina-Majeed-Resume-Dark.pdf" },
  light: { file: "Imanina-Majeed-Resume-Light.pdf" },
} as const;

export const resumePdfHref = (key: keyof typeof RESUME_PDFS) => `/resume/${RESUME_PDFS[key].file}`;
