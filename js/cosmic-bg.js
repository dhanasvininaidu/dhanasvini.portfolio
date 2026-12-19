/**
 * Premium Living Universe Canvas — Dhanasvini Naidu Portfolio
 * ---------------------------------------------------------------------------
 * Single unified requestAnimationFrame system reusing #cosmicCanvas:
 * - Layered depth starfield (far dust, mid twinkling, few bright distant stars)
 * - Gentle scroll-linked vertical parallax (disabled under reduced-motion)
 * - Faint astronomical constellations near quiet screen margins
 * - Occasional diagonal shooting stars / meteors with varied direction
 *   (left-to-right or right-to-left), speed, length & irregular pauses
 * - Respects devicePixelRatio (capped at 2), pauses when document is hidden
 * - Static deep-space fallback under prefers-reduced-motion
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
  let brightStars = [];
  let constellations = [];
  let meteors = [];
  let rafId = null;
  let lastFrame = 0;
  let smoothScroll = 0;
  let nextMeteorIn = 2.0;

  const MAX_METEORS = 2;

  function seeded(n) {
    return ((Math.sin(n * 127.1 + 311.7) * 43758.5453) % 1 + 1) % 1;
  }

  function wrapY(y, pad) {
    const span = height + pad * 2;
    return (((y + pad) % span) + span) % span - pad;
  }

  function buildScene() {
    const isMobile = width < 768;
    const density = isMobile ? 10500 : 8800;
    const count = Math.min(isMobile ? 74 : 165, Math.max(46, Math.floor((width * height) / density)));

    stars = Array.from({ length: count }, (_, i) => {
      const layerRoll = seeded(i + 523);
      const layer = layerRoll > 0.78 ? 2 : layerRoll > 0.36 ? 1 : 0; // 0: far, 1: mid, 2: near
      const tint = seeded(i + 409);
      const color =
        tint > 0.87
          ? "167, 139, 250" // subtle violet
          : tint > 0.68
          ? "165, 243, 252" // subtle cyan
          : "226, 232, 240"; // soft white

      return {
        x: seeded(i + 1) * width,
        y: seeded(i + 19) * height,
        r: layer === 0 ? 0.38 + seeded(i + 73) * 0.42 : layer === 1 ? 0.58 + seeded(i + 73) * 0.65 : 0.85 + seeded(i + 73) * 0.68,
        alpha: layer === 0 ? 0.1 + seeded(i + 137) * 0.16 : layer === 1 ? 0.18 + seeded(i + 137) * 0.28 : 0.26 + seeded(i + 137) * 0.32,
        twinkleSpeed: 0.32 + seeded(i + 211) * 0.68,
        phase: seeded(i + 307) * Math.PI * 2,
        parallax: layer === 0 ? 0.02 : layer === 1 ? 0.05 : 0.095,
        color,
      };
    });

    // A small set of brighter distant beacon stars with subtle halo + micro-ticks
    const brightSeeds = isMobile
      ? [
          [0.16, 0.22, "207, 250, 254", 0.04],
          [0.86, 0.34, "221, 214, 254", 0.055],
          [0.74, 0.78, "226, 232, 240", 0.045],
        ]
      : [
          [0.11, 0.21, "207, 250, 254", 0.045],
          [0.88, 0.19, "221, 214, 254", 0.06],
          [0.92, 0.67, "207, 250, 254", 0.05],
          [0.08, 0.74, "226, 232, 240", 0.04],
          [0.64, 0.12, "226, 232, 240", 0.035],
        ];

    brightStars = brightSeeds.map(([fx, fy, color, parallax], idx) => ({
      x: fx * width,
      y: fy * height,
      color,
      parallax,
      phase: idx * 1.35 + 0.4,
      twinkleSpeed: 0.48 + idx * 0.08,
    }));

    // Delicate constellation clusters placed away from primary text center
    constellations = [
      {
        pts: [
          [0.06, 0.16],
          [0.11, 0.12],
          [0.16, 0.17],
          [0.19, 0.1],
          [0.13, 0.25],
        ],
        edges: [
          [0, 1],
          [1, 2],
          [2, 3],
          [1, 4],
        ],
        parallax: 0.025,
      },
      {
        pts: [
          [0.8, 0.64],
          [0.85, 0.58],
          [0.9, 0.62],
          [0.94, 0.54],
          [0.87, 0.72],
        ],
        edges: [
          [0, 1],
          [1, 2],
          [2, 3],
          [0, 4],
          [4, 2],
        ],
        parallax: 0.03,
      },
    ];

    if (!isMobile) {
      constellations.push({
        pts: [
          [0.73, 0.12],
          [0.78, 0.16],
          [0.84, 0.11],
          [0.89, 0.19],
        ],
        edges: [
          [0, 1],
          [1, 2],
          [2, 3],
        ],
        parallax: 0.02,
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
    smoothScroll = window.scrollY || 0;
    buildScene();
    renderFrame(performance.now() * 0.001, 0);
  }

  function spawnMeteor() {
    if (meteors.length >= MAX_METEORS) return;

    // Occasionally travel either upper-left -> lower-right or upper-right -> lower-left
    const goRight = Math.random() > 0.34;
    const baseDeg = 23 + Math.random() * 17;
    const angle = (goRight ? baseDeg : 180 - baseDeg) * (Math.PI / 180);
    const speed = 260 + Math.random() * 230;
    const length = 92 + Math.random() * 105;
    const startX = goRight
      ? Math.random() * (width * 0.72) - 40
      : width * 0.28 + Math.random() * (width * 0.75);
    const startY = Math.random() * (height * 0.38) - 28;
    const maxLife = 0.72 + Math.random() * 0.68;

    meteors.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length,
      age: 0,
      maxLife,
      opacity: 0.44 + Math.random() * 0.36,
      angle,
    });
  }

  function drawConstellations() {
    ctx.save();
    for (let c = 0; c < constellations.length; c++) {
      const group = constellations[c];
      const offsetY = reducedMotion ? 0 : -(smoothScroll * group.parallax) % (height * 0.45);

      ctx.strokeStyle = "rgba(148, 163, 184, 0.068)";
      ctx.lineWidth = 0.75;
      for (let e = 0; e < group.edges.length; e++) {
        const [a, b] = group.edges[e];
        const pa = group.pts[a];
        const pb = group.pts[b];
        ctx.beginPath();
        ctx.moveTo(pa[0] * width, pa[1] * height + offsetY);
        ctx.lineTo(pb[0] * width, pb[1] * height + offsetY);
        ctx.stroke();
      }

      for (let p = 0; p < group.pts.length; p++) {
        const pt = group.pts[p];
        ctx.beginPath();
        ctx.arc(pt[0] * width, pt[1] * height + offsetY, 1.25, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(165, 243, 252, 0.26)";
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
      const y = reducedMotion ? s.y : wrapY(s.y - smoothScroll * s.parallax, 8);

      ctx.beginPath();
      ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.color}, ${(s.alpha * twinkle).toFixed(3)})`;
      ctx.fill();
    }

    // Subtle brighter distant stars with delicate radial glow & micro-crosshair
    for (let i = 0; i < brightStars.length; i++) {
      const b = brightStars[i];
      const twinkle = reducedMotion
        ? 1
        : 0.8 + 0.2 * Math.sin(elapsed * b.twinkleSpeed + b.phase);
      const y = reducedMotion ? b.y : wrapY(b.y - smoothScroll * b.parallax, 18);

      const halo = ctx.createRadialGradient(b.x, y, 0, b.x, y, 10);
      halo.addColorStop(0, `rgba(${b.color}, ${(0.28 * twinkle).toFixed(3)})`);
      halo.addColorStop(1, `rgba(${b.color}, 0)`);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(b.x, y, 10, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(${b.color}, ${(0.22 * twinkle).toFixed(3)})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(b.x - 5.5, y);
      ctx.lineTo(b.x + 5.5, y);
      ctx.moveTo(b.x, y - 5.5);
      ctx.lineTo(b.x, y + 5.5);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(b.x, y, 1.45, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 253, 255, ${(0.82 * twinkle).toFixed(3)})`;
      ctx.fill();
    }
  }

  function updateAndDrawMeteors(dt) {
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.age += dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;

      if (
        m.age >= m.maxLife ||
        m.x < -m.length - 80 ||
        m.x > width + m.length + 80 ||
        m.y > height + m.length + 80
      ) {
        meteors.splice(i, 1);
        continue;
      }

      const progress = m.age / m.maxLife;
      const env =
        progress < 0.16
          ? progress / 0.16
          : progress > 0.62
          ? (1 - progress) / 0.38
          : 1;
      const alpha = Math.max(0, env * m.opacity);

      const tailX = m.x - Math.cos(m.angle) * m.length;
      const tailY = m.y - Math.sin(m.angle) * m.length;

      const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
      grad.addColorStop(0, `rgba(238, 252, 255, ${alpha.toFixed(3)})`);
      grad.addColorStop(0.2, `rgba(34, 211, 238, ${(alpha * 0.52).toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(99, 102, 241, ${(alpha * 0.18).toFixed(3)})`);
      grad.addColorStop(1, "rgba(139, 92, 246, 0)");

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tailX, tailY);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.45;
      ctx.lineCap = "round";
      ctx.stroke();

      // Glowing cyan-white meteor head
      ctx.beginPath();
      ctx.arc(m.x, m.y, 4.6, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(34, 211, 238, ${(alpha * 0.25).toFixed(3)})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(m.x, m.y, 1.35, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(250, 254, 255, ${(alpha * 0.96).toFixed(3)})`;
      ctx.fill();
      ctx.restore();
    }
  }

  function renderFrame(elapsed, dt) {
    if (!reducedMotion) {
      const targetScroll = window.scrollY || 0;
      smoothScroll += (targetScroll - smoothScroll) * 0.12;
    }

    ctx.clearRect(0, 0, width, height);
    drawConstellations();
    drawStars(elapsed);

    if (!reducedMotion && dt > 0) {
      nextMeteorIn -= dt;
      if (nextMeteorIn <= 0) {
        spawnMeteor();
        // Rare, irregular cadence (3.8s - 8.6s pauses)
        nextMeteorIn = 3.8 + Math.random() * 4.8;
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
        smoothScroll = 0;
        stop();
        renderFrame(0, 0);
      } else {
        smoothScroll = window.scrollY || 0;
        start();
      }
    });
  }

  resize();
  start();
})();
