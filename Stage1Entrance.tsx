import React from 'react';
import { TRANSLATIONS } from '../../data/translations';
import { Language, StageId } from '../../types/game';
import { HeartSVG, PearlDividerSVG, RibbonBowSVG, SparkleSVG, StarSVG } from '../StorybookMotifs';

interface Stage1EntranceProps {
  language: Language;
  hasChosenLanguage: boolean;
  highestUnlockedStage: StageId;
  onSelectLanguage: (lang: Language) => void;
  onStartAdventure: () => void;
  onResumeAdventure: () => void;
  onBackToLangSelect: () => void;
}

export function Stage1Entrance({
  language,
  hasChosenLanguage,
  highestUnlockedStage,
  onSelectLanguage,
  onStartAdventure,
  onResumeAdventure,
  onBackToLangSelect,
}: Stage1EntranceProps) {
  const t = TRANSLATIONS[language];

  return (
    <div className="relative w-full h-full flex flex-col overflow-y-auto p-3 sm:p-5">
      {/* Sky Blue & Lilac Storybook Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(149, 210, 236, 0.85) 0%, rgba(207, 168, 255, 0.65) 55%, rgba(248, 200, 208, 0.55) 100%)',
        }}
      />

      {/* Floating Clouds, Stars, Hearts & Pearls (No Characters) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-4 left-6 w-24 h-9 rounded-full bg-white/60 blur-[1px] animate-float-slow" />
        <div className="absolute top-10 right-10 w-32 h-10 rounded-full bg-white/55 blur-[1px] animate-float-gentle" />
        <div className="absolute bottom-10 left-10 w-28 h-10 rounded-full bg-white/50 blur-[1px] animate-float-gentle" />
        <StarSVG className="w-6 h-6 absolute top-10 left-[14%] animate-twinkle" fill="#FFFDF5" />
        <StarSVG className="w-5 h-5 absolute top-20 right-[16%] animate-twinkle" fill="#FDE68A" />
        <HeartSVG className="w-5 h-5 absolute bottom-12 right-[14%] animate-float-slow" fill="#F8C8D0" />
        <HeartSVG className="w-5 h-5 absolute bottom-16 left-[12%] animate-float-gentle" fill="#CFA8FF" />
        <SparkleSVG className="w-5 h-5 absolute top-1/3 left-6 animate-twinkle" />
        <SparkleSVG className="w-5 h-5 absolute bottom-1/3 right-6 animate-twinkle" />
      </div>

      {/* Main Lace & Pearl Storybook Cover Card (my-auto prevents top clipping on any viewport) */}
      <div className="relative my-auto mx-auto w-full max-w-xl bg-[#FFF9FC]/95 lace-frame rounded-[30px] px-5 py-6 sm:px-9 sm:py-8 text-center shadow-xl">
        {/* Top Pink Ribbon Bow */}
        <div className="flex justify-center -mt-10 sm:-mt-12 mb-2">
          <RibbonBowSVG color="#F8C8D0" className="w-14 h-9 drop-shadow-sm" />
        </div>

        {/* Corner Pearls */}
        <span className="absolute top-3.5 left-3.5 w-2.5 h-2.5 rounded-full bg-white border border-[#CFA8FF]" />
        <span className="absolute top-3.5 right-3.5 w-2.5 h-2.5 rounded-full bg-white border border-[#CFA8FF]" />
        <span className="absolute bottom-3.5 left-3.5 w-2.5 h-2.5 rounded-full bg-white border border-[#CFA8FF]" />
        <span className="absolute bottom-3.5 right-3.5 w-2.5 h-2.5 rounded-full bg-white border border-[#CFA8FF]" />

        {!hasChosenLanguage ? (
          /* Screen 1A: Language Selection */
          <div className="py-2 sm:py-4 flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2.5">
              <StarSVG className="w-5 h-5" fill="#FDE68A" />
              <HeartSVG className="w-5 h-5" fill="#F8C8D0" />
              <StarSVG className="w-5 h-5" fill="#95D2EC" />
            </div>

            <h2 className="font-storybook text-2xl sm:text-3xl font-bold text-[#4E2A84] mb-1.5">
              {TRANSLATIONS.en.stage1.chooseLanguageTitle} · {TRANSLATIONS.ar.stage1.chooseLanguageTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#4E2A84]/75 mb-5 max-w-md">
              {TRANSLATIONS.en.stage1.chooseLanguageSub}
            </p>

            <PearlDividerSVG className="w-44 h-5 mb-5" />

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md">
              <button
                type="button"
                onClick={() => onSelectLanguage('en')}
                className="w-full sm:w-44 min-h-[48px] px-6 py-2.5 rounded-full bg-[#95D2EC]/55 hover:bg-[#95D2EC] border-2 border-[#4E2A84]/25 text-[#4E2A84] font-storybook text-lg sm:text-xl font-bold tracking-wide flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95 cursor-pointer"
              >
                <RibbonBowSVG color="#F8C8D0" className="w-5 h-3.5" />
                <span>{TRANSLATIONS.en.stage1.englishBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectLanguage('ar')}
                className="w-full sm:w-44 min-h-[48px] px-6 py-2.5 rounded-full bg-[#CFA8FF]/55 hover:bg-[#CFA8FF] border-2 border-[#4E2A84]/25 text-[#4E2A84] font-storybook text-lg sm:text-xl font-bold flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95 cursor-pointer"
              >
                <RibbonBowSVG color="#F8C8D0" className="w-5 h-3.5" />
                <span>{TRANSLATIONS.ar.stage1.arabicBtn}</span>
              </button>
            </div>
          </div>
        ) : (
          /* Screen 1B: Compact Storybook Cover (fits completely without clipping) */
          <div className="flex flex-col items-center">
            <p className="text-xs font-semibold tracking-wider text-[#4E2A84]/70 mb-1.5">
              {t.stage1.openSurprise}
            </p>

            <h2 className="font-storybook text-2xl sm:text-4xl font-bold text-[#4E2A84] leading-tight text-balance mb-1.5">
              {t.stage1.welcome}
            </h2>

            <p className="font-storybook italic text-base sm:text-xl text-[#4E2A84]/85 mb-3">
              {t.stage1.subtitle}
            </p>

            <PearlDividerSVG className="w-44 h-5 mb-3" />

            <div className="flex items-center justify-center gap-2.5 mb-4">
              <HeartSVG className="w-4 h-4 shrink-0" fill="#F8C8D0" />
              <p className="font-storybook text-lg sm:text-2xl font-semibold text-[#4E2A84]">
                {t.stage1.areYouReady}
              </p>
              <HeartSVG className="w-4 h-4 shrink-0" fill="#CFA8FF" />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onStartAdventure}
                className="min-h-[46px] px-7 py-2.5 rounded-full bg-[#4E2A84] hover:bg-[#3d1f6a] text-white font-storybook text-lg sm:text-xl font-bold tracking-wide flex items-center gap-2.5 shadow-md transition-transform hover:scale-[1.03] active:scale-95 cursor-pointer"
              >
                <RibbonBowSVG color="#F8C8D0" className="w-5 h-3.5" />
                <span>{t.stage1.letsPlay}</span>
                <StarSVG className="w-4 h-4" fill="#FDE68A" stroke="#FFFFFF" />
              </button>

              {highestUnlockedStage > 2 && (
                <button
                  type="button"
                  onClick={onResumeAdventure}
                  className="min-h-[44px] px-5 py-2 rounded-full bg-[#95D2EC]/55 hover:bg-[#95D2EC] text-[#4E2A84] border border-[#4E2A84]/25 font-semibold text-xs sm:text-sm transition-transform active:scale-95 cursor-pointer"
                >
                  {t.stage1.continueAdventure}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={onBackToLangSelect}
              className="mt-3 text-xs font-medium text-[#4E2A84]/60 hover:text-[#4E2A84] underline underline-offset-4 cursor-pointer"
            >
              ENGLISH / العربية
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
