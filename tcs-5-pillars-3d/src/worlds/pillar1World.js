import * as THREE from 'three';
import { PILLAR_META } from '../data/courseContent.js';
import { getBranchingSituations } from '../data/roleMatrix.js';
import { buildPortalArch, createTextSprite } from '../engine/worldManager.js';
import { openMediaLoungeModal } from '../media/mediaLounge.js';

export function buildPillar1World({ worldMgr, ambient, state, player, maxPos, ctx }) {
  const meta = PILLAR_META[1];
  const w = {
    id: 'p1',
    title: 'Portal 1: Cyan Tech Foundry',
    sub: 'Pillar 1 · tcs^AI Internal Transformation',
    skyHex: 0x0f2942,
    fogHex: 0x163b5c,
    spawn: { x: 0, y: 0, z: 16, rotY: Math.PI },
    group: new THREE.Group(),
    bounds: { minX: -21, maxX: 21, minZ: -23, maxZ: 23 },
    walkZones: [
      { minX: -22, maxX: 22, minZ: -24, maxZ: 24, yFn: () => 0 },
      { minX: -18, maxX: -8, minZ: -10, maxZ: 2, yFn: () => 1.1 },
      { minX: 8, maxX: 18, minZ: -10, maxZ: 2, yFn: () => 1.1 },
      // Smooth walkable ramps up to the side decks (front z=2..5, back z=-13..-10)
      { minX: -16, maxX: -10, minZ: 2, maxZ: 5, yFn: (_x, z) => 1.1 * (1 - (z - 2) / 3) },
      { minX: 10, maxX: 16, minZ: 2, maxZ: 5, yFn: (_x, z) => 1.1 * (1 - (z - 2) / 3) },
      { minX: -16, maxX: -10, minZ: -13, maxZ: -10, yFn: (_x, z) => 1.1 * ((z + 13) / 3) },
      { minX: 10, maxX: 16, minZ: -13, maxZ: -10, yFn: (_x, z) => 1.1 * ((z + 13) / 3) }
    ],
    colliders: [],
    interactables: [],
    playerRef: player,
    maxRef: maxPos,
    onEnterCallback: ctx.onWorldSwapped,
    update: null
  };

  // Expanded Slate-Teal Floor + Elevated Side Decks + Circuit Rivers
  const floor = new THREE.Mesh(new THREE.BoxGeometry(46, 0.3, 50), new THREE.MeshLambertMaterial({ color: 0x1e3a5f }));
  floor.position.y = -0.15; floor.receiveShadow = true; w.group.add(floor);

  const walkway = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.06, 42), new THREE.MeshLambertMaterial({ color: 0x2c5282 }));
  walkway.position.y = 0.03; w.group.add(walkway);

  [-3.6, 3.6].forEach((rx) => {
    const river = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.08, 40), new THREE.MeshStandardMaterial({ color: 0x06e6ff, emissive: 0x06e6ff, emissiveIntensity: 0.85 }));
    river.position.set(rx, 0.04, 0); w.group.add(river);
  });

  [[-13, 1.1, -4], [13, 1.1, -4]].forEach(([dx, dy, dz]) => {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(10, dy, 12), new THREE.MeshLambertMaterial({ color: 0x24476e }));
    deck.position.set(dx, dy / 2, dz); deck.receiveShadow = true; w.group.add(deck);
    // Visible front & back ramps matching walkZones
    const rampF = new THREE.Mesh(new THREE.BoxGeometry(6, 0.2, 3.2), new THREE.MeshLambertMaterial({ color: 0x2c5282 }));
    rampF.position.set(dx, dy / 2, 3.5); rampF.rotation.x = 0.35; w.group.add(rampF);
    const rampB = new THREE.Mesh(new THREE.BoxGeometry(6, 0.2, 3.2), new THREE.MeshLambertMaterial({ color: 0x2c5282 }));
    rampB.position.set(dx, dy / 2, -11.5); rampB.rotation.x = -0.35; w.group.add(rampB);
  });

  // Floating Server Towers around perimeter
  [[-19, -18], [19, -18], [-19, 14], [19, 14]].forEach(([sx, sz]) => {
    const srv = new THREE.Mesh(new THREE.BoxGeometry(2.4, 8, 2.4), new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x0284c7, emissiveIntensity: 0.35 }));
    srv.position.set(sx, 4, sz); w.group.add(srv); w.colliders.push({ x: sx, z: sz, r: 1.6 });
  });

  ambient.addSparkleCluster(w.group, 28, 0x06e6ff, [0, 2.2, -2], 18);

  buildPortalArch(w, {
    x: 0, z: 20.5, rotY: 0, colorHex: 0xf59e0b,
    label: 'Return to TCS Grand Concourse', targetWorld: 'hub',
    worldMgr, stateRef: state
  });

  // Phase 1 Learning Pavilion
  const pav = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 1.3, 12), new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x06e6ff, emissiveIntensity: 0.55 }));
  pav.position.set(0, 0.65, 9); w.group.add(pav); w.colliders.push({ x: 0, z: 9, r: 1.6 });
  const pavLbl = createTextSprite('🎬 PHASE 1: MEDIA LOUNGE'); pavLbl.position.set(0, 2.6, 9); w.group.add(pavLbl);

  w.interactables.push({
    id: 'p1_lounge', x: 0, y: 1, z: 9, radius: 3.6,
    label: () => state.p1.learned ? 'Revisit Pillar 1 Media Lounge' : 'Phase 1: Open Media Lounge (Video + Flip Cards)',
    action: () => {
      openMediaLoungeModal(meta, state.roleDisplay, ctx.openModal, ctx.closeModal, () => {
        if (!state.p1.learned) {
          state.p1.learned = true;
          ctx.awardBonusXp(20, 'Learned: Customer Zero & AI Foundry');
          ctx.showHowToPlay(1);
        }
        ctx.saveAndRefresh();
      });
    }
  });

  // 8 Ticket Stacks & Shadow-AI Glitches across decks
  const insights = [
    'Customer Zero: TCS transforms internally first!',
    'TCS AI Foundry: Cloud-native tools & mentors for every role.',
    'AI Fluency: Every TCSer shifts from AI-aware to AI practitioner.',
    'Ultimatix MAX Bot accelerates daily workflows.',
    'tcs^AI site in Ultimatix unites every associate.',
    'AI Fridays make experimentation an everyday habit.',
    'Hackathons turn cross-role ideas into rapid solutions.',
    'Ticketless Enterprise: Eliminate friction proactively!'
  ];
  const stackPositions = [
    [-13, 1.1, 0], [13, 1.1, 0], [-13, 1.1, -8], [13, 1.1, -8],
    [-8, 0, -14], [8, 0, -14], [-8, 0, 5], [8, 0, 5]
  ];
  const stacks = stackPositions.map(([sx, sy, sz], i) => {
    const isGlitch = i % 2 === 1;
    const grp = new THREE.Group();
    const box = new THREE.Mesh(
      isGlitch ? new THREE.IcosahedronGeometry(0.68, 0) : new THREE.BoxGeometry(1.15, 1.4, 1.15),
      new THREE.MeshStandardMaterial({ color: isGlitch ? 0xf43f5e : 0xf59e0b, emissive: isGlitch ? 0xe11d48 : 0xd97706, emissiveIntensity: 0.6 })
    );
    box.position.y = 0.8; grp.add(box);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 5.2, 8), new THREE.MeshBasicMaterial({ color: isGlitch ? 0xf43f5e : 0xfbbf24, transparent: true, opacity: 0.45 }));
    beam.position.y = 3.2; grp.add(beam);
    const lbl = createTextSprite(isGlitch ? '👾 SHADOW GLITCH' : '📦 MANUAL TICKETS', 'rgba(15,23,42,0.88)', '#fff', isGlitch ? '#f43f5e' : '#f59e0b', 3.2);
    lbl.position.y = 2.4; grp.add(lbl);
    grp.position.set(sx, sy, sz); w.group.add(grp);
    return { id: i, x: sx, y: sy, z: sz, grp, insight: insights[i], zapped: false };
  });

  const drones = Array.from({ length: 3 }, () => {
    const d = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 1), new THREE.MeshStandardMaterial({ color: 0x06e6ff, emissive: 0x06e6ff, emissiveIntensity: 0.9 }));
    d.visible = false; w.group.add(d); return d;
  });
  const megaGlitch = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.4, 0),
    new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xe11d48, emissiveIntensity: 1.0, wireframe: true })
  );
  megaGlitch.position.set(0, 1.8, -5); megaGlitch.visible = false; w.group.add(megaGlitch);

  const pulseRing = new THREE.Mesh(
    new THREE.RingGeometry(0.4, 0.78, 32),
    new THREE.MeshBasicMaterial({ color: 0x06e6ff, side: THREE.DoubleSide, transparent: true, opacity: 0 })
  );
  pulseRing.rotation.x = -Math.PI / 2; w.group.add(pulseRing);
  let pulseTimer = 0;

  // North Innovation Core (0, 0, -19)
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(1.3, 0), new THREE.MeshStandardMaterial({ color: 0x06e6ff, emissive: 0x0284c7, emissiveIntensity: 0.85 }));
  core.position.set(0, 2.2, -19); w.group.add(core); w.colliders.push({ x: 0, z: -19, r: 1.5 });
  const coreLbl = createTextSprite('💎 FOUNDRY INNOVATION CORE'); coreLbl.position.set(0, 4.2, -19); w.group.add(coreLbl);

  w.interactables.push({
    id: 'p1_core', x: 0, y: 1.6, z: -19, radius: 3.8,
    label: () => state.completedPillars[1] ? 'Foundry Core Mastered ✓' : 'Power Up Innovation Core',
    action: () => {
      if (state.p1.cleared < 8) {
        ctx.toast(`Zap all 8 Ticket & Glitch stacks first (${state.p1.cleared}/8)! Press [F] near any stack.`, '#f59e0b');
        return;
      }
      if (!state.p1.sit2Done) triggerSit2();
      else ctx.completePillar(1, 95);
    }
  });

  function triggerSit1() {
    const sit = getBranchingSituations(1, state.roleKey, state.roleDisplay);
    ctx.openBranchChoice(sit.s1, (branch) => {
      state.p1.sit1Branch = branch;
      if (branch === 'A') { state.p1.drones = true; ctx.maxSay('Helper Drones deployed! Zap the remaining 4 stacks!'); }
      else { state.p1.megaGlitch = true; ctx.maxSay('Mega Shadow-AI Glitch spawned at center—pulse it with [F]!'); }
      ctx.saveAndRefresh();
    });
  }

  function triggerSit2() {
    const sit = getBranchingSituations(1, state.roleKey, state.roleDisplay);
    const s2 = state.p1.sit1Branch === 'B' ? sit.s2B : sit.s2A;
    ctx.openBranchChoice(s2, () => { state.p1.sit2Done = true; ctx.completePillar(1, 96); });
  }

  w.onPulse = () => {
    if (!state.p1.learned) { ctx.toast('Open the Media Lounge first to unlock MAX AI Pulse!', '#f59e0b'); return; }
    ctx.sfx.pulse(); pulseTimer = 0.45;
    pulseRing.position.set(player.x, player.y + 0.14, player.z);

    if (state.p1.megaGlitch && !state.p1.megaCleared && Math.hypot(player.x, player.z + 5) < 5.5) {
      state.p1.megaCleared = true; megaGlitch.visible = false;
      ambient.spawnBurst(w.group, 0, 1.8, -5, 0x10b981, 18);
      ctx.toast('✓ MEGA GLITCH REMEDIATED via AI Foundry!', '#10b981');
      ctx.saveAndRefresh();
    }

    let hit = false;
    stacks.forEach((st) => {
      if (st.zapped) return;
      if (Math.hypot(player.x - st.x, player.z - st.z) < 4.8) {
        st.zapped = true; st.grp.visible = false; hit = true;
        state.p1.cleared++;
        ambient.spawnBurst(w.group, st.x, st.y + 1.0, st.z, 0x10b981, 16);
        ctx.sfx.pickup();
        ctx.showMilestone(`✓ TICKETLESS! (${state.p1.cleared}/8)`);
        ctx.maxSay(st.insight);
      }
    });

    if (hit) {
      if (state.p1.cleared === 4 && !state.p1.sit1Branch) triggerSit1();
      else if (state.p1.cleared === 8 && state.p1.sit1Branch && !state.p1.sit2Done) triggerSit2();
      ctx.saveAndRefresh();
    }
  };

  w.update = (dt, elapsed) => {
    core.rotation.y += dt * 1.1;
    stacks.forEach((st, i) => { if (!st.zapped) st.grp.rotation.y = Math.sin(elapsed * 3 + i) * 0.25; });
    drones.forEach((d, i) => {
      d.visible = !!state.p1.drones;
      if (d.visible) {
        const a = elapsed * 1.8 + i * 2.1;
        d.position.set(player.x + Math.cos(a) * 2.6, player.y + 2.2, player.z + Math.sin(a) * 2.6);
      }
    });
    megaGlitch.visible = !!(state.p1.megaGlitch && !state.p1.megaCleared);
    if (megaGlitch.visible) megaGlitch.rotation.y += dt * 2.4;

    if (pulseTimer > 0) {
      pulseTimer -= dt;
      const t = 1 - pulseTimer / 0.45;
      pulseRing.scale.setScalar(1 + t * 5.5);
      pulseRing.material.opacity = (1 - t) * 0.9;
    } else pulseRing.material.opacity = 0;
  };

  worldMgr.register(w);
  return w;
}
