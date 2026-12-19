/**
 * Centralized Portfolio Content — Dhanasvini Naidu
 * ---------------------------------------------------------------------------
 * Owner-only editable data file for projects, skills, and currently exploring
 * topics. Contact details & resume status live in js/config.js.
 *
 * Strictly read-only on the live static site — edit only via your authenticated
 * GitHub repository or local workspace before pushing to main.
 */

window.PORTFOLIO_DATA = {
  projects: {
    "orbital-x": {
      eyebrow: "Flagship Project · Space Technology / Intelligent Systems",
      title: "ORBITAL-X",
      status: "Ongoing Research Prototype",
      statusClass: "skill-status--learning",
      kind: "Ongoing Exploration & Prototyping",
      // Optional genuine photograph path (e.g., "assets/projects/orbital-x.jpg").
      // Leave empty to keep the custom orbital schematic SVG.
      image: "",
      imageAlt: "ORBITAL-X simulated Earth-to-Mars spacecraft mission assurance prototype",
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
      image: "",
      imageAlt: "FOODBRIDGE donor-to-NGO geographic coordination map prototype",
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
      image: "",
      imageAlt: "Vehicle Accident Detection and Alert System IoT prototype using NodeMCU ESP8266 and MPU6050",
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
      image: "",
      imageAlt: "IoT technical demonstrations using Arduino Uno, NodeMCU, LDR sensors and Telegram",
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
  },

  skills: {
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
  },

  // Concise "Currently Exploring" subsection displayed directly inside Skills
  exploring: [
    { name: "Python", stage: "Learning", stageClass: "skill-status--learning", detail: "Core scripting & problem-solving" },
    { name: "SQL / DBMS", stage: "Learning", stageClass: "skill-status--learning", detail: "Relational schemas & querying" },
    { name: "AI", stage: "Learning", stageClass: "skill-status--learning", detail: "Foundations of intelligent systems" },
    { name: "Agentic AI", stage: "Exploring", stageClass: "skill-status--exploring", detail: "Structured reasoning workflows" },
    { name: "Flutter", stage: "Exploring", stageClass: "skill-status--exploring", detail: "Cross-platform mobile UI basics" },
  ],
};
