import React, { useState } from 'react';
import * as THREE from 'three';
import { AlertTriangle, CheckCircle2, Compass, HelpCircle, Mountain } from 'lucide-react';
import { PillarPhase } from '../../types/game';
import { sound } from '../../utils/sound';
import { ThreeViewport } from '../ThreeViewport';

interface Pillar2ZoneProps {
  phase: PillarPhase;
  coins: number;
  hasHintChip: boolean;
  onPhaseChange: (phase: PillarPhase) => void;
  onSpendCoins: (amount: number) => boolean;
  onComplete: (score: number, maxScore: number, highlights: string[]) => void;
}

const AUTONOMY_LEVELS = [
  {
    level: 1,
    name: 'Level 1 · Tool',
    split: '90% Human | 10% AI',
    desc: 'Work done by humans using general-purpose AI tools (e.g., drafting code snippets or summaries).',
    serviceExample: 'AD & QET teams start using generative copilots for unit tests and boilerplate.',
  },
  {
    level: 2,
    name: 'Level 2 · Assistant',
    split: '70% Human | 30% AI',
    desc: 'Work done by humans using integrated, specialized AI assistants inside enterprise workflows.',
    serviceExample: 'SAP / Salesforce / ServiceNow engineers use domain-tuned assistants embedded in tickets.',
  },
  {
    level: 3,
    name: 'Level 3 · Supervised Agent',
    split: '50% Human | 50% AI',
    desc: 'Parts of work executed by AI agents under explicit human supervision and guardrails.',
    serviceExample: 'AMS triage agents diagnose incidents and propose fixes for human sign-off.',
  },
  {
    level: 4,
    name: 'Level 4 · Autonomous AI Workforce',
    split: '25% Human | 75% AI',
    desc: 'AI agents execute multi-step workflows autonomously; humans set goals and override when needed.',
    serviceExample: 'Autonomous GBS & Cloud Ops march toward zero tickets by preventing incidents proactively.',
  },
  {
    level: 5,
    name: 'Level 5 · Agentic Enterprise',
    split: '10% Human | 90% AI',
    desc: 'Self-learning AI systems set goals & operate full value chains across the enterprise with human governance.',
    serviceExample: 'End-to-end outcome-driven service delivery across full enterprise value chains.',
  },
];

interface BridgeOption {
  id: string;
  label: string;
  stable: boolean;
  weight: string;
  stability: string;
  speed: string;
  distance: string;
  reason: string;
}

interface MountainCheckpoint {
  stage: number;
  title: string;
  scenario: string;
  options: BridgeOption[];
}

