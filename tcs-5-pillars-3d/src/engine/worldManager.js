import * as THREE from 'three';

export class WorldManager {
  constructor(scene, sfx) {
    this.scene = scene;
    this.sfx = sfx;
    this.worlds = {};
    this.activeId = 'hub';
    this.signUpdaters = [];
  }

  register(world) {
    this.worlds[world.id] = world;
    if (world.group) {
      world.group.visible = world.id === this.activeId;
      this.scene.add(world.group);
    }
  }

  get active() {
    return this.worlds[this.activeId];
  }

  sampleGroundY(world, x, z) {
    let best = null;
    for (const wz of world.walkZones) {
      if (wz.activeFn && !wz.activeFn()) continue;
      if (x >= wz.minX && x <= wz.maxX && z >= wz.minZ && z <= wz.maxZ) {
        const y = wz.yFn(x, z);
        if (best === null || y > best) best = y;
      }
    }
    return best;
  }

  // CRITICAL v2 FIX: When airborne (!isGrounded), DO NOT clamp (x,z) to walkZones edges!
  // Only block against solid vertical obstacle colliders (trees, walls, locked gates).
  isValidPos(x, z, currentY, isGrounded, state) {
    const w = this.active;
    if (!w) return { ok: false, y: currentY };
    if (w.bounds) {
      if (x < w.bounds.minX || x > w.bounds.maxX || z < w.bounds.minZ || z > w.bounds.maxZ) {
        return { ok: false, y: currentY };
      }
    }
    for (const c of w.colliders) {
      if (c.gateId && state.unlockedPillar >= c.gateId) continue;
      if (Math.hypot(x - c.x, z - c.z) < c.r + 0.48) return { ok: false, y: currentY };
    }
    if (!isGrounded) {
      // Airborne: allow free horizontal movement across internal gaps inside world bounds!
      return { ok: true, y: currentY };
    }
    const gy = this.sampleGroundY(w, x, z);
    if (gy === null || gy - currentY > 1.85) return { ok: false, y: currentY };
    return { ok: true, y: gy };
  }

  enterWorld(worldId, state, player, maxPos, onSwapped) {
    if (state.transitioning) return;
    const target = this.worlds[worldId];
    if (!target) return;

    state.transitioning = true;
    this.sfx.warp();
    this.sfx.setBiome(worldId);

    const overlay = document.getElementById('warpOverlay');
    document.getElementById('warpTitle').textContent = target.title;
    document.getElementById('warpSub').textContent = target.sub;
    overlay.classList.add('active');

    setTimeout(() => {
      Object.values(this.worlds).forEach((w) => {
        if (w.group) w.group.visible = w.id === worldId;
      });
      this.scene.background.setHex(target.skyHex);
      this.scene.fog = new THREE.FogExp2(target.fogHex, 0.0055);
      this.activeId = worldId;
      state.world = worldId;

      player.x = target.spawn.x;
      player.y = target.spawn.y;
      player.z = target.spawn.z;
      player.vy = 0;
      player.grounded = true;
      player.rotY = target.spawn.rotY || 0;
      player.target = null;

      maxPos.x = player.x + 1.5;
      maxPos.y = player.y + 1.5;
      maxPos.z = player.z + 1.2;

      if (onSwapped) onSwapped(target);
    }, 520);

    setTimeout(() => {
      overlay.classList.remove('active');
      state.transitioning = false;
    }, 1100);
  }

  refreshSignboards(state) {
    this.signUpdaters.forEach((fn) => fn(state));
  }
}

export function createTextSprite(text, bgColor = 'rgba(10,18,38,0.9)', fgColor = '#f8fafc', borderCol = '#38bdf8', scaleW = 4.6) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bgColor;
  ctx.beginPath(); ctx.roundRect(10, 14, 492, 100, 22); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = borderCol; ctx.stroke();
  ctx.fillStyle = fgColor; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = 'bold 34px Inter, sans-serif';
  ctx.fillText(text, 256, 65, 456);
  const tex = new THREE.CanvasTexture(canvas);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sp.scale.set(scaleW, scaleW * 0.25, 1);
  return sp;
}

