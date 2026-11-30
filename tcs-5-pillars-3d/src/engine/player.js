import * as THREE from 'three';
import { HERO_STYLES } from '../data/roleMatrix.js';

export function createArticulatedHero(styleId = 'cobalt') {
  const st = HERO_STYLES.find((h) => h.id === styleId) || HERO_STYLES[0];
  const root = new THREE.Group();

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.62, 0.78, 28),
    new THREE.MeshBasicMaterial({ color: st.trim, side: THREE.DoubleSide, transparent: true, opacity: 0.78 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.04;
  root.add(ring);

  const pantMat = new THREE.MeshLambertMaterial({ color: st.pants });
  const bootMat = new THREE.MeshLambertMaterial({ color: 0x0f172a });
  const hipL = new THREE.Group(); hipL.position.set(-0.18, 0.85, 0);
  const hipR = new THREE.Group(); hipR.position.set(0.18, 0.85, 0);
  [hipL, hipR].forEach((hip) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.65, 0.26), pantMat);
    leg.position.y = -0.34; leg.castShadow = true; hip.add(leg);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.34), bootMat);
    boot.position.set(0, -0.72, 0.05); boot.castShadow = true; hip.add(boot);
    root.add(hip);
  });

  const torso = new THREE.Group(); torso.position.y = 1.28;
  const jacketMat = new THREE.MeshLambertMaterial({ color: st.jacket });
  const trimMat = new THREE.MeshStandardMaterial({ color: st.trim, emissive: st.trim, emissiveIntensity: 0.65 });
  const jacket = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.84, 0.42), jacketMat);
  jacket.castShadow = true; torso.add(jacket);
  const collar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.26, 0.44), new THREE.MeshLambertMaterial({ color: 0xe2e8f0 }));
  collar.position.y = 0.30; torso.add(collar);
  const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.44), trimMat);
  lapel.position.set(0.18, 0.05, 0); torso.add(lapel);
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.56, 0.24), new THREE.MeshLambertMaterial({ color: 0x334155 }));
  pack.position.set(0, 0.02, -0.30); pack.castShadow = true; torso.add(pack);
  const packStrip = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.04), trimMat);
  packStrip.position.set(0, 0.14, -0.43); torso.add(packStrip);
  root.add(torso);

  const handMat = new THREE.MeshLambertMaterial({ color: 0xf1c27d });
  const armL = new THREE.Group(); armL.position.set(-0.48, 1.62, 0);
  const armR = new THREE.Group(); armR.position.set(0.48, 1.62, 0);
  [armL, armR].forEach((arm) => {
    const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.58, 0.22), jacketMat);
    sleeve.position.y = -0.26; sleeve.castShadow = true; arm.add(sleeve);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), handMat);
    hand.position.y = -0.58; arm.add(hand);
    root.add(arm);
  });

  const headGrp = new THREE.Group(); headGrp.position.y = 1.98;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 14), handMat);
  head.castShadow = true; headGrp.add(head);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const specMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  [-0.11, 0.11].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), eyeMat);
    eye.position.set(ex, 0.03, 0.30); headGrp.add(eye);
    const spec = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), specMat);
    spec.position.set(ex + 0.015, 0.05, 0.34); headGrp.add(spec);
  });
  const hairMat = new THREE.MeshLambertMaterial({ color: st.hair });
  const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.22, 0.66), hairMat);
  hairTop.position.set(0, 0.26, -0.02); headGrp.add(hairTop);
  const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.38, 0.22), hairMat);
  hairBack.position.set(0, 0.06, -0.26); headGrp.add(hairBack);
  const tuft = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.22), hairMat);
  tuft.position.set(0.06, 0.35, 0.16); tuft.rotation.z = -0.2; headGrp.add(tuft);
  root.add(headGrp);

  root.userData = { hipL, hipR, armL, armR, torso, headGrp, jacketMat, trimMat, hairMat, pantMat, ring };
  return root;
}

