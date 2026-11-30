import * as THREE from 'three';
import './style.css';
import { sfx } from './audio/sfx.js';
import { PILLAR_META, THREE_SETS_OF_FIVE } from './data/courseContent.js';
import { HERO_STYLES, PRESET_ROLES, mapRoleTrack } from './data/roleMatrix.js';
import { createEngine, renderSoftwareFallback } from './engine/renderer.js';
import { AmbientLifeSystem } from './engine/ambientLife.js';
import {
  animateHeroRig,
  applyHeroStyle,
  createArticulatedHero,
  createMaxPet,
  MaxSpeechController
} from './engine/player.js';
import { WorldManager } from './engine/worldManager.js';
import { buildHubWorld } from './worlds/hubWorld.js';
import { buildPillar1World } from './worlds/pillar1World.js';
import { buildPillar2World } from './worlds/pillar2World.js';
import { buildPillar3World } from './worlds/pillar3World.js';
import { buildPillar4World } from './worlds/pillar4World.js';
import { buildPillar5World } from './worlds/pillar5World.js';

const SAVE_KEY = 'tcs_5p_antigravity_v2';

function defaultState() {
  return {
    phase: 'title',
    world: 'hub',
    transitioning: false,
    playerName: 'Alex Mercer',
    roleKey: 'dev',
    roleDisplay: 'Software Developer',
    isCustomRole: false,
    avatarStyle: 'cobalt',
    introDone: false,
    xp: 0,
    coins: 60,
    meters: { roi: 50, adp: 50, trs: 50, vel: 50 },
    styles: { Catalyst: 0, Strategist: 0, Orchestrator: 0, Pragmatist: 0 },
    unlockedPillar: 1,
    completedPillars: { 1: false, 2: false, 3: false, 4: false, 5: false },
    pillarScores: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    achievements: [],
    toolkit: { thrustersUntil: 0, guideUntil: 0, holoAura: false },
    p1: { learned: false, cleared: 0, sit1Branch: null, drones: false, megaGlitch: false, megaCleared: false, sit2Done: false },
    p2: { learned: false, started: false, routed: 0, sit1Branch: null, guardrails: false, turbo: false, sit2Done: false },
    p3: { learned: false, orbs: [], sit1Branch: null, bridges: false, winds: false, sit2Done: false },
    p4: { learned: false, carryingCore: false, rescued: [], sit1Branch: null, boosts: false, bonusPod: false, sit2Done: false },
    p5: { learned: false, beacons: [], sit1Branch: null, synergy: false, sit2Done: false }
  };
}

let S = defaultState();

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw);
    const d = defaultState();
    return {
      ...d, ...p,
      meters: { ...d.meters, ...(p.meters || {}) },
      styles: { ...d.styles, ...(p.styles || {}) },
      completedPillars: { ...d.completedPillars, ...(p.completedPillars || {}) },
      pillarScores: { ...d.pillarScores, ...(p.pillarScores || {}) },
      toolkit: { ...d.toolkit, ...(p.toolkit || {}) },
      p1: { ...d.p1, ...(p.p1 || {}) },
      p2: { ...d.p2, ...(p.p2 || {}) },
      p3: { ...d.p3, ...(p.p3 || {}) },
      p4: { ...d.p4, ...(p.p4 || {}) },
      p5: { ...d.p5, ...(p.p5 || {}) },
      transitioning: false
    };
  } catch { return null; }
}

function saveGame() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify({ ...S, transitioning: false })); } catch {}
}

const getRank = () => (S.xp >= 900 ? 'ARCHITECT' : S.xp >= 550 ? 'CHAMPION' : S.xp >= 250 ? 'PRACTITIONER' : 'EXPLORER');
function getDominantStyle() {
  let best = 'Catalyst', max = -1;
  for (const [k, v] of Object.entries(S.styles)) if (v > max) { max = v; best = k; }
  return best;
}

