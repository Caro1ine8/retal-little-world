/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { BottomHud } from './components/BottomHud';
import { BagModal, ConfirmResetModal, HelpModal } from './components/Modals';
import { TopHud } from './components/TopHud';
import { preloadCharacterImages } from './components/StorybookMotifs';
import { Stage1Entrance } from './components/stages/Stage1Entrance';
import { Stage2BirthdayRoom } from './components/stages/Stage2BirthdayRoom';
import { Stage3LittleWorld } from './components/stages/Stage3LittleWorld';
import { Stage4SecretGarden } from './components/stages/Stage4SecretGarden';
import { Stage5ThreeChallenges } from './components/stages/Stage5ThreeChallenges';
import { Stage6LittlePause } from './components/stages/Stage6LittlePause';
import { Stage7FinalSurprise } from './components/stages/Stage7FinalSurprise';
import { TRANSLATIONS } from './data/translations';
import {
  GameProgress,
  Language,
  StageId,
  ToolId,
  loadProgress,
  resetProgressStorage,
  saveProgress,
} from './types/game';
import { soundFx } from './utils/soundFx';

export default function App() {
  const [progress, setProgress] = useState<GameProgress>(() => loadProgress());
  const [bagOpen, setBagOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [buttercupHighlightId, setButtercupHighlightId] = useState<number | null>(null);

  useEffect(() => {
    preloadCharacterImages();
  }, []);

  // Persist every progress update automatically
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Sync HTML lang and RTL/LTR direction immediately without losing progress
  useEffect(() => {
    document.documentElement.lang = progress.language;
    document.documentElement.dir = progress.language === 'ar' ? 'rtl' : 'ltr';
  }, [progress.language]);

  const navigateToStage = (target: StageId) => {
    setTransitioning(true);
    window.setTimeout(() => {
      setProgress((prev) => ({
        ...prev,
        currentStage: target,
        highestUnlockedStage: Math.max(prev.highestUnlockedStage, target) as StageId,
      }));
      setTransitioning(false);
    }, 220);
  };

  const handleSelectLanguage = (lang: Language) => {
    soundFx.playClick();
    setProgress((prev) => ({
      ...prev,
      language: lang,
      hasChosenLanguage: true,
    }));
  };

  const handleToggleLanguage = () => {
    soundFx.playClick();
    setProgress((prev) => ({
      ...prev,
      language: prev.language === 'en' ? 'ar' : 'en',
      hasChosenLanguage: true,
    }));
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundFx.setMuted(next);
    if (!next) soundFx.playClick();
  };

  const handleExtinguishCandle = (candleId: number) => {
    setProgress((prev) => {
      if (prev.extinguishedCandles.includes(candleId)) return prev;
      const nextCandles = [...prev.extinguishedCandles, candleId];
      const stageDone = nextCandles.length >= 5;
      if (stageDone) soundFx.playStageComplete();
      return {
        ...prev,
        extinguishedCandles: nextCandles,
        highestUnlockedStage: stageDone
          ? (Math.max(prev.highestUnlockedStage, 3) as StageId)
          : prev.highestUnlockedStage,
      };
    });
  };

  const handleCollectStar = (starId: number) => {
    setProgress((prev) => {
      if (prev.collectedStars.includes(starId)) return prev;
      const nextStars = [...prev.collectedStars, starId];
      const stageDone = nextStars.length >= 5;
      if (stageDone) soundFx.playStageComplete();
      return {
        ...prev,
        collectedStars: nextStars,
        highestUnlockedStage: stageDone
          ? (Math.max(prev.highestUnlockedStage, 4) as StageId)
          : prev.highestUnlockedStage,
      };
    });
  };

  const handleCollectTool = (tool: ToolId) => {
    setProgress((prev) => {
      if (prev.collectedTools.includes(tool)) return prev;
      const nextTools = [...prev.collectedTools, tool];
      const stageDone = nextTools.length >= 3;
      if (stageDone) soundFx.playStageComplete();
      return {
        ...prev,
        collectedTools: nextTools,
        highestUnlockedStage: stageDone
          ? (Math.max(prev.highestUnlockedStage, 5) as StageId)
          : prev.highestUnlockedStage,
      };
    });
  };

  const handleCompleteChallenge = (challengeNum: number) => {
    setProgress((prev) => {
      if (prev.completedChallenges.includes(challengeNum)) return prev;
      const nextChallenges = [...prev.completedChallenges, challengeNum];
      const stageDone = [1, 2, 3].every((c) => nextChallenges.includes(c));
      return {
        ...prev,
        completedChallenges: nextChallenges,
        highestUnlockedStage: stageDone
          ? (Math.max(prev.highestUnlockedStage, 6) as StageId)
          : prev.highestUnlockedStage,
      };
    });
  };

  const handleMarkPauseDone = () => {
    setProgress((prev) => ({
      ...prev,
      pauseCompleted: true,
      highestUnlockedStage: Math.max(prev.highestUnlockedStage, 7) as StageId,
    }));
  };

  const handleOpenLetter = () => {
    setProgress((prev) => ({
      ...prev,
      letterOpened: true,
    }));
  };

  const handleConfirmReset = () => {
    soundFx.playClick();
    const fresh = resetProgressStorage(progress.language);
    setProgress(fresh);
    setConfirmResetOpen(false);
  };

  // Determine whether NEXT is enabled for the active stage
  const isCurrentStageComplete = (): boolean => {
    switch (progress.currentStage) {
      case 1:
        return progress.hasChosenLanguage;
      case 2:
        return progress.extinguishedCandles.length >= 5;
      case 3:
        return progress.collectedStars.length >= 5;
      case 4:
        return progress.collectedTools.length >= 3;
      case 5:
        return [1, 2, 3].every((c) => progress.completedChallenges.includes(c));
      case 6:
        return progress.pauseCompleted;
      case 7:
        return false;
    }
  };

  const canGoBack = progress.currentStage > 1;
  const canGoNext =
    progress.currentStage < 7 &&
    (isCurrentStageComplete() || progress.currentStage < progress.highestUnlockedStage);

  const getCurrentHelpText = (): string => {
    const t = TRANSLATIONS[progress.language];
    switch (progress.currentStage) {
      case 1:
        return progress.language === 'ar'
          ? 'اختاري اللغة ثم اضغطي لنبدأ للدخول إلى مغامرة ريتال.'
          : 'Choose your language and tap LET’S PLAY! to begin Retal’s birthday adventure.';
      case 2:
        return t.stage2.helpText;
      case 3:
        return t.stage3.helpText;
      case 4:
        return t.stage4.helpText;
      case 5: {
        const active = !progress.completedChallenges.includes(1)
          ? 1
          : !progress.completedChallenges.includes(2)
          ? 2
          : 3;
        return t.stage5.helpText(active);
      }
      case 6:
        return t.stage6.helpText;
      case 7:
        return t.stage7.helpText;
    }
  };

  const showSharedChrome = progress.currentStage > 1 || progress.hasChosenLanguage;

  return (
    <div
      className="h-dvh w-full flex flex-col overflow-hidden select-none"
      style={{
        background:
          'linear-gradient(135deg, rgba(149, 210, 236, 0.45) 0%, rgba(207, 168, 255, 0.35) 50%, rgba(248, 200, 208, 0.4) 100%)',
      }}
    >
      {/* Top Bar: Stage Number, Stage Name, 7-Stage Progress Bar */}
      {showSharedChrome && (
        <TopHud
          language={progress.language}
          currentStage={progress.currentStage}
          highestUnlocked={progress.highestUnlockedStage}
          onJumpToStage={(s) => {
            soundFx.playClick();
            navigateToStage(s);
          }}
        />
      )}

      {/* Main Fixed-Camera Storybook Stage Frame */}
      <main className="flex-1 min-h-0 w-full max-w-5xl mx-auto px-3 py-2 sm:px-6 sm:py-3 flex items-center justify-center">
        <div
          className={`relative w-full h-full rounded-[32px] border-2 border-white/90 shadow-xl overflow-hidden bg-[#FFF9FC] transition-opacity duration-300 ${
            transitioning ? 'opacity-0' : 'opacity-100'
          }`}
        >
          {progress.currentStage === 1 && (
            <Stage1Entrance
              language={progress.language}
              hasChosenLanguage={progress.hasChosenLanguage}
              highestUnlockedStage={progress.highestUnlockedStage}
              onSelectLanguage={handleSelectLanguage}
              onStartAdventure={() => {
                soundFx.playGiftOpen();
                navigateToStage(2);
              }}
              onResumeAdventure={() => {
                soundFx.playClick();
                navigateToStage(progress.highestUnlockedStage);
              }}
              onBackToLangSelect={() => {
                soundFx.playClick();
                setProgress((prev) => ({ ...prev, hasChosenLanguage: false }));
              }}
            />
          )}

          {progress.currentStage === 2 && (
            <Stage2BirthdayRoom
              language={progress.language}
              extinguishedCandles={progress.extinguishedCandles}
              onExtinguishCandle={handleExtinguishCandle}
              onNextLevel={() => {
                soundFx.playClick();
                navigateToStage(3);
              }}
            />
          )}

          {progress.currentStage === 3 && (
            <Stage3LittleWorld
              language={progress.language}
              collectedStars={progress.collectedStars}
              buttercupHighlightId={buttercupHighlightId}
              onClearButtercupHighlight={() => setButtercupHighlightId(null)}
              onCollectStar={handleCollectStar}
              onNextLevel={() => {
                soundFx.playClick();
                navigateToStage(4);
              }}
            />
          )}

          {progress.currentStage === 4 && (
            <Stage4SecretGarden
              language={progress.language}
              collectedTools={progress.collectedTools}
              onCollectTool={handleCollectTool}
              onNextLevel={() => {
                soundFx.playClick();
                navigateToStage(5);
              }}
            />
          )}

          {progress.currentStage === 5 && (
            <Stage5ThreeChallenges
              language={progress.language}
              completedChallenges={progress.completedChallenges}
              onCompleteChallenge={handleCompleteChallenge}
              onNextLevel={() => {
                soundFx.playClick();
                navigateToStage(6);
              }}
            />
          )}

          {progress.currentStage === 6 && (
            <Stage6LittlePause
              language={progress.language}
              pauseCompleted={progress.pauseCompleted}
              onMarkPauseDone={handleMarkPauseDone}
              onContinue={() => {
                soundFx.playClick();
                navigateToStage(7);
              }}
            />
          )}

          {progress.currentStage === 7 && (
            <Stage7FinalSurprise
              language={progress.language}
              letterOpened={progress.letterOpened}
              onOpenLetter={handleOpenLetter}
              onRequestPlayAgain={() => {
                soundFx.playClick();
                setConfirmResetOpen(true);
              }}
            />
          )}
        </div>
      </main>

      {/* Bottom Bar: BAG (with Bag icon), HELP, BACK, NEXT, AR / EN */}
      {showSharedChrome && (
        <BottomHud
          language={progress.language}
          currentStage={progress.currentStage}
          canGoBack={canGoBack}
          canGoNext={canGoNext}
          collectedTools={progress.collectedTools}
          muted={muted}
          onOpenBag={() => {
            soundFx.playClick();
            setBagOpen(true);
          }}
          onOpenHelp={() => {
            soundFx.playClick();
            setHelpOpen(true);
          }}
          onBack={() => {
            if (!canGoBack) return;
            soundFx.playClick();
            navigateToStage((progress.currentStage - 1) as StageId);
          }}
          onNext={() => {
            if (!canGoNext) return;
            soundFx.playClick();
            navigateToStage((progress.currentStage + 1) as StageId);
          }}
          onToggleLanguage={handleToggleLanguage}
          onToggleMute={handleToggleMute}
        />
      )}

      {/* Modals */}
      {bagOpen && (
        <BagModal
          language={progress.language}
          collectedTools={progress.collectedTools}
          onClose={() => setBagOpen(false)}
        />
      )}

      {helpOpen && (
        <HelpModal
          language={progress.language}
          hintText={getCurrentHelpText()}
          isStage3={progress.currentStage === 3}
          collectedStars={progress.collectedStars}
          onTriggerButtercupHelp={(starId) => {
            soundFx.playClick();
            setButtercupHighlightId(starId);
          }}
          onClose={() => setHelpOpen(false)}
        />
      )}

      {confirmResetOpen && (
        <ConfirmResetModal
          language={progress.language}
          onConfirm={handleConfirmReset}
          onCancel={() => setConfirmResetOpen(false)}
        />
      )}
    </div>
  );
}
