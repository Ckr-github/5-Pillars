import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface ThreeSceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  raycaster: THREE.Raycaster;
  pointer: THREE.Vector2;
  /** Helper to create a sleek futuristic TCS avatar group */
  createPlayerAvatar: (accentHex?: number) => THREE.Group;
  /** Helper to create floating glowing label sprite */
  createTextSprite: (text: string, bgColor?: string, textColor?: string) => THREE.Sprite;
  /** Register per-frame update callback */
  onFrame: (cb: (dt: number, elapsed: number, keys: Set<string>) => void) => void;
  /** Register click callback with raycasted pointer coordinates */
  onClick: (cb: (raycaster: THREE.Raycaster, scene: THREE.Scene) => void) => void;
}

interface ThreeViewportProps {
  setupScene: (ctx: ThreeSceneContext) => (() => void) | void;
  deps?: unknown[];
  height?: number | string;
  backgroundHex?: number;
}

export const ThreeViewport: React.FC<ThreeViewportProps> = ({
  setupScene,
  deps = [],
  height = 540,
  backgroundHex = 0x050918,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const h = container.clientHeight || 540;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(backgroundHex);
    scene.fog = new THREE.FogExp2(backgroundHex, 0.018);

    const camera = new THREE.PerspectiveCamera(50, width / h, 0.1, 220);
    camera.position.set(0, 12, 18);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const keys = new Set<string>();

    let frameCallback: ((dt: number, elapsed: number, keys: Set<string>) => void) | null = null;
    let clickCallback: ((raycaster: THREE.Raycaster, scene: THREE.Scene) => void) | null = null;

    const createPlayerAvatar = (accentHex = 0x38bdf8): THREE.Group => {
      const group = new THREE.Group();

      const baseRing = new THREE.Mesh(
        new THREE.RingGeometry(0.55, 0.72, 32),
        new THREE.MeshBasicMaterial({ color: accentHex, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
      );
      baseRing.rotation.x = -Math.PI / 2;
      baseRing.position.y = 0.04;
      group.add(baseRing);

      const torso = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.32, 0.55, 8, 16),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.35 })
      );
      torso.position.y = 0.85;
      torso.castShadow = true;
      group.add(torso);

      const chestCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.14, 0),
        new THREE.MeshStandardMaterial({ color: accentHex, emissive: accentHex, emissiveIntensity: 1.5 })
      );
      chestCore.position.set(0, 0.95, 0.28);
      group.add(chestCore);

      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.25, 20, 20),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.2, roughness: 0.3 })
      );
      head.position.y = 1.55;
      head.castShadow = true;
      group.add(head);

      const visor = new THREE.Mesh(
        new THREE.BoxGeometry(0.34, 0.11, 0.15),
        new THREE.MeshStandardMaterial({ color: accentHex, emissive: accentHex, emissiveIntensity: 1.2 })
      );
      visor.position.set(0, 1.56, 0.2);
      group.add(visor);

      return group;
    };

    const createTextSprite = (
      text: string,
      bgColor = 'rgba(8, 15, 38, 0.88)',
      textColor = '#f8fafc'
    ): THREE.Sprite => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 128;
      const ctx = canvas.getContext('2d')!;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = bgColor;
      const r = 24;
      ctx.beginPath();
      ctx.roundRect(16, 20, 480, 88, r);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
      ctx.stroke();

      ctx.fillStyle = textColor;
      ctx.font = 'bold 34px Space Grotesk, Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 256, 65, 440);

      const texture = new THREE.CanvasTexture(canvas);
      const material = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
      const sprite = new THREE.Sprite(material);
      sprite.scale.set(3.4, 0.85, 1);
      return sprite;
    };

    const ctxObj: ThreeSceneContext = {
      scene,
      camera,
      renderer,
      raycaster,
      pointer,
      createPlayerAvatar,
      createTextSprite,
      onFrame: (cb) => {
        frameCallback = cb;
      },
      onClick: (cb) => {
        clickCallback = cb;
      },
    };

    const userCleanup = setupScene(ctxObj);

    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const key = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
        e.preventDefault();
      }
      keys.add(key);
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keys.delete(e.key.toLowerCase());
    };

    const handlePointerDown = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      if (clickCallback) {
        clickCallback(raycaster, scene);
      }
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const nh = container.clientHeight || 540;
      camera.aspect = w / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(w, nh);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('resize', handleResize);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);

    const clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      if (frameCallback) {
        frameCallback(dt, elapsed, keys);
      }
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      if (typeof userCleanup === 'function') userCleanup();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
        const mat = (obj as THREE.Mesh).material;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: typeof height === 'number' ? `${height}px` : height,
        position: 'relative',
        cursor: 'grab',
      }}
    />
  );
};
