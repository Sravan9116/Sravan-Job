/* =====================================================================
   DATA — pulled from the real resume content, nothing invented
   ===================================================================== */
const SKILLS_DATA = [
  { name: "Python", cat: "Programming", icon: "devicon-python-plain colored" },
  { name: "Java", cat: "Programming", icon: "devicon-java-plain colored" },
  { name: "HTML", cat: "Frontend", icon: "devicon-html5-plain colored" },
  { name: "CSS", cat: "Frontend", icon: "devicon-css3-plain colored" },
  { name: "JavaScript", cat: "Frontend", icon: "devicon-javascript-plain colored" },
  { name: "React.js", cat: "Frontend", icon: "devicon-react-original colored" },
  { name: "Node.js", cat: "Backend", icon: "devicon-nodejs-plain colored" },
  { name: "PostgreSQL", cat: "Database", icon: "devicon-postgresql-plain colored" },
  { name: "MySQL", cat: "Database", icon: "devicon-mysql-plain colored" },
  { name: "Problem Solving", cat: "Foundations", icon: "fas fa-brain" },
  { name: "DSA", cat: "Foundations", icon: "fas fa-database" },
];

const PROJECTS_DATA = [
  {
    num: "01",
    name: "Rapid Routes",
    tag: "GPS · Routing · Real-time data",
    link: "https://sravan9116.github.io/Rapid-Routes/",
    description: "Web-based system improving location accuracy using optimized routing logic, GPS calibration techniques, and real-time map data processing. (Jan 2026 – Present)"
  },
  {
    num: "02",
    name: "Smart Road Vehicle System",
    tag: "IoT · Sensors · GPS",
    link: "https://sravan9116.github.io/Avvp-Nagercoil-Campus",
    description: "Smart road vehicle system for pothole detection using sensors and GPS, enabling real-time reporting and road maintenance monitoring — HUT Lab campus project. (Sep 2025 – Present)"
  },
  {
    num: "03",
    name: "IKS Academic Platform",
    tag: "Full-stack · Role-based access",
    link: "https://sravan9116.github.io/IKS/",
    description: "Full-stack academic platform enabling students to submit research and content with admin approval, role-based access, and a dynamic dashboard system. (Jul 2025 – Present)"
  },
  {
    num: "04",
    name: "MirchiYard",
    tag: "Agri-tech · Data management",
    link: "https://sravan9116.github.io/Guntur-Mirchi-Yard/",
    description: "Full-stack agricultural platform giving farmers market information, government scheme updates, and secure data management. (Sep 2024 – Present)"
  },
  {
    num: "05",
    name: "AVVP Nagercoil Site",
    tag: "Institutional · Responsive",
    link: "https://sravan9116.github.io/Avvp-Nagercoil-Campus/",
    description: "Responsive institutional website presenting objectives, services, academic information and contact details with an optimized user experience. (Feb 2025 – Apr 2025)"
  },
];

