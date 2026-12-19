/**
 * Project Case Studies, Category Filtering & Accessible Modal Controller
 * Strictly truthful descriptions with clear distinction between:
 * - Research Prototype / Ongoing Work
 * - Concept / Prototype
 * - Completed Academic Prototype / Demonstrations
 * Zero fabricated metrics, awards, publications, or deployment claims.
 */

(function () {
  const PROJECT_DATA = {
    "orbital-x": {
      eyebrow: "Flagship Project · Space Technology / Intelligent Systems",
      title: "ORBITAL-X",
      status: "Ongoing Research Prototype",
      statusClass: "skill-status--learning",
      kind: "Ongoing Exploration & Prototyping",
      problemStatement:
        "Deep-space missions such as an Earth-to-Mars transit face communication delays and constrained human intervention, making early fault awareness and structured onboard decision support essential conceptual challenges.",
      objective:
        "Explore and prototype an intelligent mission assurance software concept capable of representing simulated subsystem states, surfacing anomalies, and supporting mission continuity and autonomous planning.",
      technologies: [
        "Mission Assurance Concepts",
        "Fault Awareness",
        "Decision Support",
        "Autonomous Planning",
        "Simulated Telemetry Logic",
        "AI / Agentic Exploration",
      ],
      architecture: [
        "Simulated Spacecraft State",
        "Subsystem Fault Awareness",
        "Decision Support Logic",
        "Autonomous Continuity Planning",
      ],
      contribution:
        "Conceptual framing, system-flow structuring, and software research prototyping exploring how intelligent assurance workflows can support a simulated Earth-to-Mars mission environment.",
      currentStatus:
        "Ongoing research-oriented software prototype operating strictly in a simulated environment. Not deployed on a real spacecraft, not flight-certified, and not operational NASA/ISRO technology. No experimental results or publications are claimed.",
      links: {
        github: "",
        demo: "",
      },
    },
    foodbridge: {
      eyebrow: "Web Application · Social Impact Concept",
      title: "FOODBRIDGE",
      status: "Concept · Ongoing Prototype",
      statusClass: "skill-status--learning",
      kind: "Concept & Frontend Prototype",
      problemStatement:
        "Surplus food from restaurants, hotels, bakeries, supermarkets, and caterers often goes unused when there is no simple coordination view linking donors with nearby NGOs and distribution networks.",
      objective:
        "Design a clean web platform concept that visually connects surplus food donors with NGOs and distribution routes through an interactive map interface.",
      technologies: [
        "React",
        "TypeScript",
        "Vite",
        "CSS",
        "Leaflet",
        "OpenStreetMap",
        "Supabase (Planned)",
      ],
      architecture: [
        "Donor & NGO Interface (React/TS)",
        "Map Layer (Leaflet / OpenStreetMap)",
        "Route & Node Visualization",
        "Backend Sync (Supabase Planned)",
      ],
      contribution:
        "Frontend concept design and prototype structure using React, TypeScript, Vite, CSS, and Leaflet/OpenStreetMap mapping. Backend data storage and authentication via Supabase remain planned.",
      currentStatus:
        "Concept and ongoing frontend prototype. Supabase integration is planned and not yet deployed. The platform is not publicly launched or actively serving beneficiaries.",
      links: {
        github: "",
        demo: "",
      },
    },
    "vehicle-accident": {
      eyebrow: "Academic IoT Project · Embedded Systems",
      title: "Vehicle Accident Detection and Alert System",
      status: "Academic Prototype",
      statusClass: "skill-status--used",
      kind: "Completed Academic Hardware Prototype",
      problemStatement:
        "Delayed awareness after sudden impact or abnormal vehicle tilt can slow down communication when a rider or driver cannot manually send an alert.",
      objective:
        "Build a compact academic IoT prototype that monitors motion data for accident-like events, activates a local audible warning, and transmits a Telegram alert notification.",
      technologies: [
        "NodeMCU ESP8266",
        "MPU6050",
        "Arduino IDE",
        "Buzzer Module",
        "Telegram Alerts",
      ],
      architecture: [
        "MPU6050 Motion Input",
        "NodeMCU ESP8266 Threshold Check",
        "Local Buzzer Alarm",
        "Telegram Alert Notification",
      ],
      contribution:
        "Hardware interfacing of MPU6050 and buzzer with NodeMCU ESP8266, Arduino IDE sketch configuration, threshold logic setup, and Telegram alert integration for academic demonstration.",
      currentStatus:
        "Completed academic IoT prototype built for engineering coursework. Intended strictly for prototype demonstration—does not guarantee real-world accident detection or emergency response.",
      links: {
        github: "",
        demo: "",
      },
    },
    "iot-demos": {
      eyebrow: "Hardware Prototyping · Technical Demonstrations",
      title: "IoT Technical Demonstrations",
      status: "Completed Demonstrations",
      statusClass: "skill-status--used",
      kind: "Hands-On Technical Demonstrations",
      problemStatement:
        "Foundational IoT concepts are easiest to understand when sensor inputs, microcontroller logic, and real-time notifications are shown working together in physical circuits.",
      objective:
        "Create concise, working hardware demonstrations connecting light-sensing components with microcontrollers and messaging alerts.",
      technologies: [
        "Arduino Uno",
        "NodeMCU",
        "LDR Sensors",
        "Telegram Integration",
      ],
      architecture: [
        "LDR Sensor Signal",
        "Arduino Uno / NodeMCU Logic",
        "Condition Trigger",
        "Telegram Message Output",
      ],
      contribution:
        "Circuit assembly, sensor calibration for demo conditions, microcontroller programming, and Telegram notification setup for live academic demonstrations.",
      currentStatus:
        "Completed hands-on technical demonstrations showcasing foundational IoT prototyping workflows. No additional unverified deployments or outcomes are claimed.",
      links: {
        github: "",
        demo: "",
      },
    },
  };

  // Gracefully hide/show real external links on project cards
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

  // Accessible Detailed Project Modal
  const backdrop = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  const eyebrowEl = document.getElementById("modalEyebrow");
  const titleEl = document.getElementById("modalTitle");
  const statusEl = document.getElementById("modalStatus");
  const kindEl = document.getElementById("modalKind");
  const problemEl = document.getElementById("modalProblem");
  const objectiveEl = document.getElementById("modalObjective");
  const archEl = document.getElementById("modalArchitecture");
  const contributionEl = document.getElementById("modalContribution");
  const techEl = document.getElementById("modalTech");
  const currentStatusEl = document.getElementById("modalCurrentStatus");
  const linksEl = document.getElementById("modalLinks");

  let lastFocusedElement = null;

  function openModal(projectId) {
    const project = PROJECT_DATA[projectId];
    if (!project || !backdrop) return;

    lastFocusedElement = document.activeElement;

    if (eyebrowEl) eyebrowEl.textContent = project.eyebrow;
    if (titleEl) titleEl.textContent = project.title;
    if (statusEl) {
      statusEl.textContent = project.status;
      statusEl.className = `skill-status ${project.statusClass}`;
    }
    if (kindEl) kindEl.textContent = project.kind;
    if (problemEl) problemEl.textContent = project.problemStatement;
    if (objectiveEl) objectiveEl.textContent = project.objective;
    if (contributionEl) contributionEl.textContent = project.contribution;
    if (currentStatusEl) currentStatusEl.textContent = project.currentStatus;

    if (archEl) {
      archEl.innerHTML = "";
      project.architecture.forEach((step, idx) => {
        const node = document.createElement("div");
        node.className = "arch-step";
        const num = document.createElement("span");
        num.className = "arch-step-num";
        num.textContent = `0${idx + 1}`;
        const label = document.createElement("span");
        label.className = "arch-step-label";
        label.textContent = step;
        node.appendChild(num);
        node.appendChild(label);
        archEl.appendChild(node);
      });
    }

    if (techEl) {
      techEl.innerHTML = "";
      project.technologies.forEach((tech) => {
        const span = document.createElement("span");
        span.className = "tech-tag";
        span.textContent = tech;
        techEl.appendChild(span);
      });
    }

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

  // Expose cleanly for interactive skill constellation cross-links
  window.openProjectModal = openModal;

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
