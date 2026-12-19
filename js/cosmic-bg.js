/**
 * Unified Cosmic Atmosphere Canvas — Dhanasvini Naidu Portfolio
 * ---------------------------------------------------------------------------
 * - Subtle full-viewport starfield with varied sizes, opacities & gentle twinkle
 * - Faint astronomical constellation patterns near quiet edges
 * - Occasional diagonal shooting stars / meteors (max 2 visible at a time)
 *   with a fine cyan-white glowing head and smooth fading cyan-to-violet tail
 * - Natural variation in timing, position, speed, angle, and trail length
 * - Single requestAnimationFrame loop; pauses when tab is hidden
 * - Respects prefers-reduced-motion (static starfield & constellations only)
 * - Strictly behind content (pointer-events: none, z-index: -2)
 */

(function () {
  const canvas = document.getElementById("cosmicCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = motionQuery.matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let stars = [];
  let constellations = [];
  let meteors = [];
  let rafId = null;
  let lastFrame = 0;
  let nextMeteorIn = 1.8;

  const MAX_METEORS = 2;

  function seeded(n) {
    return ((Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1 + 1) % 1;
  }

  function buildScene() {
    const isMobile = width < 768;
    const density = isMobile ? 12000 : 10500;
    const count = Math.min(isMobile ? 60 : 132, Math.max(36, Math.floor((width * height) / density)));

    stars = Array.from({ length: count }, (_, i) => {
      const tint = seeded(i + 409);
      const color =
        tint > 0.88
          ? "167, 139, 250" // subtle violet tint
          : tint > 0.72
          ? "165, 243, 252" // subtle cyan tint
          : "226, 232, 240"; // soft white
      return {
        x: seeded(i + 1) * width,
        y: seeded(i + 19) * height,
        r: 0.45 + seeded(i + 73) * 1.1,
        alpha: 0.14 + seeded(i + 137) * 0.34,
        twinkleSpeed: 0.38 + seeded(i + 211) * 0.72,
        phase: seeded(i + 307) * Math.PI * 2,
        color,
      };
    });

    constellations = [
      {
        pts: [
          [0.07, 0.18],
          [0.12, 0.14],
          [0.17, 0.19],
          [0.2, 0.12],
          [0.14, 0.27],
        ],
        edges: [
          [0, 1],
          [1, 2],
          [2, 3],
          [1, 4],
        ],
      },
      {
        pts: [
          [0.79, 0.64],
          [0.84, 0.58],
          [0.9, 0.62],
          [0.93, 0.54],
          [0.86, 0.71],
        ],
        edges: [
          [0, 1],
          [1, 2],
          [2, 3],
          [0, 4],
          [4, 2],
        ],
      },
    ];

    if (!isMobile) {
      constellations.push({
        pts: [
          [0.72, 0.14],
          [0.77, 0.18],
          [0.83, 0.13],
          [0.88, 0.21],
        ],
        edges: [
          [0, 1],
          [1, 2],
          [2, 3],
        ],
      });
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildScene();
    renderFrame(performance.now() * 0.001, 0);
  }

  function spawnMeteor() {
    if (meteors.length >= MAX_METEORS) return;

    const angle = (26 + Math.random() * 14) * (Math.PI / 180);
    const speed = 250 + Math.random() * 210;
    const length = 85 + Math.random() * 95;
    const startX = Math.random() * (width * 0.78) - 40;
    const startY = Math.random() * (height * 0.42) - 30;
    const maxLife = 0.75 + Math.random() * 0.65;

    meteors.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length,
      age: 0,
      maxLife,
      opacity: 0.42 + Math.random() * 0.34,
      angle,
    });
  }

  function drawConstellations() {
    ctx.save();
    for (let c = 0; c < constellations.length; c++) {
      const group = constellations[c];

      ctx.strokeStyle = "rgba(148, 163, 184, 0.065)";
      ctx.lineWidth = 0.8;
      for (let e = 0; e < group.edges.length; e++) {
        const [a, b] = group.edges[e];
        const pa = group.pts[a];
        const pb = group.pts[b];
        ctx.beginPath();
        ctx.moveTo(pa[0] * width, pa[1] * height);
        ctx.lineTo(pb[0] * width, pb[1] * height);
        ctx.stroke();
      }

      for (let p = 0; p < group.pts.length; p++) {
        const pt = group.pts[p];
        ctx.beginPath();
        ctx.arc(pt[0] * width, pt[1] * height, 1.35, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(165, 243, 252, 0.24)";
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawStars(elapsed) {
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = reducedMotion
        ? 1
        : 0.72 + 0.28 * Math.sin(elapsed * s.twinkleSpeed + s.phase);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.color}, ${(s.alpha * twinkle).toFixed(3)})`;
      ctx.fill();
    }
  }

  function updateAndDrawMeteors(dt) {
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.age += dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;

      if (m.age >= m.maxLife || m.x - m.length > width + 60 || m.y - m.length > height + 60) {
        meteors.splice(i, 1);
        continue;
      }

      const progress = m.age / m.maxLife;
      const env =
        progress < 0.18
          ? progress / 0.18
          : progress > 0.65
          ? (1 - progress) / 0.35
          : 1;
      const alpha = Math.max(0, env * m.opacity);

      const tailX = m.x - Math.cos(m.angle) * m.length;
      const tailY = m.y - Math.sin(m.angle) * m.length;

      const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
      grad.addColorStop(0, `rgba(232, 252, 255, ${alpha.toFixed(3)})`);
      grad.addColorStop(0.22, `rgba(34, 211, 238, ${(alpha * 0.48).toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(139, 92, 246, ${(alpha * 0.14).toFixed(3)})`);
      grad.addColorStop(1, "rgba(139, 92, 246, 0)");

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tailX, tailY);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.35;
      ctx.lineCap = "round";
      ctx.stroke();

      // Delicate cyan-white glowing head
      ctx.beginPath();
      ctx.arc(m.x, m.y, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(34, 211, 238, ${(alpha * 0.24).toFixed(3)})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(m.x, m.y, 1.3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 253, 255, ${(alpha * 0.95).toFixed(3)})`;
      ctx.fill();
      ctx.restore();
    }
  }

  function renderFrame(elapsed, dt) {
    ctx.clearRect(0, 0, width, height);
    drawConstellations();
    drawStars(elapsed);

    if (!reducedMotion && dt > 0) {
      nextMeteorIn -= dt;
      if (nextMeteorIn <= 0) {
        spawnMeteor();
        // Occasional appearance with calm natural pauses (3.5s - 7.8s)
        nextMeteorIn = 3.5 + Math.random() * 4.3;
      }
      updateAndDrawMeteors(dt);
    }
  }

  function loop(now) {
    const dt = lastFrame ? Math.min(0.05, (now - lastFrame) * 0.001) : 0.016;
    lastFrame = now;
    renderFrame(now * 0.001, dt);
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (reducedMotion || rafId !== null) return;
    lastFrame = performance.now();
    rafId = requestAnimationFrame(loop);
  }

  function stop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  if (typeof motionQuery.addEventListener === "function") {
    motionQuery.addEventListener("change", (event) => {
      reducedMotion = event.matches;
      meteors = [];
      if (reducedMotion) {
        stop();
        renderFrame(0, 0);
      } else {
        start();
      }
    });
  }

  resize();
  start();
})();
