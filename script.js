/* =====================================================================
   DATA — PRESERVED FACTUAL CONTENT (3RD YEAR 6TH SEM · CGPA 8.11)
   ===================================================================== */
const SKILLS_DATA = [
  { name: "Python", cat: "Programming", group: "Programming", color: "#3b82f6", note: "Backend scripting, algorithmic problem solving, and data processing." },
  { name: "Java", cat: "Programming", group: "Programming", color: "#f97316", note: "Object-oriented design, data structures, and Android foundations." },
  { name: "HTML", cat: "Frontend", group: "Frontend", color: "#ef4444", note: "Semantic accessible markup and structured portfolio / storefront UI." },
  { name: "CSS", cat: "Frontend", group: "Frontend", color: "#0284c7", note: "Responsive layout architecture, fluid grids, and motion choreography." },
  { name: "JavaScript", cat: "Frontend", group: "Frontend", color: "#ca8a04", note: "Full-stack interactivity, API integration, and 3D scroll scrubbing." },
  { name: "React.js", cat: "Frontend", group: "Frontend", color: "#0891b2", note: "Component-driven interfaces, filter state, and interactive web apps." },
  { name: "Node.js", cat: "Backend", group: "Backend & DB", color: "#16a34a", note: "Server-side APIs, storefront workflows, and backend services." },
  { name: "PostgreSQL", cat: "Database", group: "Backend & DB", color: "#2563eb", note: "Relational schema modeling and Supabase-backed persistence." },
  { name: "MySQL", cat: "Database", group: "Backend & DB", color: "#0284c7", note: "Structured transactional tables, queries, and agricultural data portals." },
  { name: "Problem Solving", cat: "Foundations", group: "Foundations", color: "#059669", note: "Competitive hackathons, debugging edge cases, and team problem scoping." },
  { name: "DSA", cat: "Foundations", group: "Foundations", color: "#7c3aed", note: "Routing graphs, time-complexity optimization, and algorithmic reasoning." },
];

const WORK_DATA = [
  {
    num: "01",
    tab: "Commerce · Web + App · 2026",
    badge: "Live · sriteva.com",
    img: "https://www.sriteva.com/assets/story/hero-culinary-scene.png",
    fallbackImg: "assets/images/work-sriteva.png",
    name: "SRITEVA (శ్రితేవ)",
    meta: "GUNTUR · FULL-STACK STOREFRONT & COMPANION APP",
    description:
      "Personally built and published full-stack storefront at sriteva.com (frontend + backend) alongside a companion app for Andhra sweets & homemade pickles, including Story, Craft, and Contact pages.",
    ctaLabel: "Visit sriteva.com ↗",
    link: "https://sriteva.com",
  },
  {
    num: "02",
    tab: "Geospatial · Routing · 2026",
    badge: "Sub-meter Calibration",
    img: "assets/images/work-routes.png",
    name: "Rapid Routes",
    meta: "GPS · ROUTING · REAL-TIME DATA",
    description:
      "Web-based system improving location accuracy using optimized routing logic, GPS calibration techniques, and real-time map data processing. (Jan 2026 – Present)",
    ctaLabel: "Live demo ↗",
    link: "https://sravan9116.github.io/Rapid-Routes/",
  },
  {
    num: "03",
    tab: "Jal Jeevan Mission · IoT · 2025",
    badge: "SIH 2025 · PS 25085",
    img: "assets/images/Hack2-1.jpg",
    name: "Jal Jeevan Mission (Recurverse)",
    meta: "TEAM TH25 · IOT PIPELINE LEAK DETECTION · MAP INTEGRATION",
    description:
      "AI-driven, IoT-enabled precise water leakage detection system for public pipelines (Jal Jeevan Mission, SIH 2025 Hardware Edition, Team Recurverse, PS 25085). Built the map integration software & app workflow alongside the sensor-equipped pipeline prototype.",
    ctaLabel: "View repo ↗",
    link: "https://github.com/Sravan9116/JAL_JEEVAN",
  },
  {
    num: "04",
    tab: "Full-Stack · Auth · 2025",
    badge: "Role-Based Access",
    img: "assets/images/work-iks.jpg",
    fallbackImg: "assets/images/work-iks.png",
    name: "IKS Academic Platform",
    meta: "FULL-STACK · APPROVAL WORKFLOW",
    description:
      "Full-stack academic platform enabling students to submit research and content with admin approval, role-based access, and a dynamic dashboard system. (Jul 2025 – Present)",
    ctaLabel: "Live demo ↗",
    link: "https://sravan9116.github.io/IKS/",
  },
  {
    num: "05",
    tab: "Agri-Tech · Data Portal · 2024",
    badge: "Farmer Portal",
    img: "assets/images/work-mirchi.png",
    name: "MirchiYard",
    meta: "AGRI-TECH · DATA MANAGEMENT",
    description:
      "Full-stack agricultural platform giving farmers market information, government scheme updates, and secure data management. (Sep 2024 – Present)",
    ctaLabel: "Live demo ↗",
    link: "https://sravan9116.github.io/Guntur-Mirchi-Yard/",
  },
  {
    num: "06",
    tab: "Institutional · Web · 2025",
    badge: "Official Campus Site",
    img: "https://sravan9116.github.io/Avvp-Nagercoil-Campus/Campus.jpg",
    fallbackImg: "assets/images/work-avvp.jpg",
    name: "AVVP Nagercoil Site",
    meta: "INSTITUTIONAL · RESPONSIVE WEB",
    description:
      "Responsive institutional website presenting objectives, services, academic information and contact details with an optimized user experience. (Feb 2025 – Apr 2025)",
    ctaLabel: "Live site ↗",
    link: "https://sravan9116.github.io/Avvp-Nagercoil-Campus/",
  },
];

const EXPERIENCE_DATA = [
  {
    id: "sriteva",
    tabLabel: "SRITEVA",
    tabThumb: "https://www.sriteva.com/assets/brand/logo.png",
    tabThumbFallback: "assets/images/sriteva-logo.png",
    role: "Founder & Full-Stack Builder",
    division: "E-Commerce Web Platform & Companion App",
    companyLocation: "SRITEVA (శ్రితేవ) · Guntur, AP",
    duration: "Live Production · 2026",
    platforms: "https://sriteva.com · Full-Stack Web + App",
    duties: [
      "Personally built & published the full-stack storefront at sriteva.com (frontend + backend) alongside an app.",
      "Live shopping flows: categories, food-type filters, price filters, pack-size filters, search, sorting, wishlist & cart.",
      "Editorial brand storytelling featuring authentic Guntur Andhra sweets & homemade pickles (Story, Craft, Contact).",
      "Companion application demo video pending upload once provided.",
    ],
    logoType: "sriteva",
    stageNum: "01 / 05 · LIVE COMMERCE",
    stageTitle: "Full-Stack E-Commerce & App",
    stageSub: "Personally architected and published production commerce site in Guntur for Andhra sweets & homemade pickles.",
    stagePills: ["sriteva.com Live", "Filters & Cart", "Story & Craft", "App Demo Pending"],
    link: "https://sriteva.com",
  },
  {
    id: "placed",
    tabLabel: "PLACED",
    tabThumb: "https://www.placededu.com/placeduplogo.jpg",
    tabThumbFallback: "assets/images/placed-logo.jpg",
    role: "Technical Intern",
    division: "Product & Technology Division",
    companyLocation: "PLACED · Remote",
    duration: "12 Sep 2026 – 12 Jan 2027",
    platforms: "Website & Android App · Frontend, Backend & Supabase",
    duties: [
      "Technical Implementation — main engineering work across frontend, backend, and Supabase.",
      "Development Support — continuous engineering support across website and Android application.",
      "Testing & Debugging — functional verification, edge-case reproduction, and debugging.",
      "Research & Documentation — technical research and structured system documentation.",
    ],
    logoType: "placed",
    stageNum: "02 / 05 · INTERNSHIP",
    stageTitle: "Technical Intern · Product & Tech",
    stageSub: "Remote Technical Internship spanning Website & Android App architecture across Frontend, Backend, and Supabase.",
    stagePills: ["Remote", "12 Sep 2026 – 12 Jan 2027", "Supabase", "Website + Android App"],
  },
  {
    id: "srh",
    tabLabel: "Smart Road Healer",
    tabThumb: "assets/images/smart-road-healer.png",
    role: "Student Researcher & Co-Author",
    division: "Smart Road Healer · Pothole Detection & Automated Repair",
    companyLocation: "HuT Labs · Amrita Vishwa Vidyapeetham, Nagercoil",
    duration: "2025 – Present",
    platforms: "YOLOv8n · R3 Digital Assembly · Raspberry Pi & Arduino Uno",
    duties: [
      "Co-authored IEEE manuscript on pothole detection, dimension estimation, and camera-to-outlet handoff for automated road repair.",
      "YOLOv8n evaluation: 100-epoch run reached 0.721 peak val mAP@0.50 (5-image set); independent 665-image rescore matched 452 / 1,163 boxes at 0.25 conf.",
      "Derived 33 mm press and 281 mm trailing roller advances in the R3 assembly with 115200-baud Pi-to-Arduino Uno USB serial interface.",
      "Physical depth recovery, closed-loop positioning, and bench discharge trials remain planned next steps.",
    ],
    logoType: "srh",
    stageNum: "03 / 05 · HUT LABS RESEARCH",
    stageTitle: "Smart Road Healer (HuT Labs)",
    stageSub: "Four-wheel intelligent pothole detection, dimension estimation, and automated repair platform studied under HuT Labs, Amrita Nagercoil.",
    stagePills: ["HuT Labs", "YOLOv8n", "IEEE Manuscript", "Pi + Arduino Uno"],
  },
  {
    id: "sih",
    tabLabel: "SIH 2024–25",
    tabThumb: "assets/images/Hack1.jpg",
    role: "Team Leader & Map Software Lead",
    division: "Smart India Hackathon (Software & Hardware)",
    companyLocation: "Amrita Nagercoil · Inter-Campus Selected",
    duration: "2024 – 2025",
    platforms: "Team TH1589 (Elite Hexagon) · Team TH25 (Recurverse)",
    duties: [
      "SIH 2024 (TH1589 / SIH1589): Led Elite Hexagon shipping digital agricultural supply chain platform.",
      "SIH 2025 (TH25 / 25085): Built map integration software & app workflow for Recurverse — an AI-driven IoT water leakage detection system for public pipelines (Jal Jeevan Mission).",
      "Both teams earned inter-campus round selections across consecutive years.",
    ],
    logoType: "sih",
    stageNum: "04 / 05 · NATIONAL HACKATHONS",
    stageTitle: "2x SIH Campus Selections",
    stageSub: "Selected across both Software (2024, Team TH1589) and Hardware/IoT Map Integration (2025, Team TH25).",
    stagePills: ["Team TH1589", "SIH1589", "Team TH25", "PS 25085"],
  },
  {
    id: "utc",
    tabLabel: "SMART × UTC",
    tabThumb: "assets/images/Us.png",
    role: "Collaborating Researcher (Team T28)",
    division: "Industrial Collaborative Opportunity Project",
    companyLocation: "SMART Center Amritapuri × UTC Chattanooga, US",
    duration: "2025 – Ongoing",
    platforms: "Sustainable Mobility & Research Alliance",
    duties: [
      "Selected team T28 partnering with Sustainable Mobility Automotive Research Technology (SMART) Center, Amritapuri.",
      "Collaborating with The University of Tennessee at Chattanooga (UTC), US on sustainable mobility technology.",
    ],
    logoType: "utc",
    stageNum: "05 / 05 · GLOBAL RESEARCH",
    stageTitle: "SMART Center × UTC (T28)",
    stageSub: "International research collaboration on sustainable mobility and automotive engineering.",
    stagePills: ["Team T28", "SMART Amritapuri", "UTC Chattanooga, US"],
  },
];