const CHECKPOINTS: MountainCheckpoint[] = [
  {
    stage: 1,
    title: 'Checkpoint 1 · Tool → Assistant Transition',
    scenario: 'A client’s Application Development team uses generic chat tools ad-hoc. How do you establish Level 2?',
    options: [
      {
        id: 'c1a',
        label: 'Bolt generic AI onto legacy workflows without changing delivery processes',
        stable: false,
        weight: 'Low',
        stability: '35% (Unstable)',
        speed: 'Fast',
        distance: 'Short',
        reason: 'Collapses! Simply bolting AI features onto old habits doesn’t redefine services end-to-end.',
      },
      {
        id: 'c1b',
        label: 'Integrate specialized AI assistants into IDE, testing & ticket workflows',
        stable: true,
        weight: 'High',
        stability: '95% (Verified)',
        speed: 'Balanced',
        distance: 'Span 1',
        reason: 'Stable bridge! Integrated domain assistants elevate delivery consistency at Level 2.',
      },
    ],
  },
  {
    stage: 2,
    title: 'Checkpoint 2 · Guardrailed Supervised Agents (Level 3)',
    scenario: 'Production Support (AMS) wants AI agents to resolve L1/L2 tickets safely. Select the sustainable bridge:',
    options: [
      {
        id: 'c2a',
        label: 'Deploy Supervised Agents with clear human-in-the-loop approval & guardrails',
        stable: true,
        weight: 'High',
        stability: '94% (Verified)',
        speed: 'Steady',
        distance: 'Span 2',
        reason: 'Stable! Level 3 pairs agentic execution with human supervision and enterprise guardrails.',
      },
      {
        id: 'c2b',
        label: 'Jump straight to unsupervised auto-remediation with zero rollback checks',
        stable: false,
        weight: 'Overload',
        stability: '20% (Collapses)',
        speed: 'Reckless',
        distance: 'Span 2',
        reason: 'Bridge collapsed! Skipping supervision before trust & guardrails causes outage risk.',
      },
    ],
  },
  {
    stage: 3,
    title: 'Checkpoint 3 · Client Maturity Assessment',
    scenario: 'Most clients start at Level 1 or 2. How does TCS guide their progression up Service Mountain?',
    options: [
      {
        id: 'c3a',
        label: 'Force every client immediately to Level 5 regardless of readiness',
        stable: false,
        weight: 'Fragile',
        stability: '25% (Collapses)',
        speed: 'Rushed',
        distance: 'Span 3',
        reason: 'Bridge collapsed! TCS assesses current maturity and guides N+1 progression tied to business goals.',
      },
      {
        id: 'c3b',
        label: 'Use the 5-Level Autonomy Assessment Framework to guide N+1 (or targeted leap) by outcome',
        stable: true,
        weight: 'High',
        stability: '96% (Verified)',
        speed: 'Optimal',
        distance: 'Span 3',
        reason: 'Stable! Assessment-driven progression focuses on business outcomes, not chasing levels blindly.',
      },
    ],
  },
  {
    stage: 4,
    title: 'Checkpoint 4 · Autonomous AI Workforce (Level 4)',
    scenario: 'In Cloud & GBS Operations, what marks the shift from Level 3 to Level 4?',
    options: [
      {
        id: 'c4a',
        label: 'AI agents manage workflows autonomously while humans set goals & override as needed; march to zero tickets',
        stable: true,
        weight: 'High',
        stability: '95% (Verified)',
        speed: 'High',
        distance: 'Span 4',
        reason: 'Stable! Effort-based ticket handling evolves into friction-eliminating outcome delivery.',
      },
      {
        id: 'c4b',
        label: 'Use AI only to write longer ticket closure notes while keeping manual queues',
        stable: false,
        weight: 'Low',
        stability: '30% (Collapses)',
        speed: 'Slow',
        distance: 'Span 4',
        reason: 'Bridge collapsed! That keeps delivery effort-bound instead of outcome-driven.',
      },
    ],
  },
  {
    stage: 5,
    title: 'Checkpoint 5 · Agentic Enterprise Summit (Level 5)',
    scenario: 'At the summit of Service Mountain, what happens to the human role in an Agentic Enterprise?',
    options: [
      {
        id: 'c5a',
        label: 'Humans are completely eliminated from all decisions and governance',
        stable: false,
        weight: 'Broken',
        stability: '15% (Collapses)',
        speed: 'Unchecked',
        distance: 'Summit',
        reason: 'Bridge collapsed! Humans remain in the loop—evolving from doing tasks to guiding, deciding & governing.',
      },
      {
        id: 'c5b',
        label: 'Self-learning AI operates full value chains while humans guide strategy, decisions & governance (Human + AI)',
        stable: true,
        weight: 'Max',
        stability: '98% (Summit)',
        speed: 'Optimal',
        distance: 'Summit',
        reason: 'Summit reached! Human + AI works together across every service line.',
      },
    ],
  },
];

