# TCS 5 Pillars: Transformation Quest 3D

An interactive, open-world 3D learning adventure built with **Vite**, **Three.js**, **HTML5 Canvas/SVG**, and **procedural Web Audio API**—designed to help associates explore and apply **TCS’s Five Pillars of AI-Led Transformation** through hands-on gameplay rather than passive slides or MCQ quizzes.

---

## Features

- **Expanded Living 3D Campus (`hubWorld.js`)**
  - Warm-slate Grand Concourse, emerald lawns, cascading fountain particles, flying bird flocks, swaying trees, strolling associate NPCs, `3×5 Codex Gazebo`, and a sequential **`1 → 2 → 3 → 4 → 5` Portal Promenade**.
  - Interactive mentors **Rahul** (Client Partner) and **Anita** (Customer CIO), plus **MAX**, a floating spherical AI companion with 3D-projected speech bubbles.
- **5 Sequential Dimensional Portal Worlds**
  1. **Portal 1 — Cyan Tech Foundry (`tcs^AI` Internal Transformation):** *Ticket Smash / AI Foundry Rush* (`[F]` MAX AI Pulse) + Helper Drones / Shadow-AI Glitch branching.
  2. **Portal 2 — Golden-Hour Service Mountain (`Redefining All Services`):** *Human + AI Flow Router* (`[1]` Blue Human Gate vs. `[2]` Purple AI Agent Gate) across the 5-Level Autonomy Model.
  3. **Portal 3 — Lush Emerald Talent Gardens (`Future-Ready Talent Model`):** *Skill Jump Parkour* with true forward-momentum `SPACE` jumping, Golden Bounce Pads, and Cloud Lift safety.
  4. **Portal 4 — Sunset City Control Tower (`Making AI Real for Clients`):** *Client Rescue Mission*—grab TCS Playbook Cores to rescue 3 Red-Alert Department Pods and raise the ROI Skybeam.
  5. **Portal 5 — Starlit Global Ecosystem Nexus (`AI Ecosystem Play`):** *Global Beacon Link*—ignite 5 Partner Beacons (`Build`, `Partner`, `Acquire`) to light the 5-Layer Infrastructure-to-Intelligence spire.
- **5 Distinct Offline Media Lounges**
  - Each pillar pairs a unique animated HTML5 Canvas video style (*Before vs. After*, *Autonomous Highway*, *Day-in-the-Life*, *Enterprise Newsflash*, *Orbit-to-Core*) with a distinct interactive slideshow (*Flip Cards*, *Evolution Timeline*, *4-Panel Comic Strip*, *Detective Case-Study Dossier*, *5-Layer Full-Stack Pyramid*).
- **Role-Adaptive Personalization**
  - 6 preset corporate roles (`Software Developer`, `Project Manager`, `HR & Talent Partner`, `Business Analyst`, `Domain/Tech SME`, `Associate/New Joiner`) plus **custom role text input** that dynamically adapts scenarios and dialogues.
- **Progression, Toolkit & Certification**
  - Auto-save via `localStorage` (`tcs_5p_antigravity_v2`), 4 live Mission Meters (`ROI`, `Adoption`, `Trust`, `Velocity`), `MAX Tactical Toolkit` (*Kinetic Thrusters*, *Golden Guide Trail*, *MAX Holo-Aura*), `3×5 Codex`, **Hall of Achievements**, and a 1-click **`1400×920` PNG Certificate of Achievement**.

---

## Tech Stack

- **Bundler:** Vite (`^5.4.11`)
- **3D Engine:** Three.js (`^0.169.0`) with ACESFilmic tone mapping, soft shadows, and automatic WebGL software fallback
- **Audio:** Procedural Web Audio API synthesizer (zero external audio files)
- **Media & Export:** Offline HTML5 Canvas 2D + Inline SVG + Offscreen PNG Certificate generator

---

## Prerequisites

- [Node.js](https://nodejs.org/) **v18+** (includes `npm`)

---

## Getting Started

1. **Install dependencies**
   ```bash
   cd tcs-5-pillars-3d
   npm install
   ```

2. **Run the development server**
   ```bash
   npm run dev
   ```
   Open the local URL printed in your terminal (by default `http://localhost:5173/`).

3. **Build for production**
   ```bash
   npm run build
   npm run preview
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

## Project Structure

```text
tcs-5-pillars-3d/
├── index.html
├── package.json
├── .gitignore
├── README.md
└── src/
    ├── main.js                # Game loop, physics, HUD, Toolkit, Codex & Certificate
    ├── style.css              # Glassmorphic UI, modals & MAX speech bubbles
    ├── audio/sfx.js           # Procedural Web Audio + biome soundscapes
    ├── data/
    │   ├── courseContent.js   # 5 Pillars metadata, video acts & Three Sets of Five
    │   └── roleMatrix.js      # 6 preset roles, custom mapper & 2-step branching
    ├── engine/
    │   ├── renderer.js        # WebGL setup, tone mapping & 2D fallback renderer
    │   ├── player.js          # Articulated 3D Hero, MAX pet & speech controller
    │   ├── ambientLife.js     # Birds, swaying trees, fountains, clouds & NPCs
    │   └── worldManager.js    # 6-world switcher, vortex warp & collisions
    ├── media/
    │   ├── videoPlayer.js     # 5 distinct Canvas animated video styles
    │   ├── slideshow.js       # 5 distinct interactive SVG/HTML slideshows
    │   └── mediaLounge.js     # Tabbed Phase 1 Media Lounge modal
    └── worlds/
        ├── hubWorld.js        # Grand Concourse + 1 → 5 Portal Promenade
        ├── pillar1World.js    # Portal 1: Cyan Tech Foundry
        ├── pillar2World.js    # Portal 2: Golden-Hour Service Mountain
        ├── pillar3World.js    # Portal 3: Lush Emerald Talent Gardens
        ├── pillar4World.js    # Portal 4: Sunset City Control Tower
        └── pillar5World.js    # Portal 5: Starlit Global Ecosystem Nexus
```

---

## Uploading to Git / GitHub

From inside the `tcs-5-pillars-3d` folder:

```bash
git init
git add .
git commit -m "feat: TCS 5 Pillars Transformation Quest 3D"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```