const JOURNEY_DATA = [
  {
    id: "01",
    year: "2020 – 2021",
    category: "Foundations",
    categoryLabel: "ACADEMIC FOUNDATION",
    icon: "school",
    title: "Matriculation (SSC)",
    org: "Bashyam Public School · Guntur",
    badge: "10.0 CGPA",
    desc: "Graduated secondary school with a perfect 10 CGPA, establishing core discipline and passion for mathematics, analytical reasoning, and computer science.",
    highlight: "Scored 10/10 Grade Points",
    accent: "signal",
  },
  {
    id: "02",
    year: "2022 – 2024",
    category: "Higher Secondary",
    categoryLabel: "PRE-UNIVERSITY",
    icon: "atom",
    title: "Intermediate (MPC)",
    org: "Sri Chaitanya Junior College · Guntur",
    badge: "Score: 77.0%",
    desc: "Completed intermediate curriculum with Mathematics, Physics, and Chemistry, cultivating structured problem-solving speed and algorithmic thinking.",
    highlight: "Core STEM Specialization",
    accent: "sky",
  },
  {
    id: "03",
    year: "2024 – Present",
    category: "Undergraduate",
    categoryLabel: "HIGHER EDUCATION",
    icon: "graduation-cap",
    title: "B.Tech in Computer Science & Engineering",
    org: "Amrita Vishwa Vidyapeetham · Nagercoil",
    badge: "CGPA 8.11",
    desc: "Currently in 3rd Year (6th Sem). Actively architecting full-stack web platforms, leading campus hackathon teams, and conducting IoT sensor research.",
    highlight: "Consistently Top Academic Standing",
    accent: "signal",
  },
  {
    id: "04",
    year: "Sep 2024",
    category: "Shipped Platform",
    categoryLabel: "PRODUCTION SOFTWARE",
    icon: "seedling",
    title: "MirchiYard Platform",
    org: "Production Agri-Tech Solution",
    badge: "First Shipped Product",
    desc: "Shipped first full-stack production platform for real agricultural communities, integrating market mandi information, government schemes, and structured data handling.",
    highlight: "Live Production Deployment for Farmers",
    accent: "ember",
  },
  {
    id: "05",
    year: "2024",
    category: "Hackathon & Leadership",
    categoryLabel: "NATIONAL COMPETITION",
    icon: "trophy",
    title: "SIH 2024 — Team Leader",
    org: "Smart India Hackathon · Software Edition",
    badge: "Inter-Campus Selection",
    desc: "Led team 'Elite Hexagon' (Team ID: TH1589) tackling Problem Statement SIH1589 — an end-to-end digital platform for agricultural supply chain and market digitization.",
    highlight: "Selected from Competitive Campus Round",
    accent: "ember",
  },
  {
    id: "06",
    year: "Feb – Apr 2025",
    category: "Institutional Web",
    categoryLabel: "CAMPUS ENGINEERING",
    icon: "university",
    title: "AVVP Nagercoil Official Site",
    org: "Amrita Vishwa Vidyapeetham Campus",
    badge: "Official Campus Platform",
    desc: "Designed and engineered the official responsive institutional website for Nagercoil Campus, featuring academic curricula, campus facilities, and streamlined user inquiries.",
    highlight: "Delivered Complete Institutional UX",
    accent: "signal",
  },
  {
    id: "07",
    year: "Jul 2025",
    category: "Full-Stack Portal",
    categoryLabel: "ACADEMIC SYSTEM",
    icon: "laptop-code",
    title: "IKS Academic Research Platform",
    org: "Indian Knowledge Systems Research",
    badge: "Role-Based Access",
    desc: "Engineered an academic submission portal enabling students to submit research papers with an administrative approval pipeline, role-based permissions, and dashboards.",
    highlight: "Role-Based Multi-Tier Architecture",
    accent: "sky",
  },
  {
    id: "08",
    year: "Sep 2025",
    category: "IoT & Telemetry",
    categoryLabel: "HARDWARE & SOFTWARE",
    icon: "microchip",
    title: "SIH 2025 + HUT Lab",
    org: "Smart India Hackathon · Hardware Edition",
    badge: "Hardware Selection",
    desc: "Engineered real-time map integration and app workflows for 'Recurverse' (Team TH25, PS 25085) — an AI-driven IoT water leakage detection system for public pipelines aligned with the Jal Jeevan Mission.",
    highlight: "IoT Hardware & Geospatial Mapping",
    accent: "ember",
  },
  {
    id: "09",
    year: "2025 – Ongoing",
    category: "Global Research",
    categoryLabel: "INTERNATIONAL ALLIANCE",
    icon: "globe-americas",
    title: "Industrial Collaborative Opportunity Project",
    org: "SMART Center & UTC, Chattanooga (US)",
    badge: "Selected Team (T28)",
    desc: "Selected as team T28 to collaborate with Sustainable Mobility Automotive Research Technology (SMART) Center and The University of Tennessee at Chattanooga on advanced mobility research.",
    highlight: "International Research Partnership",
    accent: "signal",
  },
  {
    id: "10",
    year: "Jan 2026 – Present",
    category: "Core Systems & Commerce",
    categoryLabel: "CURRENT FLAGSHIP WORK",
    icon: "route",
    title: "SRITEVA Store, Rapid Routes & PLACED",
    org: "Full-Stack Engineering & Industry Internship",
    badge: "Active Builds",
    desc: "Launched full-stack commerce platform sriteva.com, developed Rapid Routes GPS calibration tooling, and contributing at PLACED (12 Sep 2026 – 12 Jan 2027) across web, backend, and Supabase.",
    highlight: "Production Storefront + Industry Engineering",
    accent: "signal",
  },
];

const GITHUB_USER = "sravan9116";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

/* =====================================================================
   INLINE SVG ICON SETS & LOGO RENDERERS
   ===================================================================== */
