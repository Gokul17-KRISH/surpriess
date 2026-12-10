import React, { useCallback, useEffect, useState } from 'react';
import { DEFAULT_CONFIG } from './config';
import { sound } from './utils/sound';
import { FlowerBurstOverlay } from './components/FlowerBurstOverlay';
import { FireBurstOverlay } from './components/FireBurstOverlay';
import { BackButton, NextButton, TopRightControls } from './components/NavigationChrome';
import { CustomizeModal } from './components/CustomizeModal';
import { IntroBlossomStage } from './components/stages/IntroBlossomStage';
import { LoveQuestionStage } from './components/stages/LoveQuestionStage';
import { SecondBlossomStage } from './components/stages/SecondBlossomStage';
import { GreetingStage } from './components/stages/GreetingStage';
import { FlameStage } from './components/stages/FlameStage';
import { CutCakeStage } from './components/stages/CutCakeStage';
import { MemoriesStage } from './components/stages/MemoriesStage';
import { PullLampStage } from './components/stages/PullLampStage';
import { LetterStage } from './components/stages/LetterStage';
import { SongPlayer } from './components/SongPlayer';

const STORAGE_KEY = 'birthday-gift-config-v4';

function loadSavedConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState(loadSavedConfig);
  const [stage, setStage] = useState(0);
  const [cakeSliced, setCakeSliced] = useState(false);

  // Transition overlays
  const [flowerBurst, setFlowerBurst] = useState(null); // { mode: 'corner-fill' | 'center-ring', targetStage: number }
  const [fireBurst, setFireBurst] = useState(false);

  // Audio & customization UI
  const [muted, setMuted] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);

  useEffect(() => {
    return () => {
      sound.stopMusic();
    };
  }, []);

  const handleSaveConfig = (next) => {
    setConfig(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    sound.setMuted(nextMuted);
    if (nextMuted) setMusicPlaying(false);
  };

  const handleToggleMusic = () => {
    if (muted) {
      setMuted(false);
      sound.setMuted(false);
    }
    setMusicPlaying((prev) => !prev);
  };

  const triggerFirstBlossom = () => {
    sound.bloom();
    if (!muted && !musicPlaying) {
      setMusicPlaying(true);
    }
    setFlowerBurst({ mode: 'corner-fill', targetStage: 1 });
  };

  const triggerSecondBlossom = () => {
    sound.bloom();
    setFlowerBurst({ mode: 'center-ring', targetStage: 3 });
  };

  const triggerFlameTransition = () => {
    sound.fire();
    setFireBurst(true);
  };

  const handleFlowerCovered = useCallback(() => {
    if (flowerBurst) {
      setStage(flowerBurst.targetStage);
    }
  }, [flowerBurst]);

  const handleFlowerDone = useCallback(() => {
    setFlowerBurst(null);
  }, []);

  const handleFireCovered = useCallback(() => {
    setCakeSliced(false);
    setStage(5);
  }, []);

  const handleFireDone = useCallback(() => {
    setFireBurst(false);
  }, []);

  const handleRestart = () => {
    setCakeSliced(false);
    setFlowerBurst(null);
    setFireBurst(false);
    setStage(0);
  };

  const goBack = () => {
    if (stage <= 0) return;
    sound.swipe();
    if (stage === 5) setCakeSliced(false);
    setStage((s) => Math.max(0, s - 1));
  };

  const showBack = stage >= 3;
  const showNext =
    stage === 3 ||
    (stage === 5 && cakeSliced) ||
    stage === 6;

  const handleNext = () => {
    sound.swipe();
    if (stage === 3) setStage(4);
    else if (stage === 5 && cakeSliced) setStage(6);
    else if (stage === 6) setStage(7);
  };

  return (
    <main style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {showBack && <BackButton onClick={goBack} />}

      <TopRightControls
        muted={muted}
        onToggleMute={handleToggleMute}
        musicPlaying={musicPlaying}
        onToggleMusic={handleToggleMusic}
        onOpenCustomize={() => setCustomizeOpen(true)}
        onRestart={handleRestart}
        showRestart={stage > 0}
      />

      {stage === 0 && (
        <IntroBlossomStage
          prompt={config.introPrompt}
          onTrigger={triggerFirstBlossom}
        />
      )}

      {stage === 1 && (
        <LoveQuestionStage
          title={config.loveQuestionTitle}
          subtitle={config.loveQuestionSubtitle}
          onYes={() => setStage(2)}
        />
      )}

      {stage === 2 && (
        <SecondBlossomStage
          prompt={config.secondBlossomPrompt}
          onTrigger={triggerSecondBlossom}
        />
      )}

      {stage === 3 && <GreetingStage lines={config.greetingLines} />}

      {stage === 4 && <FlameStage onTrigger={triggerFlameTransition} />}

      {stage === 5 && (
        <CutCakeStage
          beforeTitle={config.cakeBeforeTitle}
          beforeSubtitle={config.cakeBeforeSubtitle}
          afterTitle={config.cakeAfterTitle}
          sliced={cakeSliced}
          onSliced={() => setCakeSliced(true)}
        />
      )}

      {stage === 6 && (
        <MemoriesStage
          title={config.memoriesTitle}
          subtitle={config.memoriesSubtitle}
          memories={config.memories}
        />
      )}

      {stage === 7 && (
        <PullLampStage
          prompt={config.pullLampPrompt}
          onPullComplete={() => setStage(8)}
        />
      )}

      {stage === 8 && (
        <LetterStage
          envelopeTitle={config.envelopeTitle}
          envelopeSubtitle={config.envelopeSubtitle}
          letterHeader={config.letterHeader}
          letterSubheader={config.letterSubheader}
          letterBody={config.letterBody}
        />
      )}

      {showNext && <NextButton onClick={handleNext} />}

      <SongPlayer
        youtubeId={config.songYoutubeId}
        songTitle={config.songTitle}
        songArtist={config.songArtist}
        playing={musicPlaying}
        muted={muted}
        onTogglePlay={handleToggleMusic}
      />

      <FlowerBurstOverlay
        active={Boolean(flowerBurst)}
        mode={flowerBurst?.mode || 'corner-fill'}
        onCovered={handleFlowerCovered}
        onDone={handleFlowerDone}
      />

      <FireBurstOverlay
        active={fireBurst}
        onCovered={handleFireCovered}
        onDone={handleFireDone}
      />

      {customizeOpen && (
        <CustomizeModal
          config={config}
          onSave={handleSaveConfig}
          onReset={handleResetConfig}
          onClose={() => setCustomizeOpen(false)}
        />
      )}
    </main>
  );
}
