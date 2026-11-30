import * as THREE from 'three';
import { PILLAR_META } from '../data/courseContent.js';
import { getBranchingSituations } from '../data/roleMatrix.js';
import { createNPC } from '../engine/player.js';
import { buildPortalArch, createTextSprite } from '../engine/worldManager.js';
import { openMediaLoungeModal } from '../media/mediaLounge.js';

export function buildPillar3World({ worldMgr, ambient, state, player, maxPos, ctx }) {
  const meta = PILLAR_META[3];
  const w = {
    id: 'p3',
    title: 'Portal 3: Lush Emerald Talent Gardens',
    sub: 'Pillar 3 · Skill Jump Parkour',
    skyHex: 0x38a169,
    fogHex: 0x9ae6b4,
    spawn: { x: 0, y: 0, z: 18, rotY: Math.PI },
    group: new THREE.Group(),
    walkZones: [],
    colliders: [],
    interactables: [],
    playerRef: player,
    maxRef: maxPos,
    onEnterCallback: ctx.onWorldSwapped,
    update: null
  };

  ambient.addWaterSurface(w.group, 86, 86, 0, -2.5, 0, 0x1d4ed8);
  ambient.addBirdFlock(w.group, 10, [0, 15, 0], 24);
  ambient.addSparkleCluster(w.group, 30, 0xfbcfe8, [0, 2.5, 0], 22);

  // Start Terrace (z = 12..23)
  const startIs = new THREE.Mesh(new THREE.BoxGeometry(18, 1.5, 11), new THREE.MeshLambertMaterial({ color: 0x285e61 }));
  startIs.position.set(0, -0.75, 17.5); startIs.receiveShadow = true; w.group.add(startIs);
  const startCap = new THREE.Mesh(new THREE.BoxGeometry(18.3, 0.24, 11.3), new THREE.MeshLambertMaterial({ color: 0x34d399 }));
  startCap.position.set(0, 0, 17.5); w.group.add(startCap);
  w.walkZones.push({ minX: -9, maxX: 9, minZ: 12, maxZ: 23, yFn: () => 0 });

  ambient.addLushTree(w.group, -7, 20, 0x34d399, 1.0);
  ambient.addLushTree(w.group, 7, 20, 0x10b981, 1.05);
  ambient.addFlowerPatch(w.group, -5, 14, 6);
  ambient.addFlowerPatch(w.group, 5, 14, 6);

  buildPortalArch(w, {
    x: 0, z: 21, rotY: 0, colorHex: 0x06e6ff,
    label: 'Return to TCS Grand Concourse', targetWorld: 'hub',
    worldMgr, stateRef: state
  });

  // Phase 1 Learning Pavilion
  const pav = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 1.3, 12), new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.55 }));
  pav.position.set(-5, 0.65, 14.5); w.group.add(pav); w.colliders.push({ x: -5, z: 14.5, r: 1.6 });
  const pavLbl = createTextSprite('🎬 PHASE 1: MEDIA LOUNGE'); pavLbl.position.set(-5, 2.6, 14.5); w.group.add(pavLbl);

  w.interactables.push({
    id: 'p3_lounge', x: -5, y: 1, z: 14.5, radius: 3.6,
    label: () => state.p3.learned ? 'Revisit Pillar 3 Media Lounge' : 'Phase 1: Open Media Lounge (Comic + Story)',
    action: () => {
      openMediaLoungeModal(meta, state.roleDisplay, ctx.openModal, ctx.closeModal, () => {
        if (!state.p3.learned) {
          state.p3.learned = true;
          ctx.awardBonusXp(20, 'Learned: Learning by Doing & AI Coach');
          ctx.showHowToPlay(3);
        }
        ctx.saveAndRefresh();
      });
    }
  });

  // Wide Generous Floating Islands + Golden Bounce Pads
  const islands = [
    { x: -3.0, y: 0.6, z: 7.5, w: 6.6, d: 5.4, orb: 'Learning by Doing' },
    { x: 3.2, y: 1.2, z: 1.8, w: 6.6, d: 5.4, orb: 'AI Learning Coach' },
    { x: -2.6, y: 1.9, z: -3.8, w: 6.8, d: 5.6, orb: 'Thinking Partner' },
    { x: 3.0, y: 2.6, z: -9.4, w: 6.6, d: 5.4, orb: 'Rapid Build Skills' },
    { x: 0, y: 3.3, z: -15.0, w: 7.8, d: 5.6, orb: 'Intent · Energy · Expression' }
  ];

  const orbMeshes = [];
  islands.forEach((isl, idx) => {
    const base = new THREE.Mesh(new THREE.BoxGeometry(isl.w, 1.3, isl.d), new THREE.MeshLambertMaterial({ color: 0x285e61 }));
    base.position.set(isl.x, isl.y - 0.65, isl.z); base.receiveShadow = true; w.group.add(base);
    const grass = new THREE.Mesh(new THREE.BoxGeometry(isl.w + 0.2, 0.24, isl.d + 0.2), new THREE.MeshLambertMaterial({ color: 0x34d399 }));
    grass.position.set(isl.x, isl.y, isl.z); grass.receiveShadow = true; w.group.add(grass);
    w.walkZones.push({
      minX: isl.x - isl.w / 2, maxX: isl.x + isl.w / 2,
      minZ: isl.z - isl.d / 2, maxZ: isl.z + isl.d / 2,
      yFn: () => isl.y
    });

    const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.25, 0.22, 16), new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.65 }));
    pad.position.set(isl.x, isl.y + 0.14, isl.z - 1.5); w.group.add(pad);

    const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0x10b981, emissiveIntensity: 0.9 }));
    orb.position.set(isl.x, isl.y + 1.5, isl.z); w.group.add(orb);
    const oLbl = createTextSprite(`✨ ${isl.orb}`, 'rgba(6,78,59,0.9)', '#a7f3d0', '#34d399', 3.2);
    oLbl.position.set(isl.x, isl.y + 2.5, isl.z); w.group.add(oLbl);
    orbMeshes.push({ id: idx, mesh: orb, label: oLbl, ...isl });
  });

  // Extra Emerald Blossom Bridges (Choice A) & Gusty Wind Rings (Choice B)
  const extraBridges = new THREE.Group();
  [[-0.2, 2.3, -6.6], [1.5, 3.0, -12.2]].forEach(([bx, by, bz]) => {
    const br = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.28, 4.8), new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.45 }));
    br.position.set(bx, by, bz); extraBridges.add(br);
    w.walkZones.push({ minX: bx - 2.3, maxX: bx + 2.3, minZ: bz - 2.4, maxZ: bz + 2.4, activeFn: () => state.p3.bridges, yFn: () => by + 0.12 });
  });
  extraBridges.visible = false; w.group.add(extraBridges);

  const windRings = new THREE.Group();
  [[0, 3.3, -6.6], [1.5, 4.0, -12.2]].forEach(([rx, ry, rz]) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.14, 8, 24), new THREE.MeshBasicMaterial({ color: 0xbae6fd }));
    ring.position.set(rx, ry, rz); windRings.add(ring);
  });
  windRings.visible = false; w.group.add(windRings);

  // Sanctuary Terrace (z = -27..-18.5, y = 4.0)
  const sanct = new THREE.Mesh(new THREE.BoxGeometry(19, 1.5, 9.5), new THREE.MeshLambertMaterial({ color: 0x285e61 }));
  sanct.position.set(0, 3.25, -22.5); w.group.add(sanct);
  const sGrass = new THREE.Mesh(new THREE.BoxGeometry(19.3, 0.24, 9.8), new THREE.MeshLambertMaterial({ color: 0x34d399 }));
  sGrass.position.set(0, 4.0, -22.5); w.group.add(sGrass);
  w.walkZones.push({ minX: -9.5, maxX: 9.5, minZ: -27.2, maxZ: -17.8, yFn: () => 4.0 });

  [[-3.5, -24, 0x0284c7], [0, -24.5, 0xa855f7], [3.5, -24, 0xf59e0b]].forEach(([nx, nz, col]) => {
    const mate = createNPC(col, 0x34d399);
    mate.position.set(nx, 4.0, nz); w.group.add(mate);
  });

  const canopy = new THREE.Mesh(
    new THREE.TorusGeometry(5.8, 0.38, 10, 32, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0xfde047, emissiveIntensity: 0.75 })
  );
  canopy.position.set(0, 4.2, -23.5); canopy.visible = false; w.group.add(canopy);
  const sanctLbl = createTextSprite('🌟 SANCTUARY TEAMMATES'); sanctLbl.position.set(0, 7.2, -23.5); w.group.add(sanctLbl);

  w.interactables.push({
    id: 'p3_sanctuary', x: 0, y: 4.5, z: -22.5, radius: 4.5,
    label: () => state.completedPillars[3] ? 'Talent Sanctuary Blooming ✓' : 'Deliver Skill Orbs to Teammates',
    action: () => {
      if (state.p3.orbs.length < 5) {
        ctx.toast(`Collect all 5 Skill Orbs along the islands first (${state.p3.orbs.length}/5)!`, '#f59e0b');
        return;
      }
      if (!state.p3.sit2Done) triggerSit2();
      else ctx.completePillar(3, 196);
    }
  });

  function triggerSit1() {
    const sit = getBranchingSituations(3, state.roleKey, state.roleDisplay);
    ctx.openBranchChoice(sit.s1, (branch) => {
      state.p3.sit1Branch = branch;
      if (branch === 'A') { state.p3.bridges = true; extraBridges.visible = true; ctx.maxSay('Emerald Blossom Bridges bloomed across the remaining gaps!'); }
      else { state.p3.winds = true; windRings.visible = true; ctx.maxSay('Breezy wind rings active—bounce across to the Sanctuary!'); }
      ctx.saveAndRefresh();
    });
  }

  function triggerSit2() {
    const sit = getBranchingSituations(3, state.roleKey, state.roleDisplay);
    const s2 = state.p3.sit1Branch === 'B' ? sit.s2B : sit.s2A;
    ctx.openBranchChoice(s2, () => {
      state.p3.sit2Done = true; canopy.visible = true;
      ambient.spawnBurst(w.group, 0, 6.2, -22.5, 0xfde047, 24);
      ctx.completePillar(3, 198);
    });
  }

  let lastSafe = { x: 0, y: 0, z: 14 };
  w.update = (dt, elapsed) => {
    extraBridges.visible = !!state.p3.bridges;
    windRings.visible = !!state.p3.winds;
    canopy.visible = !!state.p3.sit2Done;

    if (player.grounded && player.y >= 0) lastSafe = { x: player.x, y: player.y, z: player.z };

    // Zero-Punishment Cloud Lift if falling below y = -3.8
    if (player.y < -3.8) {
      ctx.sfx.chime();
      player.x = lastSafe.x; player.y = lastSafe.y + 0.6; player.z = lastSafe.z; player.vy = 0; player.grounded = false;
      ctx.maxSay('Cloud Lift caught you safely—keep jumping forward!');
    }

    // Golden Bounce Pads boost jump arc
    islands.forEach((isl) => {
      if (player.grounded && Math.hypot(player.x - isl.x, player.z - (isl.z - 1.5)) < 1.25) {
        player.vy = 14.2; player.grounded = false; player.boostFovT = 0.7;
        ctx.sfx.jump();
      }
    });

    orbMeshes.forEach((om) => {
      const got = state.p3.orbs.includes(om.id);
      om.mesh.visible = !got; om.label.visible = !got;
      if (!got) {
        om.mesh.rotation.y += dt * 2.2;
        om.mesh.position.y = om.y + 1.45 + Math.sin(elapsed * 2.6 + om.id) * 0.2;
        if (Math.hypot(player.x - om.x, player.z - om.z) < 1.8 && Math.abs(player.y - om.y) < 2.5) {
          state.p3.orbs.push(om.id);
          ctx.sfx.pickup();
          ambient.spawnBurst(w.group, om.x, om.y + 1.2, om.z, 0x34d399, 14);
          ctx.showMilestone(`✨ SKILL ORB: ${om.orb} (${state.p3.orbs.length}/5)`);
          ctx.maxSay(`Collected ${om.orb}!`);
          if (state.p3.orbs.length === 3 && !state.p3.sit1Branch) triggerSit1();
          ctx.saveAndRefresh();
        }
      }
    });
  };

  worldMgr.register(w);
  return w;
}
