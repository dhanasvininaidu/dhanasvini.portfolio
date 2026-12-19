/**
 * Project Case Studies, Category Filtering & Accessible Modal Controller
 * Reads editable project content from window.PORTFOLIO_DATA.projects (js/data.js).
 */

(function () {
  const DATA = window.PORTFOLIO_DATA || {};
  const PROJECT_DATA = DATA.projects || {};

  // Hydrate optional real project photos (keeps SVG schematic if empty)
  Object.entries(PROJECT_DATA).forEach(([id, project]) => {
    if (project.image) {
      const visual = document.querySelector(`[data-project-visual="${id}"]`);
      if (visual) {
        const img = document.createElement("img");
        img.src = project.image;
        img.alt = project.imageAlt || project.title;
        img.loading = "lazy";
        img.className = "project-photo";
        img.addEventListener("error", () => {
          img.remove();
        });
        visual.prepend(img);
      }
    }

    // Gracefully hide/show real external links on project cards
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
      (project.architecture || []).forEach((step, idx) => {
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
      (project.technologies || []).forEach((tech) => {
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