const JOURNEY_DATA = [
  {
    id: "01",
    year: "2020 – 2021",
    category: "Foundations",
    categoryLabel: "ACADEMIC FOUNDATION",
    icon: "fas fa-school",
    title: "Matriculation (SSC)",
    org: "Bashyam Public School · Guntur",
    badge: "10.0 CGPA",
    desc: "Graduated secondary school with a perfect 10 CGPA, establishing core discipline and passion for mathematics, analytical reasoning, and computer science.",
    highlight: "Scored 10/10 Grade Points",
    accent: "signal"
  },
  {
    id: "02",
    year: "2022 – 2024",
    category: "Higher Secondary",
    categoryLabel: "PRE-UNIVERSITY",
    icon: "fas fa-atom",
    title: "Intermediate (MPC)",
    org: "Sri Chaitanya Junior College · Guntur",
    badge: "Score: 77.0%",
    desc: "Completed intermediate curriculum with Mathematics, Physics, and Chemistry, cultivating structured problem-solving speed and algorithmic thinking.",
    highlight: "Core STEM Specialization",
    accent: "sky"
  },
  {
    id: "03",
    year: "2024 – Present",
    category: "Undergraduate",
    categoryLabel: "HIGHER EDUCATION",
    icon: "fas fa-graduation-cap",
    title: "B.Tech in Computer Science & Engineering",
    org: "Amrita Vishwa Vidyapeetham · Nagercoil",
    badge: "CGPA 8.36",
    desc: "Currently in 3rd Year (5th Sem). Actively architecting full-stack web platforms, leading campus hackathon teams, and conducting IoT sensor research.",
    highlight: "Consistently Top Academic Standing",
    accent: "signal"
  },
  {
    id: "04",
    year: "Sep 2024",
    category: "Shipped Platform",
    categoryLabel: "PRODUCTION SOFTWARE",
    icon: "fas fa-seedling",
    title: "MirchiYard Platform",
    org: "Production Agri-Tech Solution",
    badge: "First Shipped Product",
    desc: "Shipped first full-stack production platform for real agricultural communities, integrating real-time market mandi prices, government welfare schemes, and structured data handling.",
    highlight: "Live Production Deployment for Farmers",
    accent: "ember"
  },
  {
    id: "05",
    year: "2024",
    category: "Hackathon & Leadership",
    categoryLabel: "NATIONAL COMPETITION",
    icon: "fas fa-trophy",
    title: "SIH 2024 — Team Leader",
    org: "Smart India Hackathon · Software Edition",
    badge: "Inter-Campus Selection",
    desc: "Led team 'Elite Hexagon' (Team ID: TH1589) tackling Problem Statement SIH1589 — an end-to-end digital platform for agricultural supply chain and market transparency.",
    highlight: "Selected from Competitive Campus Round",
    accent: "ember"
  },
  {
    id: "06",
    year: "Feb – Apr 2025",
    category: "Institutional Web",
    categoryLabel: "CAMPUS ENGINEERING",
    icon: "fas fa-university",
    title: "AVVP Nagercoil Official Site",
    org: "Amrita Vishwa Vidyapeetham Campus",
    badge: "Official Campus Platform",
    desc: "Designed and engineered the official responsive institutional website for Nagercoil Campus, featuring academic curricula, campus facilities, and streamlined user inquiries.",
    highlight: "Delivered Complete Institutional UX",
    accent: "signal"
  },
  {
    id: "07",
    year: "Jul 2025",
    category: "Full-Stack Portal",
    categoryLabel: "ACADEMIC SYSTEM",
    icon: "fas fa-laptop-code",
    title: "IKS Academic Research Platform",
    org: "Indian Knowledge Systems Research",
    badge: "Role-Based Access",
    desc: "Engineered an academic submission portal enabling students to submit research papers with an administrative approval pipeline, role-based permissions, and dynamic telemetry dashboards.",
    highlight: "Role-Based Multi-Tier Architecture",
    accent: "sky"
  },
  {
    id: "08",
    year: "Sep 2025",
    category: "IoT & Telemetry",
    categoryLabel: "HARDWARE & SOFTWARE",
    icon: "fas fa-microchip",
    title: "SIH 2025 + HUT Lab",
    org: "Smart India Hackathon · Hardware Edition",
    badge: "Hardware Selection",
    desc: "Engineered real-time map integration, GPS positioning, and telemetry dashboard for 'Recurverse' — an AI and IoT-enabled vehicle for automated pothole detection and pipeline leak monitoring.",
    highlight: "IoT Hardware & Geospatial Mapping",
    accent: "ember"
  },
  {
    id: "09",
    year: "2025 – Ongoing",
    category: "Global Research",
    categoryLabel: "INTERNATIONAL ALLIANCE",
    icon: "fas fa-globe-americas",
    title: "Industrial Collaborative Opportunity Project",
    org: "SMART Center & UTC, Chattanooga (US)",
    badge: "Selected Team (T28)",
    desc: "Selected as team T28 to collaborate with Sustainable Mobility Automotive Research Technology (SMART) Center and The University of Tennessee at Chattanooga on advanced mobility and sustainable engineering.",
    highlight: "International Research Partnership",
    accent: "signal"
  },
  {
    id: "10",
    year: "Jan 2026 – Present",
    category: "Core Systems",
    categoryLabel: "CURRENT FLAGSHIP",
    icon: "fas fa-route",
    title: "Rapid Routes",
    org: "High-Precision Geospatial Routing",
    badge: "Active Focus",
    desc: "Developing a web routing platform focused on sub-meter GPS accuracy calibration, real-time map telemetry, and optimized latency routing graphs for navigation.",
    highlight: "Advanced Spatial Calibration Engine",
    accent: "signal"
  }
];