function getSkillSvg(name, color) {
  const icons = {
    Python: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5c-4.1 0-3.8 1.8-3.8 1.8v2.1h3.9v.7H6.8S4 6.8 4 10.9c0 4 2.4 3.9 2.4 3.9h1.5v-2c0-1.4 1.2-2.6 2.6-2.6h4.2c1.2 0 2.2-1 2.2-2.2V4.7S17.2 2.5 12 2.5Zm-1.8 1.6a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z" fill="${color}"/><path d="M12 21.5c4.1 0 3.8-1.8 3.8-1.8v-2.1h-3.9v-.7h5.3s2.8.3 2.8-3.8c0-4-2.4-3.9-2.4-3.9h-1.5v2c0 1.4-1.2 2.6-2.6 2.6H9.3c-1.2 0-2.2 1-2.2 2.2v3.3s-.3 2.2 4.9 2.2Zm1.8-1.6a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" fill="#eab308"/></svg>`,
    Java: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 17.5c3.5.7 7 .3 8.5-.7M7.5 14.5c3.8.9 7.8.5 9.5-.5" stroke="${color}" stroke-width="1.7" stroke-linecap="round"/><path d="M11.5 3.5c1.5 1.8-1.8 3.2-.2 5.2M14.5 4.2c1.2 1.4-1.4 2.6-.1 4.2" stroke="#2563eb" stroke-width="1.5" stroke-linecap="round"/><path d="M6.5 10.5h9.5a2 2 0 0 1 2 2v1a4.5 4.5 0 0 1-4.5 4.5h-4A4.5 4.5 0 0 1 5 13.5v-1a2 2 0 0 1 1.5-2Zm11.5.5h1.5a1.5 1.5 0 0 1 0 3H18" stroke="${color}" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    HTML: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 3.5h15l-1.4 15.2L12 20.8l-6.1-2.1L4.5 3.5Z" stroke="${color}" stroke-width="1.7" stroke-linejoin="round"/><path d="M8.5 8.5h7l-.3 3h-6.4l.4 3.6 2.8.8 2.8-.8.2-1.8" stroke="#141417" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    CSS: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 3.5h15l-1.4 15.2L12 20.8l-6.1-2.1L4.5 3.5Z" stroke="${color}" stroke-width="1.7" stroke-linejoin="round"/><path d="M8.3 8.5h7.4l-5.6 3h5.2l-.4 3.8-2.9.8-2.9-.8-.2-1.6" stroke="#141417" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    JavaScript: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="${color}" stroke-width="1.7"/><path d="M10.5 10.5v5a1.8 1.8 0 0 1-3 .8M16.8 11.2c-.5-.6-1.4-.8-2.2-.4-.8.4-.9 1.4-.1 1.9l1.7.9c1 .5.9 2-.3 2.4-1 .3-2-.1-2.5-.8" stroke="${color}" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    "React.js": `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="2.1" fill="${color}"/><ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="${color}" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" stroke="${color}" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" stroke="${color}" stroke-width="1.5"/></svg>`,
    "Node.js": `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.8 19.8 7.3v9.4L12 21.2l-7.8-4.5V7.3L12 2.8Z" stroke="${color}" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.5 15V9l5 6V9" stroke="#141417" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    PostgreSQL: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="${color}" stroke-width="1.7"/><path d="M5 6.5v10.5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6.5" stroke="${color}" stroke-width="1.7"/><path d="M5 11.8c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7" stroke="${color}" stroke-width="1.4"/></svg>`,
    MySQL: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="3" stroke="${color}" stroke-width="1.7"/><path d="M7.5 14.5V9.5l2.5 3 2.5-3v5M15 9.5l2 5m0-5-2 5" stroke="#141417" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    "Problem Solving": `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.7 10.7c.7.6 1.2 1.4 1.3 2.3h4.8c.1-.9.6-1.7 1.3-2.3A6 6 0 0 0 12 3Z" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    DSA: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="5.5" r="2.2" stroke="${color}" stroke-width="1.7"/><circle cx="6" cy="17.5" r="2.2" stroke="${color}" stroke-width="1.7"/><circle cx="18" cy="17.5" r="2.2" stroke="${color}" stroke-width="1.7"/><path d="M10.6 7.4 7.2 15.5M13.4 7.4l3.4 8.1M8.2 17.5h7.6" stroke="#141417" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  };
  return icons[name] || icons.DSA;
}

function getJourneyIconSvg(key) {
  const svgs = {
    school: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 3 8v12h18V8l-9-5Z"/><path d="M9 20v-5a3 3 0 0 1 6 0v5"/><circle cx="12" cy="10" r="1.4"/></svg>`,
    atom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="1.6" fill="currentColor"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-45 12 12)"/></svg>`,
    "graduation-cap": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9.5 12 4l10 5.5-10 5.5-10-5.5Z"/><path d="M6 12v5c0 1.8 2.7 3 6 3s6-1.2 6-3v-5"/><path d="M22 10v6"/></svg>`,
    seedling: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21V9"/><path d="M12 12c-4.5 0-7-2.5-7-6.5 4.2 0 7 2.2 7 6.5Z"/><path d="M12 14c4.5 0 7-2.5 7-6.5-4.2 0-7 2.2-7 6.5Z"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v5a6 6 0 0 1-12 0V4Z"/><path d="M6 6H3.5A1.5 1.5 0 0 0 2 7.5v1A3.5 3.5 0 0 0 5.5 12H6"/><path d="M18 6h2.5A1.5 1.5 0 0 1 22 7.5v1A3.5 3.5 0 0 1 18.5 12H18"/><path d="M12 15v5M8 20h8"/></svg>`,
    university: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h18L12 4 3 10Z"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 18h18M2 21h20"/></svg>`,
    "laptop-code": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4.5" width="16" height="11" rx="1.5"/><path d="M2 18.5h20"/><path d="m10 8.5-2 1.8 2 1.8M14 8.5l2 1.8-2 1.8"/></svg>`,
    microchip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/></svg>`,
    "globe-americas": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.5 9.5h17M3.5 14.5h17M12 3a13 13 0 0 0 0 18M12 3a13 13 0 0 1 0 18"/></svg>`,
    route: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H14a3.5 3.5 0 0 0 0-7h-4a3.5 3.5 0 0 1 0-7h5.5"/></svg>`,
    rocket: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c1-4 4-8 10-12 2.5-1.5 4.5-1.5 4.5-1.5s0 2-1.5 4.5C14 16 10 19 6 20l-1-1Z"/><path d="M9 15 4 14l3-3M14 15l1 5 3-3"/></svg>`,
    award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5.5"/><path d="m9 14-1 7 4-2 4 2-1-7"/></svg>`,
    "satellite-dish": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 10a9 9 0 0 0 9 9l4-4a9 9 0 0 0-9-9l-4 4Z"/><path d="m13 11 4-4M14 4a6 6 0 0 1 6 6M6 20h10"/></svg>`,
  };
  return svgs[key] || svgs.route;
}

function getBrandLogoMarkup(type) {
  if (type === "placed") {
    return `
      <div class="placed-logo-wrap">
        <img src="https://www.placededu.com/placeduplogo.jpg" alt="PLACED official logo" class="placed-logo-img"
             onerror="this.onerror=null;this.src='assets/images/placed-logo.jpg';">
      </div>
    `;
  }
  if (type === "sriteva") {
    return `<img src="https://www.sriteva.com/assets/brand/logo.png" alt="SRITEVA official logo" class="sriteva-stage-logo" onerror="this.onerror=null;this.src='assets/images/sriteva-logo.png';">`;
  }
  if (type === "srh") {
    return `
      <div class="placed-logo-wrap srh-stage-wrap">
        <img src="assets/images/smart-road-healer.png" alt="Smart Road Healer 3D robot model — HuT Labs" class="srh-stage-logo">
      </div>
    `;
  }
  if (type === "sih") {
    return `
      <div style="display:flex;align-items:center;gap:12px;">
        <img src="assets/images/Hack1.jpg" alt="SIH 2024 Cohort" class="partner-logo" style="height:56px;">
        <img src="assets/images/Hack2.jpg" alt="SIH 2025 Presentation" class="partner-logo" style="height:56px;">
      </div>
    `;
  }
  return `
    <div style="display:flex;align-items:center;gap:12px;">
      <img src="assets/images/Hut.jpg" alt="SMART Center Amritapuri" class="partner-logo" style="height:56px;">
      <img src="assets/images/Us.png" alt="University of Tennessee at Chattanooga logo" class="partner-logo" style="height:56px;">
    </div>
  `;
}

/* =====================================================================
   BUILD SECTIONS
   ===================================================================== */
function buildWorkShowcase() {
  const cardsEl = document.getElementById("projectList");
  const indexEl = document.getElementById("workIndexList");
  if (!cardsEl || !indexEl) return;

  cardsEl.innerHTML = WORK_DATA.map(
    (p, i) => `
      <article class="work-card" id="work-${i}" data-work-index="${i}" style="--card-i:${i}">
        <div class="work-card-top">
          <span class="work-tab-pill">${p.tab}</span>
          <span class="work-metric-badge">${p.badge}</span>
        </div>
        <div class="work-card-media">
          <img src="${p.img}" alt="${p.name} UI showcase mockup"${p.fallbackImg ? ` onerror="this.onerror=null;this.src='${p.fallbackImg}';"` : ""}>
        </div>
        <div class="work-card-foot">
          <div>
            <p class="work-card-meta mono">${p.num} · ${p.meta}</p>
            <h3>${p.name}</h3>
            <p class="work-card-desc">${p.description}</p>
          </div>
          <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="work-card-cta">${p.ctaLabel}</a>
        </div>
      </article>
    `
  ).join("");

  indexEl.innerHTML = WORK_DATA.map(
    (p, i) => `
      <li>
        <button type="button" class="work-index-btn ${i === 0 ? "active" : ""}" data-jump-work="${i}">
          <span class="work-index-label">
            <span class="work-index-arrow">${i === 0 ? "←" : p.num}</span>
            <span>${p.name}</span>
          </span>
          <span class="work-index-chip" aria-hidden="true">View ↗</span>
        </button>
      </li>
    `
  ).join("");

  indexEl.querySelectorAll("[data-jump-work]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-jump-work"), 10);
      window.dispatchEvent(new CustomEvent("portfolio:jump-work", { detail: { idx } }));
    });
  });
}