export const Pillar2Zone: React.FC<Pillar2ZoneProps> = ({
  phase,
  coins,
  hasHintChip,
  onPhaseChange,
  onSpendCoins,
  onComplete,
}) => {
  const [mentorLevel, setMentorLevel] = useState(1);
  const [visitedLevels, setVisitedLevels] = useState<number[]>([1]);

  // Bridge Builder state
  const [stageIdx, setStageIdx] = useState(0);
  const [bridgeState, setBridgeState] = useState<'choosing' | 'crossing' | 'collapsed'>('choosing');
  const [feedback, setFeedback] = useState('Inspect bridge metrics and choose a sustainable Human + AI transformation span.');
  const [collapses, setCollapses] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const selectMentorLevel = (lvl: number) => {
    sound.click();
    setMentorLevel(lvl);
    setVisitedLevels((prev) => (prev.includes(lvl) ? prev : [...prev, lvl]));
  };

  const currentLvl = AUTONOMY_LEVELS[mentorLevel - 1];
  const currentCheckpoint = CHECKPOINTS[stageIdx];

  const handleChooseBridge = (opt: BridgeOption) => {
    if (bridgeState === 'crossing') return;
    if (opt.stable) {
      sound.success();
      setBridgeState('crossing');
      setFeedback(opt.reason);
      setShowHint(false);
      setTimeout(() => {
        if (stageIdx < CHECKPOINTS.length - 1) {
          setStageIdx((s) => s + 1);
          setBridgeState('choosing');
        } else {
          const score = Math.max(85, 150 - collapses * 18);
          onComplete(score, 150, [
            'Climbed all 5 Service Mountain checkpoints',
            `Bridge collapse detours: ${collapses}`,
            'Mastered 5-Level Human + AI Autonomy (Tool → Agentic Enterprise)',
          ]);
        }
      }, 1300);
    } else {
      sound.error();
      setCollapses((c) => c + 1);
      setBridgeState('collapsed');
      setFeedback(opt.reason);
    }
  };

  const handleHint = () => {
    if (!hasHintChip) {
      if (!onSpendCoins(25)) return;
    }
    setShowHint(true);
    sound.pickup();
  };

  if (phase === 'learning') {
    return (
      <div className="glass-panel" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span className="badge-chip">
              <Mountain size={13} />
              Service Mountain · Interactive Mentor Journey
            </span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: '8px 0 4px' }}>
              Live Evolution: 5-Level Human + AI Service Autonomy
            </h3>
          </div>
          <div className="hud-pill cyan">Levels Explored: {visitedLevels.length}/5</div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
          {AUTONOMY_LEVELS.map((l) => (
            <button
              key={l.level}
              className={`btn ${mentorLevel === l.level ? 'btn-primary' : ''}`}
              onClick={() => selectMentorLevel(l.level)}
            >
              {visitedLevels.includes(l.level) && <CheckCircle2 size={14} color={mentorLevel === l.level ? '#fff' : '#34d399'} />}
              {l.name}
            </button>
          ))}
        </div>

        <div className="hybrid-grid" style={{ minHeight: 360, marginTop: 16 }}>
          <div className="canvas-stage" style={{ minHeight: 360 }}>
            <ThreeViewport
              height={360}
              deps={[mentorLevel]}
              setupScene={({ scene, camera, onFrame }) => {
                scene.add(new THREE.AmbientLight(0x94a3b8, 0.9));
                const dir = new THREE.DirectionalLight(0x818cf8, 1.5);
                dir.position.set(8, 14, 10);
                scene.add(dir);

                // Five stepped mountain plateaus representing Levels 1 -> 5
                for (let i = 1; i <= 5; i++) {
                  const active = i === mentorLevel;
                  const unlocked = i <= mentorLevel;
                  const plateau = new THREE.Mesh(
                    new THREE.BoxGeometry(2.1, i * 0.9, 2.2),
                    new THREE.MeshStandardMaterial({
                      color: active ? 0x6366f1 : unlocked ? 0x312e81 : 0x1e293b,
                      emissive: active ? 0x4f46e5 : 0x000000,
                      emissiveIntensity: active ? 0.7 : 0,
                    })
                  );
                  plateau.position.set((i - 3) * 2.5, (i * 0.9) / 2, 0);
                  scene.add(plateau);

                  // Orbiting AI agent nodes proportional to level
                  if (active) {
                    for (let a = 0; a < i; a++) {
                      const orb = new THREE.Mesh(
                        new THREE.SphereGeometry(0.22, 16, 16),
                        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 1.4 })
                      );
                      orb.position.set((i - 3) * 2.5 + Math.cos(a * 1.3) * 1.1, i * 0.9 + 0.9, Math.sin(a * 1.3) * 1.1);
                      orb.userData.orbitIdx = a;
                      orb.userData.centerX = (i - 3) * 2.5;
                      orb.userData.baseY = i * 0.9 + 0.9;
                      scene.add(orb);
                    }
                  }
                }

                camera.position.set(0, 5.5, 11.5);
                camera.lookAt(0, 2.2, 0);

                onFrame((_dt, elapsed) => {
                  scene.traverse((obj) => {
                    if (obj.userData.orbitIdx !== undefined) {
                      const angle = elapsed * 2 + obj.userData.orbitIdx * 1.25;
                      obj.position.x = obj.userData.centerX + Math.cos(angle) * 1.1;
                      obj.position.z = Math.sin(angle) * 1.1;
                      obj.position.y = obj.userData.baseY + Math.sin(elapsed * 3 + obj.userData.orbitIdx) * 0.15;
                    }
                  });
                });
              }}
            />
          </div>

          <div className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#a5b4fc' }}>MENTOR SIMULATION · {currentLvl.split}</div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 20, margin: 0 }}>{currentLvl.name}</h4>
            <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>{currentLvl.desc}</p>

            <div style={{ padding: 12, borderRadius: 10, background: 'rgba(99, 102, 241, 0.14)', border: '1px solid rgba(129, 140, 248, 0.35)' }}>
              <strong style={{ color: '#c7d2fe', fontSize: 12.5 }}>SERVICE LINE INSTANTIATION:</strong>
              <div style={{ fontSize: 13.5, marginTop: 4 }}>{currentLvl.serviceExample}</div>
            </div>

            <div style={{ marginTop: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                <span>Human Governance & Strategy</span>
                <span>AI Autonomous Execution</span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${mentorLevel * 18}%`,
                    background: 'linear-gradient(90deg, #818cf8, #38bdf8)',
                  }}
                />
              </div>
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {visitedLevels.length < 3 ? 'Explore at least 3 levels to launch expedition.' : 'Ready for Service Mountain!'}
              </span>
              <button
                className="btn btn-primary"
                disabled={visitedLevels.length < 3}
                onClick={() => onPhaseChange('gameplay')}
              >
                Launch 3D Bridge Expedition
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
            <Compass size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            <strong>Service Mountain:</strong> Checkpoint {stageIdx + 1} / 5 · Collapses: {collapses}
          </div>
          {bridgeState === 'collapsed' && (
            <div className="hud-float-card" style={{ borderColor: '#fb7185', color: '#fda4af' }}>
              <AlertTriangle size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              Bridge Collapsed! Detour Triggered — Pick a Sustainable Model
            </div>
          )}
        </div>

        <ThreeViewport
          height={540}
          deps={[stageIdx, bridgeState]}
          setupScene={({ scene, camera, createPlayerAvatar, onFrame }) => {
            scene.add(new THREE.AmbientLight(0x94a3b8, 0.9));
            const dir = new THREE.DirectionalLight(0xa5b4fc, 1.4);
            dir.position.set(10, 18, 12);
            scene.add(dir);

            // 6 mountain peaks connected by 5 spans
            for (let i = 0; i <= 5; i++) {
              const peak = new THREE.Mesh(
                new THREE.BoxGeometry(2.6, 2.2 + i * 0.75, 3.2),
                new THREE.MeshStandardMaterial({
                  color: i <= stageIdx ? 0x312e81 : 0x1e293b,
                  emissive: i === stageIdx ? 0x4f46e5 : 0x000000,
                  emissiveIntensity: 0.45,
                })
              );
              peak.position.set((i - 2.5) * 4.2, (2.2 + i * 0.75) / 2 - 1, 0);
              scene.add(peak);
            }

            // Completed bridges
            for (let b = 0; b < stageIdx; b++) {
              const xMid = (b - 2) * 4.2;
              const yMid = 1.2 + b * 0.75 + 0.35;
              const span = new THREE.Mesh(
                new THREE.BoxGeometry(1.7, 0.2, 1.4),
                new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x059669, emissiveIntensity: 0.6 })
              );
              span.position.set(xMid, yMid, 0);
              scene.add(span);
            }

            // Active span
            const activeX = (stageIdx - 2) * 4.2;
            const activeY = 1.2 + stageIdx * 0.75 + 0.35;
            const activeSpan = new THREE.Mesh(
              new THREE.BoxGeometry(1.7, 0.22, 1.4),
              new THREE.MeshStandardMaterial({
                color: bridgeState === 'collapsed' ? 0xf43f5e : bridgeState === 'crossing' ? 0x38bdf8 : 0x475569,
                emissive: bridgeState === 'crossing' ? 0x0284c7 : 0x000000,
                transparent: true,
                opacity: bridgeState === 'choosing' ? 0.35 : 1,
              })
            );
            activeSpan.position.set(activeX, activeY, 0);
            scene.add(activeSpan);

            const player = createPlayerAvatar(0x818cf8);
            const startX = (stageIdx - 2.5) * 4.2;
            const startY = 1.2 + stageIdx * 0.75;
            player.position.set(startX, startY, 0);
            scene.add(player);

            camera.position.set(startX, startY + 5, 11);
            camera.lookAt(startX + 2, startY, 0);

            onFrame((dt) => {
              if (bridgeState === 'crossing') {
                const targetX = (stageIdx + 1 - 2.5) * 4.2;
                const targetY = 1.2 + (stageIdx + 1) * 0.75;
                player.position.x = THREE.MathUtils.lerp(player.position.x, targetX, dt * 2.8);
                player.position.y = THREE.MathUtils.lerp(player.position.y, targetY, dt * 2.8);
              } else if (bridgeState === 'collapsed') {
                activeSpan.position.y -= dt * 4.5;
                activeSpan.rotation.z += dt * 2.2;
              }
              camera.position.lerp(new THREE.Vector3(player.position.x + 1.5, player.position.y + 4.8, 10.5), 0.08);
              camera.lookAt(player.position.x + 1.2, player.position.y + 0.5, 0);
            });
          }}
        />

        <div className="canvas-overlay-bottom">
          <div className="hud-float-card" style={{ width: '100%' }}>
            <strong style={{ color: bridgeState === 'collapsed' ? '#fda4af' : '#a5b4fc' }}>Mentor Telemetry:</strong>{' '}
            {feedback}
          </div>
        </div>
      </div>

      <aside className="glass-panel side-blueprint-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="badge-chip">Checkpoint {currentCheckpoint.stage} of 5</span>
          {!showHint && (
            <button className="btn btn-sm" disabled={!hasHintChip && coins < 25} onClick={handleHint}>
              <HelpCircle size={13} />
              {hasHintChip ? 'Hint (Free)' : 'Hint (25 Coins)'}
            </button>
          )}
        </div>

        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 18, margin: '4px 0' }}>
          {currentCheckpoint.title}
        </h3>
        <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {currentCheckpoint.scenario}
        </p>

        {showHint && (
          <div style={{ fontSize: 12, color: '#fde68a', background: 'rgba(251,191,36,0.12)', padding: '8px 10px', borderRadius: 8 }}>
            <strong>Mentor Hint:</strong> Choose the bridge that integrates Human + AI governance and outcome-driven redesign rather than bolting AI on or removing humans.
          </div>
        )}

        <div style={{ display: 'grid', gap: 10 }}>
          {currentCheckpoint.options.map((opt) => (
            <button
              key={opt.id}
              className="glass-card"
              disabled={bridgeState === 'crossing'}
              onClick={() => handleChooseBridge(opt)}
              style={{
                padding: 14,
                textAlign: 'left',
                cursor: 'pointer',
                color: '#fff',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 13.5, lineHeight: 1.4 }}>{opt.label}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, fontSize: 11, color: 'var(--text-muted)' }}>
                <span className="badge-chip">Weight: {opt.weight}</span>
                <span className="badge-chip">Stability: {opt.stability}</span>
                <span className="badge-chip">Speed: {opt.speed}</span>
              </div>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
};