const GITHUB_USER = "sravan9116";

/* =====================================================================
   SETUP
   ===================================================================== */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isCoarsePointer = window.matchMedia("(hover: none)").matches || window.innerWidth <= 860;

gsap.registerPlugin(ScrollTrigger);

/* ---------- Lenis smooth scroll ---------- */
let lenis;
if (!prefersReducedMotion && typeof Lenis !== "undefined") {
  lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* =====================================================================
   LOADER
   ===================================================================== */
let loaderInitialized = false;
function runLoader() {
  if (loaderInitialized) return;
  loaderInitialized = true;

  const loader = document.getElementById("loader");
  const fill = document.getElementById("loaderFill");
  const pct = document.getElementById("loaderPct");
  if (!loader) return;

  let n = 0;
  const timer = setInterval(() => {
    n += Math.random() * 18;
    if (n >= 100) {
      n = 100;
      clearInterval(timer);
      if (fill) fill.style.width = "100%";
      if (pct) pct.textContent = "100%";
      setTimeout(() => {
        loader.classList.add("done");
        document.body.classList.add("loaded");
        playHeroIntro();
        setTimeout(() => { loader.style.display = "none"; }, 600);
      }, 350);
    } else {
      if (fill) fill.style.width = n + "%";
      if (pct) pct.textContent = Math.floor(n) + "%";
    }
  }, 90);
}

if (document.readyState === "complete") {
  runLoader();
} else {
  window.addEventListener("load", runLoader);
  // Failsafe: start loader even if slow external CDN assets delay window.load
  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(runLoader, 500);
  });
  setTimeout(runLoader, 1800);
}

/* =====================================================================
   HERO INTRO TIMELINE
   ===================================================================== */
function playHeroIntro() {
  if (prefersReducedMotion) {
    gsap.set([".hero-title .line", ".hero-sub", ".hero-cta", ".hero-portrait", ".hero-meta"], { opacity: 1, y: 0, x: 0, filter: "none" });
    return;
  }
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.from(".hero-eyebrow", { opacity: 0, y: 16, duration: 0.6 })
    .from(".hero-title .line", { opacity: 0, y: 60, duration: 0.9, stagger: 0.12 }, "-=0.3")
    .from(".hero-roles", { opacity: 0, y: 14, duration: 0.6 }, "-=0.4")
    .from(".hero-sub", { opacity: 0, y: 14, duration: 0.6 }, "-=0.35")
    .from(".hero-cta .btn", { opacity: 0, y: 14, duration: 0.5, stagger: 0.08 }, "-=0.35")
    .from(".hero-portrait", { opacity: 0, x: 60, scale: 0.9, filter: "blur(10px)", duration: 1 }, "-=0.9")
    .from(".hero-meta span", { opacity: 0, x: -10, duration: 0.5, stagger: 0.08 }, "-=0.8")
    .from(".scroll-cue", { opacity: 0, duration: 0.6 }, "-=0.4");
}

/* =====================================================================
   HERO ROLE WORD CYCLER
   ===================================================================== */
(function heroRoles() {
  const words = document.querySelectorAll(".role-word");
  if (!words.length) return;
  let i = 0;
  setInterval(() => {
    words[i].classList.remove("active");
    words[i].classList.add("exit");
    i = (i + 1) % words.length;
    words[i].classList.remove("exit");
    words[i].classList.add("active");
    setTimeout(() => {
      words.forEach((w, idx) => { if (idx !== i) w.classList.remove("exit"); });
    }, 650);
  }, 2600);
})();

