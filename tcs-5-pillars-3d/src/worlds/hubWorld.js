import * as THREE from 'three';
import { PILLAR_META } from '../data/courseContent.js';
import { createNPC } from '../engine/player.js';
import { buildPortalArch, createTextSprite } from '../engine/worldManager.js';

export function buildHubWorld({ worldMgr, ambient, state, player, maxPos, ctx }) {
  const w = {
    id: 'hub',
    title: 'TCS Grand Concourse',
    sub: 'Central Transformation Hub · Sequential 1 → 5 Promenade',
    skyHex: 0x4da8da,
    fogHex: 0x7ec8e3,
    spawn: { x: 0, y: 0, z: 12, rotY: Math.PI },
    group: new THREE.Group(),
    bounds: { minX: -65, maxX: 65, minZ: -65, maxZ: 65 },
    walkZones: [{ minX: -66, maxX: 66, minZ: -66, maxZ: 66, yFn: () => 0 }],
    colliders: [],
    interactables: [],
    playerRef: player,
    maxRef: maxPos,
    onEnterCallback: ctx.onWorldSwapped,
    update: null
  };

  // Expanded Radius 70 Emerald Parklands
  const lawn = new THREE.Mesh(
    new THREE.CircleGeometry(72, 64),
    new THREE.MeshLambertMaterial({ color: 0x2e7d5b })
  );
  lawn.rotation.x = -Math.PI / 2; lawn.receiveShadow = true; w.group.add(lawn);

  const outerMeadow = new THREE.Mesh(
    new THREE.RingGeometry(58, 72, 64),
    new THREE.MeshLambertMaterial({ color: 0x348c66 })
  );
  outerMeadow.rotation.x = -Math.PI / 2; outerMeadow.position.y = 0.01; w.group.add(outerMeadow);

  // Distant Floating Sky Islands for scenic depth
  [[-46, 18, -58], [48, 22, -56], [0, 26, -72]].forEach(([ix, iy, iz]) => {
    const isl = new THREE.Mesh(new THREE.CylinderGeometry(7, 3.5, 3.2, 8), new THREE.MeshLambertMaterial({ color: 0x285e61 }));
    isl.position.set(ix, iy, iz); w.group.add(isl);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.2, 0.5, 8), new THREE.MeshLambertMaterial({ color: 0x34d399 }));
    cap.position.set(ix, iy + 1.7, iz); w.group.add(cap);
  });

  // Central Warm Slate Octagonal Concourse + Golden Inlay Rings + Cascading Fountain
  const plaza = new THREE.Mesh(
    new THREE.CylinderGeometry(16, 16.5, 0.24, 12),
    new THREE.MeshLambertMaterial({ color: 0x3b4d63 })
  );
  plaza.position.y = 0.08; plaza.receiveShadow = true; w.group.add(plaza);

  [16, 9].forEach((r) => {
    const trim = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.18, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.45 })
    );
    trim.rotation.x = Math.PI / 2; trim.position.y = 0.2; w.group.add(trim);
  });

  ambient.addWaterSurface(w.group, 8.5, 8.5, 0, 0.23, 0, 0x0ea5e9);
  ambient.addFountainParticles(w.group, 0, 1.4, 0, 20, 0xbae6fd);

  const spire = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.4, 0.8, 12), new THREE.MeshLambertMaterial({ color: 0x2c3e55 }));
  base.position.y = 0.5; spire.add(base);
  const crys = new THREE.Mesh(
    new THREE.OctahedronGeometry(1.75, 0),
    new THREE.MeshStandardMaterial({ color: 0x06e6ff, emissive: 0x0284c7, emissiveIntensity: 0.65 })
  );
  crys.scale.set(0.85, 1.9, 0.85); crys.position.y = 3.8; spire.add(crys);
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(2.6, 0.09, 10, 40),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.65 })
  );
  halo.position.y = 3.8; spire.add(halo);
  w.group.add(spire);
  w.colliders.push({ x: 0, z: 0, r: 2.5 });
  w.interactables.push({
    id: 'hub_codex', x: 0, y: 1.5, z: 0, radius: 4.8,
    label: 'Inspect TCS AI Core Spire (3×5 Codex)',
    action: () => ctx.openCodex()
  });

  // Walkable 3x5 Codex Gazebo at South (0, 0, 26)
  const gazebo = new THREE.Group();
  const gFloor = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.8, 0.25, 8), new THREE.MeshLambertMaterial({ color: 0x3b4d63 }));
  gFloor.position.y = 0.12; gazebo.add(gFloor);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 3.8, 8), new THREE.MeshLambertMaterial({ color: 0xf59e0b }));
    col.position.set(Math.cos(a) * 3.8, 2.0, Math.sin(a) * 3.8); gazebo.add(col);
  }
  const roof = new THREE.Mesh(new THREE.ConeGeometry(4.8, 1.6, 8), new THREE.MeshLambertMaterial({ color: 0x1e3a5f }));
  roof.position.y = 4.6; gazebo.add(roof);
  gazebo.position.set(0, 0, 26); w.group.add(gazebo);
  const gazLabel = createTextSprite('📘 3×5 CODEX GAZEBO');
  gazLabel.position.set(0, 5.8, 26); w.group.add(gazLabel);
  w.interactables.push({ id: 'hub_gazebo', x: 0, y: 1, z: 26, radius: 4.5, label: 'Open 3×5 Codex Gazebo', action: () => ctx.openCodex() });

  // NPCs Rahul & Anita
  const rahul = createNPC(0x1d4ed8, 0xf59e0b);
  rahul.position.set(7.5, 0, -4.5); rahul.rotation.y = -0.6; w.group.add(rahul);
  w.colliders.push({ x: 7.5, z: -4.5, r: 0.7 });
  w.interactables.push({
    id: 'hub_rahul', x: 7.5, y: 0, z: -4.5, radius: 3.4,
    label: 'Talk to Rahul (TCS Client Partner)',
    action: () => ctx.openDialogue([
      { speaker: 'Rahul · TCS Client Partner', text: `Welcome, ${state.playerName}! Follow the Golden Promenade ahead from Portal 1 through Portal 5!` },
      { speaker: 'Rahul · TCS Client Partner', text: 'Each Portal teaches one Transformation Pillar through Media + hands-on 3D action.' }
    ])
  });

  const anita = createNPC(0x047857, 0x06e6ff);
  anita.position.set(-7.5, 0, -4.5); anita.rotation.y = 0.6; w.group.add(anita);
  w.colliders.push({ x: -7.5, z: -4.5, r: 0.7 });
  w.interactables.push({
    id: 'hub_anita', x: -7.5, y: 0, z: -4.5, radius: 3.4,
    label: 'Talk to Anita (Customer CIO)',
    action: () => ctx.openDialogue([
      { speaker: 'Anita · Customer CIO', text: 'We are looking for a trusted systems integrator with deep context—not another tech pitch.' },
      { speaker: 'Anita · Customer CIO', text: 'Show us how all 5 Pillars scale AI from Infrastructure to Intelligence!' }
    ])
  });

  // Living World: 14 Birds, Clouds, 6 Strolling Associate NPCs, Trees, Wildflowers, Benches, Lanterns
  ambient.addBirdFlock(w.group, 14, [0, 20, -10], 34);
  ambient.addClouds(w.group, 9, 34);
  ambient.addSparkleCluster(w.group, 30, 0xfde047, [0, 2.2, -10], 34);

  const strollPaths = [
    [[-12, 12], [12, 12], [12, -10], [-12, -10]],
    [[18, 8], [24, 18], [10, 22], [18, 8]],
    [[-18, 8], [-24, 18], [-10, 22], [-18, 8]],
    [[-28, -14], [0, -24], [28, -14], [0, -20]],
    [[26, -6], [32, 6], [20, 10]],
    [[-26, -6], [-32, 6], [-20, 10]]
  ];
  strollPaths.forEach((pts, i) => {
    ambient.addStrollingNPC(w.group, createNPC, pts, [0x0284c7, 0x059669, 0x7c3aed, 0xd97706, 0xbe185d, 0x0f766e][i], 0xfde047, 2.0 + (i % 3) * 0.35);
  });

  const trees = [
    [-22, 18, 0x10b981, 1.15], [22, 18, 0x348c66, 1.15], [-34, 8, 0x10b981, 1.2], [34, 8, 0x059669, 1.2],
    [-44, -8, 0x10b981, 1.25], [44, -8, 0x348c66, 1.25], [-16, 32, 0x059669, 1.05], [16, 32, 0x10b981, 1.05],
    [-38, 28, 0x10b981, 1.1], [38, 28, 0x348c66, 1.1], [-52, 16, 0x059669, 1.3], [52, 16, 0x10b981, 1.3]
  ];
  trees.forEach(([tx, tz, col, sc]) => {
    ambient.addLushTree(w.group, tx, tz, col, sc);
    ambient.addFlowerPatch(w.group, tx + 2.2, tz + 1.5, 5);
    w.colliders.push({ x: tx, z: tz, r: 0.95 });
  });

  [[-10, 10, 0.7], [10, 10, -0.7], [-10, -10, -0.7], [10, -10, 0.7]].forEach(([bx, bz, ry]) => {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.5, 0.75), new THREE.MeshLambertMaterial({ color: 0x92400e }));
    bench.position.set(bx, 0.3, bz); bench.rotation.y = ry; bench.castShadow = true; w.group.add(bench);
    w.colliders.push({ x: bx, z: bz, r: 1.0 });
  });

  // SEQUENTIAL 1 -> 2 -> 3 -> 4 -> 5 PORTAL PROMENADE (Radius 44, Left-to-Right facing player!)
  const portalAngles = [
    { pid: 1, ang: -Math.PI * 0.82, gate: null },
    { pid: 2, ang: -Math.PI * 0.66, gate: 2 },
    { pid: 3, ang: -Math.PI * 0.50, gate: 3 },
    { pid: 4, ang: -Math.PI * 0.34, gate: 4 },
    { pid: 5, ang: -Math.PI * 0.18, gate: 5 }
  ];

  // Continuous Golden Progression Arc Trail connecting Portals 1 -> 5
  const arcCurve = new THREE.TorusGeometry(44, 0.35, 8, 64, Math.PI * 0.68);
  const arcMesh = new THREE.Mesh(arcCurve, new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.6 }));
  arcMesh.rotation.x = Math.PI / 2; arcMesh.rotation.z = Math.PI * 0.16; arcMesh.position.y = 0.08;
  w.group.add(arcMesh);

  const portalObjs = [];
  const horizonConduits = [];

  portalAngles.forEach(({ pid, ang, gate }) => {
    const meta = PILLAR_META[pid];
    const px = Math.cos(ang) * 44;
    const pz = Math.sin(ang) * 44;

    const len = 43;
    const stone = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, len), new THREE.MeshLambertMaterial({ color: 0x3b4d63 }));
    stone.position.set(px * 0.5, 0.07, pz * 0.5); stone.rotation.y = Math.atan2(px, pz); stone.receiveShadow = true; w.group.add(stone);

    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.16, len), new THREE.MeshStandardMaterial({ color: meta.hex, emissive: meta.hex, emissiveIntensity: 0.75 }));
    ribbon.position.copy(stone.position); ribbon.position.y = 0.08; ribbon.rotation.y = stone.rotation.y; w.group.add(ribbon);

    // Numbered Golden Floor Medallion in front of each Portal
    const med = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.8, 0.12, 20), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: meta.hex, emissiveIntensity: 0.45 }));
    med.position.set(px * 0.84, 0.1, pz * 0.84); w.group.add(med);

    const conduit = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, len, 8), new THREE.MeshBasicMaterial({ color: meta.hex, transparent: true, opacity: 0 }));
    conduit.position.set(px * 0.5, 3.2, pz * 0.5); conduit.rotation.x = Math.PI / 2; conduit.rotation.z = -stone.rotation.y;
    w.group.add(conduit); horizonConduits.push(conduit);

    const pObj = buildPortalArch(w, {
      x: px, z: pz, rotY: Math.atan2(-px, -pz),
      colorHex: meta.hex,
      label: `Enter Pillar ${pid}: ${meta.zone}`,
      targetWorld: `p${pid}`,
      gateId: gate, meta, worldMgr, stateRef: state,
      onLocked: (gId) => {
        ctx.sfx.error();
        ctx.toast(`🔒 Complete Pillar ${gId - 1} to unlock Portal ${gId}!`, '#f59e0b');
      }
    });
    portalObjs.push({ ...pObj, gate });
  });

  w.setConduitsVisible = (on) => horizonConduits.forEach((c) => { c.material.opacity = on ? 0.72 : 0; });

  w.update = (dt, elapsed) => {
    spire.rotation.y += dt * 0.5;
    portalObjs.forEach((po) => {
      const unlocked = !po.gate || state.unlockedPillar >= po.gate;
      if (po.lockMesh) { po.lockMesh.visible = !unlocked; if (!unlocked) po.lockMesh.rotation.y += dt * 1.6; }
      po.vortex.material.opacity = unlocked ? 0.55 + Math.sin(elapsed * 3) * 0.15 : 0.2;
    });
  };

  worldMgr.register(w);
  return w;
}
