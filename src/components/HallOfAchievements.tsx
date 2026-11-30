import React from 'react';
import { Award, CheckCircle2, Lock, Sparkles, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, PILLARS, getRankForXp } from '../data/courseData';
import { GameState, PillarId, ScreenId } from '../types/game';

interface HallOfAchievementsProps {
  state: GameState;
  allPillarsCompleted: boolean;
  onNavigate: (screen: ScreenId) => void;
}

export const HallOfAchievements: React.FC<HallOfAchievementsProps> = ({
  state,
  allPillarsCompleted,
  onNavigate,
}) => {
  const rank = getRankForXp(state.xp);
  const totalScore = ([1, 2, 3, 4, 5] as PillarId[]).reduce(
    (sum, id) => sum + (state.completedPillars[id]?.score ?? 0),
    0
  );
  const totalMax = PILLARS.reduce(
    (sum, p) => sum + (state.completedPillars[p.id]?.maxScore ?? p.rewardXp),
    0
  );

  return (
    <div style={{ padding: '24px 22px 44px', maxWidth: 1180, margin: '0 auto', width: '100%' }}>
      <div className="glass-panel" style={{ padding: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
          <div>
            <span className="badge-chip">
              <Trophy size={13} />
              Hall of Achievements & Cumulative Evaluation
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, margin: '8px 0 4px' }}>
              {state.playerName} · {rank} of Transformation
            </h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 14 }}>
              Cumulative performance across all five pillars determines your Transformation Readiness & Certification.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn" onClick={() => onNavigate('hub')}>
              Back to 3D Hub
            </button>
            {allPillarsCompleted && (
              <button className="btn btn-gold" onClick={() => onNavigate('certificate')}>
                Open Certificate of Achievement
              </button>
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginTop: 20 }}>
          <div className="glass-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Cumulative Pillar Score</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#34d399', marginTop: 4 }}>
              {totalScore} / {totalMax}
            </div>
          </div>
          <div className="glass-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Total Experience (XP)</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#38bdf8', marginTop: 4 }}>{state.xp} XP</div>
          </div>
          <div className="glass-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Coins Balance</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#fbbf24', marginTop: 4 }}>{state.coins} Coins</div>
          </div>
          <div className="glass-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Achievements Unlocked</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#c084fc', marginTop: 4 }}>
              {state.achievements.length} / {ACHIEVEMENTS.length}
            </div>
          </div>
        </div>

        <h3 style={{ fontFamily: 'var(--font-heading)', marginTop: 26, marginBottom: 12 }}>
          Five Pillar Artifacts & Badges
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
          {PILLARS.map((p) => {
            const comp = state.completedPillars[p.id];
            return (
              <div
                key={p.id}
                className="glass-card"
                style={{
                  padding: 16,
                  borderTop: `3px solid ${comp ? p.accentColor : '#334155'}`,
                  opacity: comp ? 1 : 0.6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: p.accentColor }}>PILLAR {p.id}</span>
                  {comp ? <CheckCircle2 size={16} color="#34d399" /> : <Lock size={15} color="#64748b" />}
                </div>
                <div style={{ fontWeight: 700, fontSize: 15, marginTop: 6 }}>🏆 {p.badgeName}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>
                  <Award size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  Artifact: {p.artifactName}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
                  {comp ? `Score: ${comp.score} / ${comp.maxScore}` : 'Pending completion'}
                </div>
              </div>
            );
          })}
        </div>

        <h3 style={{ fontFamily: 'var(--font-heading)', marginTop: 26, marginBottom: 12 }}>
          Achievement Gallery
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 12 }}>
          {ACHIEVEMENTS.map((a) => {
            const unlocked = state.achievements.includes(a.id);
            return (
              <div
                key={a.id}
                className="glass-card"
                style={{
                  padding: 15,
                  borderColor: unlocked ? 'rgba(52, 211, 153, 0.45)' : undefined,
                  opacity: unlocked ? 1 : 0.52,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 24 }}>{a.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{a.title}</div>
                    <div style={{ fontSize: 11, color: unlocked ? '#34d399' : 'var(--text-muted)' }}>
                      {unlocked ? '✓ Unlocked' : a.conditionLabel}
                    </div>
                  </div>
                </div>
                <p style={{ margin: '8px 0 0', fontSize: 12.5, color: 'var(--text-secondary)' }}>{a.description}</p>
              </div>
            );
          })}
        </div>

        {state.purchasedItems.includes('autonomy_blueprint_codex') && (
          <div
            className="glass-card"
            style={{
              marginTop: 22,
              padding: 18,
              borderColor: '#38bdf8',
              background: 'rgba(56, 189, 248, 0.08)',
            }}
          >
            <div style={{ fontWeight: 700, color: '#7dd3fc', marginBottom: 6 }}>
              <Sparkles size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              Unlocked Bonus Dossier: Autonomy Assessment Codex
            </div>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              TCS deploys the 5-Level Human + AI Autonomy framework consistently across Application Development (AD),
              Application Management (AMS), Quality Engineering & Testing (QET), SAP, Salesforce, ServiceNow, and
              Autonomous GBS—evaluating where clients stand today and designing their N+1 outcome roadmap.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