/* =====================================================================
   BUILD: SKILLS CONSTELLATION
   ===================================================================== */
(function buildSkills() {
  const el = document.getElementById("constellation");
  if (!el) return;
  el.innerHTML = SKILLS_DATA.map(s => `
    <div class="skill-node reveal-el">
      <i class="${s.icon}"></i>
      <span>${s.name}<span class="cat"> / ${s.cat}</span></span>
    </div>
  `).join("");
})();

/* =====================================================================
   BUILD: PROJECTS
   ===================================================================== */
(function buildProjects() {
  const el = document.getElementById("projectList");
  if (!el) return;
  el.innerHTML = PROJECTS_DATA.map((p, i) => `
    <article class="project-panel" data-side="${i % 2 === 0 ? 'right' : 'left'}">
      <div class="project-visual magnetic-target" data-cursor="VIEW">
        <span class="project-num mono">${p.num}</span>
        <span class="project-glyph">${p.name.charAt(0)}</span>
      </div>
      <div class="project-info">
        <p class="mono" style="color:var(--muted);font-size:0.72rem;margin-bottom:10px;">${p.tag}</p>
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="project-links">
          <a href="${p.link}" target="_blank" rel="noopener noreferrer">Live demo →</a>
        </div>
      </div>
    </article>
  `).join("");
})();

/* =====================================================================
   BUILD: JOURNEY MILESTONE CONSTELLATION
   ===================================================================== */
(function buildJourney() {
  const el = document.getElementById("journeyList");
  if (!el) return;
  const items = JOURNEY_DATA.map((m, i) => {
    const isEven = i % 2 === 0;
    const side = isEven ? "left" : "right";
    const accent = m.accent || "signal";
    const accentClass = `c-tag--${accent}`;

    return `
      <article class="c-milestone" data-side="${side}" data-index="${m.id}">
        <!-- Date / Metadata side (desktop) -->
        <div class="c-meta-side">
          <div class="c-time-pill mono">
            <span class="c-time-dot c-dot--${accent}"></span>
            <span class="c-time-text">${m.year}</span>
          </div>
          <span class="c-category-label mono">${m.categoryLabel || m.category}</span>
        </div>

        <!-- Center Constellation Node -->
        <div class="c-node-anchor">
          <div class="c-node c-node--${accent}">
            <div class="c-node-orbit"></div>
            <div class="c-node-core">
              <i class="${m.icon}"></i>
            </div>
            <span class="c-node-index mono">${m.id}</span>
          </div>
        </div>

        <!-- Content Card side -->
        <div class="c-card-side">
          <div class="c-card">
            <div class="c-card-header">
              <div class="c-card-tags">
                <span class="c-tag ${accentClass}">${m.category}</span>
                ${m.badge ? `<span class="c-badge-pill mono">${m.badge}</span>` : ""}
              </div>
              <div class="c-mobile-time mono">
                <span class="c-time-dot c-dot--${accent}"></span>
                ${m.year}
              </div>
            </div>

            <h3 class="c-card-title">${m.title}</h3>
            <p class="c-card-org mono"><i class="fas fa-map-marker-alt"></i> ${m.org}</p>
            <p class="c-card-desc">${m.desc}</p>

            ${m.highlight ? `
              <div class="c-card-footer mono">
                <i class="fas fa-check-circle"></i>
                <span>${m.highlight}</span>
              </div>
            ` : ""}
          </div>
        </div>
      </article>
    `;
  }).join("");

  el.innerHTML = items;
})();

/* =====================================================================
   SCROLL REVEALS — sections enter from alternating sides
   ===================================================================== */