export function applyHeroStyle(heroRig, pedestalMesh, styleId) {
  const st = HERO_STYLES.find((h) => h.id === styleId) || HERO_STYLES[0];
  if (!heroRig?.userData) return;
  const u = heroRig.userData;
  u.jacketMat.color.setHex(st.jacket);
  u.trimMat.color.setHex(st.trim);
  u.trimMat.emissive.setHex(st.trim);
  u.hairMat.color.setHex(st.hair);
  u.pantMat.color.setHex(st.pants);
  u.ring.material.color.setHex(st.trim);
  if (pedestalMesh) pedestalMesh.material.emissive.setHex(st.trim);
}

export function createNPC(jacketHex, trimHex) {
  const npc = createArticulatedHero('cobalt');
  npc.userData.jacketMat.color.setHex(jacketHex);
  npc.userData.trimMat.color.setHex(trimHex);
  npc.userData.trimMat.emissive.setHex(trimHex);
  const beacon = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.2, 0),
    new THREE.MeshStandardMaterial({ color: trimHex, emissive: trimHex, emissiveIntensity: 0.9 })
  );
  beacon.position.y = 2.65;
  npc.add(beacon);
  return npc;
}

export function createMaxPet() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 18, 18),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.2 })
  );
  g.add(body);
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.18, 0.16), new THREE.MeshLambertMaterial({ color: 0x0f172a }));
  visor.position.set(0, 0.03, 0.30); g.add(visor);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x06e6ff });
  const eyes = [-0.11, 0.11].map((ex) => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), eyeMat);
    e.position.set(ex, 0.03, 0.38); g.add(e);
    return e;
  });
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.48, 0.045, 10, 32),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.8 })
  );
  halo.rotation.x = Math.PI / 2.25; halo.position.y = 0.22; g.add(halo);
  g.userData = { eyes, halo };
  return g;
}

export class MaxSpeechController {
  constructor(el) {
    this.el = el;
    this.hideAt = 0;
  }

  say(text, durationMs = 4500) {
    this.el.textContent = text;
    this.el.classList.remove('hidden');
    this.hideAt = Date.now() + durationMs;
  }

  update(maxWorldPos, camera, useWebGL) {
    if (Date.now() > this.hideAt) {
      this.el.classList.add('hidden');
      return;
    }
    if (!useWebGL || !camera) {
      this.el.style.left = '50%';
      this.el.style.top = '130px';
      return;
    }
    const v = new THREE.Vector3(maxWorldPos.x, maxWorldPos.y + 0.72, maxWorldPos.z);
    v.project(camera);
    if (v.z > 1) {
      this.el.classList.add('hidden');
      return;
    }
    const sx = (v.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-v.y * 0.5 + 0.5) * window.innerHeight;
    this.el.style.left = `${Math.max(140, Math.min(window.innerWidth - 140, sx))}px`;
    this.el.style.top = `${Math.max(85, Math.min(window.innerHeight - 120, sy))}px`;
  }
}

export function animateHeroRig(heroRig, player, dt, elapsed) {
  if (!heroRig) return;
  const u = heroRig.userData;
  let extraY = 0;
  if (player.celebrateT > 0) {
    player.celebrateT -= dt;
    extraY = Math.abs(Math.sin(player.celebrateT * 8)) * 0.65;
    heroRig.rotation.y += dt * 8;
  } else {
    heroRig.rotation.y = player.rotY;
  }

  if (!player.grounded) {
    u.hipL.rotation.x = 0.35;
    u.hipR.rotation.x = -0.25;
    u.armL.rotation.x = -0.85;
    u.armR.rotation.x = -0.85;
  } else if (player.walkPhase > 0) {
    const s = Math.sin(player.walkPhase) * 0.65;
    u.hipL.rotation.x = s;
    u.hipR.rotation.x = -s;
    u.armL.rotation.x = -s * 0.75;
    u.armR.rotation.x = s * 0.75;
    extraY += Math.abs(Math.sin(player.walkPhase)) * 0.08;
  } else {
    u.hipL.rotation.x = 0;
    u.hipR.rotation.x = 0;
    u.armL.rotation.x = 0;
    u.armR.rotation.x = 0;
    u.torso.position.y = 1.28 + Math.sin(elapsed * 2.4) * 0.025;
  }
  heroRig.position.set(player.x, player.y + extraY, player.z);
}