function initExperienceHub() {
  const hubGrid = document.getElementById("placed");
  const trackEl = document.getElementById("expScrollTrack");
  const strip = document.getElementById("expSelectorStrip");
  const specsCol = document.getElementById("expSpecsCol");
  const brandStage = document.getElementById("expBrandStage");
  const stepEl = document.getElementById("expStepIndicator");
  const progressFill = document.getElementById("expProgressFill");
  const prevBtn = document.getElementById("expPrevBtn");
  const nextBtn = document.getElementById("expNextBtn");
  if (!strip || !specsCol || !brandStage) {
    return { setRoleFromScroll() { }, getActiveIdx: () => 0 };
  }

  let activeIdx = 0;

  strip.innerHTML = EXPERIENCE_DATA.map(
    (item, i) => `
      <button type="button" role="tab" aria-selected="${i === 0}" class="exp-tab-pill ${i === 0 ? "active" : ""}" data-exp-tab="${i}">
        <img src="${item.tabThumb}"${item.tabThumbFallback ? ` onerror="this.onerror=null;this.src='${item.tabThumbFallback}';"` : ""} alt="" aria-hidden="true">
        <span>${item.tabLabel}</span>
      </button>
    `
  ).join("");

  function renderRole(idx, animateSwitch = true) {
    const nextIdx = ((idx % EXPERIENCE_DATA.length) + EXPERIENCE_DATA.length) % EXPERIENCE_DATA.length;
    if (nextIdx === activeIdx && animateSwitch && specsCol.children.length > 0) return;
    activeIdx = nextIdx;
    const item = EXPERIENCE_DATA[activeIdx];

    if (animateSwitch && hubGrid && !prefersReducedMotion) {
      hubGrid.classList.add("is-switching");
      requestAnimationFrame(() => {
        setTimeout(() => hubGrid.classList.remove("is-switching"), 150);
      });
    }

    strip.querySelectorAll("[data-exp-tab]").forEach((b, i) => {
      const isAct = i === activeIdx;
      b.classList.toggle("active", isAct);
      b.setAttribute("aria-selected", String(isAct));
    });

    specsCol.innerHTML = `
      <div class="spec-row-card">
        <span class="spec-kicker">ROLE</span>
        <div class="spec-value">${item.role} · ${item.division}</div>
      </div>
      <div class="spec-row-card">
        <span class="spec-kicker">COMPANY · LOCATION</span>
        <div class="spec-value">${item.companyLocation}</div>
      </div>
      <div class="spec-row-card">
        <span class="spec-kicker">DURATION</span>
        <div class="spec-value">${item.duration}</div>
      </div>
      <div class="spec-row-card">
        <span class="spec-kicker">SCOPE</span>
        <div class="spec-value">${item.platforms}</div>
      </div>
      <div class="spec-row-card">
        <span class="spec-kicker">HIGHLIGHTS</span>
        <ul class="spec-list">
          ${item.duties.map((d) => `<li>${d}</li>`).join("")}
        </ul>
      </div>
    `;

    brandStage.innerHTML = `
      <span class="exp-stage-num mono">${item.stageNum}</span>
      <div class="brand-logo-stage-box">${getBrandLogoMarkup(item.logoType)}</div>
      <h3>${item.stageTitle}</h3>
      <p class="exp-brand-sub">${item.stageSub}</p>
      <div class="exp-brand-pills">
        ${item.stagePills.map((p) => `<span>${p}</span>`).join("")}
      </div>
      ${item.link ? `<a href="${item.link}" target="_blank" rel="noopener noreferrer" class="mode-pill mode-pill--solid">Visit ${item.tabLabel} ↗</a>` : ""}
    `;

    if (stepEl) stepEl.textContent = `0${activeIdx + 1} / 0${EXPERIENCE_DATA.length}`;
    if (progressFill) progressFill.style.width = `${((activeIdx + 1) / EXPERIENCE_DATA.length) * 100}%`;
  }

  function jumpToRole(targetIdx) {
    const idx = ((targetIdx % EXPERIENCE_DATA.length) + EXPERIENCE_DATA.length) % EXPERIENCE_DATA.length;
    if (trackEl && (window.innerWidth > 1020 || window.innerHeight >= 620) && !prefersReducedMotion) {
      const rect = trackEl.getBoundingClientRect();
      const trackTop = rect.top + window.scrollY;
      const maxTravel = Math.max(0, trackEl.offsetHeight - window.innerHeight);
      if (maxTravel > 60) {
        const segP = (idx + 0.35) / EXPERIENCE_DATA.length;
        renderRole(idx, true);
        window.scrollTo({ top: trackTop + segP * maxTravel, behavior: "smooth" });
        return;
      }
    }
    renderRole(idx, true);
  }

  strip.querySelectorAll("[data-exp-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      jumpToRole(parseInt(btn.getAttribute("data-exp-tab"), 10));
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => jumpToRole(activeIdx - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => jumpToRole(activeIdx + 1));

  renderRole(0, false);

  return {
    setRoleFromScroll(idx) {
      renderRole(idx, true);
    },
    getActiveIdx: () => activeIdx,
  };
}

function buildOrbitGaugeSvg() {
  const svg = document.getElementById("orbitGaugeSvg");
  if (!svg) return;
  const ticks = [];
  const total = 48;
  for (let i = 0; i < total; i++) {
    const angle = (i * 360) / total;
    const rad = (angle * Math.PI) / 180;
    const r1 = i % 4 === 0 ? 114 : 119;
    const r2 = 126;
    const x1 = (130 + r1 * Math.cos(rad)).toFixed(1);
    const y1 = (130 + r1 * Math.sin(rad)).toFixed(1);
    const x2 = (130 + r2 * Math.cos(rad)).toFixed(1);
    const y2 = (130 + r2 * Math.sin(rad)).toFixed(1);
    ticks.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${i % 4 === 0 ? "#141417" : "#a1a1aa"}" stroke-width="${i % 4 === 0 ? "2" : "1.2"}" stroke-linecap="round"/>`);
  }
  svg.innerHTML = `
    <circle cx="130" cy="130" r="102" stroke="rgba(20,20,23,0.12)" stroke-width="1" stroke-dasharray="4 5"/>
    <circle cx="130" cy="130" r="88" stroke="rgba(20,20,23,0.06)" stroke-width="1"/>
    ${ticks.join("")}
  `;
}

function buildSkills() {
  const leftEl = document.getElementById("constellationLeft");
  const rightEl = document.getElementById("constellationRight");
  const inspectorName = document.getElementById("inspectorName");
  const inspectorDesc = document.getElementById("inspectorDesc");
  const orbitCountNum = document.getElementById("orbitCountNum");
  if (!leftEl || !rightEl) return { selectByVisibleIndex() { }, clearUserPin() { } };

  const renderChip = (s, i, sideDir) => `
    <button type="button" class="skill-node" data-group="${s.group}" data-skill-idx="${i}" data-cloud-side="${sideDir}">
      <span class="skill-icon">${getSkillSvg(s.name, s.color)}</span>
      <span>${s.name}<span class="cat"> / ${s.cat}</span></span>
    </button>
  `;

  leftEl.innerHTML = SKILLS_DATA.slice(0, 6).map((s, i) => renderChip(s, i, -1)).join("");
  rightEl.innerHTML = SKILLS_DATA.slice(6).map((s, i) => renderChip(s, i + 6, 1)).join("");

  const allNodes = [...document.querySelectorAll(".skill-node")];
  let userHovered = false;
  let lastAutoIdx = -1;

  function selectSkill(idx) {
    const s = SKILLS_DATA[idx];
    if (!s) return;
    allNodes.forEach((n) => n.classList.toggle("is-selected", parseInt(n.getAttribute("data-skill-idx"), 10) === idx));
    if (inspectorName) inspectorName.textContent = `${s.name} · ${s.cat}`;
    if (inspectorDesc) inspectorDesc.textContent = s.note;
  }

  allNodes.forEach((btn) => {
    const idx = parseInt(btn.getAttribute("data-skill-idx"), 10);
    btn.addEventListener("click", () => {
      userHovered = true;
      selectSkill(idx);
    });
    btn.addEventListener("mouseenter", () => {
      userHovered = true;
      selectSkill(idx);
    });
    btn.addEventListener("mouseleave", () => {
      userHovered = false;
    });
    btn.addEventListener("focus", () => {
      userHovered = true;
      selectSkill(idx);
    });
    btn.addEventListener("blur", () => {
      userHovered = false;
    });
  });

  const filterButtons = document.querySelectorAll(".filter-chip");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      let visibleCount = 0;
      allNodes.forEach((node) => {
        const group = node.getAttribute("data-group");
        const hide = filter !== "all" && group !== filter;
        node.hidden = hide;
        if (!hide) visibleCount += 1;
      });
      lastAutoIdx = -1;
      if (orbitCountNum) orbitCountNum.textContent = String(visibleCount);
      window.dispatchEvent(new Event("portfolio:relayout"));
    });
  });

  return {
    selectByVisibleIndex(visIdx) {
      if (userHovered) return;
      const visNodes = allNodes.filter((n) => !n.hidden);
      if (!visNodes.length) return;
      const clamped = clamp(visIdx, 0, visNodes.length - 1);
      const dataIdx = parseInt(visNodes[clamped].getAttribute("data-skill-idx"), 10);
      if (dataIdx !== lastAutoIdx) {
        lastAutoIdx = dataIdx;
        selectSkill(dataIdx);
      }
    },
  };
}