function toast(msg, color = '#38bdf8') {
  const area = document.getElementById('toastArea');
  const el = document.createElement('div');
  el.className = 'toast'; el.style.borderColor = color; el.textContent = msg;
  area.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

let milestoneTimer = 0;
function showMilestone(text) {
  const el = document.getElementById('hudMilestone');
  el.textContent = text;
  el.classList.remove('hidden');
  clearTimeout(milestoneTimer);
  milestoneTimer = setTimeout(() => el.classList.add('hidden'), 3200);
}

// ---------- ENGINE, WORLDS, PLAYER & MAX ----------
const saved = loadSave();
if (saved && saved.introDone) {
  S = saved;
  S.phase = 'title';
  document.getElementById('btnEnterCampus').textContent = `▶ CONTINUE AS ${S.playerName.toUpperCase()}`;
  document.getElementById('btnReplayIntro').classList.remove('hidden');
  document.getElementById('btnResetSave').classList.remove('hidden');
}

const engine = createEngine(document.getElementById('renderHost'));
const ambient = new AmbientLifeSystem();
const worldMgr = new WorldManager(engine.scene, sfx);

const Player = {
  x: 0, y: 0, z: 12, vx: 0, vz: 0, vy: 0, grounded: true,
  coyoteT: 0, jumpBufT: 0, rotY: Math.PI,
  target: null, walkPhase: 0, celebrateT: 0, boostFovT: 0
};
const MaxPos = { x: 1.5, y: 1.5, z: 13 };

const heroRig = createArticulatedHero(S.avatarStyle);
heroRig.position.set(Player.x, Player.y, Player.z);
engine.scene.add(heroRig);

const maxPet = createMaxPet();
maxPet.position.set(MaxPos.x, MaxPos.y, MaxPos.z);
engine.scene.add(maxPet);
const maxSpeech = new MaxSpeechController(document.getElementById('maxBubble'));

const pedestalMesh = new THREE.Mesh(
  new THREE.CylinderGeometry(1.7, 2.0, 0.3, 32),
  new THREE.MeshStandardMaterial({ color: 0x3b4d63, emissive: 0x06e6ff, emissiveIntensity: 0.6 })
);
pedestalMesh.position.set(0, 0.22, 12);
pedestalMesh.visible = false;
engine.scene.add(pedestalMesh);

const clickRipple = new THREE.Mesh(
  new THREE.RingGeometry(0.32, 0.52, 24),
  new THREE.MeshBasicMaterial({ color: 0x06e6ff, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
);
clickRipple.rotation.x = -Math.PI / 2;
clickRipple.visible = false;
engine.scene.add(clickRipple);

const guideDots = Array.from({ length: 6 }, () => {
  const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
  m.visible = false; engine.scene.add(m); return m;
});
const holoAuraRing = new THREE.Mesh(
  new THREE.TorusGeometry(0.95, 0.06, 8, 24),
  new THREE.MeshBasicMaterial({ color: 0xfde047 })
);
holoAuraRing.rotation.x = Math.PI / 2; holoAuraRing.visible = false;
heroRig.add(holoAuraRing);

// Dialogue & Modal Helpers
let dlgQueue = [], dlgIdx = 0;
function openDialogue(pages) {
  dlgQueue = pages; dlgIdx = 0;
  document.getElementById('dialogueOverlay').classList.remove('hidden');
  renderDlg();
}
function renderDlg() {
  const p = dlgQueue[dlgIdx];
  document.getElementById('dlgSpeaker').textContent = p.speaker;
  document.getElementById('dlgPage').textContent = `${dlgIdx + 1} / ${dlgQueue.length}`;
  document.getElementById('dlgText').textContent = p.text;
  const ch = document.getElementById('dlgChoices'), nav = document.getElementById('dlgNav');
  if (p.choices) {
    ch.classList.remove('hidden'); nav.classList.add('hidden');
    ch.innerHTML = p.choices.map((c, i) => `<button class="btn dlg-choice-btn" data-ci="${i}">${c.label}</button>`).join('');
    ch.querySelectorAll('button').forEach((btn) => {
      btn.onclick = () => {
        const c = p.choices[Number(btn.dataset.ci)];
        sfx.chime(); closeDialogue();
        if (c.onPick) c.onPick();
      };
    });
  } else {
    ch.classList.add('hidden'); nav.classList.remove('hidden');
    document.getElementById('btnDlgNext').textContent = dlgIdx === dlgQueue.length - 1 ? 'Done ✓' : 'Continue →';
  }
}
function closeDialogue() { document.getElementById('dialogueOverlay').classList.add('hidden'); }
document.getElementById('btnDlgSkip').onclick = closeDialogue;
document.getElementById('btnDlgNext').onclick = () => {
  sfx.click();
  if (dlgIdx < dlgQueue.length - 1) { dlgIdx++; renderDlg(); }
  else closeDialogue();
};

function openModal(title, html) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('panelModal').classList.remove('hidden');
}
function closeModal() { document.getElementById('panelModal').classList.add('hidden'); }
document.getElementById('btnModalClose').onclick = closeModal;
document.getElementById('panelModal').onclick = (e) => { if (e.target.id === 'panelModal') closeModal(); };

function isModalOrDlgOpen() {
  return !document.getElementById('dialogueOverlay').classList.contains('hidden') ||
         !document.getElementById('panelModal').classList.contains('hidden');
}

// 3-Second Visual "How to Play" Overlay Card per Pillar
function showHowToPlay(pid) {
  const guides = {
    1: {
      title: '⚡ Ticket Smash / AI Foundry Rush',
      keys: 'WASD to Move · SPACE to Jump · F (or Click Pulse) to Zap',
      legend: '🟠 Orange Ticket Stacks & 🔴 Shadow-AI Glitches → Zap all 8 with MAX AI Pulse!'
    },
    2: {
      title: '🔀 Human + AI Flow Router',
      keys: 'Step on BLUE Pad [1] or PURPLE Pad [2] to aim the Track Arrow',
      legend: '🔵 BLUE ORB (Human Task) → BLUE Gate [1]  |  🟣 PURPLE ORB (AI Task) → PURPLE Gate [2]'
    },
    3: {
      title: '🦘 Skill Jump Parkour',
      keys: 'Hold W (Forward) + Press SPACE to leap cleanly across the islands!',
      legend: '✨ Collect 5 Skill Orbs + Bounce on Golden Pads → Reach the 3 Teammates at the Summit!'
    },
    4: {
      title: '🚨 Client Rescue Mission',
      keys: 'Run to Center Pedestal [E] to Grab Core → Dash to Red Pod [E] to Rescue',
      legend: '🔴 3 Red-Alert Client Pods → Rescue all 3 to raise the Emerald ROI Skybeam!'
    },
    5: {
      title: '🌐 Global Beacon Link',
      keys: 'WASD + SPACE to cross Continent Bridges → Press [E] at each Beacon',
      legend: '📡 Link all 5 Global Partner Beacons to light every layer of the Full-Stack Spire!'
    }
  };
  const g = guides[pid];
  openModal(`How to Play — ${g.title}`, `
    <div style="text-align:center; padding:10px 4px;">
      <div class="card-dark" style="margin-bottom:12px; border-color:#38bdf8;">
        <div style="font-size:12px; color:#7dd3fc; font-weight:800;">CONTROLS</div>
        <div style="font-size:16px; font-weight:700; margin-top:4px;">${g.keys}</div>
      </div>
      <div class="card-dark" style="margin-bottom:16px; border-color:#f59e0b;">
        <div style="font-size:12px; color:#fde68a; font-weight:800;">COLOR LEGEND &amp; GOAL</div>
        <div style="font-size:14px; margin-top:4px; line-height:1.5;">${g.legend}</div>
      </div>
      <button id="btnStartMission" class="btn btn-emerald" style="padding:12px 28px; font-size:15px;">▶ START MISSION</button>
    </div>
  `);
  document.getElementById('btnStartMission').onclick = () => {
    sfx.chime();
    closeModal();
    if (pid === 2) S.p2.started = true;
    maxSpeech.say(g.keys, 4800);
    saveGame();
    updateHud();
  };
}

function addMeters(delta, styleName) {
  for (const k of ['roi', 'adp', 'trs', 'vel']) {
    if (delta[k]) S.meters[k] = Math.max(10, Math.min(100, S.meters[k] + delta[k]));
  }
  if (styleName && S.styles[styleName] !== undefined) S.styles[styleName]++;
  saveGame(); updateHud();
}

function openBranchChoice(sit, onPicked) {
  openDialogue([{
    speaker: sit.speaker,
    text: sit.text,
    choices: [
      { label: sit.a.label, onPick: () => { addMeters(sit.a.meters, sit.a.style); onPicked('A'); } },
      { label: sit.b.label, onPick: () => { addMeters(sit.b.meters, sit.b.style); onPicked('B'); } }
    ]
  }]);
}

function awardBonusXp(xp, label) {
  S.xp += xp; sfx.pickup();
  showMilestone(`✨ ${label} · +${xp} XP`);
  saveGame(); updateHud();
}

function completePillar(pid, score) {
  const m = PILLAR_META[pid];
  const first = !S.completedPillars[pid];
  S.completedPillars[pid] = true;
  S.pillarScores[pid] = Math.max(S.pillarScores[pid], score);
  if (first) {
    S.coins += m.coins; S.xp += m.xp;
    S.unlockedPillar = Math.max(S.unlockedPillar, Math.min(5, pid + 1));
  }
  if (pid === 1 && !S.achievements.includes('innovation_hunter')) S.achievements.push('innovation_hunter');
  if (score >= 85 && !S.achievements.includes('fast_learner')) S.achievements.push('fast_learner');
  if ([1, 2, 3, 4, 5].every((k) => S.completedPillars[k]) && !S.achievements.includes('master_architect')) {
    S.achievements.push('master_architect');
  }
  Player.celebrateT = 1.1;
  ambient.spawnBurst(worldMgr.active.group, Player.x, Player.y + 1.5, Player.z, m.hex, 24);
  sfx.fanfare();
  worldMgr.refreshSignboards(S);
  saveGame(); updateHud();

  openModal(`🏆 Pillar ${pid} Mastered — ${m.badge}!`, `
    <div style="text-align:center; padding:8px 0;">
      <div style="font-size:44px;">🏆</div>
      <h3 style="margin:6px 0 4px; color:#fde68a;">Badge Unlocked: ${m.badge}</h3>
      <p style="color:#cbd5e1; font-size:14px;">Artifact Forged: <strong>${m.artifact}</strong> · +${m.coins} Coins · +${m.xp} XP</p>
      <div class="card-dark" style="margin:12px 0; font-size:13.5px; color:#a7f3d0;">
        ${pid < 5 ? `Portal ${pid + 1} is now OPEN on the Promenade!` : 'All 5 Pillars mastered! View your Hall of Achievements & Downloadable Certificate!'}
      </div>
      <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
        ${pid < 5 ? `<button id="btnGoNextP" class="btn btn-primary">Warp to Portal ${pid + 1} →</button>` : ''}
        <button id="btnGoHub" class="btn">Return to Hub</button>
        ${pid === 5 ? `<button id="btnGoHall" class="btn btn-gold">Hall &amp; Certificate 🏆</button>` : ''}
      </div>
    </div>
  `);
  const nx = document.getElementById('btnGoNextP');
  if (nx) nx.onclick = () => { closeModal(); worldMgr.enterWorld(`p${pid + 1}`, S, Player, MaxPos, onWorldSwapped); };
  document.getElementById('btnGoHub').onclick = () => { closeModal(); worldMgr.enterWorld('hub', S, Player, MaxPos, onWorldSwapped); };
  const hl = document.getElementById('btnGoHall');
  if (hl) hl.onclick = () => openHall();
}

function onWorldSwapped(target) {
  worldMgr.refreshSignboards(S);
  updateHud();
  maxSpeech.say(`Entered ${target.title}!`);
}

const worldCtx = {
  sfx, toast, showMilestone, openModal, closeModal, openDialogue, openBranchChoice,
  awardBonusXp, completePillar, openCodex, isModalOrDlgOpen, showHowToPlay,
  maxSay: (t, ms) => maxSpeech.say(t, ms),
  saveAndRefresh: () => { saveGame(); updateHud(); },
  onWorldSwapped
};

const hubWorld = buildHubWorld({ worldMgr, ambient, state: S, player: Player, maxPos: MaxPos, ctx: worldCtx });
buildPillar1World({ worldMgr, ambient, state: S, player: Player, maxPos: MaxPos, ctx: worldCtx });
buildPillar2World({ worldMgr, ambient, state: S, player: Player, maxPos: MaxPos, ctx: worldCtx });
buildPillar3World({ worldMgr, ambient, state: S, player: Player, maxPos: MaxPos, ctx: worldCtx });
buildPillar4World({ worldMgr, ambient, state: S, player: Player, maxPos: MaxPos, ctx: worldCtx });
buildPillar5World({ worldMgr, ambient, state: S, player: Player, maxPos: MaxPos, ctx: worldCtx });

// ---------- HUD, TOOLKIT, CODEX, HALL & 1400x920 PNG CERTIFICATE ----------
function updateHud() {
  document.getElementById('hudName').textContent = S.playerName;
  document.getElementById('hudRole').textContent = S.roleDisplay;
  document.getElementById('hudRank').textContent = getRank();
  document.getElementById('hudXp').textContent = `${S.xp} XP · 🪙 ${S.coins}`;
  document.getElementById('hudXpFill').style.width = `${Math.min(100, Math.max(4, (S.xp / 1000) * 100))}%`;
  document.getElementById('mRoi').textContent = S.meters.roi;
  document.getElementById('mAdp').textContent = S.meters.adp;
  document.getElementById('mTrs').textContent = S.meters.trs;
  document.getElementById('mVel').textContent = S.meters.vel;

  const wId = worldMgr.activeId;
  document.getElementById('hudZonePill').textContent = worldMgr.active.title.toUpperCase();
  document.getElementById('btnQuickHub').classList.toggle('hidden', wId === 'hub');
  document.getElementById('hudPulseBtn').classList.toggle('hidden', wId !== 'p1');

  document.getElementById('hudSeals').innerHTML = [1, 2, 3, 4, 5].map((pid) => {
    const done = S.completedPillars[pid], open = S.unlockedPillar >= pid;
    return `<button class="seal-btn ${done ? 'done' : open ? 'open' : ''}" data-pid="${pid}" title="Pillar ${pid}">${done ? '✓' : open ? pid : '🔒'}</button>`;
  }).join('');
  document.querySelectorAll('#hudSeals .seal-btn').forEach((b) => {
    b.onclick = () => {
      const pid = Number(b.dataset.pid);
      if (S.unlockedPillar < pid) { sfx.error(); toast(`🔒 Complete Pillar ${pid - 1} first!`, '#f59e0b'); }
      else worldMgr.enterWorld(`p${pid}`, S, Player, MaxPos, onWorldSwapped);
    };
  });

  let list = [], objText = '';
  if (wId === 'hub') {
    const nextP = [1, 2, 3, 4, 5].find((k) => !S.completedPillars[k]);
    list = [
      { t: 'Explore Promenade & Mentors', done: S.xp > 0 },
      { t: nextP ? `Enter Portal ${nextP} (1 → 5)` : 'All 5 Portals Mastered!', done: !nextP },
      { t: 'Visit 3×5 Codex Gazebo', done: S.completedPillars[1] }
    ];
    objText = nextP ? `🎯 Objective: Walk North to Portal ${nextP} on the 1 → 5 Promenade` : '🏆 All 5 Pillars Mastered! Open Hall 🏆 for your Certificate';
  } else if (wId === 'p1') {
    list = [
      { t: 'Phase 1: Media Lounge', done: S.p1.learned },
      { t: `Phase 2: Zap Stacks [F] (${S.p1.cleared}/8)`, done: S.p1.cleared >= 8 },
      { t: 'Power Up Innovation Core', done: S.p1.sit2Done }
    ];
    objText = !S.p1.learned ? '🎯 Open Phase 1 Media Lounge ahead' : S.p1.cleared < 8 ? `🎯 Press [F] near glowing Stacks (${S.p1.cleared}/8)` : '🎯 Head North to the Innovation Core';
  } else if (wId === 'p2') {
    list = [
      { t: 'Phase 1: Media Lounge', done: S.p2.learned },
      { t: `Phase 2: Route Orbs (${S.p2.routed}/10)`, done: S.p2.routed >= 10 },
      { t: 'Complete Autonomy Dilemmas', done: S.p2.sit2Done }
    ];
    objText = !S.p2.learned ? '🎯 Open Phase 1 Media Lounge (Left)' : `🎯 Step on Blue Pad [1] for Human Orbs · Purple Pad [2] for AI Orbs (${S.p2.routed}/10)`;
  } else if (wId === 'p3') {
    list = [
      { t: 'Phase 1: Media Lounge', done: S.p3.learned },
      { t: `Phase 2: Jump Skill Orbs (${S.p3.orbs.length}/5)`, done: S.p3.orbs.length >= 5 },
      { t: 'Reach Sanctuary Teammates', done: S.p3.sit2Done }
    ];
    objText = !S.p3.learned ? '🎯 Open Phase 1 Media Lounge' : `🎯 Hold W + SPACE to jump islands & gather Skill Orbs (${S.p3.orbs.length}/5)`;
  } else if (wId === 'p4') {
    list = [
      { t: 'Phase 1: Media Lounge', done: S.p4.learned },
      { t: `Phase 2: Rescue Pods (${S.p4.rescued.length}/${S.p4.bonusPod ? 4 : 3})`, done: S.p4.sit2Done }
    ];
    objText = !S.p4.learned ? '🎯 Open Phase 1 Media Lounge' : `🎯 Grab Playbook Core at center [E] → Rescue Red Pods (${S.p4.rescued.length}/${S.p4.bonusPod ? 4 : 3})`;
  } else if (wId === 'p5') {
    list = [
      { t: 'Phase 1: Media Lounge', done: S.p5.learned },
      { t: `Phase 2: Link 5 Beacons (${S.p5.beacons.length}/5)`, done: S.p5.beacons.length >= 5 },
      { t: 'Orchestrate Full-Stack Spire', done: S.p5.sit2Done }
    ];
    objText = !S.p5.learned ? '🎯 Open Phase 1 Media Lounge' : `🎯 Walk across continent bridges & press [E] at Beacons (${S.p5.beacons.length}/5)`;
  }

  const objEl = document.getElementById('hudObjective');
  objEl.textContent = objText;
  objEl.classList.toggle('hidden', !objText);

  document.getElementById('hudChecklist').innerHTML = list.map((it) =>
    `<div class="quest-item ${it.done ? 'done' : ''}">${it.done ? '✅' : '○'} ${it.t}</div>`
  ).join('');
}

function openToolkit() {
  openModal(`🧰 MAX Tactical Toolkit — Coins: 🪙 ${S.coins}`, `
    <div style="display:grid; gap:10px;">
      <div class="card-dark" style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
        <div><strong>⚡ Kinetic Thrusters</strong><div style="font-size:12px; color:#cbd5e1;">+45% run speed &amp; golden jump trail for 60s.</div></div>
        <button id="buyThr" class="btn btn-gold btn-sm" ${S.coins >= 40 ? '' : 'disabled'}>40 Coins</button>
      </div>
      <div class="card-dark" style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
        <div><strong>🧭 Golden Guide Trail</strong><div style="font-size:12px; color:#cbd5e1;">Draws floating sparkles straight to your next objective.</div></div>
        <button id="buyGui" class="btn btn-gold btn-sm" ${S.coins >= 30 ? '' : 'disabled'}>30 Coins</button>
      </div>
      <div class="card-dark" style="display:flex; justify-content:space-between; align-items:center; gap:10px;">
        <div><strong>✨ MAX Holo-Aura</strong><div style="font-size:12px; color:#cbd5e1;">Unlocks a celebratory golden star-ring behind your Hero.</div></div>
        ${S.toolkit.holoAura ? `<span style="color:#10b981; font-weight:700;">Owned ✓</span>` : `<button id="buyAura" class="btn btn-gold btn-sm" ${S.coins >= 50 ? '' : 'disabled'}>50 Coins</button>`}
      </div>
    </div>
  `);
  document.getElementById('buyThr').onclick = () => {
    if (S.coins < 40) return; S.coins -= 40; S.toolkit.thrustersUntil = Date.now() + 60000;
    sfx.pickup(); toast('⚡ Kinetic Thrusters engaged for 60s!', '#f59e0b'); saveGame(); updateHud(); openToolkit();
  };
  document.getElementById('buyGui').onclick = () => {
    if (S.coins < 30) return; S.coins -= 30; S.toolkit.guideUntil = Date.now() + 90000;
    sfx.pickup(); toast('🧭 Golden Guide Trail active!', '#fde047'); saveGame(); updateHud(); openToolkit();
  };
  const auraBtn = document.getElementById('buyAura');
  if (auraBtn) auraBtn.onclick = () => {
    if (S.coins < 50) return; S.coins -= 50; S.toolkit.holoAura = true;
    sfx.pickup(); toast('✨ MAX Holo-Aura unlocked!', '#fde047'); saveGame(); updateHud(); openToolkit();
  };
}

function openCodex() {
  openModal('TCS 3×5 Codex — Three Sets of Five', `
    <div class="grid-3">
      ${THREE_SETS_OF_FIVE.map((s) => `
        <div class="card-dark">
          <div style="font-weight:800; color:${s.color}; margin-bottom:8px; font-size:13px;">${s.title}</div>
          ${s.items.map((it) => `<div style="font-size:12px; color:#e2e8f0; margin-bottom:6px; line-height:1.4;">• ${it}</div>`).join('')}
        </div>
      `).join('')}
    </div>
  `);
}

function openHall() {
  const total = [1, 2, 3, 4, 5].reduce((a, k) => a + S.pillarScores[k], 0);
  const allDone = [1, 2, 3, 4, 5].every((k) => S.completedPillars[k]);
  const achs = [
    ['transformation_explorer', '🧭 Transformation Explorer', 'Entered the TCS Grand Concourse'],
    ['innovation_hunter', '💎 Innovation Hunter', 'Mastered Pillar 1 Cyan Tech Foundry'],
    ['fast_learner', '⚡ Fast Learner', 'Achieved ≥85 score in a Pillar'],
    ['master_architect', '👑 Master Architect', 'Mastered all 5 Pillars']
  ];
  openModal('🏆 Hall of Achievements & Certification', `
    <div class="grid-3" style="margin-bottom:12px;">
      <div class="card-dark"><div style="font-size:11px; color:#94a3b8;">Cumulative Score</div><div style="font-size:21px; font-weight:800; color:#10b981;">${total} / 1000</div></div>
      <div class="card-dark"><div style="font-size:11px; color:#94a3b8;">Rank &amp; XP</div><div style="font-size:20px; font-weight:800; color:#38bdf8;">${getRank()} · ${S.xp} XP</div></div>
      <div class="card-dark"><div style="font-size:11px; color:#94a3b8;">AI Leadership Style</div><div style="font-size:21px; font-weight:800; color:#fde68a;">${getDominantStyle()}</div></div>
    </div>
    <div class="grid-3" style="margin-bottom:12px;">
      ${[1, 2, 3, 4, 5].map((pid) => {
        const m = PILLAR_META[pid], on = S.completedPillars[pid];
        return `<div class="card-dark" style="opacity:${on ? 1 : 0.48}; border-color:${on ? '#10b981' : '#334155'};">
          <div style="font-size:10.5px; color:${m.color};">PILLAR ${pid}</div>
          <div style="font-weight:700; font-size:13.5px;">🏆 ${m.badge}</div>
          <div style="font-size:12px; color:#cbd5e1;">Artifact: ${m.artifact}</div>
        </div>`;
      }).join('')}
    </div>
    <div class="grid-2" style="margin-bottom:14px;">
      ${achs.map(([id, t, d]) => `<div class="card-dark" style="opacity:${S.achievements.includes(id) ? 1 : 0.45};"><strong>${t}</strong><div style="font-size:11.5px; color:#cbd5e1;">${d}</div></div>`).join('')}
    </div>
    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px;">
      <button id="btnFreeRoam" class="btn">Free Roam Campus →</button>
      <button id="btnDlCert" class="btn btn-gold" ${allDone ? '' : 'disabled'}>
        ${allDone ? '⬇ Download Certificate (PNG)' : 'Complete All 5 Pillars to Unlock Certificate'}
      </button>
    </div>
  `);
  document.getElementById('btnFreeRoam').onclick = closeModal;
  const dl = document.getElementById('btnDlCert');
  if (dl && allDone) dl.onclick = downloadCertificatePNG;
}

function downloadCertificatePNG() {
  const c = document.createElement('canvas');
  c.width = 1400; c.height = 920;
  const ctx = c.getContext('2d');
  const total = [1, 2, 3, 4, 5].reduce((a, k) => a + S.pillarScores[k], 0);
  const g = ctx.createLinearGradient(0, 0, 1400, 920);
  g.addColorStop(0, '#071029'); g.addColorStop(0.5, '#0f1e42'); g.addColorStop(1, '#060c20');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1400, 920);
  ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 8; ctx.strokeRect(26, 26, 1348, 868);
  ctx.strokeStyle = 'rgba(6,230,255,0.45)'; ctx.lineWidth = 2; ctx.strokeRect(44, 44, 1312, 832);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#06e6ff'; ctx.font = 'bold 21px sans-serif';
  ctx.fillText('TATA CONSULTANCY SERVICES · tcs^AI TRANSFORMATION QUEST 3D', 700, 102);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 46px sans-serif';
  ctx.fillText('ARCHITECT OF TRANSFORMATION CERTIFICATE', 700, 166);
  ctx.fillStyle = '#94a3b8'; ctx.font = '21px sans-serif';
  ctx.fillText('Presented to', 700, 218);
  ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 44px sans-serif';
  ctx.fillText(S.playerName, 700, 276);
  ctx.fillStyle = '#e2e8f0'; ctx.font = '21px sans-serif';
  ctx.fillText(`${S.roleDisplay}  ·  Leadership Style: ${getDominantStyle()}  ·  Rank: ${getRank()}`, 700, 322);
  ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 20px sans-serif';
  ctx.fillText(`Cumulative Score: ${total}/1000  ·  ${S.xp} XP  ·  Three Sets of Five Mastery`, 700, 364);

  THREE_SETS_OF_FIVE.forEach((set, idx) => {
    const bx = 72 + idx * 424, by = 414, bw = 404, bh = 326;
    ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = set.color; ctx.lineWidth = 2.5; ctx.strokeRect(bx, by, bw, bh);
    ctx.textAlign = 'left'; ctx.fillStyle = set.color; ctx.font = 'bold 17px sans-serif';
    ctx.fillText(set.title, bx + 16, by + 34);
    ctx.fillStyle = '#e2e8f0'; ctx.font = '13.5px sans-serif';
    set.items.forEach((line, li) => ctx.fillText('• ' + line.split('—')[0].trim(), bx + 16, by + 76 + li * 48, bw - 32));
  });

  ctx.textAlign = 'left'; ctx.fillStyle = '#94a3b8'; ctx.font = '16px sans-serif';
  ctx.fillText(`Issued: ${new Date().toLocaleDateString()}`, 72, 812);
  ctx.fillText('Badges: Innovation Catalyst · Service Architect · Talent Builder · Value Creator · Ecosystem Orchestrator', 72, 842);
  ctx.textAlign = 'right'; ctx.fillStyle = '#10b981'; ctx.font = 'bold 22px sans-serif';
  ctx.fillText('★ CERTIFIED ARCHITECT OF TRANSFORMATION', 1328, 828);

  const a = document.createElement('a');
  a.download = `TCS_5_Pillars_Certificate_${S.playerName.replace(/\s+/g, '_')}.png`;
  a.href = c.toDataURL('image/png');
  a.click();
  sfx.fanfare();
  toast('Certificate PNG (1400×920) downloaded!', '#f59e0b');
}

// ---------- ONBOARDING FLOW ----------
const INTRO_SCENES = [
  { title: 'Scene 1 · The Civilizational Shift', caption: 'Chairman Natarajan Chandrasekaran: AI is becoming the infrastructure of intelligence—not just a layer, but the operating foundation.', cam: [0, 12, 22, 0, 3, 0], mood: 'hub' },
  { title: 'Scene 2 · The Experimentation Trap', caption: 'Enterprises are drowning in AI hype, model sprawl, and isolated pilots that never scale.', cam: [-16, 10, 14, -7, 1.5, -4], mood: 'tense' },
  { title: 'Scene 3 · A Bold Aspiration', caption: 'TCS’s vision: “We will be the world’s largest AI-led technology services company.”', cam: [15, 13, 15, 0, 3.5, 0], mood: 'hub' },
  { title: 'Scene 4 · Five Connected Pillars', caption: 'Five dimensional portal beacons ignite across the 1 → 2 → 3 → 4 → 5 Promenade.', cam: [0, 34, 42, 0, 1, -24], mood: 'conduits' },
  { title: 'Scene 5 · Step Into Your Role', caption: 'Customize your hero and corporate role on the 3D pedestal before entering Portal 1.', cam: [-3.5, 2.8, 18, -1.1, 1.4, 12], mood: 'hub' }
];
let introIdx = 0, descentT = 0;

function toggleAudio() {
  sfx.enabled = !sfx.enabled;
  document.getElementById('btnTitleAudio').textContent = sfx.enabled ? '🔊 Sound: ON' : '🔇 Sound: OFF';
  document.getElementById('btnHudAudio').textContent = sfx.enabled ? '🔊' : '🔇';
  if (sfx.enabled) sfx.click();
}
document.getElementById('btnTitleAudio').onclick = toggleAudio;
document.getElementById('btnHudAudio').onclick = toggleAudio;
document.getElementById('btnToolkit').onclick = openToolkit;
document.getElementById('btnCodex').onclick = openCodex;
document.getElementById('btnHall').onclick = openHall;
document.getElementById('btnQuickHub').onclick = () => worldMgr.enterWorld('hub', S, Player, MaxPos, onWorldSwapped);

function startFromTitle() {
  sfx.chime(); sfx.setBiome('hub');
  document.getElementById('screenTitle').classList.add('hidden');
  if (S.introDone) {
    S.phase = 'descent'; descentT = 0;
    document.getElementById('descentHud').classList.remove('hidden');
    if (S.world !== 'hub') worldMgr.enterWorld(S.world, S, Player, MaxPos, onWorldSwapped);
  } else beginIntro();
}
document.getElementById('btnEnterCampus').onclick = startFromTitle;
document.getElementById('btnReplayIntro').onclick = () => { sfx.chime(); document.getElementById('screenTitle').classList.add('hidden'); beginIntro(); };
document.getElementById('btnResetSave').onclick = () => {
  if (confirm('Reset all saved 5 Pillars progress?')) { localStorage.removeItem(SAVE_KEY); location.reload(); }
};

function beginIntro() {
  S.phase = 'intro'; introIdx = 0;
  document.getElementById('screenIntro').classList.remove('hidden');
  renderIntro();
}
function renderIntro() {
  const sc = INTRO_SCENES[introIdx];
  document.getElementById('introSceneTag').textContent = `STORY SCENE ${introIdx + 1} OF 5`;
  document.getElementById('introTitle').textContent = sc.title;
  document.getElementById('introCaption').textContent = sc.caption;
  document.getElementById('btnIntroNext').textContent = introIdx === 4 ? 'Customize Hero & Role →' : 'Continue →';
  document.getElementById('introDots').innerHTML = INTRO_SCENES.map((_, i) =>
    `<span class="scene-dot ${i === introIdx ? 'active' : i < introIdx ? 'done' : ''}"></span>`
  ).join('');
  engine.scene.background.setHex(sc.mood === 'tense' ? 0x334155 : 0x4da8da);
  engine.scene.fog = new THREE.FogExp2(sc.mood === 'tense' ? 0x475569 : 0x7ec8e3, sc.mood === 'tense' ? 0.015 : 0.0055);
  hubWorld.setConduitsVisible(sc.mood === 'conduits');
  sfx.chime();
}
function skipIntro() {
  S.introDone = true;
  engine.scene.background.setHex(0x4da8da);
  engine.scene.fog = new THREE.FogExp2(0x7ec8e3, 0.0055);
  hubWorld.setConduitsVisible(false);
  document.getElementById('screenIntro').classList.add('hidden');
  openRoleScreen();
}
document.getElementById('btnSkipIntro').onclick = skipIntro;
document.getElementById('btnIntroNext').onclick = () => { if (introIdx < 4) { introIdx++; renderIntro(); } else skipIntro(); };

function openRoleScreen() {
  S.phase = 'role';
  document.getElementById('screenRole').classList.remove('hidden');
  document.getElementById('inputPlayerName').value = S.playerName;
  pedestalMesh.visible = true;
  renderRoleUI();
}
function renderRoleUI() {
  document.getElementById('styleRow').innerHTML = HERO_STYLES.map((st) =>
    `<button class="pick-card ${S.avatarStyle === st.id ? 'active' : ''}" data-st="${st.id}" style="text-align:center;"><div style="font-weight:700;font-size:12px;">${st.name}</div></button>`
  ).join('');
  document.querySelectorAll('#styleRow .pick-card').forEach((b) => {
    b.onclick = () => { sfx.click(); S.avatarStyle = b.dataset.st; applyHeroStyle(heroRig, pedestalMesh, S.avatarStyle); renderRoleUI(); };
  });

  document.getElementById('roleGrid').innerHTML = PRESET_ROLES.map((r) =>
    `<button class="pick-card ${!S.isCustomRole && S.roleKey === r.id ? 'active' : ''}" data-rk="${r.id}"><div style="font-weight:700;font-size:12.5px;">${r.title}</div><div style="font-size:10.5px;color:${r.color};font-weight:600;">${r.tag}</div></button>`
  ).join('');
  document.querySelectorAll('#roleGrid .pick-card').forEach((b) => {
    b.onclick = () => { sfx.click(); S.roleKey = b.dataset.rk; S.isCustomRole = false; document.getElementById('inputCustomRole').value = ''; renderRoleUI(); };
  });
  updateRolePreviewNote();
}
function updateRolePreviewNote() {
  const custom = document.getElementById('inputCustomRole').value.trim();
  const track = mapRoleTrack(custom, S.roleKey);
  const preset = PRESET_ROLES.find((r) => r.id === track) || PRESET_ROLES[0];
  document.getElementById('rolePreviewNote').textContent = custom ? `Custom "${custom}" → ${preset.title} track` : `Track: ${preset.title}`;
}
document.getElementById('inputCustomRole').addEventListener('input', updateRolePreviewNote);

function confirmRoleAndDescend() {
  sfx.fanfare();
  const custom = document.getElementById('inputCustomRole').value.trim();
  const track = mapRoleTrack(custom, S.roleKey);
  const preset = PRESET_ROLES.find((r) => r.id === track) || PRESET_ROLES[0];
  S.playerName = document.getElementById('inputPlayerName').value.trim() || 'Alex Mercer';
  S.roleKey = track; S.isCustomRole = !!custom; S.roleDisplay = custom || preset.title;
  if (!S.achievements.includes('transformation_explorer')) S.achievements.push('transformation_explorer');
  saveGame();

  document.getElementById('screenRole').classList.add('hidden');
  pedestalMesh.visible = false;
  S.phase = 'descent'; descentT = 0;
  document.getElementById('descentHud').classList.remove('hidden');
}
document.getElementById('btnConfirmRole').onclick = confirmRoleAndDescend;

function finishDescent() {
  if (S.phase !== 'descent') return;
  S.phase = 'play';
  sfx.setBiome('hub');
  document.getElementById('descentHud').classList.add('hidden');
  document.getElementById('hud').classList.remove('hidden');
  updateHud();
  maxSpeech.say(`Welcome ${S.playerName}! Follow the 1 → 5 Promenade ahead!`);
}
document.getElementById('btnSkipDescent').onclick = finishDescent;

// ---------- INPUTS, TRUE FORWARD-MOMENTUM JUMP & CAMERA ----------
const keysDown = new Set();
const touchDirs = { up: false, down: false, left: false, right: false };
let camYaw = 0, camPitch = 0.44, camDist = 14.5;
let nearbyInteractable = null;

function triggerJump() { Player.jumpBufT = 0.14; }
document.getElementById('btnTouchJump').onclick = triggerJump;

function triggerProximity() {
  if (nearbyInteractable) { sfx.click(); nearbyInteractable.action(); }
}
document.getElementById('hudActionBtn').onclick = triggerProximity;
document.getElementById('hudPulseBtn').onclick = () => { if (worldMgr.active.onPulse) worldMgr.active.onPulse(); };

let drag = false, moved = 0, lx = 0, ly = 0;
engine.domElement.addEventListener('pointerdown', (e) => { drag = true; moved = 0; lx = e.clientX; ly = e.clientY; });
window.addEventListener('pointermove', (e) => {
  if (!drag || S.phase !== 'play') return;
  const dx = e.clientX - lx, dy = e.clientY - ly;
  moved += Math.hypot(dx, dy);
  camYaw -= dx * 0.0065;
  camPitch = Math.max(0.18, Math.min(1.05, camPitch + dy * 0.0045));
  lx = e.clientX; ly = e.clientY;
});
window.addEventListener('pointerup', (e) => {
  if (!drag) return; drag = false;
  if (moved < 7 && S.phase === 'play' && !isModalOrDlgOpen() && !S.transitioning && engine.useWebGL) {
    const r = engine.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, engine.camera);
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -Player.y);
    const pt = new THREE.Vector3();
    if (ray.ray.intersectPlane(plane, pt)) {
      let best = null, bestD = 3.2;
      for (const it of worldMgr.active.interactables) {
        if (it.visibleFn && !it.visibleFn()) continue;
        const d = Math.hypot(it.x - pt.x, it.z - pt.z);
        if (d < bestD) { bestD = d; best = it; }
      }
      Player.target = { x: pt.x, z: pt.z, auto: best };
      clickRipple.position.set(pt.x, Player.y + 0.12, pt.z);
      clickRipple.visible = true;
    }
  }
});
engine.domElement.addEventListener('wheel', (e) => {
  if (S.phase === 'play') camDist = Math.max(6.5, Math.min(28, camDist + e.deltaY * 0.012));
}, { passive: true });