export function createPortalSignboard(meta, getStatusFn) {
  const canvas = document.createElement('canvas');
  canvas.width = 560; canvas.height = 240;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sprite.scale.set(8.2, 3.5, 1);

  const redraw = (state) => {
    const status = getStatusFn(state);
    ctx.clearRect(0, 0, 560, 240);

    // Giant Numeral Badge at Top
    ctx.fillStyle = meta.color;
    ctx.beginPath(); ctx.arc(280, 38, 30, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#091124'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'bold 34px Inter, sans-serif';
    ctx.fillText(String(meta.id), 280, 40);

    // Card Signboard
    ctx.fillStyle = 'rgba(10, 18, 38, 0.94)';
    ctx.beginPath(); ctx.roundRect(10, 74, 540, 156, 22); ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = meta.color; ctx.stroke();

    ctx.fillStyle = meta.color;
    ctx.font = 'bold 25px Inter, sans-serif';
    ctx.fillText(`PILLAR ${meta.id} • ${meta.zone.toUpperCase()}`, 280, 110);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.fillText(meta.hook, 280, 146);

    ctx.fillStyle = status.bg;
    ctx.beginPath(); ctx.roundRect(75, 168, 410, 46, 23); ctx.fill();
    ctx.fillStyle = status.fg;
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.fillText(status.label, 280, 192);

    tex.needsUpdate = true;
  };

  return { sprite, redraw };
}

export function buildPortalArch(world, { x, z, rotY, colorHex, label, targetWorld, gateId = null, meta = null, worldMgr = null, stateRef = null, onLocked = null }) {
  const g = new THREE.Group();
  [-2.2, 2.2].forEach((ox) => {
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.35, 0.45, 5.0, 12),
      new THREE.MeshLambertMaterial({ color: 0x3b4d63 })
    );
    post.position.set(ox, 2.5, 0); post.castShadow = true; g.add(post);
  });
  const arch = new THREE.Mesh(
    new THREE.TorusGeometry(2.2, 0.3, 10, 24, Math.PI),
    new THREE.MeshLambertMaterial({ color: 0x3b4d63 })
  );
  arch.position.set(0, 4.8, 0); g.add(arch);

  const vortex = new THREE.Mesh(
    new THREE.CircleGeometry(2.1, 28),
    new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide, transparent: true, opacity: 0.68 })
  );
  vortex.position.set(0, 2.6, 0); g.add(vortex);

  let lockMesh = null;
  if (gateId) {
    lockMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.85, 0),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.9 })
    );
    lockMesh.position.set(0, 2.6, 0.25); g.add(lockMesh);
    world.colliders.push({ x, z, r: 2.4, gateId });
  }

  if (meta && worldMgr) {
    const sign = createPortalSignboard(meta, (st) => {
      if (st.completedPillars[meta.id]) return { label: '✅ MASTERED — REPLAY', bg: '#065f46', fg: '#a7f3d0' };
      if (st.unlockedPillar >= meta.id) return { label: '🟢 OPEN — ENTER', bg: '#0284c7', fg: '#ffffff' };
      return { label: `🔒 LOCKED — Complete Pillar ${meta.id - 1}`, bg: '#334155', fg: '#fbbf24' };
    });
    sign.sprite.position.set(0, 8.8, 0);
    g.add(sign.sprite);
    worldMgr.signUpdaters.push(sign.redraw);
    if (stateRef) sign.redraw(stateRef);
  }

  g.position.set(x, 0, z); g.rotation.y = rotY;
  world.group.add(g);

  world.interactables.push({
    id: `portal_${world.id}_${targetWorld}`,
    x, y: 1.5, z, radius: 3.8,
    label: () => (gateId && stateRef && stateRef.unlockedPillar < gateId)
      ? `Portal ${gateId} Locked (Complete Pillar ${gateId - 1})`
      : label,
    action: () => {
      if (gateId && stateRef && stateRef.unlockedPillar < gateId) {
        if (onLocked) onLocked(gateId);
      } else {
        worldMgr.enterWorld(targetWorld, stateRef, world.playerRef, world.maxRef, world.onEnterCallback);
      }
    }
  });

  return { group: g, vortex, lockMesh };
}