function initSectionReveals() {
  document.querySelectorAll("[data-enter]").forEach((sec) => {
    const dir = sec.getAttribute("data-enter");
    const fromX = dir === "left" ? -110 : dir === "right" ? 110 : 0;
    const fromY = dir === "left" || dir === "right" ? 0 : 70;

    gsap.fromTo(sec,
      { x: prefersReducedMotion ? 0 : fromX, y: prefersReducedMotion ? 0 : fromY, opacity: 0, filter: prefersReducedMotion ? "none" : "blur(8px)", scale: prefersReducedMotion ? 1 : 0.97 },
      {
        x: 0, y: 0, opacity: 1, filter: "blur(0px)", scale: 1,
        duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: sec, start: "top 78%", toggleActions: "play none none reverse" }
      }
    );
  });

  // About lines — staggered text reveal
  gsap.utils.toArray(".about-line").forEach((line, i) => {
    const speed = line.getAttribute("data-speed") === "fast" ? 0.5 : 0.9;
    gsap.fromTo(line,
      { opacity: 0, y: 40, filter: "blur(6px)" },
      { opacity: 0.92, y: 0, filter: "blur(0px)", duration: speed + 0.4, delay: i * 0.08, ease: "power3.out",
        scrollTrigger: { trigger: "#about", start: "top 70%" } }
    );
  });
  gsap.from(".about-body p, .about-coords", {
    opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: "power3.out",
    scrollTrigger: { trigger: "#about", start: "top 65%" }
  });

  // Skills constellation stagger
  gsap.from(".skill-node", {
    opacity: 0, y: 24, scale: 0.9, duration: 0.6, stagger: 0.05, ease: "power3.out",
    scrollTrigger: { trigger: "#skills", start: "top 70%" }
  });

  // Project panels — alternate per index
  gsap.utils.toArray(".project-panel").forEach((panel) => {
    const side = panel.getAttribute("data-side");
    const fromX = side === "left" ? -140 : 140;
    gsap.fromTo(panel,
      { opacity: 0, x: prefersReducedMotion ? 0 : fromX, filter: prefersReducedMotion ? "none" : "blur(10px)", scale: 0.96 },
      { opacity: 1, x: 0, filter: "blur(0px)", scale: 1, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: panel, start: "top 80%", toggleActions: "play none none reverse" } }
    );
  });

  // Hackathon cards — alternate per side, same physical language as projects
  gsap.utils.toArray(".hackathon-card").forEach((card) => {
    const side = card.getAttribute("data-side");
    const fromX = side === "left" ? -140 : 140;
    gsap.fromTo(card,
      { opacity: 0, x: prefersReducedMotion ? 0 : fromX, filter: prefersReducedMotion ? "none" : "blur(10px)", scale: 0.96 },
      { opacity: 1, x: 0, filter: "blur(0px)", scale: 1, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 80%", toggleActions: "play none none reverse" } }
    );
  });

  // Journey constellation milestones
  gsap.utils.toArray(".c-milestone").forEach((m) => {
    const card = m.querySelector(".c-card");
    const node = m.querySelector(".c-node");
    const meta = m.querySelector(".c-meta-side");
    const side = m.getAttribute("data-side");
    const fromX = side === "left" ? -40 : 40;

    ScrollTrigger.create({
      trigger: m,
      start: "top 85%",
      onEnter: () => m.classList.add("in-view"),
      onLeaveBack: () => m.classList.remove("in-view")
    });

    if (prefersReducedMotion) {
      gsap.set([card, node, meta], { opacity: 1, x: 0, y: 0, scale: 1 });
    } else {
      gsap.fromTo(node,
        { scale: 0.5, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.8)",
          scrollTrigger: { trigger: m, start: "top 85%", toggleActions: "play none none reverse" } }
      );
      gsap.fromTo(card,
        { opacity: 0, x: fromX, y: 20 },
        { opacity: 1, x: 0, y: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: m, start: "top 82%", toggleActions: "play none none reverse" } }
      );
      if (meta) {
        gsap.fromTo(meta,
          { opacity: 0, x: -fromX * 0.5 },
          { opacity: 1, x: 0, duration: 0.7, ease: "power2.out",
            scrollTrigger: { trigger: m, start: "top 82%", toggleActions: "play none none reverse" } }
        );
      }
    }
  });

  // Timeline spine fill
  gsap.to("#timelineFill", {
    height: "100%",
    ease: "none",
    scrollTrigger: { trigger: "#timeline", start: "top 70%", end: "bottom 65%", scrub: 0.5 }
  });

  // Stat counters
  gsap.utils.toArray(".stat-num").forEach((stat) => {
    const target = parseInt(stat.getAttribute("data-count"), 10);
    ScrollTrigger.create({
      trigger: stat, start: "top 85%", once: true,
      onEnter: () => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target, duration: 1.4, ease: "power2.out",
          onUpdate: () => stat.textContent = Math.floor(obj.val)
        });
      }
    });
  });

  // Achievement image cards
  gsap.from(".achievement-card", {
    opacity: 0, y: 30, scale: 0.96, duration: 0.7, stagger: 0.08, ease: "power3.out",
    scrollTrigger: { trigger: "#achievementGrid", start: "top 75%" }
  });

  // Collaboration card
  gsap.from(".collab-card", {
    opacity: 0, y: 40, filter: prefersReducedMotion ? "none" : "blur(8px)", duration: 0.9, ease: "power3.out",
    scrollTrigger: { trigger: "#collaboration", start: "top 70%" }
  });
  gsap.from(".partner-list li", {
    opacity: 0, x: -20, duration: 0.6, stagger: 0.12, ease: "power3.out",
    scrollTrigger: { trigger: "#collaboration", start: "top 60%" }
  });

  // GitHub repo cards
  gsap.from(".repo-card", {
    opacity: 0, y: 24, duration: 0.7, stagger: 0.08, ease: "power3.out",
    scrollTrigger: { trigger: "#github", start: "top 65%" }
  });
}

