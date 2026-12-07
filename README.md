# evannoshy.github.io — Evan Tan Interactive Mission Control

Live site: **[evannoshy.github.io](https://evannoshy.github.io/)**

An interactive Cyber-Terminal & Mission Control portfolio built for **Evan Tan** (NUS Computer Science + Business Administration (Finance), Singapore) targeting **Machine Learning Engineer**, **Software Engineer**, and **Forward Deployed Engineer** roles.

## Features

- **Playable Mission Control Radar (`game.js`):** Pilot a recon probe across 6 interactive sectors (`NUS HQ`, `CREDIT ENGINE`, `RSAF · RAiD`, `FLYRANK.AI`, `SHIPPED SYSTEMS`, `IDEATE & UPLINK`) via **WASD / Arrow keys**, **click-to-autopilot**, or **Sector Roster cards**, collecting telemetry packets to unlock Recruiter Fast-Track clearance.
- **Interactive Cyber-Terminal:** Supports commands (`help`, `whoami`, `experience`, `projects`, `skills`, `goto 1..6`, `scanall`, `contact`, `resume`, `classic`, `clear`) and one-click command chips.
- **Instant Classic Dossier Toggle:** One-click switch (including on the boot overlay) to a fast-scanning recruiter dossier with metrics, experience timeline, shipped projects, technical stack, and `Evan_Tan_Resume.pdf` download.
- **Zero-Dependency Static Architecture:** Built with semantic HTML, CSS, and vanilla JavaScript + HTML5 Canvas for instant GitHub Pages deployment.

## Run Locally

```bash
python -m http.server 4173
```

Then open `http://127.0.0.1:4173/`.
