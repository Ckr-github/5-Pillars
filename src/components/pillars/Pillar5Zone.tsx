import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { CheckCircle2, Globe2, Layers, Sparkles } from 'lucide-react';
import { PillarPhase } from '../../types/game';
import { sound } from '../../utils/sound';
import { ThreeViewport } from '../ThreeViewport';

interface Pillar5ZoneProps {
  phase: PillarPhase;
  onPhaseChange: (phase: PillarPhase) => void;
  onComplete: (score: number, maxScore: number, highlights: string[]) => void;
}

const PARTNER_STATIONS = [
  {
    id: 'enterprise',
    region: 'Enterprise & Domain CoEs',
    color: '#38bdf8',
    hex: 0x38bdf8,
    details:
      'Decades-long enterprise & domain partners (SAP, Salesforce, ServiceNow) are infusing AI out-of-the-box. TCS expands joint Centers of Excellence so solutions leverage built-in AI features seamlessly.',
  },
  {
    id: 'deeptech',
    region: 'Deep Tech Model Pioneers',
    color: '#c084fc',
    hex: 0xc084fc,
    details:
      'Strategic deep-tech alliances with Anthropic, OpenAI, NVIDIA, and Mistral give TCS early access, joint engineering competencies, and full-stack certification across frontier models and accelerated compute.',
  },
  {
    id: 'ainative',
    region: 'AI-Native Ecosystem Startups',
    color: '#34d399',
    hex: 0x34d399,
    details:
      'Many agile AI-first solutions can be plugged straight into client architectures. Rather than reinventing every component, TCS curates and orchestrates AI-native partners inside end-to-end delivery.',
  },
  {
    id: 'hypervault',
    region: 'Build & Acquire · TCS HyperVault',
    color: '#fbbf24',
    hex: 0xfbbf24,
    details:
      'Organic growth alone isn’t enough. TCS follows Build-Partner-Acquire: building TCS HyperVault (gigawatt-scale AI-ready data centers jointly with TPG) and making selective strategic acquisitions.',
  },
];

const PARTNER_CARDS = [
  {
    id: 'card_hypervault',
    name: 'TCS HyperVault Card',
    category: 'Build · Infrastructure',
    stackLayer: '1. Infrastructure & Hardware',
    pos: [-6.5, -5.0],
    color: 0xfbbf24,
    hex: '#fbbf24',
    effect: { risk: -5, cost: 25, innovation: 20, reach: 20 },
  },
  {
    id: 'card_deeptech',
    name: 'Deep Tech Card (OpenAI/Anthropic/NVIDIA)',
    category: 'Partner · Deep Tech',
    stackLayer: '2. Data & Models',
    pos: [6.5, -5.0],
    color: 0xc084fc,
    hex: '#c084fc',
    effect: { risk: 15, cost: 20, innovation: 30, reach: 20 },
  },
  {
    id: 'card_enterprise',
    name: 'Enterprise Domain Card (SAP/SF/ServiceNow)',
    category: 'Partner · Enterprise',
    stackLayer: '3. Frameworks & Tools',
    pos: [0, -6.8],
    color: 0x38bdf8,
    hex: '#38bdf8',
    effect: { risk: -10, cost: 15, innovation: 15, reach: 30 },
  },
  {
    id: 'card_ainative',
    name: 'AI-Native Startup Card',
    category: 'Partner · AI-Native',
    stackLayer: '4. Applications & Agents',
    pos: [-6.5, 5.0],
    color: 0x34d399,
    hex: '#34d399',
    effect: { risk: 20, cost: 10, innovation: 25, reach: 15 },
  },
  {
    id: 'card_acquire',
    name: 'Strategic Acquisition & Physical AI Card',
    category: 'Acquire · Intelligence in Action',
    stackLayer: '5. Intelligence in Action',
    pos: [6.5, 5.0],
    color: 0xf43f5e,
    hex: '#f43f5e',
    effect: { risk: 10, cost: 20, innovation: 25, reach: 25 },
  },
];

const STACK_LAYERS = [
  '1. Infrastructure & Hardware',
  '2. Data & Models',
  '3. Frameworks & Tools',
  '4. Applications & Agents',
  '5. Intelligence in Action',
];

