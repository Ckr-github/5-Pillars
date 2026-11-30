import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { BookOpen, HelpCircle, ShieldCheck } from 'lucide-react';
import { PillarPhase } from '../../types/game';
import { sound } from '../../utils/sound';
import { ThreeViewport } from '../ThreeViewport';

interface Pillar3ZoneProps {
  phase: PillarPhase;
  coins: number;
  hasHintChip: boolean;
  onPhaseChange: (phase: PillarPhase) => void;
  onSpendCoins: (amount: number) => boolean;
  onComplete: (score: number, maxScore: number, highlights: string[]) => void;
}

const COMIC_EPISODES = [
  {
    role: 'Developer · Maya',
    panelTitle: 'Episode 1: From Learning AI to Thinking Partner',
    situation: 'Maya completed an AI video course last month, yet still codes everything manually without consulting AI.',
    choices: [
      { label: 'Wait for another classroom course before trying AI on real code', ok: false, outcome: 'Passive training alone never drives transformation—implementation does!' },
      { label: 'Practice "Learning by Doing" with AI Learning Coach & use AI as a daily Thinking Partner', ok: true, outcome: 'Maya validates architecture options with AI as a thinking partner—embedding AI into daily decisions!' },
    ],
  },
  {
    role: 'Manager · Vikram',
    panelTitle: 'Episode 2: Role Transformation & New AI Roles',
    situation: 'Delivery workflows are shifting as routine tasks become automated. How should Vikram evolve his squad?',
    choices: [
      { label: 'Reskill existing talent and bring in Rapid Build Engineers & Rapid Build Leads', ok: true, outcome: 'Future-ready talent combines experienced domain engineers with AI-native Rapid Build talent!' },
      { label: 'Keep all legacy roles unchanged and avoid hiring AI-native talent', ok: false, outcome: 'Traditional roles sunset if teams fail to upskill and integrate AI-native capabilities.' },
    ],
  },
  {
    role: 'Leader · Priya',
    panelTitle: 'Episode 3: Leadership Presence — Intent, Energy, Expression',
    situation: 'Priya needs to align her delivery unit and client stakeholders on the AI-first shift.',
    choices: [
      { label: 'Demonstrate Intent, Energy, and Expression to communicate with conviction and build confidence', ok: true, outcome: 'Clear purpose (Intent), conviction (Energy), and human connection (Expression) inspire teams & clients!' },
      { label: 'Share a dense 40-slide technical spec without addressing team concerns', ok: false, outcome: 'Technology shifts fail when leaders don’t inspire confidence or communicate the "why".' },
    ],
  },
  {
    role: 'HR Partner · Kabir',
    panelTitle: 'Episode 4: Personalized Continuous Growth',
    situation: 'Associates across geographies need role-specific upskilling across AI, data, and analytics.',
    choices: [
      { label: 'Deploy the AI-powered Learning Coach for personalized pathways + hands-on labs', ok: true, outcome: 'Every associate gets an on-demand mentor adapting pathways to their goals and skill levels!' },
      { label: 'Assign the exact same static PDF to every role across the company', ok: false, outcome: 'Generic one-size training fails to build role-specific AI fluency.' },
    ],
  },
];

// 5x5 grid: row 0 = start (col 2), row 4 = goal (col 2).
// 'future' = safe tile, 'outdated' = disappears on step!
type TileType = 'future' | 'outdated';

interface MazeTile {
  row: number;
  col: number;
  type: TileType;
  label: string;
}

const MAZE_GRID: MazeTile[][] = [
  [
    { row: 0, col: 0, type: 'outdated', label: 'Passive Slides' },
    { row: 0, col: 1, type: 'future', label: 'AI Fluency' },
    { row: 0, col: 2, type: 'future', label: 'Start · Mindset' },
    { row: 0, col: 3, type: 'outdated', label: 'Siloed Work' },
    { row: 0, col: 4, type: 'outdated', label: 'Manual Only' },
  ],
  [
    { row: 1, col: 0, type: 'outdated', label: 'Static PDF' },
    { row: 1, col: 1, type: 'future', label: 'Learn by Doing' },
    { row: 1, col: 2, type: 'outdated', label: 'Wait & See' },
    { row: 1, col: 3, type: 'outdated', label: 'Legacy Habit' },
    { row: 1, col: 4, type: 'outdated', label: 'No Coach' },
  ],
  [
    { row: 2, col: 0, type: 'outdated', label: 'Theory Only' },
    { row: 2, col: 1, type: 'future', label: 'AI Coach' },
    { row: 2, col: 2, type: 'future', label: 'Thinking Partner' },
    { row: 2, col: 3, type: 'future', label: 'Reskilling' },
    { row: 2, col: 4, type: 'outdated', label: 'Fixed Role' },
  ],
  [
    { row: 3, col: 0, type: 'outdated', label: 'Avoid Change' },
    { row: 3, col: 1, type: 'outdated', label: 'Copy-Paste' },
    { row: 3, col: 2, type: 'outdated', label: 'Zero Feedback' },
    { row: 3, col: 3, type: 'future', label: 'Rapid Build' },
    { row: 3, col: 4, type: 'outdated', label: 'Old Hiring' },
  ],
  [
    { row: 4, col: 0, type: 'outdated', label: 'No Intent' },
    { row: 4, col: 1, type: 'outdated', label: 'Low Energy' },
    { row: 4, col: 2, type: 'future', label: 'Talent Beacon' },
    { row: 4, col: 3, type: 'future', label: 'Intent·Energy' },
    { row: 4, col: 4, type: 'outdated', label: 'Rigid Script' },
  ],
];

