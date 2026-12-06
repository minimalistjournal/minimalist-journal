// 1. Data Layanan TMJ Studio (Static & Editorial Focus — Tanpa Video Editing)
const servicesData = [
  {
    index: "01",
    title: "Brand Identity & Visual System",
    target: "For Startups, SMEs & Rebranding Ventures",
    description:
      "We build cohesive visual architectures that command trust at first glance. By pairing human art direction with AI-assisted mood exploration, we deliver timeless brand systems.",
    deliverables: [
      "Logo & Monogram Suite",
      "Color & Typography System",
      "Brand Guidelines Book",
      "Visual Positioning"
    ]
  },
  {
    index: "02",
    title: "Social Media Management",
    target: "For Instagram & LinkedIn Brand Presence",
    description:
      "End-to-end editorial management for your digital channels. We structure monthly content pillars, maintain aesthetic consistency, and track organic audience growth.",
    deliverables: [
      "Monthly Editorial Calendar",
      "Account Optimization",
      "Feed Grid Curation",
      "Performance Reporting"
    ]
  },
  {
    index: "03",
    title: "Editorial & Static Content Creation",
    target: "For High-Retention Visual Storytelling",
    description:
      "Magazine-grade static visuals designed to stop the scroll. We craft educational carousels, campaign key visuals, and AI-enhanced product showcases without costly studio shoots.",
    deliverables: [
      "Editorial Carousels",
      "Campaign Key Visuals",
      "AI Product Mockups",
      "Digital Catalog Assets"
    ]
  },
  {
    index: "04",
    title: "Strategic Copywriting",
    target: "For B2B Thought-Leadership & Brand Voice",
    description:
      "Words engineered for clarity and persuasion. From sharp social captions and landing page narratives to executive LinkedIn articles and industry newsletters.",
    deliverables: [
      "Brand Voice & Messaging",
      "High-Converting Captions",
      "LinkedIn Thought-Leadership",
      "Website & Newsletter Copy"
    ]
  }
];

// 2. Data Portofolio / Selected Work (Bisa diisi gambar asli di folder images/ nanti)
const workData = [
  {
    id: 1,
    category: "Branding",
    year: "2026",
    title: "TMJ Editorial System",
    summary:
      "Complete brand transformation from digital archive to a hybrid creative studio—establishing typography rules, color tokens, and verbal identity.",
    artTitle: "TMJ — 01",
    artSub: "Identity & Design System",
    img: "" // Isi path gambar jika sudah ada, misal: "images/work-1.jpg"
  },
  {
    id: 2,
    category: "Social Media",
    year: "2026",
    title: "B2B Industrial LinkedIn Positioning",
    summary:
      "Structured corporate social presence and visual carousel templates tailored for manufacturing outreach and decision-maker credibility.",
    artTitle: "B2B Grid",
    artSub: "LinkedIn & Visual Direction",
    img: ""
  },
  {
    id: 3,
    category: "Editorial & Copy",
    year: "2026",
    title: "AI & Tech Daily Dispatch",
    summary:
      "Editorial newsletter system and custom header art direction built for international readers seeking concise, factual industry reporting.",
    artTitle: "Dispatch",
    artSub: "Editorial Copy & Art Direction",
    img: ""
  },
  {
    id: 4,
    category: "Branding",
    year: "2026",
    title: "Minimalist Apparel Visual Direction",
    summary:
      "AI-assisted product staging and clean catalog curation designed to elevate everyday essentials into museum-grade digital exhibits.",
    artTitle: "Archive 02",
    artSub: "Visual Curation & Art Direction",
    img: ""
  }
];

// Render Services
const servicesContainer = document.getElementById("servicesContainer");

function renderServices() {
  if (!servicesContainer) return;
  servicesContainer.innerHTML = servicesData
    .map(
      (service) => `
      <div class="service-row">
        <div class="service-index">[ ${service.index} ]</div>
        <div class="service-name">
          <h3>${service.title}</h3>
          <span class="service-target">${service.target}</span>
        </div>
        <div class="service-details">
          <p>${service.description}</p>
          <div class="deliverables-tags">
            ${service.deliverables
              .map((item) => `<span class="deliverable-pill">${item}</span>`)
              .join("")}
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// Render Work Grid
const workContainer = document.getElementById("workContainer");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderWork(filter = "all") {
  if (!workContainer) return;
  const filtered =
    filter === "all"
      ? workData
      : workData.filter((item) => item.category === filter);

  workContainer.innerHTML = filtered
    .map(
      (work) => `
      <article class="work-card">
        <div class="work-visual">
          ${
            work.img
              ? `<img src="${work.img}" alt="${work.title}" loading="lazy" />`
              : `<div class="work-placeholder-art">
                  <span>${work.artTitle}</span>
                  <small>${work.artSub}</small>
                </div>`
          }
        </div>
        <div class="work-info">
          <div class="work-meta">
            <span class="mono-tag">${work.category}</span>
            <span class="mono-tag">${work.year}</span>
          </div>
          <h3>${work.title}</h3>
          <p>${work.summary}</p>
        </div>
      </article>
    `
    )
    .join("");
}

// Filter Event Listeners
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderWork(btn.dataset.filter);
  });
});

// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Initialize
renderServices();
renderWork();
