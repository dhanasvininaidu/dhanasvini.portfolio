/**
 * Project Details, Category Filtering & Accessible Modal Controller
 * Strictly truthful descriptions with clear statuses and accuracy boundaries.
 * Unavailable GitHub or live demo links are hidden gracefully.
 */

(function () {
  const PROJECT_DATA = {
    "orbital-x": {
      eyebrow: "Flagship Project · Space Technology / Intelligent Systems",
      title: "ORBITAL-X",
      status: "Research Prototype",
      statusClass: "skill-status--learning",
      summary:
        "ORBITAL-X is a research-oriented software prototype exploring intelligent mission assurance for a simulated Earth-to-Mars spacecraft mission.",
      highlights: [
        "Investigates fault awareness, intelligent decision support, mission continuity, and autonomous planning concepts.",
        "Operates strictly within a simulated mission environment.",
        "Not deployed on a real spacecraft, not flight-certified, and not operational NASA/ISRO technology; no experimental results or publications are claimed.",
      ],
      technologies: [
        "Mission Assurance",
        "Fault Awareness",
        "Decision Support",
        "Mission Continuity",
        "Autonomous Planning",
        "Simulated Environment",
      ],
      statusNote:
        "Status: Research-oriented software prototype exploring a simulated Earth-to-Mars mission environment.",
      links: {
        github: "",
        demo: "",
      },
    },
    foodbridge: {
      eyebrow: "Web Application · Social Impact Concept",
      title: "FOODBRIDGE",
      status: "Prototype / Planned Integration",
      statusClass: "skill-status--learning",
      summary:
        "\"Surplus food should find a plate, not a bin.\" A social-impact web platform concept connecting surplus food donors such as restaurants, hotels, bakeries, supermarkets, and caterers with NGOs and distribution networks.",
      highlights: [
        "Frontend prototype stack: React, TypeScript, Vite, CSS, and interactive mapping with Leaflet / OpenStreetMap.",
        "Planned feature: Supabase backend integration for future data persistence and authentication.",
        "Not publicly launched or actively serving beneficiaries.",
      ],
      technologies: [
        "React",
        "TypeScript",
        "Vite",
        "CSS",
        "Leaflet",
        "OpenStreetMap",
        "Supabase (Planned)",
      ],
      statusNote:
        "Status: Concept & frontend prototype — Supabase integration is planned; platform is not publicly launched.",
      links: {
        github: "",
        demo: "",
      },
    },
    "vehicle-accident": {
      eyebrow: "Academic IoT Project · Embedded Systems",
      title: "Vehicle Accident Detection and Alert System",
      status: "Academic IoT Project",
      statusClass: "skill-status--used",
      summary:
        "An IoT-based prototype that identifies accident-like motion events and sends alerts through Telegram alongside a local buzzer.",
      highlights: [
        "Hardware stack: NodeMCU ESP8266 microcontroller, MPU6050 motion sensor, and buzzer module.",
        "Programmed in Arduino IDE with Telegram alert integration.",
        "Prototype disclaimer: designed for academic demonstration and does not guarantee accident detection or emergency response.",
      ],
      technologies: [
        "NodeMCU ESP8266",
        "MPU6050",
        "Buzzer",
        "Arduino IDE",
        "Telegram Integration",
      ],
      statusNote:
        "Status: Academic IoT prototype — does not guarantee accident detection or emergency response.",
      links: {
        github: "",
        demo: "",
      },
    },
    "iot-demos": {
      eyebrow: "Hardware Prototyping · Technical Demonstrations",
      title: "IoT Technical Demonstrations",
      status: "Technical Demonstrations",
      statusClass: "skill-status--used",
      summary:
        "Technical demonstrations involving Arduino Uno, NodeMCU, LDR sensors, and Telegram integration.",
      highlights: [
        "Demonstrates LDR sensor interfacing with Arduino Uno and NodeMCU boards.",
        "Illustrates event-triggered notifications using Telegram integration.",
        "Presented strictly as practical IoT learning and demonstration exercises.",
      ],
      technologies: [
        "Arduino Uno",
        "NodeMCU",
        "LDR Sensors",
        "Telegram Integration",
      ],
      statusNote:
        "Status: Technical demonstrations showcasing foundational IoT prototyping.",
      links: {
        github: "",
        demo: "",
      },
    },
  };

  // Gracefully hide/show external links on project cards
  Object.entries(PROJECT_DATA).forEach(([id, project]) => {
    const cardLinks = document.querySelector(`[data-project-links="${id}"]`);
    if (!cardLinks) return;

    const gh = project.links && project.links.github;
    const demo = project.links && project.links.demo;
    cardLinks.innerHTML = "";

    if (gh) {
      const a = document.createElement("a");
      a.href = gh;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "icon-link";
      a.textContent = "Source";
      cardLinks.appendChild(a);
    }

    if (demo) {
      const a = document.createElement("a");
      a.href = demo;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "icon-link";
      a.textContent = "Live Demo";
      cardLinks.appendChild(a);
    }

    cardLinks.hidden = !gh && !demo;
  });

  // Category Filter Tabs
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      projectCards.forEach((card) => {
        const category = card.dataset.category || "";
        const match = filter === "all" || category.split(" ").includes(filter);
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  // Accessible Modal Viewer
  const backdrop = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  const eyebrowEl = document.getElementById("modalEyebrow");
  const titleEl = document.getElementById("modalTitle");
  const statusEl = document.getElementById("modalStatus");
  const descEl = document.getElementById("modalDesc");
  const highlightsEl = document.getElementById("modalHighlights");
  const techEl = document.getElementById("modalTech");
  const noteEl = document.getElementById("modalStatusNote");
  const linksEl = document.getElementById("modalLinks");

  let lastFocusedElement = null;

  function openModal(projectId) {
    const project = PROJECT_DATA[projectId];
    if (!project || !backdrop) return;

    lastFocusedElement = document.activeElement;

    eyebrowEl.textContent = project.eyebrow;
    titleEl.textContent = project.title;
    statusEl.textContent = project.status;
    statusEl.className = `skill-status ${project.statusClass}`;
    descEl.textContent = project.summary;
    noteEl.textContent = project.statusNote;

    highlightsEl.innerHTML = "";
    project.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      highlightsEl.appendChild(li);
    });

    techEl.innerHTML = "";
    project.technologies.forEach((tech) => {
      const span = document.createElement("span");
      span.className = "tech-tag";
      span.textContent = tech;
      techEl.appendChild(span);
    });

    if (linksEl) {
      linksEl.innerHTML = "";
      const gh = project.links && project.links.github;
      const demo = project.links && project.links.demo;

      if (gh) {
        const a = document.createElement("a");
        a.href = gh;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = "btn btn-secondary btn-sm";
        a.textContent = "View Source on GitHub";
        linksEl.appendChild(a);
      }

      if (demo) {
        const a = document.createElement("a");
        a.href = demo;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.className = "btn btn-primary btn-sm";
        a.textContent = "Open Live Demo";
        linksEl.appendChild(a);
      }

      linksEl.hidden = !gh && !demo;
    }

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!backdrop || !backdrop.classList.contains("open")) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll("[data-project-open]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.projectOpen);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  if (backdrop) {
    backdrop.addEventListener("click", (event) => {
      if (event.target === backdrop) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
})();
