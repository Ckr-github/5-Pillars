import React, { useEffect, useRef } from 'react';
import { Award, CheckCircle2, Download, Sparkles } from 'lucide-react';
import { PILLARS, THREE_SETS_OF_FIVE, getRankForXp } from '../data/courseData';
import { GameState, PillarId, ScreenId } from '../types/game';

interface CertificateScreenProps {
  state: GameState;
  onNavigate: (screen: ScreenId) => void;
}

export const CertificateScreen: React.FC<CertificateScreenProps> = ({ state, onNavigate }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rank = getRankForXp(state.xp);
  const totalScore = ([1, 2, 3, 4, 5] as PillarId[]).reduce(
    (sum, id) => sum + (state.completedPillars[id]?.score ?? 0),
    0
  );
  const totalMax = PILLARS.reduce(
    (sum, p) => sum + (state.completedPillars[p.id]?.maxScore ?? p.rewardXp),
    0
  );
  const pct = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : 100;
  const hasGoldSeal = state.purchasedItems.includes('hypervault_telemetry');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 1280;
    const h = 880;
    canvas.width = w;
    canvas.height = h;

    // Deep luxury gradient background
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#070d24');
    grad.addColorStop(0.5, '#0b1739');
    grad.addColorStop(1, '#060a1c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle geometric border
    ctx.strokeStyle = hasGoldSeal ? '#fbbf24' : '#38bdf8';
    ctx.lineWidth = 6;
    ctx.strokeRect(28, 28, w - 56, h - 56);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 42, w - 84, h - 84);

    // Header badge
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 20px Space Grotesk, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('TATA CONSULTANCY SERVICES · tcs^AI TRANSFORMATION QUEST', w / 2, 100);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 46px Orbitron, Space Grotesk, sans-serif';
    ctx.fillText('CERTIFICATE OF ACHIEVEMENT', w / 2, 165);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '22px Inter, sans-serif';
    ctx.fillText('This certifies that', w / 2, 225);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 44px Space Grotesk, sans-serif';
    ctx.fillText(state.playerName, w / 2, 286);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '20px Inter, sans-serif';
    ctx.fillText(`${state.playerRole} · Rank: ${rank} of Transformation`, w / 2, 326);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '21px Inter, sans-serif';
    ctx.fillText(
      `has demonstrated cumulative mastery (${pct}% · ${totalScore}/${totalMax} pts · ${state.xp} XP) across the`,
      w / 2,
      380
    );
    ctx.fillStyle = '#7dd3fc';
    ctx.font = 'bold 23px Space Grotesk, sans-serif';
    ctx.fillText('Three Sets of Five — TCS Full-Stack AI-Led Transformation', w / 2, 416);

    // Three Sets of Five columns
    const colW = 365;
    const startX = 72;
    const boxY = 456;
    const boxH = 265;

    THREE_SETS_OF_FIVE.forEach((set, idx) => {
      const bx = startX + idx * (colW + 20);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
      ctx.fillRect(bx, boxY, colW, boxH);
      ctx.strokeStyle = idx === 0 ? '#38bdf8' : idx === 1 ? '#818cf8' : '#fbbf24';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, boxY, colW, boxH);

      ctx.fillStyle = idx === 0 ? '#38bdf8' : idx === 1 ? '#a5b4fc' : '#fde68a';
      ctx.font = 'bold 16px Space Grotesk, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(set.title, bx + 14, boxY + 30);

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '13.5px Inter, sans-serif';
      set.items.forEach((item, lineIdx) => {
        const short = item.split('—')[0].trim();
        ctx.fillText(`• ${short}`, bx + 14, boxY + 66 + lineIdx * 38, colW - 28);
      });
    });

    // Footer Seal
    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '16px Inter, sans-serif';
    ctx.fillText(`Issued: ${new Date().toLocaleDateString()}`, 72, 790);
    ctx.fillText('Badges: Innovation Catalyst · Service Architect · Talent Builder · Value Creator · Ecosystem Orchestrator', 72, 818);

    ctx.textAlign = 'right';
    ctx.fillStyle = hasGoldSeal ? '#fbbf24' : '#34d399';
    ctx.font = 'bold 20px Orbitron, sans-serif';
    ctx.fillText(hasGoldSeal ? '★ HYPERVAULT GOLD SEAL VERIFIED' : '✓ ARCHITECT OF TRANSFORMATION', w - 72, 804);
  }, [state.playerName, state.playerRole, rank, pct, totalScore, totalMax, state.xp, hasGoldSeal]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `TCS_5_Pillars_Certificate_${state.playerName.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div style={{ padding: '24px 22px 44px', maxWidth: 1180, margin: '0 auto', width: '100%' }}>
      <div className="glass-panel" style={{ padding: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span className="badge-chip" style={{ borderColor: '#fbbf24', color: '#fde68a' }}>
              <Sparkles size={13} />
              Completion & Certification (Cumulative Evaluation)
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, margin: '8px 0 4px' }}>
              Architect of Transformation Certificate
            </h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 14 }}>
              No Final Boss: Your mastery across all five pillars has been evaluated and synthesized with the Three Sets of Five.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn" onClick={() => onNavigate('hall')}>
              <Award size={15} />
              Hall of Achievements
            </button>
            <button className="btn btn-gold" onClick={handleDownload}>
              <Download size={16} />
              Download Certificate (PNG)
            </button>
          </div>
        </div>

        <div style={{ marginTop: 20, borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
          <canvas ref={canvasRef} style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>

        <h3 style={{ fontFamily: 'var(--font-heading)', marginTop: 26, marginBottom: 12 }}>
          The Three Sets of Five Reference Summary
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 14 }}>
          {THREE_SETS_OF_FIVE.map((s) => (
            <div key={s.title} className="glass-card" style={{ padding: 16 }}>
              <div style={{ fontWeight: 700, color: '#7dd3fc', marginBottom: 10 }}>{s.title}</div>
              <div style={{ display: 'grid', gap: 8 }}>
                {s.items.map((it) => (
                  <div key={it} style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    <CheckCircle2 size={13} color="#34d399" style={{ verticalAlign: 'middle', marginRight: 6 }} />
                    {it}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