function buildJourney() {
  const badgesEl = document.getElementById("journeyBadges");
  if (badgesEl) {
    const badges = [
      { icon: "graduation-cap", label: "CSE '27 · 6th Sem · CGPA 8.11" },
      { icon: "rocket", label: "6 Shipped Systems" },
      { icon: "award", label: "2x SIH Selections" },
      { icon: "satellite-dish", label: "SRITEVA + PLACED + GPS" },
    ];
    badgesEl.innerHTML = badges
      .map((b) => `<span class="j-badge">${getJourneyIconSvg(b.icon)}<span>${b.label}</span></span>`)
      .join("");
  }

  const el = document.getElementById("journeyList");
  if (!el) return;
  el.innerHTML = JOURNEY_DATA.map((m, i) => {
    const side = i % 2 === 0 ? "left" : "right";
    const accent = m.accent || "signal";
    return `
      <article class="c-milestone" data-side="${side}" data-index="${m.id}">
        <div class="c-meta-side" data-scrub-card>
          <div class="c-time-pill">
            <span class="c-time-dot c-dot--${accent}"></span>
            <span class="c-time-text">${m.year}</span>
          </div>
          <span class="c-category-label">${m.categoryLabel}</span>
        </div>

        <div class="c-node-anchor">
          <div class="c-node c-node--${accent}">
            <div class="c-node-core">
              ${getJourneyIconSvg(m.icon)}
            </div>
          </div>
        </div>

        <div class="c-card-side">
          <div class="c-card" data-scrub-card data-side="${side}">
            <div class="c-card-header">
              <div class="c-card-tags">
                <span class="c-tag">${m.category}</span>
                ${m.badge ? `<span class="c-badge-pill">${m.badge}</span>` : ""}
              </div>
              <div class="c-mobile-time">
                <span class="c-time-dot c-dot--${accent}"></span>
                ${m.year}
              </div>
            </div>

            <h3 class="c-card-title">${m.title}</h3>
            <p class="c-card-org">${m.org}</p>
            <p class="c-card-desc">${m.desc}</p>
            ${m.highlight ? `<div class="c-card-footer"><svg class="ui-icon ui-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg><span>${m.highlight}</span></div>` : ""}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

/* =====================================================================
   HERO PER-LETTER 3D ROLL + REVERSIBLE SCROLL SCRUBBING
   Portrait stays 100% upright (0deg), proportional, and cursor-stable.
   ===================================================================== */
function initHeroWordRoller() {
  const wordEl = document.getElementById("backdropWordPrimary");
  const modeToggle = document.getElementById("heroModeToggle");
  const headlineEl = document.getElementById("heroHeadline");
  const subEl = document.getElementById("heroSubText");
  const statusEl = document.getElementById("heroStatusText");
  if (!wordEl) return;

  const autoWords = ["PORTFOLIO", "DEVELOPER", "ENGINEER", "BUILDER"];
  let idx = 0;
  let currentWord = "PORTFOLIO";
  let isRolling = false;
  let modePaused = false;
  let hoverPaused = false;
  let modeResumeTimer = null;
  let pendingTimers = [];

  function clearHoverWave() {
    wordEl.classList.remove("is-hovering");
    wordEl.querySelectorAll(".roll-slot").forEach((s) => {
      s.classList.remove("is-hovered", "is-near-1", "is-near-2");
    });
  }

  function applyHoverWave(hoverIdx) {
    const slots = [...wordEl.querySelectorAll(".roll-slot")];
    if (!slots.length) return;
    wordEl.classList.add("is-hovering");
    slots.forEach((slot, i) => {
      const dist = Math.abs(i - hoverIdx);
      slot.classList.toggle("is-hovered", dist === 0);
      slot.classList.toggle("is-near-1", dist === 1);
      slot.classList.toggle("is-near-2", dist === 2);
    });
  }

  if (!prefersReducedMotion) {
    wordEl.addEventListener("pointermove", (e) => {
      const slot = e.target.closest(".roll-slot");
      if (!slot || !wordEl.contains(slot)) return;
      const slots = [...wordEl.querySelectorAll(".roll-slot")];
      const hIdx = slots.indexOf(slot);
      if (hIdx >= 0) {
        hoverPaused = true;
        applyHoverWave(hIdx);
      }
    });

    wordEl.addEventListener("pointerleave", () => {
      hoverPaused = false;
      clearHoverWave();
    });

    wordEl.addEventListener("click", () => {
      idx = (idx + 1) % autoWords.length;
      clearHoverWave();
      rollToWord(autoWords[idx], true);
    });
  }

  function clearRollTimers() {
    pendingTimers.forEach((t) => clearTimeout(t));
    pendingTimers = [];
  }

  function renderLetters(word, cls = "") {
    wordEl.innerHTML = word
      .split("")
      .map((ch) => `<span class="roll-slot"><span class="roll-char${cls ? " " + cls : ""}">${ch}</span></span>`)
      .join("");
  }

  function rollToWord(nextWord, force = false) {
    if (!nextWord) return;
    if (nextWord === currentWord && !force) return;
    if (isRolling && !force) return;
    clearRollTimers();
    currentWord = nextWord;
    if (prefersReducedMotion) {
      renderLetters(nextWord);
      isRolling = false;
      return;
    }
    isRolling = true;
    const oldChars = [...wordEl.querySelectorAll(".roll-char")];
    oldChars.forEach((span, i) => {
      pendingTimers.push(setTimeout(() => span.classList.add("is-out"), i * 24));
    });

    pendingTimers.push(
      setTimeout(() => {
        renderLetters(nextWord, "is-entering");
        const newChars = [...wordEl.querySelectorAll(".roll-char")];
        requestAnimationFrame(() => {
          newChars.forEach((span, i) => {
            pendingTimers.push(setTimeout(() => span.classList.remove("is-entering"), i * 26));
          });
        });
        pendingTimers.push(
          setTimeout(() => {
            isRolling = false;
          }, newChars.length * 26 + 340)
        );
      }, oldChars.length * 24 + 150)
    );
  }

  renderLetters("PORTFOLIO");

  if (modeToggle) {
    const btns = [...modeToggle.querySelectorAll("[data-hero-mode]")];
    const modeCopy = {
      builder: {
        word: "BUILDER",
        headline: 'I architect systems.<br><span class="muted-phrase">I build end to end.</span>',
        sub: "Shipping full-stack web apps, Supabase backends, GPS routing tools, and real commerce stores.",
        status: "Builder mode · PLACED Intern · sriteva.com · 2x SIH",
      },
      portfolio: {
        word: "PORTFOLIO",
        headline: 'I design in code.<br><span class="muted-phrase">I ship live products.</span>',
        sub: "Vundela Sravan Sri Siva Kumar Reddy — building full-stack platforms, commerce stores, and GPS tools end to end.",
        status: "Sravan Reddy · 6th Sem · CGPA 8.11 · Open to roles",
      },
    };

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-hero-mode");
        const cfg = modeCopy[mode];
        if (!cfg) return;

        modeToggle.classList.toggle("is-builder", mode === "builder");
        modeToggle.classList.toggle("is-portfolio", mode === "portfolio");
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });

        if (headlineEl) headlineEl.innerHTML = cfg.headline;
        if (subEl) subEl.textContent = cfg.sub;
        if (statusEl) statusEl.textContent = cfg.status;

        modePaused = true;
        clearTimeout(modeResumeTimer);
        rollToWord(cfg.word, true);
        modeResumeTimer = setTimeout(() => {
          modePaused = false;
        }, 5200);
      });
    });
  }

  if (prefersReducedMotion) return;

  // Immediate first roll so user sees the 3D cylinder effect right away
  setTimeout(() => {
    if (!modePaused && !hoverPaused && window.scrollY < 320) {
      idx = 1;
      rollToWord(autoWords[idx]);
    }
  }, 950);

  setInterval(() => {
    if (modePaused || hoverPaused || window.scrollY > 360) return;
    idx = (idx + 1) % autoWords.length;
    rollToWord(autoWords[idx]);
  }, 2700);
}

