import * as THREE from 'three';

export class AmbientLifeSystem {
  constructor() {
    this.birds = [];
    this.swayingTrees = [];
    this.clouds = [];
    this.sparkles = [];
    this.waterMeshes = [];
    this.fountains = [];
    this.strollers = [];
    this.bursts = [];
  }

  addBirdFlock(group, count = 14, center = [0, 18, 0], radius = 32) {
    const bodyMat = new THREE.MeshLambertMaterial({ color: 0xf8fafc });
    const wingMat = new THREE.MeshLambertMaterial({ color: 0xbae6fd, side: THREE.DoubleSide });
    for (let i = 0; i < count; i++) {
      const bird = new THREE.Group();
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.55, 6), bodyMat);
      body.rotation.x = Math.PI / 2;
      bird.add(body);

      const wingL = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.22), wingMat);
      wingL.position.set(-0.26, 0.02, 0); wingL.rotation.x = -Math.PI / 2;
      bird.add(wingL);
      const wingR = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.22), wingMat);
      wingR.position.set(0.26, 0.02, 0); wingR.rotation.x = -Math.PI / 2;
      bird.add(wingR);

      bird.userData = {
        cx: center[0], cy: center[1] + (i % 4) * 1.5, cz: center[2],
        r: radius + (i % 4) * 4, speed: 0.24 + (i % 3) * 0.05,
        angle: (i / count) * Math.PI * 2, wingL, wingR, flapPhase: i * 0.8
      };
      group.add(bird);
      this.birds.push(bird);
    }
  }

  addLushTree(group, x, z, leavesHex = 0x10b981, scale = 1) {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24 * scale, 0.38 * scale, 1.8 * scale, 10),
      new THREE.MeshLambertMaterial({ color: 0x78350f })
    );
    trunk.position.y = 0.9 * scale; trunk.castShadow = true;
    tree.add(trunk);

    const foliage = new THREE.Group();
    foliage.position.y = 1.7 * scale;
    const mat = new THREE.MeshLambertMaterial({ color: leavesHex });
    [
      [0, 0.75 * scale, 0, 1.4 * scale],
      [-0.5 * scale, 1.25 * scale, 0.22 * scale, 0.95 * scale],
      [0.48 * scale, 1.3 * scale, -0.22 * scale, 0.92 * scale],
      [0, 1.72 * scale, 0, 0.85 * scale]
    ].forEach(([lx, ly, lz, r]) => {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), mat);
      puff.position.set(lx, ly, lz); puff.castShadow = true;
      foliage.add(puff);
    });
    tree.add(foliage);
    tree.position.set(x, 0, z);
    group.add(tree);

    this.swayingTrees.push({ foliage, phase: x * 0.25 + z * 0.19 });
    return tree;
  }

  addFlowerPatch(group, x, z, count = 5) {
    const colors = [0xfde047, 0xf472b6, 0x38bdf8, 0xfb923c];
    for (let i = 0; i < count; i++) {
      const fl = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 6, 6),
        new THREE.MeshBasicMaterial({ color: colors[i % colors.length] })
      );
      fl.position.set(x + (Math.random() - 0.5) * 2.2, 0.16, z + (Math.random() - 0.5) * 2.2);
      group.add(fl);
    }
  }

  addFountainParticles(group, x, y, z, count = 18, colorHex = 0xbae6fd) {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (let i = 0; i < count; i++) {
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 6), mat);
      const a = (i / count) * Math.PI * 2;
      drop.userData = { cx: x, cy: y, cz: z, angle: a, phase: i * 0.4 };
      group.add(drop);
      this.fountains.push(drop);
    }
  }

  addStrollingNPC(group, createNpcFn, pathPts, coatHex, trimHex, speed = 2.2) {
    const npc = createNpcFn(coatHex, trimHex);
    npc.position.set(pathPts[0][0], 0, pathPts[0][1]);
    group.add(npc);
    this.strollers.push({ mesh: npc, pts: pathPts, idx: 0, speed, walkPhase: Math.random() * 6 });
    return npc;
  }

  addClouds(group, count = 8, y = 30) {
    const mat = new THREE.MeshLambertMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.84 });
    for (let i = 0; i < count; i++) {
      const c = new THREE.Group();
      [[-1.4, 0, 0, 1.3], [0, 0.4, 0, 1.6], [1.5, -0.05, 0, 1.2]].forEach(([px, py, pz, r]) => {
        const p = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 10), mat);
        p.position.set(px, py, pz); c.add(p);
      });
      c.position.set((i - count / 2) * 20, y + (i % 3) * 2.5, -45 + (i % 4) * 24);
      c.userData.speed = 0.85 + (i % 3) * 0.35;
      group.add(c);
      this.clouds.push(c);
    }
  }

  addSparkleCluster(group, count = 26, colorHex = 0xfde047, center = [0, 2, 0], spread = 24) {
    const mat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), mat);
      const bx = center[0] + (Math.random() - 0.5) * spread * 2;
      const by = center[1] + Math.random() * 3.8;
      const bz = center[2] + (Math.random() - 0.5) * spread * 2;
      m.position.set(bx, by, bz);
      m.userData = { bx, by, bz, phase: Math.random() * 6.28 };
      group.add(m);
      this.sparkles.push(m);
    }
  }

  addWaterSurface(group, w, d, x, y, z, colorHex = 0x0ea5e9) {
    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d, 12, 12),
      new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.15, metalness: 0.25, transparent: true, opacity: 0.86 })
    );
    water.rotation.x = -Math.PI / 2;
    water.position.set(x, y, z);
    group.add(water);
    this.waterMeshes.push({ mesh: water, baseY: y });
    return water;
  }

  spawnBurst(scene, x, y, z, colorHex = 0x10b981, count = 14) {
    if (!scene) return;
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.14, 0.14),
        new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? colorHex : 0xfde047 })
      );
      m.position.set(x, y + 0.3, z);
      const a = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 4.5;
      m.userData = { vx: Math.cos(a) * spd, vy: 3.5 + Math.random() * 4.5, vz: Math.sin(a) * spd, life: 0.85 };
      scene.add(m);
      this.bursts.push({ mesh: m, parent: scene });
    }
  }

  update(dt, elapsed) {
    // Figure-8 soaring bird loops
    this.birds.forEach((b) => {
      const u = b.userData;
      u.angle += dt * u.speed;
      const nx = u.cx + Math.sin(u.angle) * u.r;
      const nz = u.cz + Math.sin(u.angle * 2) * (u.r * 0.48);
      b.position.set(nx, u.cy + Math.sin(elapsed * 2 + u.flapPhase) * 0.45, nz);
      b.rotation.y = Math.atan2(Math.cos(u.angle) * u.r, Math.cos(u.angle * 2) * u.r * 0.96);
      const flap = Math.sin(elapsed * 9 + u.flapPhase) * 0.55;
      u.wingL.rotation.z = flap;
      u.wingR.rotation.z = -flap;
    });

    this.swayingTrees.forEach((t) => {
      t.foliage.rotation.z = Math.sin(elapsed * 1.4 + t.phase) * 0.045;
      t.foliage.rotation.x = Math.cos(elapsed * 1.1 + t.phase) * 0.03;
    });

    this.clouds.forEach((c) => {
      c.position.x += dt * c.userData.speed;
      if (c.position.x > 80) c.position.x = -80;
    });

    this.sparkles.forEach((s) => {
      const u = s.userData;
      s.position.y = u.by + Math.sin(elapsed * 1.8 + u.phase) * 0.45;
      s.position.x = u.bx + Math.cos(elapsed * 1.1 + u.phase) * 0.35;
    });

    this.waterMeshes.forEach((w) => {
      w.mesh.position.y = w.baseY + Math.sin(elapsed * 2.1) * 0.035;
    });

    this.fountains.forEach((d) => {
      const u = d.userData;
      const t = (elapsed * 1.2 + u.phase) % 1;
      const r = t * 2.4;
      d.position.set(u.cx + Math.cos(u.angle) * r, u.cy + Math.sin(t * Math.PI) * 2.2, u.cz + Math.sin(u.angle) * r);
    });

    this.strollers.forEach((st) => {
      if (!st.mesh.parent || !st.mesh.parent.visible) return;
      const target = st.pts[st.idx];
      const dx = target[0] - st.mesh.position.x;
      const dz = target[1] - st.mesh.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.4) {
        st.idx = (st.idx + 1) % st.pts.length;
      } else {
        st.mesh.position.x += (dx / dist) * st.speed * dt;
        st.mesh.position.z += (dz / dist) * st.speed * dt;
        st.mesh.rotation.y = Math.atan2(dx, dz);
        st.walkPhase += dt * 7;
        const u = st.mesh.userData;
        if (u && u.hipL) {
          const sw = Math.sin(st.walkPhase) * 0.45;
          u.hipL.rotation.x = sw; u.hipR.rotation.x = -sw;
          u.armL.rotation.x = -sw * 0.6; u.armR.rotation.x = sw * 0.6;
        }
      }
    });

    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const item = this.bursts[i];
      const u = item.mesh.userData;
      u.life -= dt;
      u.vy -= 14 * dt;
      item.mesh.position.x += u.vx * dt;
      item.mesh.position.y += u.vy * dt;
      item.mesh.position.z += u.vz * dt;
      item.mesh.rotation.x += dt * 6;
      item.mesh.rotation.y += dt * 6;
      if (u.life <= 0) {
        item.parent.remove(item.mesh);
        item.mesh.geometry.dispose();
        item.mesh.material.dispose();
        this.bursts.splice(i, 1);
      }
    }
  }
}