export const Pillar3Zone: React.FC<Pillar3ZoneProps> = ({
  phase,
  coins,
  hasHintChip,
  onPhaseChange,
  onSpendCoins,
  onComplete,
}) => {
  const [epIdx, setEpIdx] = useState(0);
  const [epFeedback, setEpFeedback] = useState<string | null>(null);
  const [epCleared, setEpCleared] = useState(false);

  // Maze & Trust Network state
  const [playerCell, setPlayerCell] = useState<{ row: number; col: number }>({ row: 0, col: 2 });
  const [fallenTiles, setFallenTiles] = useState<string[]>([]);
  const [scanPulse, setScanPulse] = useState(true);
  const [mazeCleared, setMazeCleared] = useState(false);
  const [mazeStatus, setMazeStatus] = useState('Observe the glowing Future Skill path, then step tile-by-tile toward Row 5 (Talent Beacon)!');
  const [mistakes, setMistakes] = useState(0);

  // Trust Network balance sliders (target: Training >= 30, Practice >= 40, Coaching >= 30, total = 100)
  const [training, setTraining] = useState(50);
  const [practice, setPractice] = useState(25);
  const [coaching, setCoaching] = useState(25);

  const playerCellRef = useRef(playerCell);
  useEffect(() => {
    playerCellRef.current = playerCell;
  }, [playerCell]);

  useEffect(() => {
    if (phase !== 'gameplay') return;
    setScanPulse(true);
    const t = setTimeout(() => setScanPulse(false), 3200);
    return () => clearTimeout(t);
  }, [phase]);

  const ep = COMIC_EPISODES[epIdx];

  const handleComicChoice = (ok: boolean, outcome: string) => {
    setEpFeedback(outcome);
    if (ok) {
      sound.pickup();
      setEpCleared(true);
    } else {
      sound.error();
    }
  };

  const handleNextEp = () => {
    if (epIdx < COMIC_EPISODES.length - 1) {
      setEpIdx((i) => i + 1);
      setEpFeedback(null);
      setEpCleared(false);
    } else {
      onPhaseChange('gameplay');
    }
  };

  const attemptStep = (targetRow: number, targetCol: number) => {
    if (mazeCleared) return;
    const cur = playerCellRef.current;
    const dist = Math.abs(targetRow - cur.row) + Math.abs(targetCol - cur.col);
    if (dist !== 1) {
      setMazeStatus('Move one adjacent tile at a time (Up / Down / Left / Right or click an adjacent tile).');
      return;
    }

    const tile = MAZE_GRID[targetRow][targetCol];
    if (tile.type === 'outdated') {
      sound.error();
      const key = `${targetRow}-${targetCol}`;
      setFallenTiles((prev) => (prev.includes(key) ? prev : [...prev, key]));
      setMistakes((m) => m + 1);
      setMazeStatus(`"${tile.label}" is an Outdated Skill! That tile collapsed—stay on Future Skill tiles!`);
    } else {
      sound.pickup();
      setPlayerCell({ row: targetRow, col: targetCol });
      setMazeStatus(`Stepped onto "${tile.label}" — safe Future Skill tile!`);
      if (targetRow === 4 && targetCol === 2) {
        sound.success();
        setMazeCleared(true);
        setMazeStatus('Reached the Talent Beacon! Now balance the Trust Network to complete Pillar 3.');
      }
    }
  };

  const handlePulseScan = () => {
    if (!hasHintChip) {
      if (!onSpendCoins(20)) return;
    }
    sound.pickup();
    setScanPulse(true);
    setTimeout(() => setScanPulse(false), 3000);
  };

  const trustTotal = training + practice + coaching;
  const trustBalanced =
    trustTotal === 100 && training >= 25 && training <= 35 && practice >= 35 && practice <= 50 && coaching >= 25 && coaching <= 35;

  const handleFinishPillar3 = () => {
    const score = Math.max(110, 200 - mistakes * 12);
    onComplete(score, 200, [
      'Navigated the 3D Disappearing Skill Tiles Maze',
      `Balanced Trust Network (Training ${training}%, Practice ${practice}%, Coaching ${coaching}%)`,
      'Applied Learning by Doing, AI Learning Coach, Thinking Partner & Intent-Energy-Expression',
    ]);
  };

  if (phase === 'learning') {
    return (
      <div className="glass-panel" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span className="badge-chip">
              <BookOpen size={13} />
              Talent Maze · Role-Based Interactive Comic Series
            </span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: '8px 0 4px' }}>
              {ep.panelTitle}
            </h3>
          </div>
          <div className="hud-pill cyan">Comic Episode {epIdx + 1} / 4</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 18, marginTop: 18 }}>
          <div
            className="glass-card"
            style={{
              padding: 22,
              background: 'linear-gradient(145deg, rgba(192,132,252,0.16), rgba(15,23,42,0.92))',
              borderColor: 'rgba(192,132,252,0.45)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <span className="badge-chip" style={{ borderColor: '#c084fc', color: '#e9d5ff' }}>
                {ep.role}
              </span>
              <p style={{ fontSize: 16.5, lineHeight: 1.6, marginTop: 14 }}>{ep.situation}</p>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 16 }}>
              “People transformation drives technology transformation.” — Pillar 3 Comic Story
            </div>
          </div>

          <div className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: '#e9d5ff' }}>CHOOSE THE ACTION FOR THIS ROLE:</div>
            {ep.choices.map((c) => (
              <button
                key={c.label}
                className="btn"
                style={{ justifyContent: 'flex-start', textAlign: 'left', padding: '13px 14px' }}
                onClick={() => handleComicChoice(c.ok, c.outcome)}
              >
                {c.label}
              </button>
            ))}

            {epFeedback && (
              <div
                style={{
                  padding: 12,
                  borderRadius: 10,
                  background: epCleared ? 'rgba(52,211,153,0.14)' : 'rgba(251,113,133,0.14)',
                  border: `1px solid ${epCleared ? 'rgba(52,211,153,0.4)' : 'rgba(251,113,133,0.4)'}`,
                  fontSize: 13.5,
                }}
              >
                {epFeedback}
              </div>
            )}

            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn btn-primary" disabled={!epCleared} onClick={handleNextEp}>
                {epIdx < COMIC_EPISODES.length - 1 ? 'Next Comic Episode' : 'Enter 3D Disappearing Tiles Maze'}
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
            <strong>3D Talent Maze:</strong> Click adjacent tiles or use Arrow/WASD step controls · Row {playerCell.row + 1}/5
          </div>
          {!scanPulse && !mazeCleared && (
            <button className="btn btn-sm btn-primary" disabled={!hasHintChip && coins < 20} onClick={handlePulseScan}>
              <HelpCircle size={13} />
              {hasHintChip ? 'Pulse Safe Path (Free)' : 'Pulse Safe Path (20 Coins)'}
            </button>
          )}
        </div>

        <ThreeViewport
          height={540}
          deps={[playerCell, fallenTiles, scanPulse, mazeCleared]}
          setupScene={({ scene, camera, createPlayerAvatar, createTextSprite, onClick, onFrame }) => {
            scene.add(new THREE.AmbientLight(0x94a3b8, 0.9));
            const dir = new THREE.DirectionalLight(0xc084fc, 1.4);
            dir.position.set(10, 18, 12);
            scene.add(dir);

            const spacing = 2.6;
            const tileMeshes: THREE.Mesh[] = [];

            MAZE_GRID.forEach((rowArr, r) => {
              rowArr.forEach((tile, c) => {
                const key = `${r}-${c}`;
                const fallen = fallenTiles.includes(key);
                if (fallen) return;

                const isCurrent = playerCell.row === r && playerCell.col === c;
                const isGoal = r === 4 && c === 2;
                let color = 0x1e293b;
                let emissive = 0x000000;
                if (isGoal) {
                  color = 0x10b981;
                  emissive = 0x059669;
                } else if (isCurrent) {
                  color = 0xc084fc;
                  emissive = 0x9333ea;
                } else if (scanPulse && tile.type === 'future') {
                  color = 0x7c3aed;
                  emissive = 0x6d28d9;
                }

                const mesh = new THREE.Mesh(
                  new THREE.BoxGeometry(2.2, 0.35, 2.2),
                  new THREE.MeshStandardMaterial({
                    color,
                    emissive,
                    emissiveIntensity: isGoal || isCurrent || scanPulse ? 0.85 : 0.1,
                  })
                );
                const x = (c - 2) * spacing;
                const z = (2 - r) * spacing;
                mesh.position.set(x, 0, z);
                mesh.userData = { row: r, col: c };
                scene.add(mesh);
                tileMeshes.push(mesh);

                const lbl = createTextSprite(tile.label);
                lbl.scale.set(2.3, 0.58, 1);
                lbl.position.set(x, 0.85, z);
                scene.add(lbl);
              });
            });

            const player = createPlayerAvatar(0xc084fc);
            player.position.set((playerCell.col - 2) * spacing, 0.2, (2 - playerCell.row) * spacing);
            scene.add(player);

            camera.position.set(0, 12.5, 11.5);
            camera.lookAt(0, 0, 0);

            onClick((raycaster) => {
              const hits = raycaster.intersectObjects(tileMeshes, false);
              if (hits.length > 0) {
                const { row, col } = hits[0].object.userData;
                attemptStep(row, col);
              }
            });

            onFrame(() => {});
          }}
        />

        <div className="canvas-overlay-bottom">
          <div className="hud-float-card" style={{ width: '100%' }}>
            <strong style={{ color: '#e9d5ff' }}>Maze Telemetry:</strong> {mazeStatus}
          </div>
        </div>
      </div>

      <aside className="glass-panel side-blueprint-panel">
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 17, fontWeight: 700 }}>
          1. Maze Navigation Controls
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, maxWidth: 220 }}>
          <div />
          <button className="btn btn-sm" disabled={mazeCleared || playerCell.row >= 4} onClick={() => attemptStep(playerCell.row + 1, playerCell.col)}>
            ↑ Forward
          </button>
          <div />
          <button className="btn btn-sm" disabled={mazeCleared || playerCell.col <= 0} onClick={() => attemptStep(playerCell.row, playerCell.col - 1)}>
            ← Left
          </button>
          <button className="btn btn-sm" disabled={mazeCleared || playerCell.row <= 0} onClick={() => attemptStep(playerCell.row - 1, playerCell.col)}>
            ↓ Back
          </button>
          <button className="btn btn-sm" disabled={mazeCleared || playerCell.col >= 4} onClick={() => attemptStep(playerCell.row, playerCell.col + 1)}>
            Right →
          </button>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', margin: '4px 0' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 17, fontWeight: 700 }}>
            2. Trust Network Balance
          </div>
          {mazeCleared ? (
            <span className="badge-chip" style={{ borderColor: '#34d399', color: '#a7f3d0' }}>Unlocked</span>
          ) : (
            <span className="badge-chip">Reach Beacon First</span>
          )}
        </div>

        <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
          Balance <strong>Training</strong>, <strong>Practice (Learning by Doing)</strong>, and{' '}
          <strong>AI Coaching</strong> to 100% total—putting Practice first (~35–50%) with strong Training & Coaching (~25–35% each).
        </p>

        {[
          { label: 'Training (Foundations)', val: training, set: setTraining, color: '#38bdf8' },
          { label: 'Practice (Learning by Doing)', val: practice, set: setPractice, color: '#c084fc' },
          { label: 'Coaching (AI Coach & Leaders)', val: coaching, set: setCoaching, color: '#34d399' },
        ].map((item) => (
          <label key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>{item.label}</span>
              <strong style={{ color: item.color }}>{item.val}%</strong>
            </div>
            <input
              type="range"
              min={10}
              max={70}
              step={5}
              value={item.val}
              onChange={(e) => item.set(Number(e.target.value))}
            />
          </label>
        ))}

        <div className="hud-pill" style={{ justifyContent: 'space-between' }}>
          <span>Total Allocation: {trustTotal}%</span>
          <span style={{ color: trustBalanced ? '#34d399' : '#fbbf24' }}>
            {trustBalanced ? '✓ Balanced Confidence Network' : 'Target: 100% (Practice-led)'}
          </span>
        </div>

        <button
          className="btn btn-emerald"
          disabled={!mazeCleared || !trustBalanced}
          onClick={handleFinishPillar3}
        >
          <ShieldCheck size={16} />
          Activate Talent Beacon & Claim Reward
        </button>
      </aside>
    </div>
  );
};
