import React, { useState } from 'react';
import * as THREE from 'three';
import { CheckCircle2, FileSearch, HelpCircle, ShieldAlert } from 'lucide-react';
import { PillarPhase } from '../../types/game';
import { sound } from '../../utils/sound';
import { ThreeViewport } from '../ThreeViewport';

interface Pillar4ZoneProps {
  phase: PillarPhase;
  coins: number;
  hasHintChip: boolean;
  onPhaseChange: (phase: PillarPhase) => void;
  onSpendCoins: (amount: number) => boolean;
  onComplete: (score: number, maxScore: number, highlights: string[]) => void;
}

const DESK_DOSSIERS = [
  {
    id: 'report',
    title: '1. Pilot Failure Report',
    color: '#fb7185',
    hex: 0xfb7185,
    pos: [-3.2, 0.3, -1.2],
    summary:
      'Anita’s teams ran 14 isolated AI pilots across departments—none scaled. Root cause: teams chased tech demos without a clear business case, accountable stakeholders, or measurable ROI.',
    takeaway: 'Rule #1: Design for scale from day one with clear business KPIs and ROI before starting.',
  },
  {
    id: 'interview',
    title: '2. Get AI Ready & Lead with AI',
    color: '#38bdf8',
    hex: 0x38bdf8,
    pos: [-1.1, 0.3, 1.3],
    summary:
      'Rahul explains the two parallel client journeys: "Get AI Ready" strengthens infrastructure, enterprise systems, data, AI foundations, and security—so clients can "Lead with AI" and scale.',
    takeaway: 'Rule #2: Build the data, security, and platform foundation so solutions are enterprise-ready.',
  },
  {
    id: 'playbook',
    title: '3. AI Acceleration Playbook & Rapid Build Squads',
    color: '#fbbf24',
    hex: 0xfbbf24,
    pos: [1.1, 0.3, -1.2],
    summary:
      'Innovate with AI (AI Immersion Day + industry insights) → Build with AI (Rapid Build Squads pairing AI-native talent with domain engineers to deliver value in weeks) → Scale with AI.',
    takeaway: 'Rule #3: Rapid Build Squads compress idea-to-execution from quarters into weeks.',
  },
  {
    id: 'office',
    title: '4. Enterprise AI Office & Governance',
    color: '#34d399',
    hex: 0x34d399,
    pos: [3.2, 0.3, 1.3],
    summary:
      'Building a solution is only half the journey. An Enterprise AI Office selects the right use cases, drives adoption, enforces responsible AI & compliance, and maintains strict cost control.',
    takeaway: 'Rule #4: Adoption, Responsible AI, and Cost Control keep scaled AI sustainable.',
  },
];

const INVESTIGATION_CHAINS = [
  {
    id: 'chain1',
    prompt: 'Crisis Node A (Pilot Purgatory): Why did Anita’s 14 pilots stall before production?',
    options: [
      'No Business Case / ROI → Low Stakeholder Ownership → Pilot Failure',
      'Too many Rapid Build Squads → Too fast delivery → High ROI',
    ],
    correct: 0,
  },
  {
    id: 'chain2',
    prompt: 'Crisis Node B (Slow Idea-to-Value): How does TCS compress delivery from months to weeks?',
    options: [
      'Wait passively for lengthy requirement specs before prototyping',
      'AI Immersion Day + Rapid Build Squads (Innovate → Build → Scale)',
    ],
    correct: 1,
  },
  {
    id: 'chain3',
    prompt: 'Crisis Node C (Cost & Trust Drift): What sustains enterprise-wide adoption & cost control?',
    options: [
      'Enterprise AI Office embedding Responsible AI, governance & cost controls from day one',
      'Allow every team to deploy unmonitored models without compliance checks',
    ],
    correct: 0,
  },
];

