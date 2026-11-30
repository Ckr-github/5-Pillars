# TCS 5 Pillars: Transformation Quest 3D

An interactive, open-world 3D gamified learning platform built with **Three.js**, **Vite**, **HTML5 Canvas/SVG**, and **procedural Web Audio API**—designed to help associates explore, apply, and master **TCS’s Five Pillars of AI-Led Transformation** through hands-on 3D gameplay rather than passive slides or MCQ quizzes.

---

## Repository Contents

This repository contains the flagship **Portal Worlds Edition** along with standalone and React/TypeScript editions:

| Path | Description |
| :--- | :--- |
| **`tcs-5-pillars-3d/`** | **Primary App (v2 — Expanded & Immersive Edition):** Modular Vite + ES Modules + Three.js 3D open-world game with a sequential `1 → 2 → 3 → 4 → 5` Portal Promenade, 5 distinct offline Canvas Videos & Slideshows, true forward-momentum `SPACE` jumping, and `localStorage` auto-save. |
| **`tcs-5-pillars-quest-3d.html`** | **Single-File Standalone Edition:** Self-contained `.html` 3D open-world game using Three.js (`r128`), inline CSS, and Web Audio API with a built-in 2D software-projected 3D fallback. |
| **`src/` + `index.html`** | **React + TypeScript Edition:** Modular React/TS + Three.js hybrid 3D blueprint implementation. |

---

## Key Features (`tcs-5-pillars-3d/`)

- **Expanded Living 3D Campus (`hubWorld.js`)**
  - Warm-slate Grand Concourse, emerald parklands, cascading fountain particles, flying bird flocks, swaying trees, strolling associate NPCs, a walkable `3×5 Codex Gazebo`, and a sequential **`1 → 2 → 3 → 4 → 5` Dimensional Portal Promenade**.
  - Interactive mentors **Rahul** (Client Partner) and **Anita** (Customer CIO), plus **MAX**, a floating spherical AI companion with 3D-projected speech bubbles.
- **5 Sequential Dimensional Portal Worlds**
  1. **Portal 1 — Cyan Tech Foundry (`tcs^AI` Internal Transformation):** *Ticket Smash / AI Foundry Rush* (`[F]` MAX AI Pulse) + Helper Drones / Shadow-AI Glitch branching.
  2. **Portal 2 — Golden-Hour Service Mountain (`Redefining All Services`):** *Human + AI Flow Router* (`[1]` Blue Human Gate vs. `[2]` Purple AI Agent Gate) across the 5-Level Autonomy Model (`Tool` → `Agentic Enterprise`).
  3. **Portal 3 — Lush Emerald Talent Gardens (`Future-Ready Talent Model`):** *Skill Jump Parkour* with true forward-momentum `SPACE` jumping, Golden Bounce Pads, and Cloud Lift recovery.
  4. **Portal 4 — Sunset City Control Tower (`Making AI Real for Clients`):** *Client Rescue Mission*—grab TCS Playbook Cores to rescue Red-Alert Department Pods and raise the ROI Skybeam.
  5. **Portal 5 — Starlit Global Ecosystem Nexus (`AI Ecosystem Play`):** *Global Beacon Link*—ignite 5 Partner Beacons (`Build`, `Partner`, `Acquire`) to light the 5-Layer Infrastructure-to-Intelligence spire.
- **5 Distinct Offline Media Lounges**
  - Each pillar pairs a unique animated HTML5 Canvas video (*Before vs. After*, *Autonomous Highway*, *Day-in-the-Life*, *Enterprise Newsflash*, *Orbit-to-Core*) with a distinct interactive slideshow (*Flip Cards*, *Evolution Timeline*, *4-Panel Comic Strip*, *Detective Case-Study Dossier*, *5-Layer Full-Stack Pyramid*).
- **Role-Adaptive Branching (Zero MCQs)**
  - 6 preset corporate roles (`Software Developer`, `Project Manager`, `HR & Talent Partner`, `Business Analyst`, `Domain/Tech SME`, `Associate/New Joiner`) plus **custom role text input** that dynamically adapts scenarios and dialogues.
- **Progression, Toolkit & Certification**
  - Auto-save via `localStorage` (`tcs_5p_antigravity_v2`), 4 live Mission Meters (`ROI`, `Adoption`, `Trust`, `Velocity`), `MAX Tactical Toolkit` (*Kinetic Thrusters*, *Golden Guide Trail*, *MAX Holo-Aura*), `3×5 Codex`, **Hall of Achievements**, and a 1-click **`1400×920` PNG Certificate of Achievement**.

---

## How to Run

### Prerequisites
- [Node.js](https://nodejs.org/) **v18+** (includes `npm`)

### Option A: Run the Primary 3D Open-World Game (`tcs-5-pillars-3d/`)
```bash
git clone https://github.com/Ckr-github/5-Pillars.git
cd 5-Pillars/tcs-5-pillars-3d
npm install
npm run dev
```
Open the local URL printed in your terminal (by default **`http://localhost:5173/`**) in Chrome or Edge.

To build for production:
```bash
npm run build
npm run preview
```

### Option B: Run the Single-File Standalone Edition
Open `tcs-5-pillars-quest-3d.html` directly in Chrome/Edge, or serve the root folder:
```bash
python -m http.server 8080
```
Then open **`http://localhost:8080/tcs-5-pillars-quest-3d.html`**.

### Option C: Run the React + TypeScript Edition (Root)
```bash
npm install
npm run dev
```

---

## Controls

| Action | Input |
| :--- | :--- |
| Move | `W A S D` / `Arrow Keys` / Click-to-Move / Touch D-Pad |
| Jump | `SPACE` (supports mid-air forward momentum) |
| Camera Orbit & Zoom | Mouse Drag / Scroll Wheel |
| Interact with NPCs, Portals & Consoles | `E` (or click floating `[E]` prompt) |
| MAX AI Pulse (Portal 1) | `F` (or click `⚡ MAX AI Pulse`) |
| Switch Flow Track (Portal 2) | `1` (Blue Human Gate) / `2` (Purple AI Gate) or step on Floor Pads |
| Close Dialogue / Modal | `Esc` |

---

## Tech Stack

- **Bundler:** Vite
- **3D Engine:** Three.js (ACESFilmic tone mapping, soft shadows, automatic WebGL 2D fallback)
- **Audio:** Procedural Web Audio API synthesizer (zero external audio files)
- **Media & Export:** Offline HTML5 Canvas 2D + Inline SVG + Offscreen PNG Certificate generator
