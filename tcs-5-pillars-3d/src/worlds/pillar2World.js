import * as THREE from 'three';
import { PILLAR_META } from '../data/courseContent.js';
import { getBranchingSituations } from '../data/roleMatrix.js';
import { buildPortalArch, createTextSprite } from '../engine/worldManager.js';
import { openMediaLoungeModal } from '../media/mediaLounge.js';

export function buildPillar2World({ worldMgr, ambient, state, player, maxPos, ctx }) {
  const meta = PILLAR_META[2];
  const w = {
    id: 'p2',
    title: 'Portal 2: Golden-Hour Service Mountain',
    sub: 'Pillar 2 · Human + AI Flow Router',
    skyHex: 0xf59e0b,
    fogHex: 0xfdba74,
    spawn: { x: 0, y: 0, z: 15, rotY: Math.PI },
    group: new THREE.Group(),
    bounds: { minX: -19, maxX: 19, minZ: -19, maxZ: 21 },
    walkZones: [{ minX: -20, maxX: 20, minZ: -20, maxZ: 22, yFn: () => 0 }],
    colliders: [],
    interactables: [],
    playerRef: player,
    maxRef: maxPos,
    onEnterCallback: ctx.onWorldSwapped,
    update: null
  };

  const terrace = new THREE.Mesh(new THREE.BoxGeometry(40, 0.6, 44), new THREE.MeshLambertMaterial({ color: 0x475569 }));
  terrace.position.y = -0.3; terrace.receiveShadow = true; w.group.add(terrace);
  const track = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.1, 22), new THREE.MeshLambertMaterial({ color: 0x7c4a3a }));
  track.position.set(0, 0.05, -2); w.group.add(track);
  ambient.addClouds(w.group, 7, -4);

  buildPortalArch(w, {
    x: 0, z: 18.5, rotY: 0, colorHex: 0x06e6ff,
    label: 'Return to TCS Grand Concourse', targetWorld: 'hub',
    worldMgr, stateRef: state
  });

  // Phase 1 Learning Pavilion
  const pav = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 1.3, 12), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.55 }));
  pav.position.set(-8.5, 0.65, 11); w.group.add(pav); w.colliders.push({ x: -8.5, z: 11, r: 1.6 });
  const pavLbl = createTextSprite('🎬 PHASE 1: MEDIA LOUNGE'); pavLbl.position.set(-8.5, 2.6, 11); w.group.add(pavLbl);

  w.interactables.push({
    id: 'p2_lounge', x: -8.5, y: 1, z: 11, radius: 3.6,
    label: () => state.p2.learned ? 'Revisit Pillar 2 Media Lounge' : 'Phase 1: Open Media Lounge (Highway + Timeline)',
    action: () => {
      openMediaLoungeModal(meta, state.roleDisplay, ctx.openModal, ctx.closeModal, () => {
        if (!state.p2.learned) {
          state.p2.learned = true;
          ctx.awardBonusXp(20, 'Learned: 5-Level Human + AI Autonomy');
          ctx.showHowToPlay(2);
        }
        ctx.saveAndRefresh();
      });
    }
  });

  // Clearly Labeled Gates: BLUE HUMAN GATE (Left) & PURPLE AI AGENT GATE (Right)
  const gateH = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.28, 10, 24, Math.PI), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.75 }));
  gateH.position.set(-6.5, 0.2, -13); w.group.add(gateH);
  const lblH = createTextSprite('🧑 HUMAN GATE (BLUE)', 'rgba(2,132,199,0.92)', '#fff', '#7dd3fc', 4.4);
  lblH.position.set(-6.5, 3.8, -13); w.group.add(lblH);

  const gateA = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.28, 10, 24, Math.PI), new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x7e22ce, emissiveIntensity: 0.75 }));
  gateA.position.set(6.5, 0.2, -13); w.group.add(gateA);
  const lblA = createTextSprite('🤖 AI AGENT GATE (PURPLE)', 'rgba(126,34,206,0.92)', '#fff', '#e9d5ff', 4.6);
  lblA.position.set(6.5, 3.8, -13); w.group.add(lblA);

  // Towering 5-Level Autonomy Pillar (L1 -> L5) behind the gates
  const tierColors = [0x0ea5e9, 0x38bdf8, 0x818cf8, 0xa855f7, 0xf59e0b];
  const autonomyTiers = tierColors.map((col, idx) => {
    const tier = new THREE.Mesh(
      new THREE.CylinderGeometry(1.5 - idx * 0.14, 1.6 - idx * 0.14, 1.3, 12),
      new THREE.MeshStandardMaterial({ color: 0x334155, emissive: col, emissiveIntensity: 0.08 })
    );
    tier.position.set(0, 0.7 + idx * 1.4, -17);
    w.group.add(tier);
    return tier;
  });

  // Giant Glowing 3D Directional Switch Arrow hovering over Y-junction!
  let routeTarget = 'human';
  const arrowGroup = new THREE.Group();
  const arrowShaft = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 3.6), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0ea5e9, emissiveIntensity: 0.9 }));
  arrowGroup.add(arrowShaft);
  const arrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.4, 8), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0ea5e9, emissiveIntensity: 0.9 }));
  arrowHead.rotation.x = -Math.PI / 2; arrowHead.position.z = -2.3;
  arrowGroup.add(arrowHead);
  arrowGroup.position.set(0, 1.6, -5.5);
  arrowGroup.rotation.y = 0.55;
  w.group.add(arrowGroup);

  // Two Big Labeled Floor Switch Pads
  const padH = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.2, 0.25, 20), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.9 }));
  padH.position.set(-6, 0.14, 2); w.group.add(padH);
  const padHLbl = createTextSprite('[1] BLUE PAD · HUMAN', 'rgba(2,132,199,0.9)', '#fff', '#7dd3fc', 3.6);
  padHLbl.position.set(-6, 1.5, 2); w.group.add(padHLbl);

  const padA = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.2, 0.25, 20), new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x7e22ce, emissiveIntensity: 0.35 }));
  padA.position.set(6, 0.14, 2); w.group.add(padA);
  const padALbl = createTextSprite('[2] PURPLE PAD · AI', 'rgba(126,34,206,0.9)', '#fff', '#e9d5ff', 3.6);
  padALbl.position.set(6, 1.5, 2); w.group.add(padALbl);

  function setRoute(dir) {
    if (routeTarget === dir) return;
    routeTarget = dir;
    ctx.sfx.click();
    padH.material.emissiveIntensity = dir === 'human' ? 0.95 : 0.25;
    padA.material.emissiveIntensity = dir === 'ai' ? 0.95 : 0.25;
    const col = dir === 'human' ? 0x0ea5e9 : 0xa855f7;
    arrowShaft.material.color.setHex(col); arrowShaft.material.emissive.setHex(col);
    arrowHead.material.color.setHex(col); arrowHead.material.emissive.setHex(col);
    arrowGroup.rotation.y = dir === 'human' ? 0.55 : -0.55;
  }

  w.interactables.push({ id: 'p2_sw_h', x: -6, y: 0.4, z: 2, radius: 2.6, label: 'Switch Arrow → 🧑 BLUE HUMAN GATE [1]', action: () => setRoute('human') });
  w.interactables.push({ id: 'p2_sw_a', x: 6, y: 0.4, z: 2, radius: 2.6, label: 'Switch Arrow → 🤖 PURPLE AI GATE [2]', action: () => setRoute('ai') });
  w.onRouteKey = (k) => setRoute(k === '1' ? 'human' : 'ai');

  const guardGroup = new THREE.Group();
  [-2.4, 2.4].forEach((gx) => {
    const gr = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.65, 18), new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.65 }));
    gr.position.set(gx, 0.35, -3); guardGroup.add(gr);
  });
  guardGroup.visible = false; w.group.add(guardGroup);

  // Rolling Work Orbs with bold floating CanvasTexture labels!
  const orbTasks = [
    { kind: 'human', text: '🧑 Client Empathy', guide: 'BLUE Orb! Step on BLUE Pad [1] → Human Gate!' },
    { kind: 'ai', text: '🤖 Auto-Triage', guide: 'PURPLE Orb! Step on PURPLE Pad [2] → AI Gate!' },
    { kind: 'human', text: '🧑 Ethics Review', guide: 'Blue Ethics Orb → Human Gate!' },
    { kind: 'ai', text: '🤖 Code Drafting', guide: 'Purple Code Orb → AI Gate!' },
    { kind: 'human', text: '🧑 Final Sign-Off', guide: 'Blue Sign-Off Orb → Human Gate!' },
    { kind: 'ai', text: '🤖 Log Diagnostics', guide: 'Purple Diagnostics → AI Gate!' },
    { kind: 'ai', text: '🤖 Ticket Deflection', guide: 'Purple Deflection → AI Gate!' },
    { kind: 'human', text: '🧑 Strategy Goal', guide: 'Even at L4, humans set goals! Blue → Human Gate!' },
    { kind: 'ai', text: '🤖 Self-Healing Flow', guide: 'Purple Autonomous Flow → AI Gate!' },
    { kind: 'ai', text: '🤖 Value Chain Ops', guide: 'Final L5 Agentic Orb → AI Gate!' }
  ];

  const activeOrb = { mesh: null, label: null, kind: 'human', z: 8, active: false };
  activeOrb.mesh = new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 16), new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.75 }));
  activeOrb.mesh.visible = false; w.group.add(activeOrb.mesh);

  function spawnNextOrb() {
    if (state.p2.routed >= 10) return;
    const spec = orbTasks[state.p2.routed];
    activeOrb.kind = spec.kind;
    activeOrb.z = 8.5;
    activeOrb.active = true;
    activeOrb.mesh.visible = true;
    const col = spec.kind === 'human' ? 0x0ea5e9 : 0xa855f7;
    activeOrb.mesh.material.color.setHex(col);
    activeOrb.mesh.material.emissive.setHex(col);

    if (activeOrb.label) activeOrb.mesh.remove(activeOrb.label);
    activeOrb.label = createTextSprite(
      spec.text,
      spec.kind === 'human' ? 'rgba(2,132,199,0.94)' : 'rgba(126,34,206,0.94)',
      '#ffffff',
      spec.kind === 'human' ? '#7dd3fc' : '#e9d5ff',
      3.4
    );
    activeOrb.label.position.set(0, 1.45, 0);
    activeOrb.mesh.add(activeOrb.label);

    if (state.p2.routed < 2) ctx.maxSay(spec.guide, 5000);
  }

  function triggerSit1() {
    const sit = getBranchingSituations(2, state.roleKey, state.roleDisplay);
    ctx.openBranchChoice(sit.s1, (branch) => {
      state.p2.sit1Branch = branch;
      if (branch === 'A') { state.p2.guardrails = true; guardGroup.visible = true; ctx.maxSay('Emerald N+1 guardrails installed!'); }
      else { state.p2.turbo = true; ctx.maxSay('Turbo L5 wave engaged—route fast!'); }
      spawnNextOrb();
      ctx.saveAndRefresh();
    });
  }

  function triggerSit2() {
    const sit = getBranchingSituations(2, state.roleKey, state.roleDisplay);
    const s2 = state.p2.sit1Branch === 'B' ? sit.s2B : sit.s2A;
    ctx.openBranchChoice(s2, () => { state.p2.sit2Done = true; ctx.completePillar(2, 148); });
  }

  const levelNames = ['L1 Tool', 'L2 Assistant', 'L3 Supervised Agent', 'L4 Autonomous Workforce', 'L5 Agentic Enterprise'];
  w.update = (dt) => {
    const lvlDone = Math.floor(state.p2.routed / 2);
    autonomyTiers.forEach((t, i) => {
      t.material.color.setHex(i < lvlDone ? tierColors[i] : 0x334155);
      t.material.emissiveIntensity = i < lvlDone ? 0.85 : 0.08;
    });

    if (!state.p2.learned || !state.p2.started || state.p2.routed >= 10) return;
    if (!activeOrb.active && !ctx.isModalOrDlgOpen()) spawnNextOrb();

    if (Math.hypot(player.x + 6, player.z - 2) < 2.2) setRoute('human');
    if (Math.hypot(player.x - 6, player.z - 2) < 2.2) setRoute('ai');

    if (activeOrb.active) {
      const spd = state.p2.turbo ? 5.2 : 3.2; // Gentle slow track so anyone can read & switch
      activeOrb.z -= dt * spd;
      let ox = 0;
      if (activeOrb.z < -4.5) {
        const t = Math.min(1, (-4.5 - activeOrb.z) / 8.5);
        ox = (routeTarget === 'human' ? -6.5 : 6.5) * t;
      }
      activeOrb.mesh.position.set(ox, 0.75, activeOrb.z);

      if (activeOrb.z <= -13) {
        activeOrb.active = false;
        activeOrb.mesh.visible = false;
        const matched = routeTarget === activeOrb.kind;
        state.p2.routed++;
        const lvlIdx = Math.min(4, Math.floor((state.p2.routed - 1) / 2));
        if (matched) {
          ctx.sfx.pickup();
          ambient.spawnBurst(w.group, ox, 1.3, -13, 0x10b981, 14);
          ctx.showMilestone(`${levelNames[lvlIdx]} · Routed (${state.p2.routed}/10)`);
        } else {
          ctx.sfx.chime();
          ctx.maxSay(activeOrb.kind === 'human' ? 'Blue orbs go to the BLUE Human Gate [1]!' : 'Purple orbs go to the PURPLE AI Gate [2]!');
        }
        if (state.p2.routed === 6 && !state.p2.sit1Branch) triggerSit1();
        else if (state.p2.routed >= 10 && !state.p2.sit2Done) triggerSit2();
        else spawnNextOrb();
        ctx.saveAndRefresh();
      }
    }
  };

  worldMgr.register(w);
  return w;
}
