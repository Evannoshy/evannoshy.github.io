(() => {
  "use strict";

  const LOGICAL_W = 960;
  const LOGICAL_H = 560;
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const SECTORS = [
    {
      id: "nus",
      num: "01",
      code: "NUS HQ",
      shortTitle: "NUS CS + Finance",
      sub: "Double Degree · Leadership",
      x: 165,
      y: 165,
      color: "#d8ff42",
      org: "National University of Singapore · 2026–2030",
      title: "B.Sc. Computer Science + B.B.A. Finance",
      summary:
        "Pursuing a double degree at NUS (Residential College 4), pairing core computer science systems depth with quantitative finance and product leadership.",
      metrics: [
        { value: "ML Lead", label: "NUS FinTech Society" },
        { value: "Exec", label: "NUS Product Management" },
      ],
      bullets: [
        "Machine Learning Tech Lead at NUS FinTech Society — co-leading the Instant Checkout Credit Engine research team.",
        "Curriculum Executive at NUS Product Management and programme member at NUS C-Innovators.",
        "Targeting Singapore Machine Learning Engineer, Software Engineer, and Forward Deployed Engineer roles.",
      ],
      stack: ["NUS Computing", "NUS Business (Finance)", "RC4", "Singapore GMT+8"],
      links: [
        { label: "GitHub Profile ↗", url: "https://github.com/Evannoshy", primary: true },
        { label: "LinkedIn ↗", url: "https://www.linkedin.com/in/evan-tan-3b0b59323" },
      ],
    },
    {
      id: "credit",
      num: "02",
      code: "CREDIT ENGINE",
      shortTitle: "Credit Risk ML",
      sub: "XGBoost + DistilBERT",
      x: 470,
      y: 120,
      color: "#00f2fe",
      org: "NUS FinTech Society · Tabular Track Tech Lead",
      title: "Instant Checkout Credit Engine",
      summary:
        "Research prototype comparing calibrated structured-data and borrower-text credit-risk models on historical LendingClub loans toward checkout score fusion.",
      metrics: [
        { value: "Dual Track", label: "Tabular + Borrower Text" },
        { value: "Platt Cal.", label: "OOF Score Exports" },
      ],
      bullets: [
        "Implemented executable preprocessing, constant/logistic/XGBoost baselines, and calibration comparisons.",
        "Paired tabular credit features with TF-IDF and DistilBERT borrower-text representations.",
        "Built reproducible tests, configs, and versioned out-of-fold score handoffs across tracks.",
      ],
      stack: ["Python", "XGBoost", "DistilBERT", "TF-IDF", "Scikit-learn", "Jupyter"],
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
      code: "RSAF · RAiD",
      shortTitle: "RSAF / RAiD",
      sub: "FDE + SWE Internships",
      x: 780,
      y: 165,
      color: "#d8ff42",
      org: "Republic of Singapore Air Force (RAiD) · Oct 2025 – Jun 2026",
      title: "Forward Deployed & Software Engineer Intern",
      summary:
        "Shipped production agentic data pipelines in Palantir Foundry and governed React + Dataverse operational apps under strict enterprise constraints.",
      metrics: [
        { value: "1,600+", label: "Records Protected" },
        { value: "174", label: "Geospatial Polygons" },
      ],
      bullets: [
        "Built agentic PDF-to-ontology pipelines (PySpark, Claude, GPT Vision, PyMuPDF, turf.js) achieving 84% first-pass recovery on bulk Spark remediation.",
        "Eliminated LLM data-corruption cascades with defensive idempotency across 1,600+ automated records.",
        "Shipped BoldFace React/TypeScript + Dataverse training/audit platform for 100+ personnel and prototyped a CPU-only ATC assistant with Faster-Whisper + Qwen 2.5.",
      ],
      stack: ["Palantir Foundry", "PySpark", "React", "TypeScript", "Dataverse", "Faster-Whisper"],
      links: [
        {
          label: "RSAF Course Booking Repo ↗",
          url: "https://github.com/Evannoshy/rsaf-course-booking",
          primary: true,
        },
        { label: "Editorial Portfolio ↗", url: "https://evannoshy.github.io/evan-portfolio/" },
      ],
    },
    {
      id: "flyrank",
      num: "04",
      code: "FLYRANK.AI",
      shortTitle: "10x.ai / FlyRank.AI",
      sub: "ML Engineer Intern",
      x: 775,
      y: 410,
      color: "#ffb020",
      org: "10x.ai / FlyRank.AI · Jun – Aug 2026",
      title: "Machine Learning Engineer Intern",
      summary:
        "Engineered ML-driven SEO optimization pipelines and predictive growth models grounded in decision-first problem framing.",
      metrics: [
        { value: "7 Weeks", label: "Applied ML Capstone" },
        { value: "SEO ML", label: "Predictive Pipelines" },
      ],
      bullets: [
        "Built predictive modeling workflows for search discoverability and organic growth.",
        "Defined strict units of analysis, operational actions, and false-positive cost trade-offs prior to modeling.",
      ],
      stack: ["Python", "Scikit-learn", "Feature Engineering", "Search Intelligence", "SQL"],
      links: [{ label: "Download Résumé ↓", url: "Evan_Tan_Resume.pdf", primary: true, download: true }],
    },
    {
      id: "systems",
      num: "05",
      code: "SHIPPED SYSTEMS",
      shortTitle: "Shipped Systems",
      sub: "OCR · Next.js · Robotics",
      x: 470,
      y: 430,
      color: "#00f2fe",
      org: "Public Engineering Repositories",
      title: "Full-Stack & Applied AI Systems",
      summary:
        "End-to-end shipped repositories spanning Vision-Language OCR pipelines, production Next.js apps, and reinforcement-learning robotics simulation.",
      metrics: [
        { value: "6+", label: "Flagship Public Repos" },
        { value: "2 Live", label: "Vercel Production Apps" },
      ],
      bullets: [
        "QuestionSorter: FastAPI + OpenCV + Tesseract + Moondream2 VLM pipeline sorting SEAB O-Level A-Math questions.",
        "EduGrid & BaseCase Learning: Deployed Next.js + TypeScript web apps with interactive Python logic quiz runner and Vitest suite.",
        "Maze-Solving Robot: Differential-drive Python simulator with wall-sensing control and tabular Q-learning helpers.",
      ],
      stack: ["FastAPI", "PyTorch", "Moondream2", "Next.js", "TypeScript", "Docker"],
      links: [
        { label: "QuestionSorter ↗", url: "https://github.com/Evannoshy/QuestionSorter", primary: true },
        { label: "EduGrid Live ↗", url: "https://edu-grid-steel.vercel.app" },
        { label: "BaseCase Live ↗", url: "https://basecase-learning-website.vercel.app" },
        { label: "Maze Robot ↗", url: "https://github.com/Evannoshy/maze-solving-robot" },
      ],
    },
    {
      id: "uplink",
      num: "06",
      code: "IDEATE & UPLINK",
      shortTitle: "Hardware & Contact",
      sub: "ESP32 + Direct Uplink",
      x: 165,
      y: 400,
      color: "#d8ff42",
      org: "IDEATE 2026 & Direct Recruiter Uplink",
      title: "Embedded Navigation Aid & Contact",
      summary:
        "Built an ESP32 + FreeRTOS navigation aid for visually impaired users under tight power budgets — plus direct recruiter contact links.",
      metrics: [
        { value: "100 Hz", label: "Sensor Fusion Loop" },
        { value: "6.5+ h", label: "Uptime @ 150 mA" },
      ],
      bullets: [
        "Fused MPU6050 IMU + TFMini LiDAR over I2C/UART with complementary filtering on FreeRTOS.",
        "Ready to discuss Singapore SWE, ML Engineer, or Forward Deployed Engineer internships and roles.",
      ],
      stack: ["ESP32", "FreeRTOS", "I2C / UART", "Sensor Fusion", "evan_tan@u.nus.edu"],
      links: [
        { label: "Email Evan ↗", url: "mailto:evan_tan@u.nus.edu", primary: true },
        { label: "Copy Email", copyEmail: "evan_tan@u.nus.edu" },
        { label: "Download Résumé ↓", url: "Evan_Tan_Resume.pdf", download: true },
      ],
    },
  ];

  const PACKETS = [
    { id: 1, x: 315, y: 142, collected: false },
    { id: 2, x: 625, y: 140, collected: false },
    { id: 3, x: 785, y: 285, collected: false },
    { id: 4, x: 625, y: 422, collected: false },
    { id: 5, x: 315, y: 416, collected: false },
    { id: 6, x: 165, y: 282, collected: false },
    { id: 7, x: 380, y: 278, collected: false },
    { id: 8, x: 565, y: 278, collected: false },
  ];

  const LINKS_GRAPH = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 0],
    [0, 4],
    [1, 4],
    [2, 4],
  ];

  // State
  const state = {
    mode: "mission",
    activeSectorId: "nus",
    scanned: new Set(["nus"]),
    xp: 100,
    audioEnabled: false,
    rover: {
      x: SECTORS[0].x,
      y: SECTORS[0].y,
      vx: 0,
      vy: 0,
      angle: 0,
      target: null,
    },
    keys: new Set(),
    particles: [],
    pulsePhase: 0,
    audioCtx: null,
  };

  // DOM refs
  const bootOverlay = document.getElementById("boot-overlay");
  const btnLaunch = document.getElementById("btn-launch-mission");
  const btnSkipClassic = document.getElementById("btn-skip-classic");
  const btnModeMission = document.getElementById("btn-mode-mission");
  const btnModeDossier = document.getElementById("btn-mode-dossier");
  const btnBackToGame = document.getElementById("btn-back-to-game");
  const btnAudioToggle = document.getElementById("btn-audio-toggle");
  const missionView = document.getElementById("mission-view");
  const dossierView = document.getElementById("dossier-view");
  const sectorButtonsEl = document.getElementById("sector-buttons");
  const intelKickerEl = document.getElementById("intel-kicker");
  const intelStatusEl = document.getElementById("intel-status");
  const intelBodyEl = document.getElementById("intel-body");
  const hudSectorsEl = document.getElementById("hud-sectors");
  const hudPacketsEl = document.getElementById("hud-packets");
  const hudXpEl = document.getElementById("hud-xp");
  const hudClearanceEl = document.getElementById("hud-clearance");
  const clearanceBannerEl = document.getElementById("clearance-banner");
  const roverCoordsEl = document.getElementById("rover-coords");
  const radarPromptEl = document.getElementById("radar-prompt");
  const canvas = document.getElementById("mission-canvas");
  const ctx = canvas.getContext("2d");
  const terminalOutput = document.getElementById("terminal-output");
  const terminalForm = document.getElementById("terminal-form");
  const terminalInput = document.getElementById("terminal-input");
  const copyToast = document.getElementById("copy-toast");

  function playBeep(freq, duration = 0.08, type = "triangle", gainVal = 0.04) {
    if (!state.audioEnabled) return;
    try {
      if (!state.audioCtx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        state.audioCtx = new AudioCtx();
      }
      if (state.audioCtx.state === "suspended") {
        state.audioCtx.resume();
      }
      const osc = state.audioCtx.createOscillator();
      const gain = state.audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(gainVal, state.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, state.audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(state.audioCtx.destination);
      osc.start();
      osc.stop(state.audioCtx.currentTime + duration);
    } catch (_) {
      // Ignore audio failures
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
    const isMission = mode === "mission";
    missionView.hidden = !isMission;
    dossierView.hidden = isMission;
    btnModeMission.classList.toggle("is-active", isMission);
    btnModeDossier.classList.toggle("is-active", !isMission);
    btnModeMission.setAttribute("aria-pressed", String(isMission));
    btnModeDossier.setAttribute("aria-pressed", String(!isMission));
  }

  function closeBootOverlay(targetMode) {
    bootOverlay.hidden = true;
    setMode(targetMode);
    playBeep(520, 0.09);
  }

  function appendTerminalLine(html) {
    const line = document.createElement("div");
    line.className = "term-line";
    line.innerHTML = html;
    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function renderSectorButtons() {
    sectorButtonsEl.innerHTML = "";
    SECTORS.forEach((sec) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = state.activeSectorId === sec.id;
      const isScanned = state.scanned.has(sec.id);
      btn.className = `sector-btn${isActive ? " is-active" : ""}${isScanned ? " is-scanned" : ""}`;
      btn.innerHTML = `
        <div class="sector-btn-top">
          <span>${sec.num} // ${sec.code}</span>
          <span class="sector-btn-state">${isScanned ? "SCANNED" : "UNSCANNED"}</span>
        </div>
        <span class="sector-btn-title">${sec.shortTitle}</span>
        <span class="sector-btn-sub">${sec.sub}</span>
      `;
      btn.addEventListener("click", () => navigateToSector(sec.id));
      sectorButtonsEl.appendChild(btn);
    });
  }

  function renderIntelPanel(sec) {
    intelKickerEl.textContent = `SECTOR ${sec.num} // ${sec.code}`;
    intelStatusEl.textContent = state.scanned.has(sec.id) ? "SCANNED" : "LOCKED";

    const metricsHtml = sec.metrics
      .map(
        (m) => `
        <div class="intel-metric-box">
          <strong>${m.value}</strong>
          <span>${m.label}</span>
        </div>`
      )
      .join("");

    const bulletsHtml = sec.bullets.map((b) => `<li>${b}</li>`).join("");
    const stackHtml = sec.stack.map((s) => `<span>${s}</span>`).join("");
    const linksHtml = sec.links
      .map((l) => {
        if (l.copyEmail) {
          return `<button type="button" class="cta cta--ghost cta--sm" data-copy-email="${l.copyEmail}">${l.label}</button>`;
        }
        const dl = l.download ? " download" : "";
        const external = l.url.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";
        const cls = l.primary ? "cta cta--lime cta--sm" : "cta cta--ghost cta--sm";
        return `<a class="${cls}" href="${l.url}"${dl}${external}>${l.label}</a>`;
      })
      .join("");

    intelBodyEl.innerHTML = `
      <div>
        <div class="intel-org">${sec.org}</div>
        <h2 class="intel-title">${sec.title}</h2>
      </div>
      <p class="intel-summary">${sec.summary}</p>
      <div class="intel-metrics">${metricsHtml}</div>
      <ul class="intel-bullets">${bulletsHtml}</ul>
      <div class="stack-pills">${stackHtml}</div>
      <div class="intel-links">${linksHtml}</div>
    `;
  }

  function updateHud() {
    const scannedCount = state.scanned.size;
    const packetsCollected = PACKETS.filter((p) => p.collected).length;
    hudSectorsEl.textContent = `${scannedCount} / ${SECTORS.length}`;
    hudPacketsEl.textContent = `${packetsCollected} / ${PACKETS.length}`;
    hudXpEl.textContent = `${state.xp} XP`;

    if (scannedCount === SECTORS.length) {
      hudClearanceEl.textContent = "CLEARANCE GRANTED // ALL SECTORS VERIFIED";
      hudClearanceEl.classList.remove("accent-amber");
      hudClearanceEl.classList.add("accent-lime");
      clearanceBannerEl.hidden = false;
    } else {
      hudClearanceEl.textContent = `RECON ACTIVE — ${SECTORS.length - scannedCount} SECTOR(S) REMAINING`;
    }
  }

  function dockAtSector(sec, silent = false) {
    const newlyScanned = !state.scanned.has(sec.id);
    state.activeSectorId = sec.id;
    state.scanned.add(sec.id);
    if (newlyScanned) {
      state.xp += 150;
      spawnBurst(sec.x, sec.y, sec.color, 18);
      if (!silent) {
        playBeep(660, 0.11, "sine");
        appendTerminalLine(
          `<span class="accent-lime">[SCAN]</span> Docked at <code>${sec.num} // ${sec.code}</code> (+150 XP) — ${sec.title}`
        );
      }
    }
    radarPromptEl.textContent = `DOCKED AT ${sec.num} // ${sec.code}`;
    renderSectorButtons();
    renderIntelPanel(sec);
    updateHud();
  }

  function navigateToSector(sectorId) {
    const sec = SECTORS.find((s) => s.id === sectorId);
    if (!sec) return;
    state.rover.target = { x: sec.x, y: sec.y, sectorId: sec.id };
    radarPromptEl.textContent = `AUTOPILOT ENGAGED → ${sec.num} // ${sec.code}`;
    playBeep(420, 0.06);
    if (REDUCED_MOTION) {
      state.rover.x = sec.x;
      state.rover.y = sec.y;
      state.rover.target = null;
    }
    dockAtSector(sec);
  }

  function spawnBurst(x, y, color, count) {
    if (REDUCED_MOTION) return;
    for (let i = 0; i < count; i += 1) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 1.2 + Math.random() * 2.6;
      state.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: 1,
        color,
      });
    }
  }

  function runTerminalCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    appendTerminalLine(`<span class="accent-lime">evan@nus-sg:~$</span> ${cmd.replace(/</g, "&lt;")}`);

    const lower = cmd.toLowerCase();
    if (lower === "help") {
      appendTerminalLine(
        `Commands: <code>whoami</code>, <code>experience</code>, <code>projects</code>, <code>skills</code>, <code>goto 1..6</code>, <code>scanall</code>, <code>contact</code>, <code>resume</code>, <code>classic</code>, <code>clear</code>`
      );
      return;
    }
    if (lower === "whoami") {
      appendTerminalLine(
        `<strong>Evan Tan</strong> — NUS B.Sc. Computer Science + B.B.A. Finance (2026–2030) · Singapore (GMT+8) · ML Tech Lead @ NUS FinTech Society.`
      );
      return;
    }
    if (lower === "experience") {
      appendTerminalLine(
        `1) <code>10x.ai / FlyRank.AI</code> (ML Intern, Jun–Aug 2026) · 2) <code>RSAF RAiD</code> (FDE Intern, Oct 2025–Jun 2026) · 3) <code>RSAF RAiD</code> (SWE Intern, Jan–Jun 2026).`
      );
      return;
    }
    if (lower === "projects") {
      appendTerminalLine(
        `Flagships: <code>instant-checkout-credit-engine</code> · <code>QuestionSorter</code> · <code>EduGrid</code> · <code>basecase-learning-website</code> · <code>rsaf-course-booking</code> · <code>maze-solving-robot</code>.`
      );
      return;
    }
    if (lower === "skills") {
      appendTerminalLine(
        `Stack: <code>Python</code>, <code>TypeScript</code>, <code>PyTorch</code>, <code>XGBoost</code>, <code>DistilBERT</code>, <code>FastAPI</code>, <code>Next.js</code>, <code>React</code>, <code>Palantir Foundry</code>, <code>PySpark</code>, <code>Docker</code>.`
      );
      return;
    }
    if (lower === "contact") {
      appendTerminalLine(
        `Email: <code>evan_tan@u.nus.edu</code> · GitHub: <code>github.com/Evannoshy</code> · LinkedIn: <code>linkedin.com/in/evan-tan-3b0b59323</code>`
      );
      copyEmail("evan_tan@u.nus.edu");
      return;
    }
    if (lower === "resume") {
      appendTerminalLine(`Opening <code>Evan_Tan_Resume.pdf</code>...`);
      window.open("Evan_Tan_Resume.pdf", "_blank", "noopener,noreferrer");
      return;
    }
    if (lower === "classic") {
      setMode("dossier");
      return;
    }
    if (lower === "clear") {
      terminalOutput.innerHTML = "";
      return;
    }
    if (lower === "scanall") {
      SECTORS.forEach((s) => {
        if (!state.scanned.has(s.id)) {
          state.scanned.add(s.id);
          state.xp += 150;
        }
      });
      renderSectorButtons();
      updateHud();
      appendTerminalLine(
        `<span class="accent-lime">[CLEARANCE GRANTED]</span> All 6 sectors verified. Recruiter Fast-Track unlocked.`
      );
      playBeep(740, 0.14, "sine");
      return;
    }
    const gotoMatch = lower.match(/^goto\s+([1-6])$/);
    if (gotoMatch) {
      const idx = Number(gotoMatch[1]) - 1;
      navigateToSector(SECTORS[idx].id);
      return;
    }
    appendTerminalLine(`Unknown command <code>${cmd.replace(/</g, "&lt;")}</code>. Type <code>help</code>.`);
  }

  function stepPhysics() {
    const r = state.rover;
    let ax = 0;
    let ay = 0;

    if (state.keys.has("ArrowUp") || state.keys.has("w") || state.keys.has("W")) ay -= 1;
    if (state.keys.has("ArrowDown") || state.keys.has("s") || state.keys.has("S")) ay += 1;
    if (state.keys.has("ArrowLeft") || state.keys.has("a") || state.keys.has("A")) ax -= 1;
    if (state.keys.has("ArrowRight") || state.keys.has("d") || state.keys.has("D")) ax += 1;

    if (ax !== 0 || ay !== 0) {
      r.target = null;
      const len = Math.hypot(ax, ay);
      r.vx += (ax / len) * 0.72;
      r.vy += (ay / len) * 0.72;
      radarPromptEl.textContent = "MANUAL FLIGHT // PILOT TO ANY SECTOR";
    } else if (r.target) {
      const dx = r.target.x - r.x;
      const dy = r.target.y - r.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 6) {
        r.x = r.target.x;
        r.y = r.target.y;
        r.vx *= 0.4;
        r.vy *= 0.4;
        r.target = null;
      } else {
        const speed = Math.min(6.4, dist * 0.12);
        r.vx = (dx / dist) * speed;
        r.vy = (dy / dist) * speed;
      }
    }

    r.vx *= 0.86;
    r.vy *= 0.86;
    r.x = Math.max(32, Math.min(LOGICAL_W - 32, r.x + r.vx));
    r.y = Math.max(32, Math.min(LOGICAL_H - 32, r.y + r.vy));

    if (Math.hypot(r.vx, r.vy) > 0.35) {
      r.angle = Math.atan2(r.vy, r.vx);
      if (!REDUCED_MOTION && Math.random() < 0.45) {
        state.particles.push({
          x: r.x - Math.cos(r.angle) * 14,
          y: r.y - Math.sin(r.angle) * 14,
          vx: -Math.cos(r.angle) * 0.8 + (Math.random() - 0.5) * 0.6,
          vy: -Math.sin(r.angle) * 0.8 + (Math.random() - 0.5) * 0.6,
          life: 0.7,
          color: "#00f2fe",
        });
      }
    }

    // Check packet collection
    PACKETS.forEach((pkt) => {
      if (!pkt.collected && Math.hypot(pkt.x - r.x, pkt.y - r.y) < 26) {
        pkt.collected = true;
        state.xp += 125;
        spawnBurst(pkt.x, pkt.y, "#00f2fe", 14);
        playBeep(880, 0.08, "triangle");
        appendTerminalLine(
          `<span class="accent-cyan">[PACKET]</span> Telemetry packet #${pkt.id} collected (+125 XP).`
        );
        updateHud();
      }
    });

    // Check sector proximity docking (when driving manually)
    if (!r.target && (Math.abs(r.vx) > 0.2 || Math.abs(r.vy) > 0.2)) {
      for (const sec of SECTORS) {
        if (Math.hypot(sec.x - r.x, sec.y - r.y) < 34 && state.activeSectorId !== sec.id) {
          dockAtSector(sec);
          break;
        }
      }
    }

    // Update particles
    state.particles = state.particles.filter((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.035;
      return p.life > 0;
    });

    roverCoordsEl.textContent = `POS (${Math.round(r.x)}, ${Math.round(r.y)})`;
  }

  function drawScene() {
    state.pulsePhase += REDUCED_MOTION ? 0 : 0.04;
    ctx.clearRect(0, 0, LOGICAL_W, LOGICAL_H);

    // Background grid
    ctx.fillStyle = "#070b11";
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    ctx.strokeStyle = "rgba(35, 50, 72, 0.45)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= LOGICAL_W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, LOGICAL_H);
      ctx.stroke();
    }
    for (let y = 0; y <= LOGICAL_H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(LOGICAL_W, y);
      ctx.stroke();
    }

    // Radar range circles
    ctx.save();
    ctx.translate(LOGICAL_W / 2, LOGICAL_H / 2);
    [130, 240, 360].forEach((rad) => {
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 242, 254, 0.1)";
      ctx.setLineDash([5, 6]);
      ctx.stroke();
    });
    ctx.restore();
    ctx.setLineDash([]);

    // Flight corridors
    ctx.lineWidth = 1.6;
    LINKS_GRAPH.forEach(([aIdx, bIdx]) => {
      const a = SECTORS[aIdx];
      const b = SECTORS[bIdx];
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.strokeStyle = "rgba(125, 211, 252, 0.16)";
      ctx.stroke();
    });

    // Target line if autopilot active
    if (state.rover.target) {
      ctx.beginPath();
      ctx.moveTo(state.rover.x, state.rover.y);
      ctx.lineTo(state.rover.target.x, state.rover.target.y);
      ctx.strokeStyle = "rgba(216, 255, 66, 0.55)";
      ctx.setLineDash([6, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Telemetry packets
    PACKETS.forEach((pkt) => {
      if (pkt.collected) return;
      const bob = REDUCED_MOTION ? 0 : Math.sin(state.pulsePhase * 1.4 + pkt.id) * 3;
      ctx.save();
      ctx.translate(pkt.x, pkt.y + bob);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = "rgba(0, 242, 254, 0.25)";
      ctx.strokeStyle = "#00f2fe";
      ctx.lineWidth = 1.8;
      ctx.fillRect(-6, -6, 12, 12);
      ctx.strokeRect(-6, -6, 12, 12);
      ctx.restore();
    });

    // Sector Nodes
    SECTORS.forEach((sec) => {
      const isActive = state.activeSectorId === sec.id;
      const isScanned = state.scanned.has(sec.id);
      const pulse = REDUCED_MOTION ? 0 : Math.sin(state.pulsePhase + Number(sec.num)) * 4;

      // Outer ring
      ctx.beginPath();
      ctx.arc(sec.x, sec.y, isActive ? 32 + pulse * 0.6 : 26, 0, Math.PI * 2);
      ctx.strokeStyle = isActive ? sec.color : isScanned ? "rgba(216,255,66,0.45)" : "rgba(148,163,184,0.35)";
      ctx.lineWidth = isActive ? 2.4 : 1.4;
      ctx.stroke();

      // Core node
      ctx.beginPath();
      ctx.arc(sec.x, sec.y, 17, 0, Math.PI * 2);
      ctx.fillStyle = isActive ? sec.color : "#101826";
      ctx.fill();
      ctx.strokeStyle = sec.color;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Sector number inside node
      ctx.fillStyle = isActive ? "#090c12" : "#f8fafc";
      ctx.font = "700 12px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(sec.num, sec.x, sec.y);

      // Label plate below
      ctx.fillStyle = "#0b111c";
      ctx.strokeStyle = isActive ? sec.color : "rgba(148,163,184,0.28)";
      ctx.lineWidth = 1;
      const label = `${sec.code}`;
      const labelW = ctx.measureText(label).width + 18;
      ctx.beginPath();
      ctx.roundRect(sec.x - labelW / 2, sec.y + 34, labelW, 22, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isActive ? sec.color : "#e2e8f0";
      ctx.font = "700 11px 'JetBrains Mono', monospace";
      ctx.fillText(label, sec.x, sec.y + 45);
    });

    // Particles
    state.particles.forEach((p) => {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Recon Probe / Rover
    const rv = state.rover;
    ctx.save();
    ctx.translate(rv.x, rv.y);
    ctx.rotate(rv.angle);

    // Glow halo
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(216, 255, 66, 0.16)";
    ctx.fill();

    // Delta ship body
    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.lineTo(-11, -10);
    ctx.lineTo(-6, 0);
    ctx.lineTo(-11, 10);
    ctx.closePath();
    ctx.fillStyle = "#d8ff42";
    ctx.fill();
    ctx.strokeStyle = "#090c12";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  function loop() {
    if (state.mode === "mission") {
      stepPhysics();
      drawScene();
    }
    window.requestAnimationFrame(loop);
  }

  // Event listeners
  btnLaunch.addEventListener("click", () => closeBootOverlay("mission"));
  btnSkipClassic.addEventListener("click", () => closeBootOverlay("dossier"));
  btnModeMission.addEventListener("click", () => {
    bootOverlay.hidden = true;
    setMode("mission");
  });
  btnModeDossier.addEventListener("click", () => {
    bootOverlay.hidden = true;
    setMode("dossier");
  });
  btnBackToGame.addEventListener("click", () => setMode("mission"));

  btnAudioToggle.addEventListener("click", () => {
    state.audioEnabled = !state.audioEnabled;
    btnAudioToggle.setAttribute("aria-pressed", String(state.audioEnabled));
    btnAudioToggle.textContent = state.audioEnabled ? "🔊 SFX ON" : "🔇 SFX OFF";
    if (state.audioEnabled) playBeep(580, 0.08);
  });

  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-email]");
    if (copyBtn) {
      copyEmail(copyBtn.getAttribute("data-copy-email"));
    }
    const chip = e.target.closest("[data-cmd]");
    if (chip) {
      runTerminalCommand(chip.getAttribute("data-cmd"));
    }
  });

  terminalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    runTerminalCommand(terminalInput.value);
    terminalInput.value = "";
  });

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = LOGICAL_W / rect.width;
    const scaleY = LOGICAL_H / rect.height;
    const cx = (e.clientX - rect.left) * scaleX;
    const cy = (e.clientY - rect.top) * scaleY;

    // Check if user clicked near a sector node
    let clickedSector = null;
    for (const sec of SECTORS) {
      if (Math.hypot(sec.x - cx, sec.y - cy) < 42) {
        clickedSector = sec;
        break;
      }
    }
    if (clickedSector) {
      navigateToSector(clickedSector.id);
    } else {
      state.rover.target = { x: cx, y: cy, sectorId: null };
      radarPromptEl.textContent = `MOVING TO (${Math.round(cx)}, ${Math.round(cy)})`;
      playBeep(360, 0.05);
    }
  });

  window.addEventListener("keydown", (e) => {
    if (!bootOverlay.hidden) {
      if (e.key === "Escape") closeBootOverlay("mission");
      return;
    }
    if (document.activeElement === terminalInput) return;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key) && state.mode === "mission") {
      e.preventDefault();
    }
    state.keys.add(e.key);
  });

  window.addEventListener("keyup", (e) => {
    state.keys.delete(e.key);
  });

  // Initial render
  dockAtSector(SECTORS[0], true);
  drawScene();
  window.requestAnimationFrame(loop);
})();
