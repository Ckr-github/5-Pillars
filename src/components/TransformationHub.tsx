import React, { useMemo, useState } from 'react';
import * as THREE from 'three';
import { ArrowRight, CheckCircle2, Lock, Sparkles, Trophy } from 'lucide-react';
import { PILLARS } from '../data/courseData';
import { GameState, PillarId, ScreenId } from '../types/game';
import { ThreeViewport } from './ThreeViewport';

interface TransformationHubProps {
  state: GameState;
  allPillarsCompleted: boolean;
  onEnterPillar: (id: PillarId) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const TransformationHub: React.FC<TransformationHubProps> = ({
  state,
  allPillarsCompleted,
  onEnterPillar,
  onNavigate,
}) => {
  const [selectedId, setSelectedId] = useState<PillarId>(
    Math.min(5, state.unlockedPillar) as PillarId
  );
  const [nearbyPillar, setNearbyPillar] = useState<PillarId | null>(null);

  const selectedMeta = useMemo(
    () => PILLARS.find((p) => p.id === selectedId)!,
    [selectedId]
  );

  const isUnlocked = (id: PillarId) => state.demoUnlockAll || id <= state.unlockedPillar;

  return (
    <div className="pillar-layout">
      <div className="glass-panel pillar-header-bar">
        <div>
          <span className="badge-chip">
            <Sparkles size={12} />
            Central 3D Transformation Hub
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: '6px 0 2px' }}>
            Explore the Five Pillars Nexus
          </h2>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)' }}>
            Walk with <strong>WASD / Arrow Keys</strong> or click any 3D Pillar Shrine to inspect and launch its mission.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {allPillarsCompleted && (
            <button className="btn btn-gold" onClick={() => onNavigate('certificate')}>
              <Trophy size={15} />
              View Certification & Three Sets of Five
            </button>
          )}
        </div>
      </div>

      <div className="hybrid-grid">
        <div className="canvas-stage">
          <div className="canvas-overlay-top">
            <div className="hud-float-card">
              <strong>Controls:</strong> WASD / Arrows to walk · Click shrine to select
            </div>
            {nearbyPillar && (
              <div className="hud-float-card" style={{ borderColor: '#38bdf8' }}>
                Near <strong>Pillar {nearbyPillar}</strong> —{' '}
                {isUnlocked(nearbyPillar) ? (
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ marginLeft: 8 }}
                    onClick={() => onEnterPillar(nearbyPillar)}
                  >
                    Enter Zone
                  </button>
                ) : (
                  <span style={{ color: '#fb7185' }}>Complete Pillar {nearbyPillar - 1} first</span>
                )}
              </div>
            )}
          </div>

          <ThreeViewport
            height={560}
            deps={[state.unlockedPillar, state.demoUnlockAll, state.completedPillars]}
            setupScene={({ scene, camera, createPlayerAvatar, createTextSprite, onFrame, onClick }) => {
              const ambient = new THREE.AmbientLight(0x94a3b8, 0.9);
              scene.add(ambient);
              const dir = new THREE.DirectionalLight(0xe0f2fe, 1.4);
              dir.position.set(12, 22, 14);
              dir.castShadow = true;
              scene.add(dir);

              // Cyber floor disc + grid
              const floor = new THREE.Mesh(
                new THREE.CylinderGeometry(16, 16, 0.4, 48),
                new THREE.MeshStandardMaterial({ color: 0x0b132b, metalness: 0.4, roughness: 0.7 })
              );
              floor.position.y = -0.2;
              floor.receiveShadow = true;
              scene.add(floor);

              const grid = new THREE.GridHelper(32, 32, 0x38bdf8, 0x1e293b);
              grid.position.y = 0.02;
              scene.add(grid);

              // Central TCS^AI Energy Core
              const coreMat = new THREE.MeshStandardMaterial({
                color: 0x38bdf8,
                emissive: 0x0284c7,
                emissiveIntensity: 1.1,
                wireframe: true,
              });
              const centerCore = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 1), coreMat);
              centerCore.position.set(0, 2.2, 0);
              scene.add(centerCore);

              const coreRing = new THREE.Mesh(
                new THREE.TorusGeometry(2.1, 0.06, 12, 48),
                new THREE.MeshBasicMaterial({ color: 0x818cf8 })
              );
              coreRing.rotation.x = Math.PI / 2;
              coreRing.position.y = 0.1;
              scene.add(coreRing);

              // Five Pillar Shrines arranged in a pentagon
              const shrines: {
                id: PillarId;
                pos: THREE.Vector3;
                beacon: THREE.Mesh;
                mesh: THREE.Mesh;
              }[] = [];

              PILLARS.forEach((p, idx) => {
                const angle = (idx / 5) * Math.PI * 2 - Math.PI / 2;
                const radius = 9.2;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius;
                const unlocked = state.demoUnlockAll || p.id <= state.unlockedPillar;
                const done = state.completedPillars[p.id] !== null;
                const colorHex = new THREE.Color(p.accentColor).getHex();

                const pad = new THREE.Mesh(
                  new THREE.CylinderGeometry(1.7, 2.0, 0.35, 24),
                  new THREE.MeshStandardMaterial({
                    color: unlocked ? 0x172554 : 0x1e293b,
                    emissive: done ? 0x059669 : unlocked ? colorHex : 0x000000,
                    emissiveIntensity: done ? 0.45 : unlocked ? 0.25 : 0,
                  })
                );
                pad.position.set(x, 0.18, z);
                pad.userData = { pillarId: p.id };
                scene.add(pad);

                const monolith = new THREE.Mesh(
                  new THREE.BoxGeometry(1.2, 3.0, 1.2),
                  new THREE.MeshStandardMaterial({
                    color: unlocked ? colorHex : 0x334155,
                    emissive: unlocked ? colorHex : 0x0f172a,
                    emissiveIntensity: unlocked ? 0.35 : 0.05,
                    metalness: 0.5,
                    roughness: 0.3,
                  })
                );
                monolith.position.set(x, 1.85, z);
                monolith.castShadow = true;
                monolith.userData = { pillarId: p.id };
                scene.add(monolith);

                const beacon = new THREE.Mesh(
                  new THREE.OctahedronGeometry(0.5, 0),
                  new THREE.MeshStandardMaterial({
                    color: done ? 0x34d399 : unlocked ? colorHex : 0x64748b,
                    emissive: done ? 0x10b981 : unlocked ? colorHex : 0x000000,
                    emissiveIntensity: unlocked ? 1.2 : 0.1,
                  })
                );
                beacon.position.set(x, 4.1, z);
                beacon.userData = { pillarId: p.id };
                scene.add(beacon);

                const statusTag = done ? '✓ ' : unlocked ? '' : '🔒 ';
                const label = createTextSprite(`${statusTag}P${p.id}: ${p.shortTitle}`);
                label.position.set(x, 5.2, z);
                scene.add(label);

                // Connecting energy beam to center
                const pts = [new THREE.Vector3(0, 0.2, 0), new THREE.Vector3(x, 0.2, z)];
                const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
                const lineMat = new THREE.LineBasicMaterial({
                  color: done ? 0x34d399 : unlocked ? colorHex : 0x334155,
                  transparent: true,
                  opacity: unlocked ? 0.75 : 0.25,
                });
                scene.add(new THREE.Line(lineGeo, lineMat));

                shrines.push({ id: p.id, pos: new THREE.Vector3(x, 0, z), beacon, mesh: monolith });
              });

              const player = createPlayerAvatar(0x38bdf8);
              player.position.set(0, 0, 3.6);
              scene.add(player);

              let currentNear: PillarId | null = null;

              onClick((raycaster) => {
                const hits = raycaster.intersectObjects(scene.children, false);
                for (const h of hits) {
                  const pid = h.object.userData?.pillarId as PillarId | undefined;
                  if (pid) {
                    setSelectedId(pid);
                    // Smoothly move player toward clicked shrine
                    const target = shrines.find((s) => s.id === pid);
                    if (target) {
                      const dirVec = target.pos.clone().normalize().multiplyScalar(6.4);
                      player.position.set(dirVec.x, 0, dirVec.z);
                    }
                    break;
                  }
                }
              });

              onFrame((dt, elapsed, keys) => {
                centerCore.rotation.y += dt * 0.6;
                centerCore.rotation.x = Math.sin(elapsed * 0.7) * 0.25;
                shrines.forEach((s, i) => {
                  s.beacon.rotation.y += dt * 1.4;
                  s.beacon.position.y = 4.1 + Math.sin(elapsed * 2 + i) * 0.18;
                });

                const speed = 7.5;
                let dx = 0;
                let dz = 0;
                if (keys.has('w') || keys.has('arrowup')) dz -= 1;
                if (keys.has('s') || keys.has('arrowdown')) dz += 1;
                if (keys.has('a') || keys.has('arrowleft')) dx -= 1;
                if (keys.has('d') || keys.has('arrowright')) dx += 1;

                if (dx !== 0 || dz !== 0) {
                  const move = new THREE.Vector3(dx, 0, dz).normalize().multiplyScalar(speed * dt);
                  player.position.add(move);
                  const distFromOrigin = player.position.length();
                  if (distFromOrigin > 14) {
                    player.position.setLength(14);
                  }
                  player.rotation.y = Math.atan2(move.x, move.z);
                }

                // Proximity check
                let found: PillarId | null = null;
                for (const s of shrines) {
                  if (player.position.distanceTo(s.pos) < 3.4) {
                    found = s.id;
                    break;
                  }
                }
                if (found !== currentNear) {
                  currentNear = found;
                  setNearbyPillar(found);
                  if (found) setSelectedId(found);
                }

                // Follow camera smoothly
                const camTarget = new THREE.Vector3(
                  player.position.x * 0.55,
                  11.5,
                  player.position.z * 0.55 + 15.5
                );
                camera.position.lerp(camTarget, 0.08);
                camera.lookAt(player.position.x * 0.6, 1.5, player.position.z * 0.6);
              });
            }}
          />

          <div className="canvas-overlay-bottom">
            <div className="hud-float-card">
              Sequential Progression: Complete each pillar to unlock the next & earn Artifacts.
            </div>
          </div>
        </div>

        <aside className="glass-panel side-blueprint-panel">
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {PILLARS.map((p) => {
              const unlocked = isUnlocked(p.id);
              const done = state.completedPillars[p.id] !== null;
              return (
                <button
                  key={p.id}
                  className={`btn btn-sm ${selectedId === p.id ? 'btn-primary' : ''}`}
                  onClick={() => setSelectedId(p.id)}
                  style={{
                    borderColor: done ? '#34d399' : selectedId === p.id ? p.accentColor : undefined,
                  }}
                >
                  {done ? <CheckCircle2 size={13} color="#34d399" /> : !unlocked ? <Lock size={13} /> : null}
                  P{p.id}
                </button>
              );
            })}
          </div>

          <div
            className="glass-card"
            style={{
              padding: 18,
              borderTop: `3px solid ${selectedMeta.accentColor}`,
            }}
          >
            <div style={{ fontSize: 11.5, fontWeight: 700, color: selectedMeta.accentColor }}>
              PILLAR {selectedMeta.id} · {selectedMeta.zoneName.toUpperCase()}
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, margin: '6px 0 4px' }}>
              {selectedMeta.title}
            </h3>
            <p style={{ margin: '0 0 12px', fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {selectedMeta.summaryLine}
            </p>

            <div style={{ display: 'grid', gap: 8, fontSize: 12.5 }}>
              <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(15,23,42,0.7)' }}>
                <strong style={{ color: '#7dd3fc' }}>Learning Modality:</strong> {selectedMeta.learningModality}
              </div>
              <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(15,23,42,0.7)' }}>
                <strong style={{ color: '#c084fc' }}>3D Gameplay:</strong> {selectedMeta.gameplayName}
              </div>
              <div style={{ padding: '8px 10px', borderRadius: 8, background: 'rgba(15,23,42,0.7)' }}>
                <strong style={{ color: '#fde68a' }}>Rewards:</strong> 🏆 {selectedMeta.badgeName} ·{' '}
                {selectedMeta.rewardCoins} Coins · {selectedMeta.rewardXp} XP · Artifact: {selectedMeta.artifactName}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
              {selectedMeta.coreConcepts.map((c) => (
                <span key={c} className="badge-chip" style={{ fontSize: 10.5, textTransform: 'none' }}>
                  {c}
                </span>
              ))}
            </div>

            <div style={{ marginTop: 16, display: 'flex', gap: 10 }}>
              {isUnlocked(selectedMeta.id) ? (
                <button
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  onClick={() => onEnterPillar(selectedMeta.id)}
                >
                  {state.completedPillars[selectedMeta.id] ? 'Replay Pillar Zone' : `Launch Pillar ${selectedMeta.id}`}
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button className="btn" disabled style={{ flex: 1 }}>
                  <Lock size={15} />
                  Complete Pillar {selectedMeta.id - 1} to Unlock
                </button>
              )}
            </div>
          </div>

          {state.completedPillars[selectedMeta.id] && (
            <div className="glass-card" style={{ padding: 14, borderColor: 'rgba(52,211,153,0.4)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#34d399' }}>
                ✓ PILLAR MASTERED
              </div>
              <div style={{ fontSize: 13, marginTop: 4 }}>
                Score: <strong>{state.completedPillars[selectedMeta.id]!.score}</strong> /{' '}
                {state.completedPillars[selectedMeta.id]!.maxScore} · Artifact:{' '}
                <strong>{selectedMeta.artifactName}</strong>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