export const Pillar4Zone: React.FC<Pillar4ZoneProps> = ({
  phase,
  coins,
  hasHintChip,
  onPhaseChange,
  onSpendCoins,
  onComplete,
}) => {
  const [activeDossier, setActiveDossier] = useState(0);
  const [inspectedIds, setInspectedIds] = useState<string[]>(['report']);

  // Gameplay state
  const [chainAnswers, setChainAnswers] = useState<Record<string, number | null>>({
    chain1: null,
    chain2: null,
    chain3: null,
  });
  const [budget, setBudget] = useState(30); // Foundation + Governance
  const [people, setPeople] = useState(30); // Rapid Build Squads
  const [tech, setTech] = useState(25); // Data & AI Platforms
  const [time, setTime] = useState(15); // Immersion Day + Rollout
  const [showHint, setShowHint] = useState(false);

  const inspectDossier = (idx: number) => {
    sound.click();
    setActiveDossier(idx);
    const id = DESK_DOSSIERS[idx].id;
    setInspectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const chainsSolved = INVESTIGATION_CHAINS.filter((c) => chainAnswers[c.id] === c.correct).length;
  const resourceTotal = budget + people + tech + time;
  const resourcesBalanced =
    resourceTotal === 100 && budget >= 20 && people >= 20 && tech >= 20 && time >= 15;

  const nodesResolved = chainsSolved + (resourcesBalanced ? 1 : 0);

  const handleLinkClue = (chainId: string, optIdx: number, correctIdx: number) => {
    setChainAnswers((prev) => ({ ...prev, [chainId]: optIdx }));
    if (optIdx === correctIdx) {
      sound.pickup();
    } else {
      sound.error();
    }
  };

  const handleFinishPillar4 = () => {
    const score = 250;
    onComplete(score, 250, [
      'Inspected all 4 Transformation Detective Desk dossiers',
      'Linked all 3 Crisis Node causal chains on the Investigation Board',
      `Balanced Enterprise Scale Resources (Budget ${budget}%, People ${people}%, Tech ${tech}%, Time ${time}%)`,
    ]);
  };

  if (phase === 'learning') {
    const current = DESK_DOSSIERS[activeDossier];
    return (
      <div className="glass-panel" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span className="badge-chip">
              <FileSearch size={13} />
              Transformation Control Center · 3D Detective Desk
            </span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: '8px 0 4px' }}>
              Investigate Anita’s AI Scaling Bottleneck with Rahul
            </h3>
          </div>
          <div className="hud-pill emerald">Dossiers Inspected: {inspectedIds.length}/4</div>
        </div>

        <div className="hybrid-grid" style={{ minHeight: 370, marginTop: 14 }}>
          <div className="canvas-stage" style={{ minHeight: 370 }}>
            <div className="canvas-overlay-top">
              <div className="hud-float-card">Click any glowing dossier on the 3D Detective Desk to inspect</div>
            </div>
            <ThreeViewport
              height={370}
              deps={[activeDossier, inspectedIds]}
              setupScene={({ scene, camera, createTextSprite, onClick, onFrame }) => {
                scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
                const dir = new THREE.DirectionalLight(0x34d399, 1.4);
                dir.position.set(6, 12, 8);
                scene.add(dir);

                // Detective Desk Surface
                const desk = new THREE.Mesh(
                  new THREE.BoxGeometry(10, 0.4, 5.5),
                  new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.4, roughness: 0.5 })
                );
                desk.position.y = -0.2;
                scene.add(desk);

                const dossierMeshes: THREE.Mesh[] = [];
                DESK_DOSSIERS.forEach((d, idx) => {
                  const selected = idx === activeDossier;
                  const mesh = new THREE.Mesh(
                    new THREE.BoxGeometry(1.5, 0.25, 1.9),
                    new THREE.MeshStandardMaterial({
                      color: d.hex,
                      emissive: d.hex,
                      emissiveIntensity: selected ? 1.1 : 0.35,
                    })
                  );
                  mesh.position.set(d.pos[0], selected ? 0.35 : 0.15, d.pos[2]);
                  mesh.userData = { idx };
                  scene.add(mesh);
                  dossierMeshes.push(mesh);

                  const lbl = createTextSprite(d.title.split('. ')[1]);
                  lbl.scale.set(2.6, 0.65, 1);
                  lbl.position.set(d.pos[0], 1.15, d.pos[2]);
                  scene.add(lbl);
                });

                camera.position.set(0, 5.8, 7.6);
                camera.lookAt(0, 0.2, 0);

                onClick((raycaster) => {
                  const hits = raycaster.intersectObjects(dossierMeshes, false);
                  if (hits.length > 0) {
                    inspectDossier(hits[0].object.userData.idx);
                  }
                });

                onFrame((_dt, elapsed) => {
                  dossierMeshes.forEach((m, i) => {
                    if (i === activeDossier) {
                      m.position.y = 0.35 + Math.sin(elapsed * 3) * 0.08;
                    }
                  });
                });
              }}
            />
          </div>

          <div className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {DESK_DOSSIERS.map((d, idx) => (
                <button
                  key={d.id}
                  className={`btn btn-sm ${activeDossier === idx ? 'btn-primary' : ''}`}
                  onClick={() => inspectDossier(idx)}
                >
                  {inspectedIds.includes(d.id) && <CheckCircle2 size={13} color="#34d399" />}
                  #{idx + 1}
                </button>
              ))}
            </div>

            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 19, margin: '4px 0 0', color: current.color }}>
              {current.title}
            </h4>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
              {current.summary}
            </p>
            <div
              style={{
                padding: 12,
                borderRadius: 10,
                background: 'rgba(52, 211, 153, 0.12)',
                border: '1px solid rgba(52, 211, 153, 0.35)',
                fontSize: 13.5,
              }}
            >
              <strong>Key Detective Insight:</strong> {current.takeaway}
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                {inspectedIds.length < 4 ? 'Inspect all 4 desk dossiers to enter Control Center.' : 'Case Briefing Complete!'}
              </span>
              <button
                className="btn btn-primary"
                disabled={inspectedIds.length < 4}
                onClick={() => onPhaseChange('gameplay')}
              >
                Launch Transformation Control Center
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
            <ShieldAlert size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            <strong>3D Crisis Nodes Stabilized:</strong> {nodesResolved} / 4
          </div>
        </div>

        <ThreeViewport
          height={560}
          deps={[chainsSolved, resourcesBalanced]}
          setupScene={({ scene, camera, createTextSprite, onFrame }) => {
            scene.add(new THREE.AmbientLight(0x94a3b8, 0.9));
            const dir = new THREE.DirectionalLight(0x34d399, 1.3);
            dir.position.set(8, 16, 10);
            scene.add(dir);

            const base = new THREE.Mesh(
              new THREE.CylinderGeometry(8, 8.5, 0.4, 36),
              new THREE.MeshStandardMaterial({ color: 0x0b132b, metalness: 0.4, roughness: 0.6 })
            );
            base.position.y = -0.2;
            scene.add(base);
            scene.add(new THREE.GridHelper(16, 16, 0x34d399, 0x1e293b));

            const nodeSpecs = [
              { label: 'Node A: Pilot Purgatory', pos: [-4.5, 2.0, -2.2], fixed: chainAnswers.chain1 === 0 },
              { label: 'Node B: Speed-to-Value', pos: [0, 2.5, -3.5], fixed: chainAnswers.chain2 === 1 },
              { label: 'Node C: Governance & Cost', pos: [4.5, 2.0, -2.2], fixed: chainAnswers.chain3 === 0 },
              { label: 'Node D: Scale Balance', pos: [0, 1.8, 3.2], fixed: resourcesBalanced },
            ];

            const orbs: THREE.Mesh[] = [];
            nodeSpecs.forEach((n) => {
              const color = n.fixed ? 0x34d399 : 0xf43f5e;
              const orb = new THREE.Mesh(
                new THREE.IcosahedronGeometry(0.9, 1),
                new THREE.MeshStandardMaterial({
                  color,
                  emissive: color,
                  emissiveIntensity: n.fixed ? 1.0 : 1.3,
                  wireframe: !n.fixed,
                })
              );
              orb.position.set(n.pos[0], n.pos[1], n.pos[2]);
              scene.add(orb);
              orbs.push(orb);

              const lbl = createTextSprite(`${n.fixed ? '✓ ' : '! '}${n.label}`);
              lbl.scale.set(3.1, 0.72, 1);
              lbl.position.set(n.pos[0], n.pos[1] + 1.55, n.pos[2]);
              scene.add(lbl);
            });

            camera.position.set(0, 8.5, 13.5);
            camera.lookAt(0, 1.4, 0);

            onFrame((dt, elapsed) => {
              orbs.forEach((o, i) => {
                o.rotation.y += dt * 1.1;
                o.position.y += Math.sin(elapsed * 2.5 + i) * 0.004;
              });
            });
          }}
        />

        <div className="canvas-overlay-bottom">
          <div className="hud-float-card" style={{ width: '100%' }}>
            Link all 3 Crisis Node clues and balance Budget, People, Tech & Time to turn every 3D Crisis Node emerald.
          </div>
        </div>
      </div>

      <aside className="glass-panel side-blueprint-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 16.5, fontWeight: 700 }}>
            1. Investigation Board (Clue Linking)
          </div>
          {!showHint && (
            <button
              className="btn btn-sm"
              disabled={!hasHintChip && coins < 25}
              onClick={() => {
                if (!hasHintChip && !onSpendCoins(25)) return;
                setShowHint(true);
                sound.pickup();
              }}
            >
              <HelpCircle size={13} />
              {hasHintChip ? 'Hint (Free)' : 'Hint (25C)'}
            </button>
          )}
        </div>

        {showHint && (
          <div style={{ fontSize: 12, color: '#fde68a', background: 'rgba(251,191,36,0.12)', padding: '8px 10px', borderRadius: 8 }}>
            <strong>Rahul’s Hint:</strong> Link pilots to ROI & ownership, use Rapid Build Squads + Immersion Day for speed, and keep all 4 resources ≥ 15–20% summing to 100%.
          </div>
        )}

        <div style={{ display: 'grid', gap: 10 }}>
          {INVESTIGATION_CHAINS.map((c) => {
            const picked = chainAnswers[c.id];
            const isCorrect = picked === c.correct;
            return (
              <div key={c.id} className="glass-card" style={{ padding: 12, borderColor: isCorrect ? '#34d399' : undefined }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, marginBottom: 8 }}>{c.prompt}</div>
                <div style={{ display: 'grid', gap: 6 }}>
                  {c.options.map((opt, idx) => (
                    <button
                      key={opt}
                      className="btn btn-sm"
                      style={{
                        justifyContent: 'flex-start',
                        textAlign: 'left',
                        borderColor:
                          picked === idx ? (idx === c.correct ? '#34d399' : '#fb7185') : undefined,
                        background:
                          picked === idx && idx === c.correct ? 'rgba(52,211,153,0.18)' : undefined,
                      }}
                      onClick={() => handleLinkClue(c.id, idx, c.correct)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', margin: '2px 0' }} />

        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 16.5, fontWeight: 700 }}>
          2. Tactical Resource Management
        </div>
        <p style={{ margin: 0, fontSize: 12, color: 'var(--text-secondary)' }}>
          Allocate 100% across Budget (Governance/ROI), People (Rapid Build Squads), Tech (Data & AI Ready), and Time (Immersion & Rollout). Minimum 20% each for Budget/People/Tech and 15% for Time.
        </p>

        {[
          { label: 'Budget (ROI & Enterprise AI Office)', val: budget, set: setBudget },
          { label: 'People (Rapid Build Squads)', val: people, set: setPeople },
          { label: 'Technology (Get AI Ready Foundation)', val: tech, set: setTech },
          { label: 'Time (AI Immersion & Scale Cadence)', val: time, set: setTime },
        ].map((r) => (
          <label key={r.label} style={{ display: 'flex', flexDirection: 'column', gap: 3, fontSize: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>{r.label}</span>
              <strong style={{ color: '#34d399' }}>{r.val}%</strong>
            </div>
            <input type="range" min={5} max={50} step={5} value={r.val} onChange={(e) => r.set(Number(e.target.value))} />
          </label>
        ))}

        <div className="hud-pill" style={{ justifyContent: 'space-between' }}>
          <span>Total: {resourceTotal}%</span>
          <span style={{ color: resourcesBalanced ? '#34d399' : '#fbbf24' }}>
            {resourcesBalanced ? '✓ Balanced for Enterprise Scale' : 'Adjust to 100% balanced'}
          </span>
        </div>

        <button
          className="btn btn-emerald"
          disabled={chainsSolved < 3 || !resourcesBalanced}
          onClick={handleFinishPillar4}
        >
          Stabilize Value Engine & Claim Reward
        </button>
      </aside>
    </div>
  );
};
