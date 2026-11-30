import React from 'react';
import { CheckCircle2, Coins, RotateCcw, ShoppingBag, Unlock, X } from 'lucide-react';
import { SHOP_ITEMS } from '../data/courseData';
import { GameState } from '../types/game';

interface ShopModalProps {
  state: GameState;
  onBuy: (itemId: string, cost: number) => boolean;
  onClose: () => void;
}

export const ShopModal: React.FC<ShopModalProps> = ({ state, onBuy, onClose }) => {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="glass-panel modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingBag size={20} color="#fbbf24" />
            <h3 style={{ fontFamily: 'var(--font-display)', margin: 0 }}>Transformation Coin Armory</h3>
          </div>
          <button className="btn btn-sm" onClick={onClose}>
            <X size={15} />
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: 13.5, marginTop: 8 }}>
          Spend Coins earned from Pillars on tactical aids, bonus dossiers, and certificate upgrades. Balance:{' '}
          <strong style={{ color: '#fbbf24' }}>{state.coins} Coins</strong>
        </p>

        <div style={{ display: 'grid', gap: 12, marginTop: 14 }}>
          {SHOP_ITEMS.map((item) => {
            const owned = state.purchasedItems.includes(item.id);
            return (
              <div
                key={item.id}
                className="glass-card"
                style={{
                  padding: 16,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 14,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ flex: 1, minWidth: 220 }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>
                    {item.icon} {item.name}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>{item.description}</div>
                  <div style={{ fontSize: 11.5, color: '#7dd3fc', marginTop: 4 }}>{item.pillarHint}</div>
                </div>

                {owned ? (
                  <span className="hud-pill emerald">
                    <CheckCircle2 size={14} />
                    Owned
                  </span>
                ) : (
                  <button
                    className="btn btn-gold btn-sm"
                    disabled={state.coins < item.cost}
                    onClick={() => onBuy(item.id, item.cost)}
                  >
                    <Coins size={14} />
                    Buy ({item.cost})
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

interface SettingsModalProps {
  state: GameState;
  onToggleDemoUnlock: () => void;
  onReset: () => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  state,
  onToggleDemoUnlock,
  onReset,
  onClose,
}) => {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="glass-panel modal-card" style={{ maxWidth: 520 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', margin: 0 }}>Platform Settings</h3>
          <button className="btn btn-sm" onClick={onClose}>
            <X size={15} />
          </button>
        </div>

        <div style={{ display: 'grid', gap: 14, marginTop: 18 }}>
          <div className="glass-card" style={{ padding: 16 }}>
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>Facilitator / Preview Mode</div>
            <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', margin: '6px 0 12px' }}>
              By default, pillars unlock sequentially as you master each one. Enable Preview Mode to inspect any 3D Pillar zone freely.
            </p>
            <button
              className={`btn btn-sm ${state.demoUnlockAll ? 'btn-emerald' : ''}`}
              onClick={onToggleDemoUnlock}
            >
              <Unlock size={14} />
              {state.demoUnlockAll ? 'Preview Unlock All: ON' : 'Preview Unlock All: OFF'}
            </button>
          </div>

          <div className="glass-card" style={{ padding: 16 }}>
            <div style={{ fontWeight: 700, fontSize: 14.5, color: '#fda4af' }}>Reset Journey Progress</div>
            <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', margin: '6px 0 12px' }}>
              Clears earned XP, Coins, Artifacts, and Pillar completions to restart from Screen 1.
            </p>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => {
                onReset();
                onClose();
              }}
            >
              <RotateCcw size={14} />
              Reset All Progress
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
