import * as THREE from 'three';
import { PILLAR_META } from '../data/courseContent.js';
import { getBranchingSituations } from '../data/roleMatrix.js';
import { buildPortalArch, createTextSprite } from '../engine/worldManager.js';
import { openMediaLoungeModal } from '../media/mediaLounge.js';

export function buildPillar5World({ worldMgr, ambient, state, player, maxPos, ctx }) {
  const meta = PILLAR_META[5];
  const w = {
    id: 'p5',
    title: 'Portal 5: Starlit Global Ecosystem Nexus',
    sub: 'Pillar 5 · Global Beacon Link',
    skyHex: 0x0b1120,
    fogHex: 0x1e1b4b,
    spawn: { x: 0, y: 0, z: 19, rotY: Math.PI },
    group: new THREE.Group(),
    bounds: { minX: -23, maxX: 23, minZ: -23, maxZ: 23 },
    walkZones: [{ minX: -24, maxX: 24, minZ: -24, maxZ: 24, yFn: () => 0 }],
    colliders: [],
    interactables: [],
    playerRef: player,
    maxRef: maxPos,
    onEnterCallback: ctx.onWorldSwapped,
    update: null
  };

  const arena = new THREE.Mesh(new THREE.CylinderGeometry(24, 24.5, 0.35, 48), new THREE.MeshLambertMaterial({ color: 0x1e1b4b }));
  arena.position.y = -0.18; arena.receiveShadow = true; w.group.add(arena);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(14.5, 0.16, 10, 48), new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0xa855f7, emissiveIntensity: 0.65 }));
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.04; w.group.add(ring);

  const starGeo = new THREE.BufferGeometry();
  const verts = [];
  for (let i = 0; i < 320; i++) verts.push((Math.random() - 0.5) * 130, 8 + Math.random() * 50, (Math.random() - 0.5) * 130);
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  w.group.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.36 })));
  ambient.addSparkleCluster(w.group, 28, 0xa855f7, [0, 2.5, 0], 19);

  buildPortalArch(w, {
    x: 0, z: 21.5, rotY: 0, colorHex: 0x06e6ff,
    label: 'Return to TCS Grand Concourse', targetWorld: 'hub',
    worldMgr, stateRef: state
  });

  // Phase 1 Learning Pavilion
  const pav = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 1.3, 12), new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x7e22ce, emissiveIntensity: 0.55 }));
  pav.position.set(-7.5, 0.65, 14); w.group.add(pav); w.colliders.push({ x: -7.5, z: 14, r: 1.6 });
  const pavLbl = createTextSprite('🎬 PHASE 1: MEDIA LOUNGE'); pavLbl.position.set(-7.5, 2.6, 14); w.group.add(pavLbl);

  w.interactables.push({
    id: 'p5_lounge', x: -7.5, y: 1, z: 14, radius: 3.6,
    label: () => state.p5.learned ? 'Revisit Pillar 5 Media Lounge' : 'Phase 1: Open Media Lounge (Orbit Video + Pyramid)',
    action: () => {
      openMediaLoungeModal(meta, state.roleDisplay, ctx.openModal, ctx.closeModal, () => {
        if (!state.p5.learned) {
          state.p5.learned = true;
          ctx.awardBonusXp(20, 'Learned: Build–Partner–Acquire & 5-Layer Stack');
          ctx.showHowToPlay(5);
        }
        ctx.saveAndRefresh();
      });
    }
  });

  // Central 5-Layer Full-Stack Spire + Orbiting Satellites
  const layerColors = [0xf59e0b, 0x38bdf8, 0x10b981, 0xa855f7, 0xf43f5e];
  const towerLayers = layerColors.map((col, idx) => {
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(2.3 - idx * 0.25, 2.4 - idx * 0.25, 1.2, 16),
      new THREE.MeshStandardMaterial({ color: 0x334155, emissive: col, emissiveIntensity: 0.08 })
    );
    disc.position.set(0, 0.65 + idx * 1.35, 0); w.group.add(disc);
    return disc;
  });
  w.colliders.push({ x: 0, z: 0, r: 2.4 });
  const towLbl = createTextSprite('🌐 5-LAYER FULL-STACK SPIRE'); towLbl.position.set(0, 8.6, 0); w.group.add(towLbl);

  const sats = Array.from({ length: 3 }, (_, i) => {
    const sat = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.35, 0.35), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x06e6ff, emissiveIntensity: 0.8 }));
    w.group.add(sat); return { mesh: sat, phase: i * 2.1 };
  });

  const synRing = new THREE.Mesh(
    new THREE.TorusGeometry(14.5, 0.28, 12, 48),
    new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.9 })
  );
  synRing.rotation.x = Math.PI / 2; synRing.position.y = 1.9; synRing.visible = false; w.group.add(synRing);

  const beaconSpecs = [
    { id: 'hyper', name: 'TCS HyperVault w/ TPG (BUILD)', layer: 'L1: Infrastructure & Hardware', col: 0xf59e0b },
    { id: 'deep', name: 'Deep Tech: Anthropic/OpenAI/NVIDIA/Mistral', layer: 'L2: Data & Models', col: 0x38bdf8 },
    { id: 'ent', name: 'Enterprise CoEs: SAP/Salesforce/ServiceNow', layer: 'L3: Applications & Agents', col: 0x10b981 },
    { id: 'native', name: 'AI-Native Startups (PARTNER)', layer: 'L4: Frameworks & Tools', col: 0xa855f7 },
    { id: 'ma', name: 'Strategic M&A Hub (ACQUIRE)', layer: 'L5: Intelligence in Action', col: 0xf43f5e }
  ];

  const laserBeams = [];
  beaconSpecs.forEach((b, idx) => {
    const ang = (idx / 5) * Math.PI * 2 - Math.PI / 2;
    const bx = Math.cos(ang) * 14.5, bz = Math.sin(ang) * 14.5;

    const br = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, 12.5), new THREE.MeshStandardMaterial({ color: b.col, emissive: b.col, emissiveIntensity: 0.4 }));
    br.position.set(bx * 0.5, 0.05, bz * 0.5); br.rotation.y = Math.atan2(bx, bz); w.group.add(br);

    const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.55, 0.5, 14), new THREE.MeshStandardMaterial({ color: b.col, emissive: b.col, emissiveIntensity: 0.55 }));
    pad.position.set(bx, 0.25, bz); w.group.add(pad);

    const bLbl = createTextSprite(b.layer, 'rgba(15,23,42,0.9)', '#fff', '#' + b.col.toString(16).padStart(6, '0'), 3.8);
    bLbl.position.set(bx, 2.2, bz); w.group.add(bLbl);

    const pStart = new THREE.Vector3(bx, 0.8, bz);
    const pEnd = new THREE.Vector3(0, 0.65 + idx * 1.35, 0);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, pStart.distanceTo(pEnd), 8), new THREE.MeshBasicMaterial({ color: b.col }));
    beam.position.copy(pStart).add(pEnd).multiplyScalar(0.5); beam.lookAt(pEnd); beam.rotateX(Math.PI / 2);
    beam.visible = false; w.group.add(beam); laserBeams.push(beam);

    w.interactables.push({
      id: `p5_b_${b.id}`, x: bx, y: 1, z: bz, radius: 3.2,
      label: () => state.p5.beacons.includes(b.id) ? `${b.layer} Lit ✓` : `Ignite ${b.name}`,
      action: () => activateBeacon(b, idx)
    });
  });

  function activateBeacon(b, idx) {
    if (!state.p5.learned) { ctx.toast('Open the Media Lounge first to unlock Global Beacons!', '#f59e0b'); return; }
    if (state.p5.beacons.includes(b.id)) return;
    state.p5.beacons.push(b.id);
    ctx.sfx.seq(idx);
    ambient.spawnBurst(w.group, 0, 0.65 + idx * 1.35, 0, b.col, 16);
    ctx.showMilestone(`🌐 ${b.layer} Ignited! (${state.p5.beacons.length}/5)`);
    ctx.maxSay(`${b.name} linked!`);

    if (state.p5.beacons.length === 3 && !state.p5.sit1Branch) {
      const sit = getBranchingSituations(5, state.roleKey, state.roleDisplay);
      ctx.openBranchChoice(sit.s1, (branch) => {
        state.p5.sit1Branch = branch;
        if (branch === 'A') { state.p5.synergy = true; synRing.visible = true; ctx.maxSay('Golden Synergy Rings link all 5 layers!'); }
        else { ctx.maxSay('Link the remaining Partner CoEs to complete the full stack!'); }
        ctx.saveAndRefresh();
      });
    } else if (state.p5.beacons.length === 5 && !state.p5.sit2Done) {
      const sit = getBranchingSituations(5, state.roleKey, state.roleDisplay);
      const s2 = state.p5.sit1Branch === 'B' ? sit.s2B : sit.s2A;
      ctx.openBranchChoice(s2, () => { state.p5.sit2Done = true; ctx.completePillar(5, 298); });
    }
    ctx.saveAndRefresh();
  }

  w.update = (dt, elapsed) => {
    synRing.visible = !!state.p5.synergy;
    if (synRing.visible) synRing.rotation.z += dt * 0.9;
    sats.forEach((s) => {
      const a = elapsed * 0.8 + s.phase;
      s.mesh.position.set(Math.cos(a) * 6.5, 9.2 + Math.sin(elapsed * 2 + s.phase) * 0.4, Math.sin(a) * 6.5);
      s.mesh.rotation.y = -a;
    });
    beaconSpecs.forEach((b, idx) => {
      const on = state.p5.beacons.includes(b.id);
      laserBeams[idx].visible = on;
      towerLayers[idx].material.color.setHex(on ? b.col : 0x334155);
      towerLayers[idx].material.emissiveIntensity = on ? 0.85 : 0.08;
    });
  };

  worldMgr.register(w);
  return w;
}