function initScroll3D(expApi, skillsApi) {
  const navFill = document.getElementById("navProgressFill");
  const navLinks = document.querySelectorAll(".topnav-links a");
  const sections = document.querySelectorAll(".section[id]");
  const heroTextGroup = document.getElementById("heroTextGroup");
  const heroMetricsGroup = document.getElementById("heroMetricsGroup");
  const backdropWord = document.getElementById("backdropWordPrimary");
  const orbitChips = [...document.querySelectorAll(".orbit-chip")];
  const scrollCue = document.getElementById("scrollCue");
  const orbitSvg = document.getElementById("orbitGaugeSvg");
  const workCards = [...document.querySelectorAll(".work-card")];
  const workBtns = [...document.querySelectorAll("[data-jump-work]")];
  const workItems = [...document.querySelectorAll("#workIndexList li")];
  const workCounter = document.getElementById("workCounter");
  const workCounterReel = document.getElementById("workCounterReel");
  const expTrackEl = document.getElementById("expScrollTrack");
  const expProgressFill = document.getElementById("expProgressFill");
  const expBrandStage = document.getElementById("expBrandStage");
  const expSpecsCol = document.getElementById("expSpecsCol");
  const expBranches = [...document.querySelectorAll("#expConnectorSvg .exp-branch")];
  const toolkitTrackEl = document.getElementById("toolkitScrollTrack");
  const skillNodes = [...document.querySelectorAll(".skill-node")];
  const mapTrackEl = document.getElementById("recognitions");
  const mapPinCards = [...document.querySelectorAll(".map-pin-card")];
  const mapTethers = [...document.querySelectorAll(".map-tether")];
  const mapPins = [...document.querySelectorAll(".map-pulse-pin")];
  const mapPinLabels = [...document.querySelectorAll(".map-pin-label")];
  const scrubCards = [...document.querySelectorAll("[data-scrub-card]:not(.map-pin-card)")];
  const footerWordmark = document.getElementById("footerWordmark");

  const smooth = (t) => t * t * (3 - 2 * t);
  let tracks = {
    work: [],
    exp: null,
    toolkit: null,
    map: null,
    cards: [],
    skills: [],
    footer: null,
  };

  function measureScrollTracks() {
    [...workCards, ...scrubCards, ...skillNodes, ...mapPinCards].forEach((el) => {
      el.style.transform = "";
      el.style.opacity = "";
      el.style.pointerEvents = "";
    });
    if (footerWordmark) footerWordmark.style.transform = "";
    if (expBrandStage) expBrandStage.style.transform = "";

    const sy = window.scrollY;
    tracks.work = workCards.map((el, i) => {
      const prevPos = el.style.position;
      el.style.position = "static";
      const r = el.getBoundingClientRect();
      const docTop = r.top + sy;
      const height = r.height;
      el.style.position = prevPos;
      return { el, idx: i, docTop, height };
    });

    if (expTrackEl) {
      const r = expTrackEl.getBoundingClientRect();
      tracks.exp = { docTop: r.top + sy, height: expTrackEl.offsetHeight };
    }
    if (toolkitTrackEl) {
      const r = toolkitTrackEl.getBoundingClientRect();
      tracks.toolkit = { docTop: r.top + sy, height: toolkitTrackEl.offsetHeight };
    }
    if (mapTrackEl) {
      const r = mapTrackEl.getBoundingClientRect();
      tracks.map = { docTop: r.top + sy, height: mapTrackEl.offsetHeight };
    }

    tracks.cards = scrubCards.map((el) => {
      const r = el.getBoundingClientRect();
      const milestoneEl = el.closest(".c-milestone");
      const isMetaSide = el.classList.contains("c-meta-side");
      const cardSide = el.getAttribute("data-side") || milestoneEl?.getAttribute("data-side") || "";
      return {
        el,
        docTop: r.top + sy,
        height: r.height,
        tilt: parseFloat(el.getAttribute("data-tilt") || "0"),
        stagger: parseInt(el.getAttribute("data-stagger") || "0", 10),
        side: cardSide,
        isMetaSide,
        photoStable:
          !!el.querySelector('[data-photo-stable="true"]') ||
          el.getAttribute("data-photo-stable") === "true",
      };
    });

    const visibleSkills = skillNodes.filter((n) => !n.hidden);
    const orbitOffsets = [
      [-150, -90, -7],
      [-115, 25, 5],
      [-165, 95, -6],
      [-70, -110, 6],
      [-90, 120, -5],
      [-135, -15, 4],
      [140, -95, 7],
      [115, 20, -6],
      [165, 88, 5],
      [85, -108, -5],
      [125, 118, 6],
    ];
    tracks.skills = visibleSkills.map((el, idx) => {
      const r = el.getBoundingClientRect();
      const off = orbitOffsets[idx % orbitOffsets.length];
      return {
        el,
        docTop: r.top + sy,
        height: r.height,
        idx,
        side: parseFloat(el.getAttribute("data-cloud-side") || "1"),
        offX: off[0],
        offY: off[1],
        offR: off[2],
      };
    });

    if (footerWordmark) {
      const fr = footerWordmark.getBoundingClientRect();
      tracks.footer = { docTop: fr.top + sy, height: fr.height };
    }
  }

  window.addEventListener("portfolio:jump-work", (e) => {
    const idx = e.detail?.idx;
    const item = tracks.work[idx];
    if (!item) return;
    const targetY = window.innerWidth > 960 ? item.docTop - (82 + idx * 14) : item.docTop - 88;
    window.scrollTo({
      top: Math.max(0, targetY),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  });

  function scrubCurve(docTop, height, sy, vh, enterSettle, enterSpan, exitStart, exitSpan) {
    const natTop = docTop - sy;
    const natBottom = natTop + height;
    const enter = smooth(clamp((natTop - vh * enterSettle) / (vh * enterSpan), 0, 1));
    const exit = smooth(clamp((vh * exitStart - natBottom) / (vh * exitSpan), 0, 1));
    return { natTop, natBottom, enter, exit };
  }

  function resetMapDecor() {
    mapTethers.forEach((p) => p.classList.remove("is-active"));
    mapPins.forEach((p) => p.classList.remove("is-active"));
    mapPinLabels.forEach((l) => l.classList.remove("is-active"));
  }

  function onScrollFrame() {
    const sy = window.scrollY;
    const vh = window.innerHeight || 900;
    const vw = window.innerWidth || 1280;
    const isNarrow = vw <= 960;
    const isExpPinned = (vw > 1020 || vh >= 620) && !prefersReducedMotion;
    const isToolkitPinned = vw > 960 && !prefersReducedMotion;
    const isMapPinned = vw > 960 && !prefersReducedMotion;
    const docH = document.documentElement.scrollHeight - vh;
    const progress = docH > 0 ? clamp(sy / docH, 0, 1) : 0;

    if (navFill) navFill.style.width = (progress * 100).toFixed(1) + "%";
    if (scrollCue) scrollCue.style.opacity = sy > 60 ? "0" : "1";

    if (prefersReducedMotion) {
      if (heroTextGroup) {
        heroTextGroup.style.opacity = "1";
        heroTextGroup.style.transform = "";
      }
      if (heroMetricsGroup) {
        heroMetricsGroup.style.opacity = "1";
        heroMetricsGroup.style.transform = "";
      }
      if (backdropWord) backdropWord.style.transform = "";
      if (orbitSvg) orbitSvg.style.transform = "";
      if (expBrandStage) expBrandStage.style.transform = "";
      if (footerWordmark) {
        footerWordmark.style.opacity = "1";
        footerWordmark.style.transform = "";
      }
      orbitChips.forEach((c) => (c.style.transform = ""));
      tracks.work.forEach(({ el }) => {
        el.style.opacity = "1";
        el.style.transform = "";
      });
      tracks.cards.forEach(({ el }) => {
        el.style.opacity = "1";
        el.style.transform = "";
      });
      mapPinCards.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "";
        el.style.pointerEvents = "auto";
      });
      skillNodes.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "";
      });
      resetMapDecor();
    } else {
      // 1. Hero Left Copy, Metrics & Floating Chips Scrub (Portrait Cutout Stays 0deg Upright)
      const hp = clamp(sy / Math.max(400, vh * 0.65), 0, 1);
      const he = smooth(hp);
      if (heroTextGroup) {
        heroTextGroup.style.opacity = clamp(1 - he * 0.85, 0.14, 1).toFixed(3);
        heroTextGroup.style.transform =
          hp > 0.001
            ? `perspective(1200px) translate3d(0, ${(he * -26).toFixed(1)}px, ${(he * -110).toFixed(1)}px) rotateX(${(he * 9).toFixed(2)}deg)`
            : "";
      }
      if (heroMetricsGroup) {
        heroMetricsGroup.style.opacity = clamp(1 - he * 0.78, 0.2, 1).toFixed(3);
        heroMetricsGroup.style.transform =
          hp > 0.001 ? `translate3d(0, ${(he * 24).toFixed(1)}px, 0)` : "";
      }
      if (backdropWord) {
        backdropWord.style.transform =
          hp > 0.001
            ? `translate3d(0, ${(he * 38).toFixed(1)}px, 0) scale(${(1 - he * 0.07).toFixed(4)})`
            : "";
      }
      orbitChips.forEach((chip) => {
        const dir = parseFloat(chip.getAttribute("data-parallax-chip") || "1");
        chip.style.transform =
          hp > 0.001
            ? `translate3d(${(dir * he * 22).toFixed(1)}px, ${(he * -18).toFixed(1)}px, 0)`
            : "";
      });

      // 2. Work Stacked Card Deck + TRUE 3D Cylindrical Rolling Wheel & Digit Drum
      let activeWorkIdx = 0;
      let floatWorkIdx = 0;
      const isMobileDeck = isNarrow && vh >= 620;
      tracks.work.forEach(({ el, idx, docTop, height }) => {
        if (!isNarrow || isMobileDeck) {
          const stickyTop = isMobileDeck ? 74 + idx * 8 : 82 + idx * 14;
          const natTop = docTop - sy;
          if (natTop <= stickyTop + (isMobileDeck ? 110 : 140)) activeWorkIdx = idx;

          const enter = smooth(clamp((natTop - stickyTop) / (vh * 0.52), 0, 1));
          let covered = 0;
          for (let j = idx + 1; j < tracks.work.length; j++) {
            const nextNatTop = tracks.work[j].docTop - sy;
            const nextSticky = isMobileDeck ? 74 + j * 8 : 82 + j * 14;
            const c = clamp((vh * 0.86 - nextNatTop) / Math.max(160, vh * 0.86 - nextSticky), 0, 1);
            covered += c;
          }
          const depth = Math.min(covered, 3.2);
          const sc = Math.max(0.84, 1 - depth * (isMobileDeck ? 0.042 : 0.048) - enter * (isMobileDeck ? 0.05 : 0.03));
          const ty = -depth * (isMobileDeck ? 7 : 10) + enter * (isMobileDeck ? 28 : 18);
          const rx = enter * (isMobileDeck ? 12 : 9);
          const op = clamp(1 - Math.max(0, depth - 0.15) * 0.24 - enter * (isMobileDeck ? 0.36 : 0.25), 0.24, 1);

          el.style.opacity = op.toFixed(3);
          el.style.transform = `perspective(1100px) translate3d(0, ${ty.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        } else {
          const { natTop, enter, exit } = scrubCurve(docTop, height, sy, vh, 0.82, 0.34, 0.14, 0.24);
          if (natTop <= vh * 0.48) activeWorkIdx = idx;
          const rx = enter * 13 - exit * 8;
          const ty = enter * 34 - exit * 14;
          const sc = 1 - enter * 0.08 - exit * 0.04;
          const op = clamp(1 - enter * 0.82 - exit * 0.5, 0.2, 1);
          el.style.opacity = op.toFixed(3);
          el.style.transform = `perspective(1000px) translate3d(0, ${ty.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        }
      });

      if (tracks.work.length > 1) {
        const firstY = tracks.work[0].docTop - 82;
        const lastY = tracks.work[tracks.work.length - 1].docTop - (82 + (tracks.work.length - 1) * 14);
        const span = Math.max(1, lastY - firstY);
        floatWorkIdx = clamp(((sy - firstY) / span) * (tracks.work.length - 1), 0, tracks.work.length - 1);
      }

      workItems.forEach((li, i) => {
        if (!isNarrow) {
          const delta = i - floatWorkIdx;
          const absD = Math.abs(delta);
          const dy = delta * 46;
          const rx = clamp(-delta * 16, -42, 42);
          const sc = clamp(1 - absD * 0.08, 0.74, 1);
          const op = clamp(1 - absD * 0.36, 0.06, 1);
          li.style.opacity = op.toFixed(3);
          li.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0) rotateX(${rx.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
          li.style.pointerEvents = absD < 2.2 ? "auto" : "none";
          li.style.zIndex = String(Math.round(20 - absD * 4));
        } else {
          li.style.opacity = "";
          li.style.transform = "";
          li.style.pointerEvents = "";
          li.style.zIndex = "";
        }
      });

      workBtns.forEach((b, i) => {
        const isAct = i === activeWorkIdx;
        b.classList.toggle("active", isAct);
        const arrow = b.querySelector(".work-index-arrow");
        if (arrow) arrow.textContent = isAct ? "←" : WORK_DATA[i].num;
      });
      if (workCounter) workCounter.textContent = `0${activeWorkIdx + 1} / 0${WORK_DATA.length}`;
      if (workCounterReel) {
        workCounterReel.style.transform = `translateY(-${activeWorkIdx * 1.3}em)`;
      }

      // 3. Experience Pinned Scroll Track — Continuous Branch Drawing + Row Slide + Brand Pop
      if (isExpPinned && tracks.exp) {
        const maxTravel = Math.max(1, tracks.exp.height - vh);
        const ep = clamp((sy - tracks.exp.docTop) / maxTravel, 0, 1);
        const preEnter = clamp((sy - (tracks.exp.docTop - vh * 0.45)) / (vh * 0.45), 0, 1);

        if (sy >= tracks.exp.docTop - vh * 0.5 && sy <= tracks.exp.docTop + tracks.exp.height) {
          const targetRole = Math.min(EXPERIENCE_DATA.length - 1, Math.floor(ep * EXPERIENCE_DATA.length));
          if (expApi && targetRole !== expApi.getActiveIdx()) {
            expApi.setRoleFromScroll(targetRole);
          }
          if (expProgressFill) {
            expProgressFill.style.width = `${clamp(ep * 100, 10, 100).toFixed(1)}%`;
          }

          const localBeat = (ep * EXPERIENCE_DATA.length) % 1;
          const beatP = ep === 0 ? preEnter : clamp(localBeat / 0.46, 0, 1);
          const eased = smooth(beatP);

          // Draw 5 SVG branch curves smoothly with scroll
          expBranches.forEach((path, i) => {
            const branchP = smooth(clamp((beatP - i * 0.06) / 0.62, 0, 1));
            path.style.strokeDashoffset = (290 * (1 - branchP)).toFixed(1);
          });

          // Slide left detail rows sequentially in along the connectors
          if (expSpecsCol) {
            [...expSpecsCol.querySelectorAll(".spec-row-card")].forEach((row, i) => {
              const rowP = smooth(clamp((beatP - i * 0.07) / 0.55, 0, 1));
              row.style.opacity = clamp(0.18 + rowP * 0.82, 0.18, 1).toFixed(3);
              row.style.transform = `translate3d(${((1 - rowP) * -36).toFixed(1)}px, 0, 0)`;
            });
          }

          // Right brand logo pop & 3D settle
          if (expBrandStage) {
            const pop = smooth(clamp(eased * 1.15, 0, 1));
            const ry = (1 - pop) * 14;
            const sc = 0.88 + pop * 0.12;
            expBrandStage.style.opacity = clamp(0.3 + pop * 0.7, 0.3, 1).toFixed(3);
            expBrandStage.style.transform = `perspective(1100px) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
          }
        }
      } else {
        expBranches.forEach((path) => (path.style.strokeDashoffset = "0"));
        if (expSpecsCol) {
          [...expSpecsCol.querySelectorAll(".spec-row-card")].forEach((row, i) => {
            const r = row.getBoundingClientRect();
            const enter = smooth(clamp((r.top - vh * 0.72) / (vh * 0.3), 0, 1));
            const dir = i % 2 === 0 ? -1 : 1;
            row.style.opacity = clamp(1 - enter * 0.82, 0.18, 1).toFixed(3);
            row.style.transform = `translate3d(${(dir * enter * 38).toFixed(1)}px, ${(enter * 18).toFixed(1)}px, 0)`;
          });
        }
        if (expBrandStage) {
          const r = expBrandStage.getBoundingClientRect();
          const enter = smooth(clamp((r.top - vh * 0.68) / (vh * 0.32), 0, 1));
          expBrandStage.style.opacity = clamp(1 - enter * 0.82, 0.18, 1).toFixed(3);
          expBrandStage.style.transform = `perspective(1000px) translate3d(0, ${(enter * 30).toFixed(1)}px, ${(enter * -65).toFixed(1)}px) rotateX(${(enter * 12).toFixed(2)}deg) scale(${(1 - enter * 0.11).toFixed(4)})`;
        }
      }

      // 4. Toolkit Pinned Radial Orbit (48-tick gauge + radial convergence + auto-inspector)
      if (isToolkitPinned && tracks.toolkit) {
        const maxTravel = Math.max(1, tracks.toolkit.height - vh);
        const tp = clamp((sy - tracks.toolkit.docTop) / maxTravel, 0, 1);
        const enterLead = clamp((sy - (tracks.toolkit.docTop - vh * 0.5)) / (vh * 0.5), 0, 1);
        const orbitP = clamp(tp * 0.85 + enterLead * 0.15, 0, 1);

        if (orbitSvg) {
          const gaugeScale = 0.84 + smooth(clamp(orbitP / 0.55, 0, 1)) * 0.16;
          orbitSvg.style.transform = `rotate(${(tp * 210).toFixed(1)}deg) scale(${gaugeScale.toFixed(4)})`;
        }

        tracks.skills.forEach(({ el, idx, offX, offY, offR }) => {
          const stagger = (idx % 5) * 0.045;
          const conv = smooth(clamp((tp - stagger + 0.14) / 0.48, 0, 1));
          const inv = 1 - conv;
          const tx = offX * inv;
          const ty = offY * inv;
          const rz = offR * inv;
          const sc = 0.82 + conv * 0.18;
          const op = clamp(0.28 + conv * 0.72, 0.28, 1);

          el.style.opacity = op.toFixed(3);
          el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotateZ(${rz.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        });

        if (skillsApi && tracks.skills.length > 0 && sy >= tracks.toolkit.docTop - 40 && sy <= tracks.toolkit.docTop + tracks.toolkit.height) {
          const visIdx = Math.floor(tp * tracks.skills.length);
          skillsApi.selectByVisibleIndex(visIdx);
        }
      } else {
        if (orbitSvg) {
          const layout = document.getElementById("constellationLayout");
          const lr = layout ? layout.getBoundingClientRect() : null;
          const rot = lr ? clamp((vh - lr.top) / (vh + lr.height), 0, 1) * 240 : progress * 200;
          orbitSvg.style.transform = `rotate(${rot.toFixed(1)}deg)`;
        }
        tracks.skills.forEach(({ el, idx }) => {
          const r = el.getBoundingClientRect();
          const enter = smooth(clamp((r.top - vh * 0.76) / (vh * 0.28), 0, 1));
          const exit = smooth(clamp((vh * 0.08 - r.bottom) / (vh * 0.22), 0, 1));
          const dir = idx % 2 === 0 ? -1 : 1;
          const tx = dir * enter * 46;
          const ty = enter * 22 - exit * 12;
          const rz = dir * enter * 7;
          const sc = 1 - enter * 0.16 - exit * 0.05;
          const op = clamp(1 - enter * 0.82 - exit * 0.5, 0.18, 1);
          el.style.opacity = op.toFixed(3);
          el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotateZ(${rz.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        });
        if (skillsApi && tracks.skills.length > 0) {
          const tkEl = document.getElementById("skills");
          const tr = tkEl ? tkEl.getBoundingClientRect() : null;
          if (tr && tr.top < vh * 0.5 && tr.bottom > vh * 0.25) {
            const mp = clamp((vh * 0.5 - tr.top) / Math.max(1, tr.height * 0.85), 0, 0.999);
            skillsApi.selectByVisibleIndex(Math.floor(mp * tracks.skills.length));
          }
        }
      }

      // 5. Highlights Dotted Map Pinned Pin-Drop Polaroid Sequence (> 960px)
      if (isMapPinned && tracks.map) {
        const maxTravel = Math.max(1, tracks.map.height - vh);
        const mp = clamp((sy - tracks.map.docTop) / maxTravel, 0, 1);
        const starts = [0.02, 0.13, 0.24, 0.36, 0.48, 0.60, 0.73];
        const activeFlags = [];

        mapPinCards.forEach((el, i) => {
          const tilt = parseFloat(el.getAttribute("data-tilt") || "0");
          const t = smooth(clamp((mp - starts[i]) / 0.16, 0, 1));
          activeFlags[i] = t > 0.26;
          el.style.opacity = t.toFixed(3);
          el.style.pointerEvents = t > 0.2 ? "auto" : "none";

          if (i === 6) {
            el.style.transform = `translate3d(-50%, ${((1 - t) * 30).toFixed(1)}px, 0) scale(${(0.9 + t * 0.1).toFixed(4)})`;
          } else {
            el.style.transform = `perspective(1000px) translate3d(0, ${((1 - t) * 36).toFixed(1)}px, ${((1 - t) * -90).toFixed(1)}px) scale(${(0.68 + t * 0.32).toFixed(4)}) rotateZ(${(tilt * t).toFixed(2)}deg)`;
          }
        });

        mapTethers.forEach((path) => {
          const idx = parseInt(path.getAttribute("data-tether"), 10);
          path.classList.toggle("is-active", !!activeFlags[idx]);
        });
        mapPins.forEach((pin) => {
          const pid = parseInt(pin.getAttribute("data-pin"), 10);
          const on =
            (pid === 0 && (activeFlags[0] || activeFlags[1] || activeFlags[5])) ||
            (pid === 2 && (activeFlags[2] || activeFlags[3])) ||
            (pid === 4 && activeFlags[4]) ||
            (pid === 6 && activeFlags[6]);
          pin.classList.toggle("is-active", on);
        });
        mapPinLabels.forEach((lbl) => {
          const lid = parseInt(lbl.getAttribute("data-pin-label"), 10);
          const on =
            (lid === 0 && (activeFlags[0] || activeFlags[1] || activeFlags[4] || activeFlags[5])) ||
            (lid === 2 && (activeFlags[2] || activeFlags[3])) ||
            (lid === 6 && activeFlags[6]);
          lbl.classList.toggle("is-active", on);
        });
      } else {
        resetMapDecor();
        mapPinCards.forEach((el, i) => {
          const r = el.getBoundingClientRect();
          const enter = smooth(clamp((r.top - vh * 0.70) / (vh * 0.34), 0, 1));
          const exit = smooth(clamp((vh * 0.08 - r.bottom) / (vh * 0.24), 0, 1));
          const dir = i % 2 === 0 ? -1 : 1;
          const tx = dir * enter * 34;
          const ty = enter * 40 - exit * 16;
          const tz = -enter * 90 - exit * 40;
          const rx = enter * 14 - exit * 7;
          const rz = dir * enter * 3.5;
          const sc = 1 - enter * 0.14 - exit * 0.04;
          const op = clamp(1 - enter * 0.85 - exit * 0.45, 0.15, 1);
          el.style.opacity = op.toFixed(3);
          el.style.pointerEvents = "auto";
          el.style.transform = `perspective(1000px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        });
      }

      // 6. General Scrub Cards (About, Journey 2-way alternating arrival, GitHub head, Contact CTA)
      tracks.cards.forEach(({ el, docTop, height, tilt, stagger, side, isMetaSide, photoStable }) => {
        const settleOffset = clamp(0.8 - stagger * 0.02, 0.62, 0.84);
        const { enter, exit } = scrubCurve(docTop, height, sy, vh, settleOffset, 0.28, 0.12, 0.22);

        if (photoStable) {
          const ty = enter * 18 - exit * 8;
          const sc = 1 - enter * 0.03 - exit * 0.02;
          const op = clamp(1 - enter * 0.78 - exit * 0.45, 0.2, 1);
          el.style.opacity = op.toFixed(3);
          el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
          return;
        }

        // Alternating 2-way horizontal + 3D arrival on Journey milestones (desktop + mobile)
        if (side === "left" || side === "right") {
          const dir = side === "left" ? -1 : 1;
          const tx = isMetaSide ? -dir * enter * 38 : dir * enter * (isNarrow ? 52 : 82);
          const ry = isMetaSide ? 0 : -dir * enter * (isNarrow ? 9 : 12);
          const rx = isMetaSide ? 0 : enter * 9 - exit * 5;
          const ty = enter * 22 - exit * 10;
          const tz = isMetaSide ? 0 : -enter * (isNarrow ? 65 : 90) - exit * 45;
          const sc = 1 - enter * (isNarrow ? 0.075 : 0.045);
          const op = clamp(1 - enter * 0.85 - exit * 0.48, 0.15, 1);
          el.style.opacity = op.toFixed(3);
          el.style.transform = `perspective(1200px) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
          return;
        }

        const rx = enter * (isNarrow ? 10 : 14) - exit * (isNarrow ? 6 : 8);
        const ty = enter * (isNarrow ? 24 : 36) - exit * 12;
        const tz = -enter * (isNarrow ? 60 : 110) - exit * (isNarrow ? 35 : 70);
        const sc = 1 - enter * 0.055 - exit * 0.03;
        const rz = isNarrow ? 0 : tilt * (1 - enter * 0.65);
        const op = clamp(1 - enter * 0.8 - exit * 0.46, 0.2, 1);

        el.style.opacity = op.toFixed(3);
        el.style.transform = `perspective(1200px) translate3d(0, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      });

      // 7. Giant Footer Wordmark Scrub-In
      if (footerWordmark && tracks.footer) {
        const { enter } = scrubCurve(tracks.footer.docTop, tracks.footer.height, sy, vh, 0.92, 0.24, 0, 0.2);
        footerWordmark.style.opacity = clamp(1 - enter * 0.7, 0.3, 1).toFixed(3);
        footerWordmark.style.transform = `translate3d(0, ${(enter * 26).toFixed(1)}px, 0) scale(${(1 - enter * 0.09).toFixed(4)})`;
      }
    }

    // Active section nav highlighting
    let currentId = "hero";
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= vh * 0.44) currentId = sec.id;
    });
    const recEl = document.getElementById("recognitions");
    const tlEl = document.getElementById("timeline");
    if (recEl && recEl.getBoundingClientRect().top <= vh * 0.44 && recEl.getBoundingClientRect().bottom >= 140) {
      currentId = "recognitions";
    } else if (tlEl && tlEl.getBoundingClientRect().top <= vh * 0.44) {
      currentId = "timeline";
    }
    if (vh + sy >= document.documentElement.scrollHeight - 80) {
      currentId = "contact";
    }

    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
  }

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          onScrollFrame();
          ticking = false;
        });
      }
    },
    { passive: true }
  );

  const relayout = () => {
    measureScrollTracks();
    onScrollFrame();
  };

  window.addEventListener("resize", relayout, { passive: true });
  window.addEventListener("load", relayout);
  window.addEventListener("portfolio:relayout", relayout);

  measureScrollTracks();
  onScrollFrame();
}