window.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') {
    if (e.key === 'Enter' && S.phase === 'role') confirmRoleAndDescend();
    return;
  }
  const k = e.key.toLowerCase();
  keysDown.add(k);
  if (S.phase === 'title' && (k === 'enter' || k === ' ')) { e.preventDefault(); startFromTitle(); return; }
  if (k === 'escape') { closeDialogue(); closeModal(); return; }
  if (S.phase === 'play' && !isModalOrDlgOpen() && !S.transitioning) {
    if (k === ' ') { e.preventDefault(); triggerJump(); }
    if (k === 'e') { e.preventDefault(); triggerProximity(); }
    if (k === 'f' && worldMgr.active.onPulse) { e.preventDefault(); worldMgr.active.onPulse(); }
    if ((k === '1' || k === '2') && worldMgr.active.onRouteKey) { worldMgr.active.onRouteKey(k); }
  }
});
window.addEventListener('keyup', (e) => keysDown.delete(e.key.toLowerCase()));
document.querySelectorAll('.dpad-btn[data-dir]').forEach((b) => {
  const d = b.dataset.dir;
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); touchDirs[d] = true; });
  b.addEventListener('pointerup', () => (touchDirs[d] = false));
  b.addEventListener('pointerleave', () => (touchDirs[d] = false));
});
window.addEventListener('resize', engine.resize);

