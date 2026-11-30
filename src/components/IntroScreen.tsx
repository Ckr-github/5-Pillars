import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, MessageSquare, Quote, Sparkles } from 'lucide-react';
import { LEADERSHIP_QUOTES } from '../data/courseData';

interface IntroScreenProps {
  onCompleteIntro: () => void;
}

const DIALOGUE_BEATS = [
  {
    speaker: 'Rahul · TCS Client Partner',
    side: 'left',
    text: 'Anita, as we plan your roadmap, there is a fundamental shift at TCS: our bold aspiration is to be the world’s largest AI-led technology services company.',
  },
  {
    speaker: 'Anita · Customer CIO',
    side: 'right',
    text: 'Every day brings new models and hyperscaler promises, Rahul. We don’t want another tech pitch—we need a trusted systems integrator with deep contextual knowledge of our business and legacy systems.',
  },
  {
    speaker: 'Rahul · TCS Client Partner',
    side: 'left',
    text: 'Exactly why we built a structured Five Pillars of Transformation strategy—moving enterprises from isolated experimentation to governed, enterprise-scale adoption: Explore → Validate → Build → Scale → Transform.',
  },
];

export const IntroScreen: React.FC<IntroScreenProps> = ({ onCompleteIntro }) => {
  const [tab, setTab] = useState<'vision' | 'ceo' | 'coo' | 'story'>('vision');
  const [visited, setVisited] = useState<Record<string, boolean>>({ vision: true });

  const selectTab = (key: 'vision' | 'ceo' | 'coo' | 'story') => {
    setTab(key);
    setVisited((prev) => ({ ...prev, [key]: true }));
  };

  const visitedCount = Object.keys(visited).length;

  return (
    <div style={{ padding: '24px 22px 44px', maxWidth: 1120, margin: '0 auto', width: '100%' }}>
      <div className="glass-panel" style={{ padding: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span className="badge-chip">
              <Sparkles size={13} />
              Platform Introduction · Strategic Briefing
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, margin: '10px 0 4px' }}>
              From Experimentation to Enterprise-Scale Adoption
            </h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 14 }}>
              Review the Chairman’s foundation, CEO & COO imperatives, and Anita & Rahul’s narrative before entering the 3D Hub.
            </p>
          </div>
          <div className="hud-pill emerald">
            Briefing Reviewed: {visitedCount}/4
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
          {[
            { id: 'vision', label: '1. Chairman & Aspiration' },
            { id: 'ceo', label: '2. CEO Message' },
            { id: 'coo', label: '3. COO Blueprint' },
            { id: 'story', label: '4. Anita & Rahul Narrative' },
          ].map((item) => {
            const active = tab === item.id;
            const done = visited[item.id];
            return (
              <button
                key={item.id}
                className={`btn ${active ? 'btn-primary' : ''}`}
                onClick={() => selectTab(item.id as 'vision' | 'ceo' | 'coo' | 'story')}
              >
                {done && <CheckCircle2 size={14} color={active ? '#fff' : '#34d399'} />}
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="glass-card" style={{ padding: 24, marginTop: 18, minHeight: 280 }}>
          {tab === 'vision' && (
            <div>
              <div
                style={{
                  padding: 20,
                  borderRadius: 14,
                  background: 'linear-gradient(135deg, rgba(56,189,248,0.12), rgba(99,102,241,0.12))',
                  border: '1px solid rgba(56,189,248,0.3)',
                }}
              >
                <Quote size={24} color="#38bdf8" />
                <p style={{ fontSize: 17, lineHeight: 1.65, margin: '10px 0', color: '#f8fafc' }}>
                  “{LEADERSHIP_QUOTES.chairman.quote}”
                </p>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#7dd3fc' }}>
                  — {LEADERSHIP_QUOTES.chairman.author}, {LEADERSHIP_QUOTES.chairman.role}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginTop: 18 }}>
                {['Business Impact', 'People Empowered', 'Processes Transformed', 'Data Intelligence', 'Technology Integrated'].map(
                  (tag, idx) => (
                    <div
                      key={tag}
                      style={{
                        padding: '12px 14px',
                        borderRadius: 10,
                        background: 'rgba(15, 23, 42, 0.75)',
                        border: '1px solid rgba(108, 160, 255, 0.2)',
                        fontSize: 13,
                        fontWeight: 600,
                      }}
                    >
                      <span style={{ color: '#38bdf8', marginRight: 6 }}>0{idx + 1}</span>
                      {tag}
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {tab === 'ceo' && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', marginTop: 0, color: '#7dd3fc' }}>
                {LEADERSHIP_QUOTES.ceo.title} — A Civilizational Shift
              </h3>
              <div style={{ display: 'grid', gap: 12 }}>
                {LEADERSHIP_QUOTES.ceo.highlights.map((h) => (
                  <div
                    key={h}
                    style={{
                      padding: 14,
                      borderRadius: 10,
                      background: 'rgba(15, 23, 42, 0.78)',
                      borderLeft: '3px solid #38bdf8',
                      fontSize: 14.5,
                      lineHeight: 1.55,
                    }}
                  >
                    {h}
                  </div>
                ))}
              </div>
              <p style={{ marginTop: 14, fontSize: 13.5, color: 'var(--text-secondary)' }}>
                Core philosophy: Move beyond isolated pilots to embed AI into how work gets done across talent, services, clients, and ecosystems.
              </p>
            </div>
          )}

          {tab === 'coo' && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', marginTop: 0, color: '#c084fc' }}>
                {LEADERSHIP_QUOTES.coo.title} — Operationalizing All 5 Pillars
              </h3>
              <div style={{ display: 'grid', gap: 10 }}>
                {LEADERSHIP_QUOTES.coo.highlights.map((h, i) => (
                  <div
                    key={h}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 10,
                      background: 'rgba(15, 23, 42, 0.78)',
                      borderLeft: '3px solid #818cf8',
                      fontSize: 14,
                      lineHeight: 1.5,
                    }}
                  >
                    <strong style={{ color: '#a5b4fc' }}>Directive {i + 1}: </strong>
                    {h}
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'story' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14, color: '#34d399', fontWeight: 700 }}>
                <MessageSquare size={16} />
                Recurring Narrative Thread: Anita (Customer CIO) & Rahul (TCS Client Partner)
              </div>
              <div style={{ display: 'grid', gap: 12 }}>
                {DIALOGUE_BEATS.map((beat, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: 14,
                      borderRadius: 12,
                      background: beat.side === 'left' ? 'rgba(56, 189, 248, 0.1)' : 'rgba(192, 132, 252, 0.1)',
                      border: `1px solid ${beat.side === 'left' ? 'rgba(56,189,248,0.3)' : 'rgba(192,132,252,0.3)'}`,
                    }}
                  >
                    <div style={{ fontSize: 12, fontWeight: 700, color: beat.side === 'left' ? '#7dd3fc' : '#e9d5ff' }}>
                      {beat.speaker}
                    </div>
                    <div style={{ fontSize: 14, marginTop: 4, lineHeight: 1.55 }}>{beat.text}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, flexWrap: 'wrap', gap: 12 }}>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Tip: You can jump straight into the 3D Hub anytime, or review all 4 tabs first.
          </div>
          <button className="btn btn-primary" onClick={onCompleteIntro}>
            Enter 3D Transformation Hub
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