/* =====================================================================
   NAVIGATION MENU (OPAQUE, FULL-HEIGHT SCROLLABLE KEYBOARD DRAWER)
   ===================================================================== */
function initNavMenu() {
  const topnav = document.getElementById("topnav");
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("topnavLinks");
  if (!menuBtn || !navLinks) return;

  const focusableLinks = () => [...navLinks.querySelectorAll("a")];

  function setMenuOpen(open, restoreFocus = false) {
    if (topnav) topnav.classList.toggle("menu-open", open);
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    const btnSpan = menuBtn.querySelector("span");
    if (btnSpan) btnSpan.textContent = open ? "Close" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";

    if (open) {
      void navLinks.offsetHeight;
      const links = focusableLinks();
      if (links.length) links[0].focus({ preventScroll: true });
    } else if (restoreFocus) {
      menuBtn.focus({ preventScroll: true });
    }
  }

  menuBtn.addEventListener("click", () => {
    setMenuOpen(!navLinks.classList.contains("open"), false);
  });

  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      if (navLinks.classList.contains("open")) setMenuOpen(false, false);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (!navLinks.classList.contains("open")) return;
    if (e.key === "Escape") {
      e.preventDefault();
      setMenuOpen(false, true);
      return;
    }
    if (e.key === "Tab") {
      const links = focusableLinks();
      const focusables = [menuBtn, ...links];
      const idx = focusables.indexOf(document.activeElement);
      if (e.shiftKey) {
        if (idx <= 0) {
          e.preventDefault();
          focusables[focusables.length - 1].focus();
        }
      } else if (idx === focusables.length - 1 || idx === -1) {
        e.preventDefault();
        focusables[0].focus();
      }
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1040 && navLinks.classList.contains("open")) {
      setMenuOpen(false, false);
    }
  });
}