// ---------- MAIN PHYSICS & GAME LOOP ----------
function updateMovementAndPhysics(dt) {
  if (S.phase !== 'play' || isModalOrDlgOpen() || S.transitioning) return;

  let mx = 0, mz = 0;
  if (keysDown.has('w') || keysDown.has('arrowup') || touchDirs.up) mz -= 1;
  if (keysDown.has('s') || keysDown.has('arrowdown') || touchDirs.down) mz += 1;
  if (keysDown.has('a') || keysDown.has('arrowleft') || touchDirs.left) mx -= 1;
  if (keysDown.has('d') || keysDown.has('arrowright') || touchDirs.right) mx += 1;

  const boosted = Date.now() < S.toolkit.thrustersUntil;
  const speed = boosted ? 14.8 : 10.6;
  const control = Player.grounded ? 1.0 : 0.90;

  let targetVx = 0, targetVz = 0;
  if (mx !== 0 || mz !== 0) {
    Player.target = null; clickRipple.visible = false;
    const len = Math.hypot(mx, mz);
    const nx = mx / len, nz = mz / len;
    const cosY = Math.cos(camYaw), sinY = Math.sin(camYaw);
    targetVx = (nx * cosY + nz * sinY) * speed;
    targetVz = (-nx * sinY + nz * cosY) * speed;
  } else if (Player.target && Player.grounded) {
    const dx = Player.target.x - Player.x, dz = Player.target.z - Player.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.75) {
      const auto = Player.target.auto;
      Player.target = null; clickRipple.visible = false;
      if (auto && Math.hypot(auto.x - Player.x, auto.z - Player.z) <= auto.radius + 1.2) auto.action();
    } else {
      targetVx = (dx / dist) * speed; targetVz = (dz / dist) * speed;
    }
  }

  // Smooth horizontal velocity (preserves takeoff momentum while airborne!)
  if (Player.grounded) {
    Player.vx = targetVx;
    Player.vz = targetVz;
  } else if (mx !== 0 || mz !== 0) {
    Player.vx += (targetVx - Player.vx) * Math.min(1, dt * 8 * control);
    Player.vz += (targetVz - Player.vz) * Math.min(1, dt * 8 * control);
  }

  let moving = false;
  if (Math.abs(Player.vx) > 0.05 || Math.abs(Player.vz) > 0.05) {
    const nx = Player.x + Player.vx * dt, nz = Player.z + Player.vz * dt;
    const full = worldMgr.isValidPos(nx, nz, Player.y, Player.grounded, S);
    if (full.ok) {
      Player.x = nx; Player.z = nz; moving = true;
    } else {
      const sx = worldMgr.isValidPos(nx, Player.z, Player.y, Player.grounded, S);
      const sz = worldMgr.isValidPos(Player.x, nz, Player.y, Player.grounded, S);
      if (sx.ok) { Player.x = nx; moving = true; }
      else if (sz.ok) { Player.z = nz; moving = true; }
    }
    Player.rotY = Math.atan2(Player.vx, Player.vz);
  }
  Player.walkPhase = (moving && Player.grounded) ? Player.walkPhase + dt * 11 : 0;

  // Coyote time + Jump input buffer + True Forward-Momentum Jump
  if (Player.grounded) Player.coyoteT = 0.14;
  else Player.coyoteT = Math.max(0, Player.coyoteT - dt);
  if (Player.jumpBufT > 0) Player.jumpBufT = Math.max(0, Player.jumpBufT - dt);

  if (Player.jumpBufT > 0 && Player.coyoteT > 0) {
    Player.vy = boosted ? 13.8 : 12.5;
    Player.grounded = false;
    Player.coyoteT = 0;
    Player.jumpBufT = 0;
    sfx.jump();
  }

  // Gravity & Platform Landing Detection
  Player.vy += -28 * dt;
  Player.y += Player.vy * dt;

  const floorY = worldMgr.sampleGroundY(worldMgr.active, Player.x, Player.z);
  const solidFloorWorld = worldMgr.activeId !== 'p3';
  if (floorY !== null && Player.vy <= 0 && ((Player.y <= floorY + 0.6 && Player.y >= floorY - 2.4) || (solidFloorWorld && Player.y < floorY))) {
    if (!Player.grounded && Player.vy < -5) {
      ambient.spawnBurst(worldMgr.active.group, Player.x, floorY + 0.1, Player.z, 0xe2e8f0, 6);
      sfx.land();
    }
    Player.y = floorY;
    Player.vy = 0;
    Player.grounded = true;
  } else if (floorY === null || Player.y > floorY + 0.15) {
    Player.grounded = false;
  }

  // Universal safety net if ever falling below world floor
  if (solidFloorWorld && Player.y < -5) {
    const sp = worldMgr.active.spawn;
    Player.x = sp.x; Player.y = sp.y; Player.z = sp.z;
    Player.vx = 0; Player.vy = 0; Player.vz = 0; Player.grounded = true;
  }

  // Proximity Prompt
  let best = null, bestD = Infinity;
  for (const it of worldMgr.active.interactables) {
    if (it.visibleFn && !it.visibleFn()) continue;
    const d = Math.hypot(it.x - Player.x, it.z - Player.z);
    if (d <= it.radius && d < bestD) { bestD = d; best = it; }
  }
  nearbyInteractable = best;
  const actBtn = document.getElementById('hudActionBtn');
  if (best) {
    actBtn.textContent = `[E] ${typeof best.label === 'function' ? best.label() : best.label} →`;
    actBtn.classList.remove('hidden');
  } else actBtn.classList.add('hidden');
}

