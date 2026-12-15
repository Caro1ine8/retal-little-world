import React from 'react';
import { TRANSLATIONS } from '../data/translations';
import { Language, StageId, toArabicDigits } from '../types/game';
import { StarSVG } from './StorybookMotifs';

interface TopHudProps {
  language: Language;
  currentStage: StageId;
  highestUnlocked: StageId;
  onJumpToStage: (stage: StageId) => void;
}

export function TopHud({ language, currentStage, highestUnlocked, onJumpToStage }: TopHudProps) {
  const t = TRANSLATIONS[language];
  const stageNum = language === 'ar' ? toArabicDigits(currentStage) : String(currentStage);
  const totalNum = language === 'ar' ? toArabicDigits(7) : '7';
  const stageTitle = t.stageTitles[currentStage];
  const stages: StageId[] = [1, 2, 3, 4, 5, 6, 7];

  return (
    <header className="w-full max-w-5xl mx-auto px-3 pt-2.5 sm:px-6 sm:pt-4 z-30 shrink-0">
      <div className="bg-white/88 backdrop-blur-md border-2 border-[#CFA8FF]/60 rounded-3xl px-4 py-2.5 sm:px-6 sm:py-3 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        {/* Stage Number + Name */}
        <div className="flex items-center justify-between sm:justify-start gap-3 min-w-0">
          <span className="text-xs sm:text-sm font-semibold text-[#4E2A84]/80 tabular-nums whitespace-nowrap shrink-0">
            {t.hud.stageLabel} {stageNum} / {totalNum}
          </span>
          <span aria-hidden="true" className="text-[#CFA8FF] hidden sm:inline">
            ·
          </span>
          <h1 className="font-storybook text-base sm:text-xl font-bold text-[#4E2A84] truncate">
            {stageTitle}
          </h1>
        </div>

        {/* 7-Stage Storybook Progress Bar */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0" aria-label="Adventure progress">
          {stages.map((s) => {
            const isUnlocked = s <= highestUnlocked;
            const isActive = s === currentStage;
            const isDone = s < currentStage || (s < highestUnlocked && s !== currentStage);
            return (
              <button
                key={s}
                type="button"
                disabled={!isUnlocked}
                onClick={() => isUnlocked && onJumpToStage(s)}
                title={t.stageTitles[s]}
                className={`group relative flex items-center justify-center transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-[#4E2A84] rounded-full ${
                  isUnlocked ? 'cursor-pointer hover:scale-110' : 'cursor-default opacity-50'
                }`}
              >
                <div
                  className={`h-2.5 sm:h-3 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-7 sm:w-9 bg-[#4E2A84]'
                      : isDone
                      ? 'w-5 sm:w-6 bg-[#CFA8FF]'
                      : isUnlocked
                      ? 'w-5 sm:w-6 bg-[#95D2EC]'
                      : 'w-4 sm:w-5 bg-[#4E2A84]/15'
                  }`}
                />
                {isActive && (
                  <StarSVG
                    className="w-3.5 h-3.5 absolute -top-2.5 pointer-events-none"
                    fill="#F8C8D0"
                    stroke="#4E2A84"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
