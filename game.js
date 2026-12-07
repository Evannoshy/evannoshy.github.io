(() => {
  "use strict";

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const STATIONS = [
    {
      id: "nus",
      num: "01",
      pillLabel: "01 NUS",
      mapLabel: "NUS CS + Fin",
      nx: 0.18,
      ny: 0.34,
      mnx: 0.28,
      mny: 0.24,
      kicker: "01 / NATIONAL UNIVERSITY OF SINGAPORE",
      title: "B.Sc. Computer Science + B.B.A. Finance",
      summary:
        "Double-degree undergraduate at NUS (2026–2030, Residential College 4), pairing systems & ML engineering with quantitative finance and product leadership.",
      bullets: [
        "ML Tech Lead at NUS FinTech Society — co-leading credit-risk modeling research.",
        "Curriculum Executive at NUS Product Management & member of NUS C-Innovators.",
        "Targeting Singapore ML Engineer, Software Engineer, and Forward Deployed Engineer roles.",
      ],
      stack: "NUS Computing · NUS Business (Finance) · RC4 · Singapore GMT+8",
      links: [
        { label: "GitHub ↗", url: "https://github.com/Evannoshy", primary: true },
        { label: "LinkedIn ↗", url: "https://www.linkedin.com/in/evan-tan-3b0b59323" },
      ],
    },
    {
      id: "credit",
      num: "02",
      pillLabel: "02 Credit",
      mapLabel: "Credit Engine",
      nx: 0.39,
      ny: 0.25,
      mnx: 0.7,
      mny: 0.31,
      kicker: "02 / NUS FINTECH SOCIETY · TABULAR LEAD",
      title: "Instant Checkout Credit Engine",
      summary:
        "Research prototype comparing calibrated structured-data and borrower-text credit-risk models on historical LendingClub loans toward checkout score fusion.",
      bullets: [
        "Built reproducible preprocessing, constant/logistic/XGBoost baselines, and Platt calibration.",
        "Compared tabular baselines against TF-IDF and DistilBERT borrower-text models with versioned OOF score exports.",
      ],
      stack: "Python · XGBoost · DistilBERT · TF-IDF · Scikit-learn",
      links: [
        {
          label: "View Repo ↗",
          url: "https://github.com/Evannoshy/instant-checkout-credit-engine",
          primary: true,
        },
      ],
    },
    {
      id: "rsaf",
      num: "03",
      pillLabel: "03 RSAF",
      mapLabel: "RSAF · RAiD",
      nx: 0.61,
      ny: 0.42,
      mnx: 0.34,
      mny: 0.48,
      kicker: "03 / RSAF RAiD · OCT 2025 – JUN 2026",
      title: "Forward Deployed & SWE Intern",
      summary:
        "Delivered agentic Foundry data pipelines and governed React + Dataverse operational platforms for mission and training workflows.",
      bullets: [
        "Protected 1,600+ automated mission records via defensive idempotency and recovered 174 geospatial polygons (84% first-pass recovery) using PySpark, Claude & GPT Vision.",
        "Built BoldFace React/TypeScript + Dataverse training/audit apps for 100+ personnel and prototyped a CPU-only Faster-Whisper + Qwen 2.5 ATC tool.",
      ],
      stack: "Palantir Foundry · PySpark · React · TypeScript · Dataverse · Faster-Whisper",
      links: [
        {
          label: "Course Booking Repo ↗",
          url: "https://github.com/Evannoshy/rsaf-course-booking",
          primary: true,
        },
        { label: "Editorial Portfolio ↗", url: "https://evannoshy.github.io/evan-portfolio/" },
      ],
    },
    {
      id: "flyrank",
      num: "04",
      pillLabel: "04 FlyRank",
      mapLabel: "FlyRank.AI",
      nx: 0.81,
      ny: 0.28,
      mnx: 0.72,
      mny: 0.62,
      kicker: "04 / 10X.AI · FLYRANK.AI · JUN – AUG 2026",
      title: "Machine Learning Engineer Intern",
      summary:
        "Built ML-driven SEO optimization pipelines and predictive models for organic search discoverability.",
      bullets: [
        "Completed a 7-week applied ML capstone grounded in strict problem framing: unit of analysis, operational action, and false-positive risk.",
      ],
      stack: "Python · Scikit-learn · Feature Engineering · Search Intelligence · SQL",
      links: [{ label: "Download Résumé ↓", url: "Evan_Tan_Resume.pdf", primary: true, download: true }],
    },
    {
      id: "systems",
      num: "05",
      pillLabel: "05 Systems",
      mapLabel: "Systems & Contact",
      nx: 0.5,
      ny: 0.69,
      mnx: 0.44,
      mny: 0.76,
      kicker: "05 / SHIPPED SYSTEMS & CONTACT",
      title: "OCR, Full-Stack & Embedded",
      summary:
        "End-to-end shipped repositories plus IDEATE 2026 hardware engineering — and direct contact links for Singapore ML & SWE opportunities.",
      bullets: [
        "QuestionSorter: FastAPI + OpenCV + Tesseract + Moondream2 VLM exam question classifier.",
        "EduGrid & BaseCase Learning: Deployed Next.js + TypeScript web apps; Maze-Solving Robot RL simulator; ESP32 + FreeRTOS LiDAR aid (100 Hz, 6.5+ h uptime).",
      ],
      stack: "FastAPI · PyTorch · Next.js · TypeScript · ESP32 · evan_tan@u.nus.edu",
      links: [
        { label: "Email Evan ↗", url: "mailto:evan_tan@u.nus.edu", primary: true },
        { label: "Copy Email", copyEmail: "evan_tan@u.nus.edu" },
        { label: "QuestionSorter ↗", url: "https://github.com/Evannoshy/QuestionSorter" },
        { label: "EduGrid Live ↗", url: "https://edu-grid-steel.vercel.app" },
        { label: "BaseCase Live ↗", url: "https://basecase-learning-website.vercel.app" },
      ],
    },
  ];

  const EDGES = [
    [0, 1],
    [1, 2],
    [2, 3],
    [0, 4],
    [2, 4],
    [3, 4],
  ];

  const state = {
    mode: "map",
    activeId: null,
    visited: new Set(),
    width: window.innerWidth,
    height: window.innerHeight,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    glider: {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      angle: -0.35,
      target: null,
      targetStationId: null,
    },
    trail: [],
    keys: new Set(),
    hoveredId: null,
    pulse: 0,
  };

  // DOM refs
  const introOverlay = document.getElementById("intro-overlay");
  const btnExploreMap = document.getElementById("btn-explore-map");
  const btnIntroClassic = document.getElementById("btn-intro-classic");
  const btnToggleView = document.getElementById("btn-toggle-view");
  const btnBackMap = document.getElementById("btn-back-map");
  const btnBrandHome = document.getElementById("btn-brand-home");
  const mapView = document.getElementById("map-view");
  const dossierView = document.getElementById("dossier-view");
  const canvas = document.getElementById("world-canvas");
  const ctx = canvas.getContext("2d");
  const stationPillsEl = document.getElementById("station-pills");
  const stationCardEl = document.getElementById("station-card");
  const stationCardContentEl = document.getElementById("station-card-content");
  const btnCloseCard = document.getElementById("btn-close-card");
  const copyToast = document.getElementById("copy-toast");

  function getStationPos(st) {
    const isMobile = state.width <= 760;
    const xRatio = isMobile ? st.mnx : st.nx;
    const yRatio = isMobile ? st.mny : st.ny;
    return {
      x: xRatio * state.width,
      y: yRatio * state.height,
    };
  }

  function resizeCanvas() {
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(state.width * state.dpr);
    canvas.height = Math.floor(state.height * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    if (state.activeId) {
      const active = STATIONS.find((s) => s.id === state.activeId);
      if (active) {
        const pos = getStationPos(active);
        state.glider.x = pos.x;
        state.glider.y = pos.y;
      }
    } else if (!state.glider.x && !state.glider.y) {
      const start = getStationPos(STATIONS[0]);
      state.glider.x = start.x;
      state.glider.y = start.y;
    } else {
      state.glider.x = Math.max(24, Math.min(state.width - 24, state.glider.x));
      state.glider.y = Math.max(72, Math.min(state.height - 90, state.glider.y));
    }
  }

  function showToast(msg) {
    copyToast.textContent = msg;
    copyToast.classList.add("is-visible");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      copyToast.classList.remove("is-visible");
    }, 2200);
  }

  function copyEmail(email) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        () => showToast(`Copied ${email}`),
        () => showToast(email)
      );
    } else {
      showToast(email);
    }
  }

  function setMode(mode) {
    state.mode = mode;
    const isMap = mode === "map";
    mapView.hidden = !isMap;
    dossierView.hidden = isMap;
    btnToggleView.classList.toggle("is-active", !isMap);
    btnToggleView.setAttribute("aria-pressed", String(!isMap));
    btnToggleView.textContent = isMap ? "Classic View" : "Interactive Map";
    if (isMap) {
      resizeCanvas();
    }
  }

  function renderPills() {
    stationPillsEl.innerHTML = "";
    STATIONS.forEach((st) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = state.activeId === st.id;
      const isVisited = state.visited.has(st.id);
      btn.className = `station-pill${isActive ? " is-active" : ""}${isVisited ? " is-visited" : ""}`;
      btn.innerHTML = `<span class="pill-dot" aria-hidden="true"></span><span>${st.pillLabel}</span>`;
      btn.addEventListener("click", () => selectStation(st.id));
      stationPillsEl.appendChild(btn);
    });
  }

  function openStationCard(st) {
    state.activeId = st.id;
    state.visited.add(st.id);

    const bulletsHtml = st.bullets.map((b) => `<li>${b}</li>`).join("");
    const linksHtml = st.links
      .map((l) => {
        if (l.copyEmail) {
          return `<button type="button" class="btn-ghost" data-copy-email="${l.copyEmail}">${l.label}</button>`;
        }
        const dl = l.download ? " download" : "";
        const ext = l.url.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";
        const cls = l.primary ? "btn-primary" : "btn-ghost";
        return `<a class="${cls}" href="${l.url}"${dl}${ext}>${l.label}</a>`;
      })
      .join("");

    stationCardContentEl.innerHTML = `
      <div class="card-kicker">${st.kicker}</div>
      <h2 class="card-title">${st.title}</h2>
      <p class="card-summary">${st.summary}</p>
      <ul class="card-bullets">${bulletsHtml}</ul>
      <div class="card-stack">${st.stack}</div>
      <div class="card-actions">${linksHtml}</div>
    `;

    stationCardEl.hidden = false;
    renderPills();
  }

  function closeStationCard() {
    state.activeId = null;
    stationCardEl.hidden = true;
    renderPills();
  }

  function selectStation(id) {
    const st = STATIONS.find((s) => s.id === id);
    if (!st) return;
    const pos = getStationPos(st);
    state.glider.target = { x: pos.x, y: pos.y };
    state.glider.targetStationId = st.id;
    if (REDUCED_MOTION) {
      state.glider.x = pos.x;
      state.glider.y = pos.y;
      state.glider.target = null;
    }
    openStationCard(st);
  }

  function stepPhysics() {
    const g = state.glider;
    let ax = 0;
    let ay = 0;

    if (state.keys.has("ArrowUp") || state.keys.has("w") || state.keys.has("W")) ay -= 1;
    if (state.keys.has("ArrowDown") || state.keys.has("s") || state.keys.has("S")) ay += 1;
    if (state.keys.has("ArrowLeft") || state.keys.has("a") || state.keys.has("A")) ax -= 1;
    if (state.keys.has("ArrowRight") || state.keys.has("d") || state.keys.has("D")) ax += 1;

    if (ax !== 0 || ay !== 0) {
      g.target = null;
      g.targetStationId = null;
      const len = Math.hypot(ax, ay);
      g.vx += (ax / len) * 0.72;
      g.vy += (ay / len) * 0.72;
    } else if (g.target) {
      const dx = g.target.x - g.x;
      const dy = g.target.y - g.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 5) {
        g.x = g.target.x;
        g.y = g.target.y;
        g.vx *= 0.35;
        g.vy *= 0.35;
        g.target = null;
      } else {
        const speed = Math.min(8.5, Math.max(1.8, dist * 0.11));
        g.vx = (dx / dist) * speed;
        g.vy = (dy / dist) * speed;
      }
    }

    g.vx *= 0.88;
    g.vy *= 0.88;
    g.x = Math.max(24, Math.min(state.width - 24, g.x + g.vx));
    g.y = Math.max(72, Math.min(state.height - 90, g.y + g.vy));

    const speed = Math.hypot(g.vx, g.vy);
    if (speed > 0.35) {
      g.angle = Math.atan2(g.vy, g.vx);
      if (!REDUCED_MOTION) {
        state.trail.push({ x: g.x, y: g.y, life: 1 });
        if (state.trail.length > 26) state.trail.shift();
      }
    }

    state.trail = state.trail.filter((pt) => {
      pt.life -= 0.04;
      return pt.life > 0;
    });

    // Auto-open when manually flying into a station
    if (!g.target && speed > 0.2) {
      for (const st of STATIONS) {
        const pos = getStationPos(st);
        if (Math.hypot(pos.x - g.x, pos.y - g.y) < 34 && state.activeId !== st.id) {
          openStationCard(st);
          break;
        }
      }
    }
  }

  function drawScene() {
    state.pulse += REDUCED_MOTION ? 0 : 0.03;
    ctx.clearRect(0, 0, state.width, state.height);

    // Calm dark backdrop
    ctx.fillStyle = "#0a0c10";
    ctx.fillRect(0, 0, state.width, state.height);

    // Subtle dot grid
    ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
    const step = 44;
    for (let x = step / 2; x < state.width; x += step) {
      for (let y = step / 2; y < state.height; y += step) {
        ctx.fillRect(x, y, 1.2, 1.2);
      }
    }

    // Minimalist constellation lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.09)";
    ctx.lineWidth = 1;
    EDGES.forEach(([aIdx, bIdx]) => {
      const a = getStationPos(STATIONS[aIdx]);
      const b = getStationPos(STATIONS[bIdx]);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });

    // Subtle autopilot guide line
    if (state.glider.target) {
      ctx.beginPath();
      ctx.moveTo(state.glider.x, state.glider.y);
      ctx.lineTo(state.glider.target.x, state.glider.target.y);
      ctx.strokeStyle = "rgba(216, 255, 66, 0.35)";
      ctx.setLineDash([4, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Glider trail
    if (state.trail.length > 1) {
      for (let i = 1; i < state.trail.length; i += 1) {
        const p0 = state.trail[i - 1];
        const p1 = state.trail[i];
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = `rgba(216, 255, 66, ${p1.life * 0.35})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }
    }

    // Stations
    STATIONS.forEach((st, idx) => {
      const pos = getStationPos(st);
      const isActive = state.activeId === st.id;
      const isVisited = state.visited.has(st.id);
      const isHovered = state.hoveredId === st.id;
      const halo = REDUCED_MOTION ? 0 : Math.sin(state.pulse + idx * 1.1) * 3;

      // Soft outer ring
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, isActive || isHovered ? 24 + halo * 0.5 : 19, 0, Math.PI * 2);
      ctx.strokeStyle = isActive
        ? "rgba(216, 255, 66, 0.75)"
        : isHovered
          ? "rgba(255, 255, 255, 0.45)"
          : isVisited
            ? "rgba(216, 255, 66, 0.3)"
            : "rgba(255, 255, 255, 0.14)";
      ctx.lineWidth = isActive ? 1.8 : 1;
      ctx.stroke();

      // Core circle
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 11, 0, Math.PI * 2);
      ctx.fillStyle = isActive ? "#d8ff42" : "#121620";
      ctx.fill();
      ctx.strokeStyle = isActive || isVisited ? "#d8ff42" : "rgba(248, 250, 252, 0.5)";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Station number above
      ctx.font = "500 10px 'JetBrains Mono', monospace";
      ctx.fillStyle = isActive ? "#d8ff42" : "rgba(148, 163, 184, 0.85)";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(st.num, pos.x, pos.y - 25);

      // Station label below
      ctx.font = isActive ? "600 13px 'Space Grotesk', sans-serif" : "500 12.5px 'Space Grotesk', sans-serif";
      ctx.fillStyle = isActive ? "#f8fafc" : "rgba(226, 232, 240, 0.86)";
      ctx.textBaseline = "top";
      ctx.fillText(st.mapLabel, pos.x, pos.y + 27);
    });

    // Minimal triangular glider
    const g = state.glider;
    ctx.save();
    ctx.translate(g.x, g.y);
    ctx.rotate(g.angle);

    ctx.beginPath();
    ctx.moveTo(11, 0);
    ctx.lineTo(-8, -6.5);
    ctx.lineTo(-4.5, 0);
    ctx.lineTo(-8, 6.5);
    ctx.closePath();
    ctx.fillStyle = "#d8ff42";
    ctx.fill();
    ctx.restore();
  }

  function loop() {
    if (state.mode === "map") {
      stepPhysics();
      drawScene();
    }
    window.requestAnimationFrame(loop);
  }

  // Event wiring
  btnExploreMap.addEventListener("click", () => {
    introOverlay.hidden = true;
    setMode("map");
  });

  btnIntroClassic.addEventListener("click", () => {
    introOverlay.hidden = true;
    setMode("dossier");
  });

  btnToggleView.addEventListener("click", () => {
    introOverlay.hidden = true;
    setMode(state.mode === "map" ? "dossier" : "map");
  });

  btnBackMap.addEventListener("click", () => setMode("map"));

  btnBrandHome.addEventListener("click", () => {
    introOverlay.hidden = true;
    setMode("map");
    closeStationCard();
  });

  btnCloseCard.addEventListener("click", closeStationCard);

  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-email]");
    if (copyBtn) {
      copyEmail(copyBtn.getAttribute("data-copy-email"));
    }
  });

  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    let found = null;
    for (const st of STATIONS) {
      const pos = getStationPos(st);
      if (Math.hypot(pos.x - cx, pos.y - cy) < 34) {
        found = st.id;
        break;
      }
    }
    state.hoveredId = found;
    canvas.style.cursor = found ? "pointer" : "crosshair";
  });

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;

    for (const st of STATIONS) {
      const pos = getStationPos(st);
      if (Math.hypot(pos.x - cx, pos.y - cy) < 36) {
        selectStation(st.id);
        return;
      }
    }

    // Empty canvas click: glide there & close open card so map stays airy
    state.glider.target = { x: cx, y: cy };
    state.glider.targetStationId = null;
    if (state.activeId) {
      closeStationCard();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (!introOverlay.hidden) {
      if (e.key === "Escape" || e.key === "Enter") {
        introOverlay.hidden = true;
        setMode("map");
      }
      return;
    }
    if (e.key === "Escape" && !stationCardEl.hidden) {
      closeStationCard();
      return;
    }
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key) && state.mode === "map") {
      e.preventDefault();
    }
    state.keys.add(e.key);
  });

  window.addEventListener("keyup", (e) => {
    state.keys.delete(e.key);
  });

  window.addEventListener("resize", resizeCanvas);

  // Initialize
  resizeCanvas();
  renderPills();
  drawScene();
  window.requestAnimationFrame(loop);
})();
