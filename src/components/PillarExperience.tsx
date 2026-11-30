import React from 'react';
import { ArrowLeft, ArrowRight, Award, CheckCircle2, Coins, Sparkles, Trophy } from 'lucide-react';
import { PILLARS } from '../data/courseData';
import { GameState, PillarId, PillarPhase, ScreenId } from '../types/game';
import { Pillar1Zone } from './pillars/Pillar1Zone';
import { Pillar2Zone } from './pillars/Pillar2Zone';
import { Pillar3Zone } from './pillars/Pillar3Zone';
import { Pillar4Zone } from './pillars/Pillar4Zone';
import { Pillar5Zone } from './pillars/Pillar5Zone';

interface PillarExperienceProps {
  pillarId: PillarId;
  state: GameState;
  onPhaseChange: (phase: PillarPhase) => void;
  onSpendCoins: (amount: number) => boolean;
  onCompletePillar: (pillarId: PillarId, score: number, maxScore: number, highlights: string[]) => void;
  onEnterPillar: (pillarId: PillarId, phase?: PillarPhase) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const PillarExperience: React.FC<PillarExperienceProps> = ({
  pillarId,
  state,
  onPhaseChange,
  onSpendCoins,
  onCompletePillar,
  onEnterPillar,
  onNavigate,
}) => {
  const meta = PILLARS.find((p) => p.id === pillarId)!;
  const phase = state.pillarPhase;
  const completion = state.completedPillars[pillarId];
  const hasHintChip = state.purchasedItems.includes('max_hint_chip');

  return (
    <div className="pillar-layout">
      <div className="glass-panel pillar-header-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <button className="btn btn-sm" onClick={() => onNavigate('hub')}>
            <ArrowLeft size={14} />
            3D Hub
          </button>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: meta.accentColor }}>
              PILLAR {meta.id} · {meta.zoneName.toUpperCase()}
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, margin: '2px 0 0' }}>
              {meta.title}
            </h2>
          </div>
        </div>

        <div className="phase-stepper">
          <button
            className={`phase-step ${phase === 'learning' ? 'active' : 'done'}`}
            style={{ cursor: 'pointer' }}
            onClick={() => onPhaseChange('learning')}
          >
            1. Learn ({meta.learningModality.split(' ')[0]})
          </button>
          <button
            className={`phase-step ${phase === 'gameplay' ? 'active' : phase === 'reward' ? 'done' : ''}`}
            style={{ cursor: completion ? 'pointer' : 'default' }}
            onClick={() => {
              if (completion || phase === 'reward') onPhaseChange('gameplay');
            }}
          >
            2. 3D Apply
          </button>
          <div className={`phase-step ${phase === 'reward' ? 'active' : completion ? 'done' : ''}`}>
            3. Reward & Artifact
          </div>
        </div>
      </div>

      {phase !== 'reward' && (
        <>
          {pillarId === 1 && (
            <Pillar1Zone
              phase={phase}
              coins={state.coins}
              hasHintChip={hasHintChip}
              onPhaseChange={onPhaseChange}
              onSpendCoins={onSpendCoins}
              onComplete={(s, m, h) => onCompletePillar(1, s, m, h)}
            />
          )}
          {pillarId === 2 && (
            <Pillar2Zone
              phase={phase}
              coins={state.coins}
              hasHintChip={hasHintChip}
              onPhaseChange={onPhaseChange}
              onSpendCoins={onSpendCoins}
              onComplete={(s, m, h) => onCompletePillar(2, s, m, h)}
            />
          )}
          {pillarId === 3 && (
            <Pillar3Zone
              phase={phase}
              coins={state.coins}
              hasHintChip={hasHintChip}
              onPhaseChange={onPhaseChange}
              onSpendCoins={onSpendCoins}
              onComplete={(s, m, h) => onCompletePillar(3, s, m, h)}
            />
          )}
          {pillarId === 4 && (
            <Pillar4Zone
              phase={phase}
              coins={state.coins}
              hasHintChip={hasHintChip}
              onPhaseChange={onPhaseChange}
              onSpendCoins={onSpendCoins}
              onComplete={(s, m, h) => onCompletePillar(4, s, m, h)}
            />
          )}
          {pillarId === 5 && (
            <Pillar5Zone
              phase={phase}
              onPhaseChange={onPhaseChange}
              onComplete={(s, m, h) => onCompletePillar(5, s, m, h)}
            />
          )}
        </>
      )}

      {phase === 'reward' && completion && (
        <div
          className="glass-panel"
          style={{
            padding: 32,
            maxWidth: 820,
            margin: '12px auto',
            width: '100%',
            textAlign: 'center',
            borderColor: meta.accentColor,
          }}
        >
          <span className="badge-chip" style={{ borderColor: meta.accentColor, color: meta.accentColor }}>
            <Sparkles size={13} />
            Pillar {meta.id} Mission Accomplished
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 30, margin: '12px 0 6px' }}>
            🏆 {meta.badgeName} Unlocked!
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15, margin: '0 auto 22px', maxWidth: 560 }}>
            You mastered <strong>{meta.title}</strong> and forged the <strong>{meta.artifactName}</strong> artifact.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 20 }}>
            <div className="glass-card" style={{ padding: 14 }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Mastery Score</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#34d399', marginTop: 4 }}>
                {completion.score} / {completion.maxScore}
              </div>
            </div>
            <div className="glass-card" style={{ padding: 14 }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Coins Earned</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#fbbf24', marginTop: 4 }}>
                <Coins size={18} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                +{meta.rewardCoins}
              </div>
            </div>
            <div className="glass-card" style={{ padding: 14 }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>XP Earned</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: '#38bdf8', marginTop: 4 }}>
                +{meta.rewardXp} XP
              </div>
            </div>
            <div className="glass-card" style={{ padding: 14 }}>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Artifact</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: meta.accentColor, marginTop: 6 }}>
                <Award size={16} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                {meta.artifactName}
              </div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: 16, textAlign: 'left', marginBottom: 22 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
              MISSION HIGHLIGHTS
            </div>
            <div style={{ display: 'grid', gap: 6 }}>
              {completion.highlights.map((h) => (
                <div key={h} style={{ fontSize: 13.5 }}>
                  <CheckCircle2 size={14} color="#34d399" style={{ verticalAlign: 'middle', marginRight: 7 }} />
                  {h}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn" onClick={() => onNavigate('hub')}>
              Return to 3D Hub
            </button>
            {pillarId < 5 ? (
              <button
                className="btn btn-primary"
                onClick={() => onEnterPillar((pillarId + 1) as PillarId, 'learning')}
              >
                Unlock & Enter Pillar {pillarId + 1}
                <ArrowRight size={16} />
              </button>
            ) : (
              <button className="btn btn-gold" onClick={() => onNavigate('certificate')}>
                <Trophy size={16} />
                Evaluate Cumulative Mastery & Claim Certificate
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
