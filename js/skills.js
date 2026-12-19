/**
 * Interactive Technology Constellation & Currently Exploring Strip
 * Reads editable content from window.PORTFOLIO_DATA (js/data.js).
 */

(function () {
  const DATA = window.PORTFOLIO_DATA || {};
  const SKILLS = DATA.skills || {};
  const EXPLORING = DATA.exploring || [];

  const nodes = Array.from(document.querySelectorAll(".skill-node"));
  const filterBtns = Array.from(document.querySelectorAll(".skill-filter-btn"));
  const inspectorName = document.getElementById("skillInspectorName");
  const inspectorBadge = document.getElementById("skillInspectorBadge");
  const inspectorNote = document.getElementById("skillInspectorNote");
  const inspectorProjects = document.getElementById("skillInspectorProjects");
  const inspectorEmpty = document.getElementById("skillInspectorEmpty");
  const exploringStrip = document.getElementById("exploringStrip");

  // Render concise "Currently Exploring" strip inside Skills section
  if (exploringStrip && EXPLORING.length > 0) {
    exploringStrip.innerHTML = "";
    EXPLORING.forEach((item) => {
      const chip = document.createElement("div");
      chip.className = "exploring-item";

      const top = document.createElement("div");
      top.className = "exploring-item-top";

      const title = document.createElement("span");
      title.className = "exploring-item-name";
      title.textContent = item.name;

      const badge = document.createElement("span");
      badge.className = `skill-status ${item.stageClass}`;
      badge.textContent = item.stage;

      top.appendChild(title);
      top.appendChild(badge);

      const desc = document.createElement("p");
      desc.className = "exploring-item-detail";
      desc.textContent = item.detail;

      chip.appendChild(top);
      chip.appendChild(desc);
      exploringStrip.appendChild(chip);
    });
  }

  function selectSkill(key) {
    const info = SKILLS[key];
    if (!info) return;

    nodes.forEach((btn) => {
      const isSelected = btn.dataset.skill === key;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });

    if (inspectorName) inspectorName.textContent = info.name;
    if (inspectorBadge) {
      inspectorBadge.textContent = info.stage;
      inspectorBadge.className = `skill-status ${info.stageClass}`;
    }
    if (inspectorNote) inspectorNote.textContent = info.note;

    if (inspectorProjects && inspectorEmpty) {
      inspectorProjects.innerHTML = "";
      if (info.projects && info.projects.length > 0) {
        inspectorEmpty.hidden = true;
        inspectorProjects.hidden = false;
        info.projects.forEach((proj) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "constellation-project-chip";
          btn.textContent = `${proj.label} →`;
          btn.addEventListener("click", () => {
            if (typeof window.openProjectModal === "function") {
              window.openProjectModal(proj.id);
            }
          });
          inspectorProjects.appendChild(btn);
        });
      } else {
        inspectorProjects.hidden = true;
        inspectorEmpty.hidden = false;
      }
    }
  }

  nodes.forEach((btn) => {
    btn.addEventListener("click", () => selectSkill(btn.dataset.skill));
  });

  // Stage Filter (All / Used / Learning / Exploring)
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const stage = btn.dataset.skillFilter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      let firstVisible = null;
      nodes.forEach((node) => {
        const match = stage === "all" || node.dataset.stage === stage;
        node.classList.toggle("is-dimmed", !match);
        if (match && !firstVisible) firstVisible = node;
      });

      const currentActive = document.querySelector(".skill-node.active");
      if (currentActive && currentActive.classList.contains("is-dimmed") && firstVisible) {
        selectSkill(firstVisible.dataset.skill);
      }
    });
  });

  // Default highlight showcases AI -> ORBITAL-X connection immediately
  selectSkill("ai");
})();
