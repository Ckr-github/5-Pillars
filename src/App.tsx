import React, { useState } from 'react';
import { CertificateScreen } from './components/CertificateScreen';
import { HallOfAchievements } from './components/HallOfAchievements';
import { HudBar } from './components/HudBar';
import { IntroScreen } from './components/IntroScreen';
import { SettingsModal, ShopModal } from './components/Modals';
import { PillarExperience } from './components/PillarExperience';
import { TransformationHub } from './components/TransformationHub';
import { WelcomeScreen } from './components/WelcomeScreen';
import { useGameState } from './state/useGameState';

export const App: React.FC = () => {
  const {
    state,
    completedCount,
    allPillarsCompleted,
    setPlayerProfile,
    navigate,
    completeIntro,
    enterPillar,
    setPillarPhase,
    spendCoins,
    buyShopItem,
    completePillarChallenge,
    toggleDemoUnlockAll,
    toggleSound,
    resetProgress,
  } = useGameState();

  const [showShop, setShowShop] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  return (
    <div className="app-shell">
      <HudBar
        state={state}
        completedCount={completedCount}
        allPillarsCompleted={allPillarsCompleted}
        onNavigate={navigate}
        onToggleSound={toggleSound}
        onOpenShop={() => setShowShop(true)}
        onOpenSettings={() => setShowSettings(true)}
      />

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {state.screen === 'welcome' && (
          <WelcomeScreen
            state={state}
            onSetProfile={setPlayerProfile}
            onStart={() => navigate('intro')}
            onNavigate={navigate}
          />
        )}

        {state.screen === 'intro' && <IntroScreen onCompleteIntro={completeIntro} />}

        {state.screen === 'hub' && (
          <TransformationHub
            state={state}
            allPillarsCompleted={allPillarsCompleted}
            onEnterPillar={(id) => enterPillar(id, 'learning')}
            onNavigate={navigate}
          />
        )}

        {state.screen === 'pillar' && state.activePillar && (
          <PillarExperience
            pillarId={state.activePillar}
            state={state}
            onPhaseChange={setPillarPhase}
            onSpendCoins={spendCoins}
            onCompletePillar={completePillarChallenge}
            onEnterPillar={enterPillar}
            onNavigate={navigate}
          />
        )}

        {state.screen === 'hall' && (
          <HallOfAchievements
            state={state}
            allPillarsCompleted={allPillarsCompleted}
            onNavigate={navigate}
          />
        )}

        {state.screen === 'certificate' && (
          <CertificateScreen state={state} onNavigate={navigate} />
        )}
      </main>

      {showShop && (
        <ShopModal state={state} onBuy={buyShopItem} onClose={() => setShowShop(false)} />
      )}
      {showSettings && (
        <SettingsModal
          state={state}
          onToggleDemoUnlock={toggleDemoUnlockAll}
          onReset={resetProgress}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
};

export default App;