/* =====================================================================
   AMBIENT ATMOSPHERE — body[data-atmo] switches per section
   ===================================================================== */
function initAtmosphere() {
  document.querySelectorAll(".section[data-atmo]").forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: "top 55%",
      end: "bottom 55%",
      onEnter: () => document.body.setAttribute("data-atmo", sec.getAttribute("data-atmo")),
      onEnterBack: () => document.body.setAttribute("data-atmo", sec.getAttribute("data-atmo")),
    });
  });
}

/* =====================================================================
   CENTER SIGNAL RAIL
   ===================================================================== */
function initRail() {
  const railFill = document.getElementById("railFill");
  const nodes = document.querySelectorAll("#railNodes li");
  const sections = document.querySelectorAll(".section");

  ScrollTrigger.create({
    trigger: "body",
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => { railFill.style.height = (self.progress * 100) + "%"; }
  });

  sections.forEach((sec, i) => {
    ScrollTrigger.create({
      trigger: sec,
      start: "top 55%",
      end: "bottom 55%",
      onEnter: () => setActiveNode(i),
      onEnterBack: () => setActiveNode(i),
    });
  });

  function setActiveNode(i) {
    nodes.forEach((n, idx) => n.classList.toggle("active", idx === i));
  }

  nodes.forEach((li) => {
    li.querySelector("button").addEventListener("click", () => {
      const target = document.getElementById(li.getAttribute("data-target"));
      if (target) {
        if (lenis) lenis.scrollTo(target); else target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

/* =====================================================================
   TOP NAV — active link + mobile menu
   ===================================================================== */
function initNav() {
  const links = document.querySelectorAll(".topnav-links a");
  document.querySelectorAll(".section[id]").forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec, start: "top 50%", end: "bottom 50%",
      onEnter: () => setActive(sec.id),
      onEnterBack: () => setActive(sec.id),
    });
  });
  function setActive(id) {
    links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
  }

  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("topnavLinks");
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
}

/* =====================================================================
   CUSTOM CURSOR
   ===================================================================== */
function initCursor() {
  if (isCoarsePointer) return;
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  const label = document.getElementById("cursorLabel");

  const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
  const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
  const ringX = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
  const ringY = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });

  window.addEventListener("mousemove", (e) => {
    dotX(e.clientX); dotY(e.clientY);
    ringX(e.clientX); ringY(e.clientY);
  });

  document.querySelectorAll("a, button, .magnetic, .skill-node").forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("hover"));
    el.addEventListener("mouseleave", () => ring.classList.remove("hover"));
  });

  document.querySelectorAll("[data-cursor]").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      ring.classList.add("label");
      label.textContent = el.getAttribute("data-cursor");
    });
    el.addEventListener("mouseleave", () => {
      ring.classList.remove("label");
      label.textContent = "";
    });
  });
}