/* =====================================================================
   LIGHTBOX, GITHUB LIVE FETCH & CONTACT ACTIONS
   ===================================================================== */
function initLightbox() {
  const modal = document.getElementById("lightboxModal");
  const backdrop = document.getElementById("lightboxBackdrop");
  const closeBtn = document.getElementById("lightboxClose");
  const imgEl = document.getElementById("lightboxImg");
  const captionEl = document.getElementById("lightboxCaption");
  if (!modal || !imgEl || !captionEl) return;

  let lastTrigger = null;

  function openLightbox(src, caption, trigger) {
    lastTrigger = trigger || document.activeElement;
    imgEl.src = src;
    imgEl.alt = caption || "Portfolio photo preview";
    captionEl.textContent = caption || "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    modal.hidden = true;
    imgEl.src = "";
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll("[data-zoom-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(
        btn.getAttribute("data-zoom-src"),
        btn.getAttribute("data-zoom-caption"),
        btn
      );
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (backdrop) backdrop.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeLightbox();
  });
}

async function loadGithub() {
  const grid = document.getElementById("githubGrid");
  if (!grid) return;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`,
      { signal: controller.signal }
    );
    clearTimeout(timeout);
    if (!res.ok) throw new Error("GitHub API status " + res.status);

    const repos = await res.json();
    if (!Array.isArray(repos) || !repos.length) {
      grid.innerHTML = `<p class="github-status">No public repositories returned.</p>`;
      return;
    }

    grid.innerHTML = repos
      .map(
        (r) => `
      <article class="repo-card">
        <div>
          <h4><a href="${r.html_url}" target="_blank" rel="noopener noreferrer">${r.name} ↗</a></h4>
          <p>${r.description ? r.description : "No description provided."}</p>
        </div>
        <div class="repo-meta">
          <span>${r.language || "—"}</span>
          <span><svg class="ui-icon ui-icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg> ${r.stargazers_count}</span>
          <span>⑂ ${r.forks_count}</span>
        </div>
      </article>
    `
      )
      .join("");
    window.dispatchEvent(new Event("portfolio:relayout"));
  } catch {
    grid.innerHTML = `
      <p class="github-status">
        Couldn't load live data right now — view repositories directly at
        <a href="https://github.com/${GITHUB_USER}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:600;">github.com/${GITHUB_USER}</a>.
      </p>
    `;
  }
}

function initContactActions() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("formMsg");

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = "Sonofgopall@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied: Sonofgopall@gmail.com";
      } catch {
        copyBtn.textContent = email;
      }
      setTimeout(() => {
        copyBtn.textContent = "Copy Email Address";
      }, 3000);
    });
  }

  if (form && msg) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      if (!name || !email || !message) return;

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:Sonofgopall@gmail.com?subject=${subject}&body=${body}`;
      msg.textContent = `Opening your email draft to Sonofgopall@gmail.com — thanks, ${name}.`;
    });
  }
}

function initPortraitColorToggle() {
  const wrap = document.getElementById("portraitHoverWrap");
  if (!wrap) return;
  wrap.addEventListener("click", () => {
    wrap.classList.toggle("is-color");
  });
  wrap.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      wrap.classList.toggle("is-color");
    }
  });
}

/* =====================================================================
   BOOT
   ===================================================================== */
function initApp() {
  if (prefersReducedMotion) {
    document.documentElement.classList.remove("js-anim");
  } else {
    document.documentElement.classList.add("js-anim");
  }
  buildWorkShowcase();
  const expApi = initExperienceHub();
  buildOrbitGaugeSvg();
  const skillsApi = buildSkills();
  buildJourney();
  initHeroWordRoller();
  initPortraitColorToggle();
  initScroll3D(expApi, skillsApi);
  initNavMenu();
  initLightbox();
  initContactActions();
  loadGithub();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
