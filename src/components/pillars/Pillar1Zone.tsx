import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Bot, CheckCircle2, HelpCircle, Play, Sparkles } from 'lucide-react';
import { PillarPhase } from '../../types/game';
import { sound } from '../../utils/sound';
import { ThreeViewport } from '../ThreeViewport';

interface Pillar1ZoneProps {
  phase: PillarPhase;
  coins: number;
  hasHintChip: boolean;
  onPhaseChange: (phase: PillarPhase) => void;
  onSpendCoins: (amount: number) => boolean;
  onComplete: (score: number, maxScore: number, highlights: string[]) => void;
}

const MAX_STORY_CHAPTERS = [
  {
    id: 1,
    speaker: 'Ultimatix MAX Bot',
    title: 'Pause 1 · Becoming Customer Zero',
    narrative:
      'Welcome to the AI Foundry Lab! Before TCS transforms clients, we transform ourselves first—building real, scalable proof points inside our own IT, HR, finance, and delivery functions.',
    question: 'What does "Customer Zero" mean in TCS’s AI transformation approach?',
    options: [
      'Deliver AI solutions directly to clients before internal testing',
      'Adopt and scale AI internally first and showcase proven outcomes to clients',
      'Test AI tools only inside isolated innovation labs',
    ],
    correct: 1,
    feedback: 'Spot on! Customer Zero means TCS becomes its own first customer—proving AI at scale internally first.',
  },
  {
    id: 2,
    speaker: 'Rahul · TCS Client Partner',
    title: 'Pause 2 · Democratizing AI via the AI Foundry',
    narrative:
      'Transformation isn’t just technology—it’s mindset and culture. Our AI Foundry gives every associate secure, cloud-native, on-demand access to AI infrastructure, tools, and mentors.',
    question: 'What is the primary purpose of Pillar 1 (tcs^AI Internal Transformation)?',
    options: [
      'Deploy AI strictly for technical engineering teams',
      'Drive an AI-first culture, build AI solutions, and scale AI across the entire organization',
      'Mandate one single AI tool without training',
    ],
    correct: 1,
    feedback: 'Correct! Every associate across sales, HR, finance, delivery, and leadership becomes an AI practitioner.',
  },
  {
    id: 3,
    speaker: 'Ultimatix MAX Bot',
    title: 'Pause 3 · Building AI Fluency & Ultimatix Hub',
    narrative:
      'Initiatives like AI Fridays and competitive Hackathons empower associates to build real AI use cases, moving operations toward a proactive, ticketless enterprise.',
    question: 'Where can TCS associates find the latest updates on tcs^AI initiatives, and how do they build fluency?',
    options: [
      'On the tcs^AI site in Ultimatix, plus hands-on AI Fridays & Hackathons',
      'Only through supervisor emails once a quarter',
      'Exclusively via external public blogs',
    ],
    correct: 0,
    feedback: 'Yes! The tcs^AI portal in Ultimatix, Ultimatix MAX Bot, AI Fridays, and Hackathons power everyday AI fluency.',
  },
];

const CRYSTALS = [
  { id: 'customer_zero', name: 'Customer Zero Crystal', color: 0x38bdf8, hex: '#38bdf8', pos: [-6.5, -5.5], fact: 'TCS proves AI internally first across IT, HR & Finance.' },
  { id: 'ai_foundry', name: 'AI Foundry Crystal', color: 0x34d399, hex: '#34d399', pos: [6.5, -5.5], fact: 'Cloud-native, on-demand AI tools & mentors for every role.' },
  { id: 'ai_fluency', name: 'AI Fluency Crystal', color: 0xfbbf24, hex: '#fbbf24', pos: [-6.5, 5.5], fact: 'Every associate shifts from AI-aware to AI practitioner.' },
  { id: 'innovation', name: 'Innovation Crystal', color: 0xf43f5e, hex: '#f43f5e', pos: [6.5, 5.5], fact: 'AI Fridays, Hackathons & Ultimatix MAX Bot accelerate adoption.' },
];

const SEQ_COLORS = [
  { id: 0, name: 'Blue · Learn', hex: '#38bdf8' },
  { id: 1, name: 'Green · Adopt', hex: '#34d399' },
  { id: 2, name: 'Yellow · Fluency', hex: '#fbbf24' },
  { id: 3, name: 'Red · Scale', hex: '#f43f5e' },
];