/* =====================================================================
   MAGNETIC BUTTONS
   ===================================================================== */
function initMagnetic() {
  if (isCoarsePointer) return;
  document.querySelectorAll(".magnetic").forEach((el) => {
    const strength = 0.35;
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      gsap.to(el, { x: relX * strength, y: relY * strength, duration: 0.35, ease: "power3.out" });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
    });
  });
}

/* =====================================================================
   GITHUB — live data, no fabricated stats
   ===================================================================== */
async function loadGithub() {
  const grid = document.getElementById("githubGrid");
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`);
    if (!res.ok) throw new Error("GitHub API error " + res.status);
    const repos = await res.json();
    if (!Array.isArray(repos) || repos.length === 0) {
      grid.innerHTML = `<p class="github-status mono">No public repositories found.</p>`;
      return;
    }
    grid.innerHTML = repos.map(r => `
      <div class="repo-card">
        <h4>${r.name}</h4>
        <p>${r.description ? r.description : "No description provided."}</p>
        <div class="repo-meta">
          <span>${r.language || "—"}</span>
          <span>★ ${r.stargazers_count}</span>
          <span>⑂ ${r.forks_count}</span>
        </div>
      </div>
    `).join("");
    gsap.from(".repo-card", { opacity: 0, y: 20, duration: 0.6, stagger: 0.08, ease: "power3.out" });
  } catch (err) {
    grid.innerHTML = `<p class="github-status mono">Couldn't load live data right now — view the profile directly below.</p>`;
  }
}

/* =====================================================================
   CONTACT FORM
   ===================================================================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const msg = document.getElementById("formMsg");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    msg.textContent = `✓ Thanks, ${name}. Message received — I'll reply soon.`;
    form.reset();
    setTimeout(() => { msg.textContent = ""; }, 8000);
  });
}

/* =====================================================================
   AMBIENT SPOTLIGHT — soft light follows the cursor
   ===================================================================== */
function initSpotlight() {
  if (isCoarsePointer) return;
  const spot = document.getElementById("spotlight");
  if (!spot) return;
  window.addEventListener("mousemove", (e) => {
    spot.style.setProperty("--sx", e.clientX + "px");
    spot.style.setProperty("--sy", e.clientY + "px");
  }, { passive: true });
}

/* =====================================================================
   PARALLAX BACKGROUND GLOWS — depth while scrolling
   ===================================================================== */
function initParallax() {
  if (prefersReducedMotion) return;
  gsap.to(".bg-glow--a", {
    y: "18vh", x: "-6vw", ease: "none",
    scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 0.8 }
  });
  gsap.to(".bg-glow--b", {
    y: "-22vh", x: "5vw", ease: "none",
    scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 1.1 }
  });
  gsap.to(".bg-glow--c", {
    y: "14vh", x: "8vw", rotate: 40, ease: "none",
    scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 1.4 }
  });
  gsap.to(".bg-grid", {
    y: "-6vh", ease: "none",
    scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 0.5 }
  });
}

/* =====================================================================
   SECTION TITLE LIGHT-SWEEP — underline lights up on scroll
   ===================================================================== */
function initTitleSweep() {
  document.querySelectorAll(".section-title").forEach((title) => {
    ScrollTrigger.create({
      trigger: title, start: "top 82%",
      onEnter: () => title.classList.add("lit"),
      onLeaveBack: () => title.classList.remove("lit"),
    });
  });
}

/* =====================================================================
   HERO PORTRAIT — subtle 3D tilt following the cursor
   ===================================================================== */