export const Pillar5Zone: React.FC<Pillar5ZoneProps> = ({
  phase,
  onPhaseChange,
  onComplete,
}) => {
  const [stationIdx, setStationIdx] = useState(0);
  const [visitedStations, setVisitedStations] = useState<string[]>(['enterprise']);

  // Gameplay state
  const [collectedCards, setCollectedCards] = useState<string[]>([]);
  const collectedRef = useRef<string[]>([]);
  const [selectedAlliance, setSelectedAlliance] = useState<string[]>([]);
  const [statusFeed, setStatusFeed] = useState(
    'Walk (WASD / Arrows) or click the 5 glowing Partner Nodes around the Global Nexus to collect Partner Cards!'
  );

  useEffect(() => {
    collectedRef.current = collectedCards;
  }, [collectedCards]);

  const visitStation = (idx: number) => {
    sound.click();
    setStationIdx(idx);
    const sid = PARTNER_STATIONS[idx].id;
    setVisitedStations((prev) => (prev.includes(sid) ? prev : [...prev, sid]));
  };

  const toggleAllianceCard = (cardId: string) => {
    sound.click();
    setSelectedAlliance((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  // Compute Risk, Cost, Innovation, Reach from selected alliance cards
  const metrics = selectedAlliance.reduce(
    (acc, id) => {
      const c = PARTNER_CARDS.find((x) => x.id === id);
      if (!c) return acc;
      return {
        risk: Math.max(5, Math.min(100, acc.risk + c.effect.risk)),
        cost: Math.min(100, acc.cost + c.effect.cost),
        innovation: Math.min(100, acc.innovation + c.effect.innovation),
        reach: Math.min(100, acc.reach + c.effect.reach),
      };
    },
    { risk: 20, cost: 10, innovation: 0, reach: 0 }
  );

  const coveredLayers = STACK_LAYERS.filter((layer) =>
    selectedAlliance.some((id) => PARTNER_CARDS.find((c) => c.id === id)?.stackLayer === layer)
  );

  const strategyReady =
    collectedCards.length === 5 &&
    coveredLayers.length === 5 &&
    metrics.innovation >= 80 &&
    metrics.reach >= 80 &&
    metrics.risk <= 65;

  const handleCompletePillar5 = () => {
    onComplete(300, 300, [
      'Collected all 5 Global Partner Cards in the 3D Ecosystem Nexus',
      'Orchestrated all 5 Layers of Infrastructure to Intelligence',
      `Balanced Alliance Strategy (Risk ${metrics.risk}%, Innovation ${metrics.innovation}%, Reach ${metrics.reach}%)`,
    ]);
  };

  if (phase === 'learning') {
    const st = PARTNER_STATIONS[stationIdx];
    return (
      <div className="glass-panel" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span className="badge-chip">
              <Globe2 size={13} />
              Global Ecosystem Nexus · Interactive Partner Stations
            </span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: '8px 0 4px' }}>
              Build · Partner · Acquire & Full-Stack AI (Infrastructure to Intelligence)
            </h3>
          </div>
          <div className="hud-pill gold">Stations Explored: {visitedStations.length}/4</div>
        </div>

        <div className="hybrid-grid" style={{ minHeight: 370, marginTop: 14 }}>
          <div className="canvas-stage" style={{ minHeight: 370 }}>
            <ThreeViewport
              height={370}
              deps={[stationIdx]}
              setupScene={({ scene, camera, onFrame }) => {
                scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
                const dir = new THREE.DirectionalLight(0xfbbf24, 1.4);
                dir.position.set(8, 12, 10);
                scene.add(dir);

                const globe = new THREE.Mesh(
                  new THREE.SphereGeometry(2.1, 24, 24),
                  new THREE.MeshStandardMaterial({
                    color: 0x0ea5e9,
                    emissive: 0x0369a1,
                    emissiveIntensity: 0.45,
                    wireframe: true,
                  })
                );
                globe.position.set(0, 1.8, 0);
                scene.add(globe);

                const ring = new THREE.Mesh(
                  new THREE.TorusGeometry(3.2, 0.05, 12, 48),
                  new THREE.MeshBasicMaterial({ color: new THREE.Color(st.color).getHex() })
                );
                ring.rotation.x = Math.PI / 2.4;
                ring.position.set(0, 1.8, 0);
                scene.add(ring);

                camera.position.set(0, 3.2, 7.6);
                camera.lookAt(0, 1.7, 0);

                onFrame((dt) => {
                  globe.rotation.y += dt * 0.45;
                  ring.rotation.z += dt * 0.6;
                });
              }}
            />
          </div>

          <div className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {PARTNER_STATIONS.map((s, idx) => (
                <button
                  key={s.id}
                  className={`btn btn-sm ${stationIdx === idx ? 'btn-primary' : ''}`}
                  onClick={() => visitStation(idx)}
                >
                  {visitedStations.includes(s.id) && <CheckCircle2 size={13} color="#34d399" />}
                  {s.region.split(' ')[0]}
                </button>
              ))}
            </div>

            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 19, margin: '4px 0 0', color: st.color }}>
              {st.region}
            </h4>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
              {st.details}
            </p>

            <div style={{ padding: 12, borderRadius: 10, background: 'rgba(251, 191, 36, 0.1)', border: '1px solid rgba(251, 191, 36, 0.3)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#fde68a', marginBottom: 6 }}>
                5 LAYERS OF INFRASTRUCTURE TO INTELLIGENCE:
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Infrastructure & Hardware → Data & Models → Frameworks & Tools → Applications & Agents → Intelligence in Action (Physical & Digital)
              </div>
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {visitedStations.length < 4 ? 'Explore all 4 stations to launch the Alliance Board.' : 'Ecosystem Briefed!'}
              </span>
              <button
                className="btn btn-primary"
                disabled={visitedStations.length < 4}
                onClick={() => onPhaseChange('gameplay')}
              >
                Enter Global Ecosystem Nexus
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="hybrid-grid">
      <div className="canvas-stage">
        <div className="canvas-overlay-top">
          <div className="hud-float-card">
            <strong>Global Nexus Exploration:</strong> Walk (WASD / Arrows) or click Partner Stations · Cards:{' '}
            <strong>{collectedCards.length}/5</strong>
          </div>
        </div>

        <ThreeViewport
          height={560}
          deps={[]}
          setupScene={({ scene, camera, createPlayerAvatar, createTextSprite, onFrame, onClick }) => {
            scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
            const dir = new THREE.DirectionalLight(0xfbbf24, 1.3);
            dir.position.set(10, 18, 12);
            scene.add(dir);

            const floor = new THREE.Mesh(
              new THREE.CylinderGeometry(11, 11, 0.35, 48),
              new THREE.MeshStandardMaterial({ color: 0x0b132b, metalness: 0.4, roughness: 0.65 })
            );
            floor.position.y = -0.2;
            scene.add(floor);
            scene.add(new THREE.GridHelper(22, 22, 0xfbbf24, 0x1e293b));

            const centerStack = new THREE.Mesh(
              new THREE.CylinderGeometry(0.9, 1.3, 2.8, 8),
              new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.6, wireframe: true })
            );
            centerStack.position.set(0, 1.4, 0);
            scene.add(centerStack);

            const stations: { id: string; mesh: THREE.Mesh; pos: THREE.Vector3; name: string }[] = [];
            PARTNER_CARDS.forEach((c) => {
              const mesh = new THREE.Mesh(
                new THREE.BoxGeometry(1.1, 1.5, 0.25),
                new THREE.MeshStandardMaterial({
                  color: c.color,
                  emissive: c.color,
                  emissiveIntensity: 0.95,
                })
              );
              mesh.position.set(c.pos[0], 1.25, c.pos[1]);
              mesh.userData = { cardId: c.id };
              mesh.visible = !collectedRef.current.includes(c.id);
              scene.add(mesh);

              const lbl = createTextSprite(c.category);
              lbl.scale.set(2.9, 0.68, 1);
              lbl.position.set(c.pos[0], 2.5, c.pos[1]);
              lbl.visible = !collectedRef.current.includes(c.id);
              scene.add(lbl);
              mesh.userData.label = lbl;

              stations.push({ id: c.id, mesh, pos: new THREE.Vector3(c.pos[0], 0, c.pos[1]), name: c.name });
            });

            const player = createPlayerAvatar(0xfbbf24);
            player.position.set(0, 0, 3.2);
            scene.add(player);

            const collectCard = (st: (typeof stations)[number]) => {
              if (collectedRef.current.includes(st.id)) return;
              sound.pickup();
              st.mesh.visible = false;
              if (st.mesh.userData.label) st.mesh.userData.label.visible = false;
              const next = [...collectedRef.current, st.id];
              collectedRef.current = next;
              setCollectedCards(next);
              setSelectedAlliance((prev) => (prev.includes(st.id) ? prev : [...prev, st.id]));
              setStatusFeed(`Collected ${st.name}! (${next.length}/5 Partner Cards)`);
            };

            onClick((raycaster) => {
              const hits = raycaster.intersectObjects(stations.map((s) => s.mesh), false);
              if (hits.length > 0) {
                const cid = hits[0].object.userData.cardId;
                const st = stations.find((s) => s.id === cid);
                if (st) {
                  player.position.set(st.pos.x * 0.8, 0, st.pos.z * 0.8);
                  collectCard(st);
                }
              }
            });

            onFrame((dt, elapsed, keys) => {
              centerStack.rotation.y += dt * 0.8;
              stations.forEach((s, i) => {
                if (s.mesh.visible) {
                  s.mesh.rotation.y += dt * 1.6;
                  s.mesh.position.y = 1.25 + Math.sin(elapsed * 2.5 + i) * 0.2;
                }
              });

              let dx = 0;
              let dz = 0;
              if (keys.has('w') || keys.has('arrowup')) dz -= 1;
              if (keys.has('s') || keys.has('arrowdown')) dz += 1;
              if (keys.has('a') || keys.has('arrowleft')) dx -= 1;
              if (keys.has('d') || keys.has('arrowright')) dx += 1;

              if (dx !== 0 || dz !== 0) {
                const move = new THREE.Vector3(dx, 0, dz).normalize().multiplyScalar(8 * dt);
                player.position.add(move);
                if (player.position.length() > 9.5) player.position.setLength(9.5);
                player.rotation.y = Math.atan2(move.x, move.z);
              }

              for (const s of stations) {
                if (!collectedRef.current.includes(s.id) && player.position.distanceTo(s.pos) < 1.9) {
                  collectCard(s);
                }
              }

              camera.position.lerp(new THREE.Vector3(player.position.x * 0.45, 11.5, player.position.z * 0.45 + 14.5), 0.08);
              camera.lookAt(player.position.x * 0.5, 1, player.position.z * 0.5);
            });
          }}
        />

        <div className="canvas-overlay-bottom">
          <div className="hud-float-card" style={{ width: '100%' }}>
            <strong style={{ color: '#fbbf24' }}>Nexus Feed:</strong> {statusFeed}
          </div>
        </div>
      </div>

      <aside className="glass-panel side-blueprint-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 17, fontWeight: 700 }}>
            Alliance Strategy Board
          </div>
          <span className="badge-chip">{coveredLayers.length}/5 Stack Layers</span>
        </div>

        <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
          Collect all 5 Partner Cards in the 3D Nexus, then activate them on your Alliance Strategy Board to cover all 5 Infrastructure-to-Intelligence layers.
        </p>

        <div style={{ display: 'grid', gap: 8 }}>
          {PARTNER_CARDS.map((card) => {
            const collected = collectedCards.includes(card.id);
            const active = selectedAlliance.includes(card.id);
            return (
              <button
                key={card.id}
                className="glass-card"
                disabled={!collected}
                onClick={() => toggleAllianceCard(card.id)}
                style={{
                  padding: '10px 12px',
                  textAlign: 'left',
                  cursor: collected ? 'pointer' : 'not-allowed',
                  opacity: collected ? 1 : 0.45,
                  borderColor: active ? card.hex : undefined,
                  color: '#fff',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 700 }}>
                  <span style={{ color: card.hex }}>{active ? '✅ ' : collected ? '○ ' : '🔒 '}{card.name}</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                  Stack Layer: {card.stackLayer}
                </div>
              </button>
            );
          })}
        </div>

        <div className="glass-card" style={{ padding: 12, display: 'grid', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#fde68a' }}>
            <Layers size={14} />
            Ecosystem Balance Telemetry
          </div>
          {[
            { label: 'Innovation', val: metrics.innovation, color: '#c084fc', target: '≥80%' },
            { label: 'Global Reach', val: metrics.reach, color: '#38bdf8', target: '≥80%' },
            { label: 'Controlled Risk', val: metrics.risk, color: metrics.risk <= 65 ? '#34d399' : '#fb7185', target: '≤65%' },
            { label: 'Ecosystem Cost', val: metrics.cost, color: '#fbbf24', target: 'Full-Stack' },
          ].map((m) => (
            <div key={m.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 3 }}>
                <span>{m.label} ({m.target})</span>
                <strong style={{ color: m.color }}>{m.val}%</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${m.val}%`, background: m.color }} />
              </div>
            </div>
          ))}
        </div>

        <button className="btn btn-gold" disabled={!strategyReady} onClick={handleCompletePillar5}>
          <Sparkles size={16} />
          Orchestrate Full-Stack Ecosystem & Finish Course
        </button>
      </aside>
    </div>
  );
};
