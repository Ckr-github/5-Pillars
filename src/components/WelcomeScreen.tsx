import React, { useState } from 'react';
import { ArrowRight, Compass, Cpu, Layers, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { PILLARS } from '../data/courseData';
import { GameState, ScreenId } from '../types/game';

interface WelcomeScreenProps {
  state: GameState;
  onSetProfile: (name: string, role: string) => void;
  onStart: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  state,
  onSetProfile,
  onStart,
  onNavigate,
}) => {
  const [name, setName] = useState(state.playerName);
  const [role, setRole] = useState(state.playerRole);

  const handleLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    onSetProfile(name, role);
    if (state.introCompleted) {
      onNavigate('hub');
    } else {
      onStart();
    }
  };

  return (
    <div style={{ padding: '28px 22px 44px', maxWidth: 1220, margin: '0 auto', width: '100%' }}>
      <div
        className="glass-panel"
        style={{
          padding: '34px 36px',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.25fr) minmax(310px, 0.85fr)',
          gap: 32,
          alignItems: 'center',
          background:
            'radial-gradient(circle at top right, rgba(56,189,248,0.16), transparent 45%), rgba(10,16,36,0.9)',
        }}
      >
        <div>
          <span className="badge-chip">
            <Sparkles size={13} />
            3D Hybrid Gamified Learning Platform
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(28px, 3.6vw, 44px)',
              lineHeight: 1.12,
              margin: '14px 0 12px',
              background: 'linear-gradient(90deg, #f8fafc, #7dd3fc 55%, #c084fc)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            TCS Five Pillars of AI Transformation
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 15.5, lineHeight: 1.65, maxWidth: 640 }}>
            Welcome to an interactive 3D expedition across TCS’s ambition to become the{' '}
            <strong style={{ color: '#fff' }}>world’s largest AI-led technology services company</strong>.
            Each pillar pairs a distinct learning modality with a playable 3D challenge—so you discover,
            apply, and master all three Sets of Five.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
              gap: 12,
              marginTop: 22,
            }}
          >
            {[
              { icon: <Cpu size={16} />, title: 'Learn → Apply', desc: '5 unique modalities & 3D game genres' },
              { icon: <Layers size={16} />, title: '3 Sets of Five', desc: 'Pillars, Autonomy Levels & Stack Layers' },
              { icon: <Users size={16} />, title: 'Anita & Rahul', desc: 'Real enterprise transformation arc' },
              { icon: <ShieldCheck size={16} />, title: 'Certification', desc: 'Hall of Achievements & Certificate' },
            ].map((item) => (
              <div key={item.title} className="glass-card" style={{ padding: '12px 14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#38bdf8', fontWeight: 700, fontSize: 13 }}>
                  {item.icon}
                  {item.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleLaunch}
          className="glass-card"
          style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14, background: 'rgba(13, 21, 46, 0.94)' }}
        >
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: 18, fontWeight: 700 }}>
            Associate Mission Profile
          </div>
          <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-muted)' }}>
            Personalize your profile. Your name appears on your downloadable Certificate of Achievement.
          </p>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12.5, color: 'var(--text-secondary)' }}>
            Full Name
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid var(--border-subtle)',
                background: 'rgba(5, 9, 22, 0.8)',
                color: '#fff',
                fontSize: 14,
              }}
            />
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12.5, color: 'var(--text-secondary)' }}>
            Role / Track
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid var(--border-subtle)',
                background: 'rgba(5, 9, 22, 0.92)',
                color: '#fff',
                fontSize: 14,
              }}
            >
              <option value="TCS Transformation Associate">TCS Transformation Associate</option>
              <option value="Rapid Build Engineer">Rapid Build Engineer</option>
              <option value="Delivery & Project Lead">Delivery & Project Lead</option>
              <option value="Client Partner / Architect">Client Partner / Architect</option>
              <option value="HR & Talent Catalyst">HR & Talent Catalyst</option>
            </select>
          </label>

          <button type="submit" className="btn btn-primary" style={{ padding: '12px 18px', fontSize: 14.5, marginTop: 6 }}>
            {state.introCompleted ? (
              <>
                <Compass size={17} />
                Resume 3D Transformation Hub
              </>
            ) : (
              <>
                Begin Leadership Briefing
                <ArrowRight size={17} />
              </>
            )}
          </button>

          {state.introCompleted && (
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                onSetProfile(name, role);
                onStart();
              }}
            >
              Revisit Leadership Briefing
            </button>
          )}
        </form>
      </div>

      <div style={{ marginTop: 22 }}>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: 14, color: 'var(--text-secondary)', marginBottom: 10 }}>
          THE FIVE PILLARS EXPEDITION ROADMAP
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))', gap: 12 }}>
          {PILLARS.map((p) => (
            <div
              key={p.id}
              className="glass-card"
              style={{ padding: 15, borderTop: `3px solid ${p.accentColor}` }}
            >
              <div style={{ fontSize: 11, fontWeight: 700, color: p.accentColor }}>
                PILLAR {p.id} · {p.zoneName.toUpperCase()}
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: 15, marginTop: 4 }}>
                {p.title}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
                <strong>Modality:</strong> {p.learningModality}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                <strong>3D Play:</strong> {p.gameplayName}
              </div>
              <div style={{ fontSize: 11.5, color: '#fde68a', marginTop: 8, fontWeight: 600 }}>
                🏆 {p.badgeName} · {p.rewardCoins} Coins · {p.rewardXp} XP
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
