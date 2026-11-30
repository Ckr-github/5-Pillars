import React from 'react';
import { Award, Coins, Compass, Settings, ShoppingBag, Sparkles, Trophy, Volume2, VolumeX } from 'lucide-react';
import { getRankForXp } from '../data/courseData';
import { GameState, ScreenId } from '../types/game';

interface HudBarProps {
  state: GameState;
  completedCount: number;
  allPillarsCompleted: boolean;
  onNavigate: (screen: ScreenId) => void;
  onToggleSound: () => void;
  onOpenShop: () => void;
  onOpenSettings: () => void;
}

export const HudBar: React.FC<HudBarProps> = ({
  state,
  completedCount,
  allPillarsCompleted,
  onNavigate,
  onToggleSound,
  onOpenShop,
  onOpenSettings,
}) => {
  const rank = getRankForXp(state.xp);

  return (
    <header className="hud-bar">
      <div
        className="hud-brand"
        onClick={() => onNavigate(state.introCompleted ? 'hub' : 'welcome')}
        title="Return to Transformation Hub"
      >
        <div className="hud-logo-orb">tcs^AI</div>
        <div className="hud-title-group">
          <span className="hud-title">TCS 5 PILLARS QUEST</span>
          <span className="hud-subtitle">
            {state.playerName} · {rank}
          </span>
        </div>
      </div>

      <div className="hud-stats">
        <div className="hud-pill cyan" title="Experience Points & Rank">
          <Sparkles size={14} />
          <span>{state.xp} XP</span>
          <span style={{ opacity: 0.6 }}>|</span>
          <span>{rank}</span>
        </div>

        <div className="hud-pill gold" title="Transformation Coins">
          <Coins size={14} />
          <span>{state.coins} Coins</span>
        </div>

        <div className="hud-pill emerald" title="Pillars Mastered">
          <Award size={14} />
          <span>{completedCount}/5 Pillars</span>
        </div>
      </div>

      <div className="hud-actions">
        {state.introCompleted && (
          <button
            className={`btn btn-sm ${state.screen === 'hub' ? 'btn-primary' : ''}`}
            onClick={() => onNavigate('hub')}
          >
            <Compass size={14} />
            3D Hub
          </button>
        )}

        <button className="btn btn-sm" onClick={onOpenShop} title="Coin Shop & Upgrades">
          <ShoppingBag size={14} />
          Shop
        </button>

        <button
          className={`btn btn-sm ${state.screen === 'hall' ? 'btn-primary' : ''}`}
          onClick={() => onNavigate('hall')}
        >
          <Trophy size={14} />
          Hall
        </button>

        {allPillarsCompleted && (
          <button
            className={`btn btn-sm btn-gold ${state.screen === 'certificate' ? 'pulse-glow' : ''}`}
            onClick={() => onNavigate('certificate')}
          >
            Certificate
          </button>
        )}

        <button className="btn btn-sm" onClick={onToggleSound} title={state.soundEnabled ? 'Mute Audio' : 'Enable Audio'}>
          {state.soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </button>

        <button className="btn btn-sm" onClick={onOpenSettings} title="Settings & Facilitator Mode">
          <Settings size={15} />
        </button>
      </div>
    </header>
  );
};
