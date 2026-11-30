import * as THREE from 'three';

export function testWebGL() {
  const c = document.createElement('canvas');
  for (const o of [
    { antialias: true },
    { antialias: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: false }
  ]) {
    try {
      if (c.getContext('webgl2', o) || c.getContext('webgl', o) || c.getContext('experimental-webgl', o)) return o;
    } catch {}
  }
  return null;
}

export function createEngine(hostEl) {
  const glOpts = testWebGL();
  let useWebGL = false;
  let renderer = null;
  let swCanvas = null;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x4da8da);
  scene.fog = new THREE.FogExp2(0x7ec8e3, 0.0065);

  const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.2, 260);
  camera.position.set(0, 18, 36);

  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x2e7d5b, 0.85);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff7ed, 0.88);
  sunLight.position.set(38, 64, 32);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  const d = 56;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  scene.add(sunLight);

  hostEl.innerHTML = '';
  if (glOpts) {
    try {
      renderer = new THREE.WebGLRenderer({ ...glOpts, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
        renderer.outputColorSpace = THREE.SRGBColorSpace;
      }
      hostEl.appendChild(renderer.domElement);
      useWebGL = true;
    } catch {
      useWebGL = false;
    }
  }

  if (!useWebGL) {
    swCanvas = document.createElement('canvas');
    swCanvas.width = window.innerWidth;
    swCanvas.height = window.innerHeight;
    hostEl.appendChild(swCanvas);
  }

  const resize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    if (useWebGL && renderer) {
      renderer.setSize(window.innerWidth, window.innerHeight);
    } else if (swCanvas) {
      swCanvas.width = window.innerWidth;
      swCanvas.height = window.innerHeight;
    }
  };

  return {
    useWebGL,
    renderer,
    swCanvas,
    domElement: useWebGL ? renderer.domElement : swCanvas,
    scene,
    camera,
    hemiLight,
    sunLight,
    resize
  };
}

export function renderSoftwareFallback(swCanvas, world, player, camYaw, camPitch, camDist, elapsed) {
  if (!swCanvas || !world) return;
  const ctx = swCanvas.getContext('2d');
  const w = swCanvas.width, h = swCanvas.height;
  ctx.fillStyle = '#' + world.skyHex.toString(16).padStart(6, '0');
  ctx.fillRect(0, 0, w, h * 0.54);
  ctx.fillStyle = world.id === 'hub' ? '#2e7d5b' : '#1e3a5f';
  ctx.fillRect(0, h * 0.54, w, h * 0.46);

  const cx = player.x + Math.sin(camYaw) * camDist;
  const cy = player.y + 7.5;
  const cz = player.z + Math.cos(camYaw) * camDist;
  function proj(wx, wy, wz) {
    const dx = wx - cx, dy = wy - cy, dz = wz - cz;
    const cosY = Math.cos(-camYaw), sinY = Math.sin(-camYaw);
    const rx = dx * cosY - dz * sinY, rz = dx * sinY + dz * cosY;
    const cosP = Math.cos(camPitch), sinP = Math.sin(camPitch);
    const ry = dy * cosP + rz * sinP, tz = -dy * sinP + rz * cosP;
    if (tz >= -0.8) return null;
    const f = (h * 0.85) / -tz;
    return { x: w / 2 + rx * f, y: h / 2 - ry * f, s: f, z: -tz };
  }

  const pts = [];
  world.interactables.forEach((it) => {
    if (it.visibleFn && !it.visibleFn()) return;
    const p = proj(it.x, (it.y || 1) + Math.sin(elapsed * 2) * 0.15, it.z);
    if (p) pts.push({ z: p.z, p, col: it.id.includes('portal') ? '#f59e0b' : '#06e6ff', r: Math.max(8, p.s * 0.55) });
  });
  const pp = proj(player.x, player.y + 1.1, player.z);
  if (pp) pts.push({ z: pp.z, p: pp, col: '#38bdf8', r: Math.max(10, pp.s * 0.65) });
  pts.sort((a, b) => b.z - a.z).forEach((d) => {
    ctx.fillStyle = d.col; ctx.beginPath(); ctx.arc(d.p.x, d.p.y, d.r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
  });
}