function initPortraitTilt() {
  if (isCoarsePointer) return;
  document.querySelectorAll(".hero-portrait, .contact-portrait").forEach((wrap) => {
    const frame = wrap.querySelector(".portrait-frame");
    if (!frame) return;
    wrap.addEventListener("mousemove", (e) => {
      const r = frame.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(frame, { rotateY: px * 16, rotateX: -py * 16, duration: 0.5, ease: "power3.out", transformPerspective: 700 });
    });
    wrap.addEventListener("mouseleave", () => {
      gsap.to(frame, { rotateY: 0, rotateX: 0, duration: 0.7, ease: "elastic.out(1, 0.5)" });
    });
  });
}

/* =====================================================================
   CINEMATIC IMAGE WIPE — hackathon & achievement photos reveal on scroll
   ===================================================================== */
function initImageWipes() {
  const images = document.querySelectorAll(".hack-img, .achievement-media img");
  images.forEach((img, i) => {
    const fromEdge = i % 2 === 0 ? "0 0 100% 0" : "100% 0 0 0";
    gsap.fromTo(img,
      { clipPath: prefersReducedMotion ? "inset(0)" : `inset(${fromEdge})`, scale: prefersReducedMotion ? 1 : 1.15 },
      {
        clipPath: "inset(0 0 0 0)", scale: 1, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: img, start: "top 92%", toggleActions: "play none none reverse" }
      }
    );
  });
}

/* =====================================================================
   EXTRA — UNIQUE ANIMATION PACK (JS)
   ===================================================================== */

// 1. Text decode/scramble reveal — cycles random characters before settling
function decodeText(el, duration = 1.1) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+";
  const finalText = el.getAttribute("data-decode") || el.textContent;
  el.setAttribute("data-decode", finalText);
  const totalFrames = Math.round(duration * 60);
  let frame = 0;

  function step() {
    let out = "";
    for (let i = 0; i < finalText.length; i++) {
      const revealFrame = (i / finalText.length) * totalFrames * 0.7;
      if (finalText[i] === " " || finalText[i] === "\n") {
        out += finalText[i];
      } else if (frame >= revealFrame + totalFrames * 0.3) {
        out += finalText[i];
      } else {
        out += chars[Math.floor(Math.random() * chars.length)];
      }
    }
    el.textContent = out;
    frame++;
    if (frame <= totalFrames) requestAnimationFrame(step);
    else el.textContent = finalText;
  }
  step();
}

function initDecodeReveals() {
  document.querySelectorAll(".decode-target").forEach((el) => {
    ScrollTrigger.create({
      trigger: el, start: "top 85%", once: true,
      onEnter: () => decodeText(el),
    });
  });
}

// 2. Button ripple — expands from the exact click point
function initRipple() {
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "btn-ripple";
      ripple.style.setProperty("--rx", (e.clientX - rect.left) + "px");
      ripple.style.setProperty("--ry", (e.clientY - rect.top) + "px");
      this.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });
}

// 3. Rising embers — builds the particle field once on load
function initEmbers() {
  const wrap = document.querySelector(".embers");
  if (!wrap || wrap.children.length) return;
  const count = window.innerWidth <= 760 ? 6 : 12;
  for (let i = 0; i < count; i++) {
    const span = document.createElement("span");
    span.className = "ember" + (i % 2 === 0 ? "" : " ember--ember");
    wrap.appendChild(span);
  }
}

// 4. Stat flicker — pairs with your existing counter tween
function initStatFlicker() {
  document.querySelectorAll(".stat-num").forEach((stat) => {
    ScrollTrigger.create({
      trigger: stat, start: "top 85%", once: true,
      onEnter: () => stat.classList.add("counting"),
    });
  });
}


function initApp() {
  initSectionReveals();
  initAtmosphere();
  initRail();
  initNav();
  initCursor();
  initMagnetic();
  initContactForm();
  initSpotlight();
  initParallax();
  initTitleSweep();
  initPortraitTilt();
  initImageWipes();
  initDecodeReveals();   // new
  initRipple();          // new
  initEmbers();          // new
  initStatFlicker();     // new
  loadGithub();
  ScrollTrigger.refresh();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}