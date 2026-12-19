/**
 * Interactive Technology Constellation — Dhanasvini Naidu Portfolio
 * - Organised skill clusters with Used / Learning / Exploring stage filtering
 * - Clicking any skill node reveals honest context & connected projects
 * - Clicking a connected project opens its detailed case-study modal directly
 * - Zero proficiency percentages
 */

(function () {
  const SKILLS = {
    python: {
      name: "Python",
      stage: "Learning",
      stageClass: "skill-status--learning",
      note: "Building core scripting, problem-solving, and software logic foundations for AI and backend growth.",
      projects: [],
    },
    html: {
      name: "HTML",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Used to structure accessible, semantic web interfaces including this portfolio.",
      projects: [{ id: "foodbridge", label: "FOODBRIDGE" }],
    },
    css: {
      name: "CSS",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Used for responsive layout design, design tokens, and restrained visual styling.",
      projects: [{ id: "foodbridge", label: "FOODBRIDGE" }],
    },
    javascript: {
      name: "JavaScript",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Used for interactive UI state, canvas rendering, and modular frontend behavior.",
      projects: [{ id: "foodbridge", label: "FOODBRIDGE" }],
    },
    sql: {
      name: "SQL",
      stage: "Learning",
      stageClass: "skill-status--learning",
      note: "Studying relational data modeling, DBMS fundamentals, and structured querying.",
      projects: [],
    },
    flutter: {
      name: "Flutter",
      stage: "Exploring",
      stageClass: "skill-status--exploring",
      note: "Exploring cross-platform interface concepts for future mobile applications.",
      projects: [],
    },
    ai: {
      name: "Artificial Intelligence",
      stage: "Learning",
      stageClass: "skill-status--learning",
      note: "Studying intelligent system foundations applied conceptually to mission assurance and fault awareness.",
      projects: [{ id: "orbital-x", label: "ORBITAL-X" }],
    },
    genai: {
      name: "Generative AI",
      stage: "Learning",
      stageClass: "skill-status--learning",
      note: "Learning how foundation models assist technical exploration, prototyping, and engineering workflows.",
      projects: [{ id: "orbital-x", label: "ORBITAL-X" }],
    },
    agentic: {
      name: "Agentic AI",
      stage: "Exploring",
      stageClass: "skill-status--exploring",
      note: "Exploring goal-oriented reasoning workflows and structured decision-support concepts.",
      projects: [{ id: "orbital-x", label: "ORBITAL-X" }],
    },
    ml: {
      name: "Machine Learning",
      stage: "Exploring",
      stageClass: "skill-status--exploring",
      note: "Early-stage exploration of core concepts behind data-driven modeling and pattern awareness.",
      projects: [],
    },
    arduino: {
      name: "Arduino",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Used with Arduino Uno and Arduino IDE for microcontroller logic and sensor interfacing.",
      projects: [
        { id: "vehicle-accident", label: "Vehicle Accident Detection" },
        { id: "iot-demos", label: "IoT Technical Demonstrations" },
      ],
    },
    nodemcu: {
      name: "NodeMCU ESP8266",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Used for Wi-Fi-enabled embedded prototypes sending Telegram alert notifications.",
      projects: [
        { id: "vehicle-accident", label: "Vehicle Accident Detection" },
        { id: "iot-demos", label: "IoT Technical Demonstrations" },
      ],
    },
    mpu6050: {
      name: "MPU6050",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Accelerometer/gyroscope module used to detect accident-like motion events.",
      projects: [{ id: "vehicle-accident", label: "Vehicle Accident Detection" }],
    },
    sensors: {
      name: "Sensors",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Hands-on interfacing with LDR and motion sensors in academic prototypes and demos.",
      projects: [
        { id: "vehicle-accident", label: "Vehicle Accident Detection" },
        { id: "iot-demos", label: "IoT Technical Demonstrations" },
      ],
    },
    iotproto: {
      name: "IoT prototyping",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Combining microcontrollers, sensors, buzzers, and Telegram alerts into working demos.",
      projects: [
        { id: "vehicle-accident", label: "Vehicle Accident Detection" },
        { id: "iot-demos", label: "IoT Technical Demonstrations" },
      ],
    },
    github: {
      name: "GitHub",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Used for version control, code hosting, and publishing this portfolio via GitHub Pages.",
      projects: [],
    },
    colab: {
      name: "Google Colab",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Used for browser-based Python notebooks and AI learning experiments.",
      projects: [],
    },
    postman: {
      name: "Postman",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Used for inspecting and testing HTTP requests and API workflows.",
      projects: [],
    },
    vscode: {
      name: "VS Code",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Primary code editor for web and software development coursework.",
      projects: [{ id: "foodbridge", label: "FOODBRIDGE" }],
    },
    antigravity: {
      name: "Antigravity",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Used as an AI-assisted development workspace for building and refining software projects.",
      projects: [],
    },
    gemini: {
      name: "Gemini",
      stage: "Used",
      stageClass: "skill-status--used",
      note: "Used to support research exploration, conceptual structuring, and learning workflows.",
      projects: [{ id: "orbital-x", label: "ORBITAL-X" }],
    },
    supabase: {
      name: "Supabase",
      stage: "Exploring",
      stageClass: "skill-status--exploring",
      note: "Exploring for planned backend persistence and authentication in FOODBRIDGE.",
      projects: [{ id: "foodbridge", label: "FOODBRIDGE" }],
    },
  };

  const nodes = Array.from(document.querySelectorAll(".skill-node"));
  const filterBtns = Array.from(document.querySelectorAll(".skill-filter-btn"));
  const inspectorName = document.getElementById("skillInspectorName");
  const inspectorBadge = document.getElementById("skillInspectorBadge");
  const inspectorNote = document.getElementById("skillInspectorNote");
  const inspectorProjects = document.getElementById("skillInspectorProjects");
  const inspectorEmpty = document.getElementById("skillInspectorEmpty");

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
      if (info.projects.length > 0) {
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