const SEQUENCES = [
  [0, 1, 2],
  [0, 2, 1, 3],
  [1, 3, 0, 2, 1],
];

export const Pillar1Zone: React.FC<Pillar1ZoneProps> = ({
  phase,
  coins,
  hasHintChip,
  onPhaseChange,
  onSpendCoins,
  onComplete,
}) => {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [storyScore, setStoryScore] = useState(0);
  const [chapterCleared, setChapterCleared] = useState(false);

  // Gameplay state
  const [collectedIds, setCollectedIds] = useState<string[]>([]);
  const collectedRef = useRef<string[]>([]);
  const [latestFact, setLatestFact] = useState<string>('Walk near each glowing crystal (WASD / Arrows) or click it to collect.');

  // Sequence Memory Core state
  const [roundIdx, setRoundIdx] = useState(0);
  const [isPlayingSeq, setIsPlayingSeq] = useState(false);
  const [activePad, setActivePad] = useState<number | null>(null);
  const [playerInput, setPlayerInput] = useState<number[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [coreStatus, setCoreStatus] = useState('Collect all 4 Crystals to unlock the Sequence Memory Core.');
  const [hintRevealed, setHintRevealed] = useState(false);

  useEffect(() => {
    collectedRef.current = collectedIds;
  }, [collectedIds]);

  const currentChapter = MAX_STORY_CHAPTERS[chapterIdx];

  const handleAnswerChapter = (idx: number) => {
    if (chapterCleared) return;
    setSelectedAns(idx);
    if (idx === currentChapter.correct) {
      sound.pickup();
      setStoryScore((s) => s + 1);
      setChapterCleared(true);
    } else {
      sound.error();
    }
  };

  const handleNextChapter = () => {
    if (chapterIdx < MAX_STORY_CHAPTERS.length - 1) {
      setChapterIdx((i) => i + 1);
      setSelectedAns(null);
      setChapterCleared(false);
    } else {
      onPhaseChange('gameplay');
    }
  };

  const playSequenceRound = (rIdx: number) => {
    const seq = SEQUENCES[rIdx];
    setIsPlayingSeq(true);
    setPlayerInput([]);
    setCoreStatus(`Watch the Innovation Core sequence (Round ${rIdx + 1}/3)...`);

    seq.forEach((padId, i) => {
      setTimeout(() => {
        setActivePad(padId);
        sound.sequenceNote(padId);
        setTimeout(() => setActivePad(null), 360);
      }, i * 620 + 250);
    });

    setTimeout(() => {
      setIsPlayingSeq(false);
      setCoreStatus(`Your turn! Repeat the ${seq.length}-step sequence.`);
    }, seq.length * 620 + 350);
  };

  const handlePadPress = (padId: number) => {
    if (collectedIds.length < 4 || isPlayingSeq) return;
    sound.sequenceNote(padId);
    setActivePad(padId);
    setTimeout(() => setActivePad(null), 220);

    const targetSeq = SEQUENCES[roundIdx];
    const nextInput = [...playerInput, padId];
    const pos = nextInput.length - 1;

    if (targetSeq[pos] !== padId) {
      sound.error();
      setMistakes((m) => m + 1);
      setPlayerInput([]);
      setCoreStatus('Sequence mismatch! Click "Replay Sequence" to observe again.');
      return;
    }

    setPlayerInput(nextInput);
    if (nextInput.length === targetSeq.length) {
      sound.success();
      if (roundIdx < SEQUENCES.length - 1) {
        const nextR = roundIdx + 1;
        setRoundIdx(nextR);
        setCoreStatus(`Round ${roundIdx + 1} synced! Advancing to Round ${nextR + 1}...`);
        setTimeout(() => playSequenceRound(nextR), 900);
      } else {
        const finalScore = Math.max(70, 100 - mistakes * 8 + storyScore * 5);
        onComplete(Math.min(100, finalScore), 100, [
          'Collected all 4 AI Foundry Crystals',
          `Completed 3-stage Sequence Memory Core (${mistakes} retries)`,
          'Mastered Customer Zero, AI Foundry, AI Fluency & AI Fridays',
        ]);
      }
    }
  };

  const handleRevealHint = () => {
    if (!hasHintChip) {
      if (!onSpendCoins(20)) return;
    }
    setHintRevealed(true);
    sound.pickup();
  };

  if (phase === 'learning') {
    return (
      <div className="glass-panel" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span className="badge-chip">
              <Bot size={13} />
              AI Foundry Lab · Interactive MAX Story
            </span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, margin: '8px 0 4px' }}>
              {currentChapter.title}
            </h3>
          </div>
          <div className="hud-pill cyan">
            Story Pause {chapterIdx + 1} / {MAX_STORY_CHAPTERS.length}
          </div>
        </div>

        <div className="hybrid-grid" style={{ minHeight: 380, marginTop: 14 }}>
          <div className="canvas-stage" style={{ minHeight: 380 }}>
            <ThreeViewport
              height={380}
              deps={[chapterIdx, chapterCleared]}
              setupScene={({ scene, camera, onFrame }) => {
                scene.add(new THREE.AmbientLight(0x94a3b8, 1));
                const dir = new THREE.DirectionalLight(0x38bdf8, 1.5);
                dir.position.set(5, 10, 8);
                scene.add(dir);

                const labFloor = new THREE.Mesh(
                  new THREE.CylinderGeometry(7, 7, 0.3, 32),
                  new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.4, roughness: 0.6 })
                );
                labFloor.position.y = -0.2;
                scene.add(labFloor);

                // MAX Hologram Robot
                const maxBot = new THREE.Group();
                const body = new THREE.Mesh(
                  new THREE.SphereGeometry(0.95, 24, 24),
                  new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.7 })
                );
                maxBot.add(body);
                const halo = new THREE.Mesh(
                  new THREE.TorusGeometry(1.4, 0.06, 12, 48),
                  new THREE.MeshBasicMaterial({ color: chapterCleared ? 0x34d399 : 0x7dd3fc })
                );
                halo.rotation.x = Math.PI / 2.5;
                maxBot.add(halo);
                maxBot.position.set(0, 1.7, 0);
                scene.add(maxBot);

                camera.position.set(0, 3.2, 6.2);
                camera.lookAt(0, 1.5, 0);

                onFrame((dt, elapsed) => {
                  maxBot.position.y = 1.7 + Math.sin(elapsed * 2.2) * 0.2;
                  halo.rotation.z += dt * 1.4;
                });
              }}
            />
            <div className="canvas-overlay-bottom">
              <div className="hud-float-card" style={{ width: '100%' }}>
                <strong style={{ color: '#38bdf8' }}>{currentChapter.speaker}:</strong> {currentChapter.narrative}
              </div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#fbbf24' }}>
              LIVE STORY PAUSE — INTERACT TO CONTINUE
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.45 }}>{currentChapter.question}</div>

            <div style={{ display: 'grid', gap: 10 }}>
              {currentChapter.options.map((opt, idx) => {
                const isSelected = selectedAns === idx;
                const isCorrect = idx === currentChapter.correct;
                let border = 'var(--border-subtle)';
                if (isSelected) border = isCorrect ? '#34d399' : '#fb7185';
                return (
                  <button
                    key={opt}
                    className="btn"
                    style={{
                      justifyContent: 'flex-start',
                      textAlign: 'left',
                      padding: '12px 14px',
                      borderColor: border,
                      background: isSelected && isCorrect ? 'rgba(52, 211, 153, 0.16)' : undefined,
                    }}
                    onClick={() => handleAnswerChapter(idx)}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedAns !== null && !chapterCleared && (
              <div style={{ fontSize: 13, color: '#fda4af' }}>
                Not quite—think about how TCS applies AI internally across every associate first. Try again!
              </div>
            )}

            {chapterCleared && (
              <div
                style={{
                  padding: 12,
                  borderRadius: 10,
                  background: 'rgba(52, 211, 153, 0.14)',
                  border: '1px solid rgba(52, 211, 153, 0.4)',
                  fontSize: 13.5,
                }}
              >
                <CheckCircle2 size={15} color="#34d399" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                {currentChapter.feedback}
              </div>
            )}

            <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn btn-primary" disabled={!chapterCleared} onClick={handleNextChapter}>
                {chapterIdx < MAX_STORY_CHAPTERS.length - 1 ? 'Resume Story' : 'Enter 3D Innovation Crystal Hunt'}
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
            <strong>3D Crystal Hunt:</strong> Walk (WASD / Arrows) or click Crystals · Collected:{' '}
            <strong>{collectedIds.length}/4</strong>
          </div>
          {collectedIds.length === 4 && (
            <div className="hud-float-card" style={{ borderColor: '#34d399', color: '#a7f3d0' }}>
              <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} />
              All Crystals Collected! Activate Sequence Core →
            </div>
          )}
        </div>

        <ThreeViewport
          height={540}
          deps={[activePad]}
          setupScene={({ scene, camera, createPlayerAvatar, createTextSprite, onFrame, onClick }) => {
            scene.add(new THREE.AmbientLight(0x94a3b8, 0.95));
            const dir = new THREE.DirectionalLight(0xe0f2fe, 1.3);
            dir.position.set(10, 18, 10);
            scene.add(dir);

            const floor = new THREE.Mesh(
              new THREE.BoxGeometry(20, 0.4, 18),
              new THREE.MeshStandardMaterial({ color: 0x0b1530, metalness: 0.35, roughness: 0.7 })
            );
            floor.position.y = -0.2;
            scene.add(floor);
            scene.add(new THREE.GridHelper(20, 20, 0x38bdf8, 0x1e293b));

            // Central Innovation Core Pedestal
            const coreColor = activePad !== null ? new THREE.Color(SEQ_COLORS[activePad].hex).getHex() : 0x38bdf8;
            const coreMesh = new THREE.Mesh(
              new THREE.OctahedronGeometry(1.1, 0),
              new THREE.MeshStandardMaterial({
                color: coreColor,
                emissive: coreColor,
                emissiveIntensity: activePad !== null ? 2.2 : 0.8,
              })
            );
            coreMesh.position.set(0, 2.0, 0);
            scene.add(coreMesh);

            const coreLabel = createTextSprite('INNOVATION CORE');
            coreLabel.position.set(0, 3.6, 0);
            scene.add(coreLabel);

            const crystalMeshes: { id: string; mesh: THREE.Mesh; pos: THREE.Vector3; fact: string; name: string }[] = [];
            CRYSTALS.forEach((c) => {
              const mesh = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.65, 0),
                new THREE.MeshStandardMaterial({
                  color: c.color,
                  emissive: c.color,
                  emissiveIntensity: 1.0,
                })
              );
              mesh.position.set(c.pos[0], 1.25, c.pos[1]);
              mesh.userData = { crystalId: c.id };
              mesh.visible = !collectedRef.current.includes(c.id);
              scene.add(mesh);

              const lbl = createTextSprite(c.name.replace(' Crystal', ''));
              lbl.position.set(c.pos[0], 2.3, c.pos[1]);
              lbl.visible = !collectedRef.current.includes(c.id);
              scene.add(lbl);
              mesh.userData.label = lbl;

              crystalMeshes.push({ id: c.id, mesh, pos: new THREE.Vector3(c.pos[0], 0, c.pos[1]), fact: c.fact, name: c.name });
            });

            const player = createPlayerAvatar(0x38bdf8);
            player.position.set(0, 0, 5.8);
            scene.add(player);

            const collectCrystal = (item: (typeof crystalMeshes)[number]) => {
              if (collectedRef.current.includes(item.id)) return;
              sound.pickup();
              item.mesh.visible = false;
              if (item.mesh.userData.label) item.mesh.userData.label.visible = false;
              const next = [...collectedRef.current, item.id];
              collectedRef.current = next;
              setCollectedIds(next);
              setLatestFact(`${item.name}: ${item.fact}`);
              if (next.length === 4) {
                setCoreStatus('All 4 crystals docked! Click "Start Sequence" to activate the Innovation Core.');
              }
            };

            onClick((raycaster) => {
              const hits = raycaster.intersectObjects(crystalMeshes.map((c) => c.mesh), false);
              if (hits.length > 0) {
                const cid = hits[0].object.userData.crystalId;
                const target = crystalMeshes.find((c) => c.id === cid);
                if (target) {
                  player.position.set(target.pos.x * 0.85, 0, target.pos.z * 0.85);
                  collectCrystal(target);
                }
              }
            });

            onFrame((dt, elapsed, keys) => {
              coreMesh.rotation.y += dt * 1.1;
              crystalMeshes.forEach((c, idx) => {
                if (c.mesh.visible) {
                  c.mesh.rotation.y += dt * 1.8;
                  c.mesh.position.y = 1.25 + Math.sin(elapsed * 2.5 + idx) * 0.22;
                }
              });

              let dx = 0;
              let dz = 0;
              if (keys.has('w') || keys.has('arrowup')) dz -= 1;
              if (keys.has('s') || keys.has('arrowdown')) dz += 1;
              if (keys.has('a') || keys.has('arrowleft')) dx -= 1;
              if (keys.has('d') || keys.has('arrowright')) dx += 1;

              if (dx !== 0 || dz !== 0) {
                const move = new THREE.Vector3(dx, 0, dz).normalize().multiplyScalar(7.5 * dt);
                player.position.add(move);
                player.position.x = THREE.MathUtils.clamp(player.position.x, -8.8, 8.8);
                player.position.z = THREE.MathUtils.clamp(player.position.z, -7.8, 7.8);
                player.rotation.y = Math.atan2(move.x, move.z);
              }

              for (const c of crystalMeshes) {
                if (!collectedRef.current.includes(c.id) && player.position.distanceTo(c.pos) < 1.8) {
                  collectCrystal(c);
                }
              }

              camera.position.lerp(new THREE.Vector3(player.position.x * 0.45, 11.5, player.position.z * 0.45 + 14.5), 0.08);
              camera.lookAt(player.position.x * 0.5, 1, player.position.z * 0.5);
            });
          }}
        />

        <div className="canvas-overlay-bottom">
          <div className="hud-float-card" style={{ width: '100%' }}>
            <strong style={{ color: '#38bdf8' }}>Scanner Feed:</strong> {latestFact}
          </div>
        </div>
      </div>

      <aside className="glass-panel side-blueprint-panel">
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 17, fontWeight: 700 }}>
          1. Innovation Crystal Manifest
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {CRYSTALS.map((c) => {
            const got = collectedIds.includes(c.id);
            return (
              <div
                key={c.id}
                className="glass-card"
                style={{
                  padding: '9px 11px',
                  borderColor: got ? c.hex : 'var(--border-subtle)',
                  opacity: got ? 1 : 0.65,
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: c.hex }}>
                  {got ? '✅ ' : '◇ '}
                  {c.name.replace(' Crystal', '')}
                </div>
              </div>
            );
          })}
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', margin: '4px 0' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 17, fontWeight: 700 }}>
            2. Sequence Memory Core
          </div>
          <span className="badge-chip">Round {roundIdx + 1}/3</span>
        </div>

        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{coreStatus}</div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            className="btn btn-primary btn-sm"
            disabled={collectedIds.length < 4 || isPlayingSeq}
            onClick={() => playSequenceRound(roundIdx)}
          >
            <Play size={14} />
            {playerInput.length === 0 ? 'Play / Replay Sequence' : 'Replay Sequence'}
          </button>

          {collectedIds.length === 4 && !hintRevealed && (
            <button
              className="btn btn-sm"
              disabled={!hasHintChip && coins < 20}
              onClick={handleRevealHint}
            >
              <HelpCircle size={14} />
              {hasHintChip ? 'MAX Hint (Free)' : 'MAX Hint (20 Coins)'}
            </button>
          )}
        </div>

        {hintRevealed && (
          <div style={{ fontSize: 12, color: '#fde68a', background: 'rgba(251,191,36,0.12)', padding: '8px 10px', borderRadius: 8 }}>
            <strong>MAX Hint:</strong> Current sequence:{' '}
            {SEQUENCES[roundIdx].map((id) => SEQ_COLORS[id].name.split(' · ')[0]).join(' → ')}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {SEQ_COLORS.map((pad) => {
            const lit = activePad === pad.id;
            return (
              <button
                key={pad.id}
                className="btn"
                disabled={collectedIds.length < 4 || isPlayingSeq}
                onClick={() => handlePadPress(pad.id)}
                style={{
                  height: 64,
                  fontSize: 13.5,
                  fontWeight: 700,
                  borderColor: pad.hex,
                  background: lit ? pad.hex : 'rgba(15, 23, 42, 0.85)',
                  color: lit ? '#050814' : '#f8fafc',
                  boxShadow: lit ? `0 0 24px ${pad.hex}` : 'none',
                }}
              >
                {pad.name}
              </button>
            );
          })}
        </div>

        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          Progress: {playerInput.length} / {SEQUENCES[roundIdx].length} steps entered · Mistakes: {mistakes}
        </div>
      </aside>
    </div>
  );
};
