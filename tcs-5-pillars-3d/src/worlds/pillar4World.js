import * as THREE from 'three';
import { PILLAR_META } from '../data/courseContent.js';
import { getBranchingSituations } from '../data/roleMatrix.js';
import { createNPC } from '../engine/player.js';
import { buildPortalArch, createTextSprite } from '../engine/worldManager.js';
import { openMediaLoungeModal } from '../media/mediaLounge.js';

export function buildPillar4World({ worldMgr, ambient, state, player, maxPos, ctx }) {
  const meta = PILLAR_META[4];
  const w = {
    id: 'p4',
    title: 'Portal 4: Sunset City Control Tower',
    sub: 'Pillar 4 · Client Rescue Mission',
    skyHex: 0x312e81,
    fogHex: 0x4c1d95,
    spawn: { x: 0, y: 0, z: 17, rotY: Math.PI },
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

  const deck = new THREE.Mesh(new THREE.BoxGeometry(42, 0.4, 44), new THREE.MeshLambertMaterial({ color: 0x27272a }));
  deck.position.y = -0.2; deck.receiveShadow = true; w.group.add(deck);
  const trim = new THREE.Mesh(new THREE.BoxGeometry(42.6, 0.28, 44.6), new THREE.MeshLambertMaterial({ color: 0xd97706 }));
  trim.position.y = -0.35; w.group.add(trim);

  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const h = 14 + (i % 5) * 6;
    const b = new THREE.Mesh(new THREE.BoxGeometry(4.5, h, 4.5), new THREE.MeshLambertMaterial({ color: 0x1e1b4b }));
    b.position.set(Math.cos(a) * 38, h / 2 - 14, Math.sin(a) * 38); w.group.add(b);
  }

  [[-5, 5], [5, 5], [0, -5]].forEach(([cx, cz]) => {
    const cable = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.45, 0.45), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.5 }));
    cable.position.set(cx, 0.22, cz); w.group.add(cable);
  });

  buildPortalArch(w, {
    x: 0, z: 19.5, rotY: 0, colorHex: 0x06e6ff,
    label: 'Return to TCS Grand Concourse', targetWorld: 'hub',
    worldMgr, stateRef: state
  });

  const anita = createNPC(0x059669, 0xf59e0b);
  anita.position.set(-6.5, 0, 12); anita.rotation.y = 0.6; w.group.add(anita);
  w.colliders.push({ x: -6.5, z: 12, r: 0.7 });
  w.interactables.push({
    id: 'p4_anita', x: -6.5, y: 0, z: 12, radius: 3.4,
    label: 'Talk to Anita (Customer CIO)',
    action: () => ctx.openDialogue([
      { speaker: 'Anita · Customer CIO', text: `Grab a Playbook Core from the center pedestal and rescue all 3 Red-Alert Department Pods, ${state.playerName}!` }
    ])
  });

  // Phase 1 Learning Pavilion
  const pav = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 1.3, 12), new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xc2410c, emissiveIntensity: 0.55 }));
  pav.position.set(6.5, 0.65, 12); w.group.add(pav); w.colliders.push({ x: 6.5, z: 12, r: 1.6 });
  const pavLbl = createTextSprite('🎬 PHASE 1: MEDIA LOUNGE'); pavLbl.position.set(6.5, 2.6, 12); w.group.add(pavLbl);

  w.interactables.push({
    id: 'p4_lounge', x: 6.5, y: 1, z: 12, radius: 3.6,
    label: () => state.p4.learned ? 'Revisit Pillar 4 Media Lounge' : 'Phase 1: Open Media Lounge (Newsflash + Dossier)',
    action: () => {
      openMediaLoungeModal(meta, state.roleDisplay, ctx.openModal, ctx.closeModal, () => {
        if (!state.p4.learned) {
          state.p4.learned = true;
          ctx.awardBonusXp(20, 'Learned: Innovate → Build → Scale');
          ctx.showHowToPlay(4);
        }
        ctx.saveAndRefresh();
      });
    }
  });

  // Central ROI Skybeam Pedestal & Playbook Core Pickup
  const skybeam = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.8, 22, 12), new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.35 }));
  skybeam.position.set(0, 11, 0); skybeam.scale.y = 0.2; w.group.add(skybeam);
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 1.0, 12), new THREE.MeshStandardMaterial({ color: 0xd97706, emissive: 0xf59e0b, emissiveIntensity: 0.45 }));
  ped.position.set(0, 0.5, 0); w.group.add(ped); w.colliders.push({ x: 0, z: 0, r: 1.8 });
  const coreOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.6, 0), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.9 }));
  coreOrb.position.set(0, 2.0, 0); w.group.add(coreOrb);
  const pedLbl = createTextSprite('⚡ GRAB PLAYBOOK CORE', 'rgba(15,23,42,0.9)', '#fde68a', '#f59e0b', 3.8);
  pedLbl.position.set(0, 3.2, 0); w.group.add(pedLbl);

  w.interactables.push({
    id: 'p4_grab_core', x: 0, y: 1.5, z: 0, radius: 3.6,
    label: () => state.p4.carryingCore ? 'Carrying TCS Playbook Core ✓ (Dash to a Red Pod!)' : 'Grab TCS Playbook Core [E]',
    action: () => {
      if (!state.p4.learned) { ctx.toast('Open the Media Lounge first!', '#f59e0b'); return; }
      state.p4.carryingCore = true;
      ctx.sfx.pickup();
      ctx.maxSay('Playbook Core equipped! Run to a Red-Alert Pod & press [E]!');
      ctx.saveAndRefresh();
    }
  });

  const boostPads = new THREE.Group();
  [[-6, 0], [6, 0], [0, -7]].forEach(([bx, bz]) => {
    const bp = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.3, 0.14, 16), new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.8 }));
    bp.position.set(bx, 0.08, bz); boostPads.add(bp);
  });
  boostPads.visible = false; w.group.add(boostPads);

  const podSpecs = [
    { id: 'pod1', title: 'Pod 1: Pilot Purgatory → AI Immersion Day', x: -12, z: -2, col: 0xf43f5e },
    { id: 'pod2', title: 'Pod 2: Security Audit → Rapid Build + Get AI Ready', x: 12, z: -2, col: 0xf43f5e },
    { id: 'pod3', title: 'Pod 3: Cost Sprawl → Enterprise AI Office', x: 0, z: -13, col: 0xf43f5e },
    { id: 'pod4', title: 'Bonus Pod 4: 10-Pilot Consolidation', x: -12, z: -13, col: 0xf59e0b, bonus: true }
  ];

  const podMeshes = {};
  podSpecs.forEach((p) => {
    const grp = new THREE.Group();
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.3, 2.7, 10), new THREE.MeshStandardMaterial({ color: p.col, emissive: p.col, emissiveIntensity: 0.55 }));
    dome.position.y = 1.35; grp.add(dome);
    const lbl = createTextSprite(p.title.split('→')[0].trim(), 'rgba(127,29,29,0.9)', '#fff', '#f43f5e', 3.6);
    lbl.position.y = 3.6; grp.add(lbl);
    grp.position.set(p.x, 0, p.z);
    if (p.bonus) grp.visible = false;
    w.group.add(grp);
    podMeshes[p.id] = { dome, lbl, grp };
    w.colliders.push({ x: p.x, z: p.z, r: 2.1 });

    w.interactables.push({
      id: `p4_${p.id}`, x: p.x, y: 1.5, z: p.z, radius: 4.0,
      label: () => `Rescue ${p.title}`,
      visibleFn: () => (!p.bonus || state.p4.bonusPod) && !state.p4.rescued.includes(p.id),
      action: () => rescuePod(p)
    });
  });

  function rescuePod(p) {
    if (!state.p4.learned) { ctx.toast('Open the Media Lounge first!', '#f59e0b'); return; }
    state.p4.rescued.push(p.id);
    state.p4.carryingCore = false;
    podMeshes[p.id].dome.material.color.setHex(0x10b981);
    podMeshes[p.id].dome.material.emissive.setHex(0x059669);
    podMeshes[p.id].lbl.visible = false;
    ctx.sfx.pickup();
    ambient.spawnBurst(w.group, p.x, 2.5, p.z, 0x10b981, 18);
    ctx.showMilestone(`✓ ${p.title.split('→')[1].trim()} Deployed!`);

    if (p.id === 'pod1' && !state.p4.sit1Branch) {
      const sit = getBranchingSituations(4, state.roleKey, state.roleDisplay);
      ctx.openBranchChoice(sit.s1, (branch) => {
        state.p4.sit1Branch = branch;
        if (branch === 'A') { state.p4.boosts = true; boostPads.visible = true; ctx.maxSay('Golden Speed Boost Pads activated across the tower!'); }
        else { state.p4.bonusPod = true; podMeshes.pod4.grp.visible = true; ctx.maxSay('Bonus 4th Cost Sprawl Pod spawned—rescue it!'); }
        ctx.saveAndRefresh();
      });
    } else {
      const needed = state.p4.bonusPod ? 4 : 3;
      if (state.p4.rescued.length >= needed && !state.p4.sit2Done) {
        const sit = getBranchingSituations(4, state.roleKey, state.roleDisplay);
        const s2 = state.p4.sit1Branch === 'B' ? sit.s2B : sit.s2A;
        ctx.openBranchChoice(s2, () => { state.p4.sit2Done = true; ctx.completePillar(4, 248); });
      }
    }
    ctx.saveAndRefresh();
  }

  w.update = (dt, elapsed) => {
    coreOrb.rotation.y += dt * 1.8;
    coreOrb.position.y = 2.0 + Math.sin(elapsed * 2.5) * 0.2;
    boostPads.visible = !!state.p4.boosts;
    podMeshes.pod4.grp.visible = !!state.p4.bonusPod;

    const count = state.p4.rescued.length;
    skybeam.scale.y = 0.2 + count * 0.3;
    skybeam.material.opacity = 0.35 + count * 0.15;
    state.p4.rescued.forEach((id) => {
      if (podMeshes[id]) {
        podMeshes[id].dome.material.color.setHex(0x10b981);
        podMeshes[id].dome.material.emissive.setHex(0x059669);
        podMeshes[id].lbl.visible = false;
      }
    });
  };

  worldMgr.register(w);
  return w;
}