function drawRadar() {
  const rc = document.getElementById('radarCanvas');
  if (!rc) return;
  const c = rc.getContext('2d'), w = rc.width, h = rc.height, mid = w / 2;
  c.clearRect(0, 0, w, h);
  c.fillStyle = 'rgba(8, 15, 36, 0.92)'; c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(56,189,248,0.22)'; c.lineWidth = 1;
  c.beginPath(); c.moveTo(mid, 0); c.lineTo(mid, h); c.moveTo(0, mid); c.lineTo(w, mid); c.stroke();

  const scale = worldMgr.activeId === 'hub' ? 1.0 : 1.5;
  worldMgr.active.interactables.forEach((it) => {
    if (it.visibleFn && !it.visibleFn()) return;
    c.fillStyle = it.id.includes('portal') ? '#f59e0b' : '#38bdf8';
    c.beginPath(); c.arc(mid + (it.x - Player.x) * scale, mid + (it.z - Player.z) * scale, 3.2, 0, Math.PI * 2); c.fill();
  });
  c.fillStyle = '#ffffff';
  c.beginPath(); c.arc(mid, mid, 4, 0, Math.PI * 2); c.fill();
}

let prevTime = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - prevTime) / 1000);
  prevTime = now;
  const elapsed = now / 1000;

  updateMovementAndPhysics(dt);
  ambient.update(dt, elapsed);
  if (worldMgr.active.update) worldMgr.active.update(dt, elapsed);

  // Floating MAX Pet
  const tx = Player.x + Math.cos(Player.rotY) * 1.55;
  const tz = Player.z - Math.sin(Player.rotY) * 1.55;
  MaxPos.x += (tx - MaxPos.x) * Math.min(1, dt * 4.8);
  MaxPos.z += (tz - MaxPos.z) * Math.min(1, dt * 4.8);
  MaxPos.y = Player.y + 1.55 + Math.sin(elapsed * 3.0) * 0.16;

  maxPet.position.set(MaxPos.x, MaxPos.y, MaxPos.z);
  maxPet.rotation.y += dt * 1.4;
  maxPet.userData.eyes.forEach((e) => (e.scale.y = Math.sin(elapsed * 2.5) > 0.96 ? 0.1 : 1));

  holoAuraRing.visible = !!S.toolkit.holoAura;
  if (holoAuraRing.visible) holoAuraRing.rotation.z += dt * 2.2;

  const showGuide = Date.now() < S.toolkit.guideUntil && S.phase === 'play';
  if (showGuide) {
    const targetIt = worldMgr.active.interactables.find((it) => (!it.visibleFn || it.visibleFn()) && !it.id.includes('hub_hub'));
    guideDots.forEach((d, idx) => {
      if (!targetIt) { d.visible = false; return; }
      d.visible = true;
      const t = ((idx + 1) / 7) + ((elapsed * 0.35) % (1 / 7));
      d.position.set(
        Player.x + (targetIt.x - Player.x) * t,
        Player.y + 0.9 + Math.sin(elapsed * 4 + idx) * 0.2,
        Player.z + (targetIt.z - Player.z) * t
      );
    });
  } else guideDots.forEach((d) => (d.visible = false));

  animateHeroRig(heroRig, Player, dt, elapsed);

  if (engine.useWebGL) {
    // Dynamic slight FOV kick on speed/bounce
    if (Player.boostFovT > 0) Player.boostFovT -= dt;
    const targetFov = (Date.now() < S.toolkit.thrustersUntil || Player.boostFovT > 0) ? 58 : 52;
    if (Math.abs(engine.camera.fov - targetFov) > 0.1) {
      engine.camera.fov += (targetFov - engine.camera.fov) * 0.12;
      engine.camera.updateProjectionMatrix();
    }

    if (S.phase === 'title') {
      const a = elapsed * 0.16;
      engine.camera.position.set(Math.cos(a) * 42, 18, Math.sin(a) * 42);
      engine.camera.lookAt(0, 3, -12);
    } else if (S.phase === 'intro') {
      const c = INTRO_SCENES[introIdx].cam;
      engine.camera.position.lerp(new THREE.Vector3(c[0], c[1], c[2]), 0.055);
      engine.camera.lookAt(c[3], c[4], c[5]);
    } else if (S.phase === 'role') {
      engine.camera.position.lerp(new THREE.Vector3(-3.6, 2.7, 18.0), 0.08);
      engine.camera.lookAt(-1.1, 1.35, 12);
    } else if (S.phase === 'descent') {
      descentT = Math.min(1, descentT + dt * 0.56);
      const ease = 1 - Math.pow(1 - descentT, 3);
      engine.camera.position.set(
        Player.x * ease,
        48 + (Player.y + 6.5 - 48) * ease,
        64 + (Player.z + camDist - 64) * ease
      );
      engine.camera.lookAt(Player.x, Player.y + 1.4, Player.z);
      if (descentT >= 1) finishDescent();
    } else {
      const cx = Player.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist;
      const cy = Player.y + Math.sin(camPitch) * camDist + 1.6;
      const cz = Player.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist;
      engine.camera.position.lerp(new THREE.Vector3(cx, cy, cz), 0.16);
      engine.camera.lookAt(Player.x, Player.y + 1.4, Player.z);
    }
    engine.renderer.render(engine.scene, engine.camera);
  } else {
    renderSoftwareFallback(engine.swCanvas, worldMgr.active, Player, camYaw, camPitch, camDist, elapsed);
  }

  if (S.phase === 'play') {
    drawRadar();
    maxSpeech.update(MaxPos, engine.camera, engine.useWebGL);
  }
}

requestAnimationFrame(animate);
