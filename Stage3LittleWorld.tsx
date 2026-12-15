import React, { useState } from 'react';
import { SCENE_IMAGES } from '../../assets/scenes';
import { TRANSLATIONS } from '../../data/translations';
import { Language, toArabicDigits } from '../../types/game';
import { soundFx } from '../../utils/soundFx';
import { LevelCompletedBanner } from '../Modals';
import { SparkleSVG, StarSVG } from '../StorybookMotifs';

interface Stage3LittleWorldProps {
  language: Language;
  collectedStars: number[];
  buttercupHighlightId: number | null;
  onClearButtercupHighlight: () => void;
  onCollectStar: (starId: number) => void;
  onNextLevel: () => void;
}

export const STAGE3_HIDDEN_STARS = [
  { id: 0, left: '28%', top: '79%' }, // Pink blossoms on left meadow
  { id: 1, left: '50%', top: '28%' }, // Dreamy clouds high in center
  { id: 2, left: '65%', top: '70%' }, // Stone arch bridge
  { id: 3, left: '89%', top: '52%' }, // Hanging glowing lantern on right tree
  { id: 4, left: '20%', top: '75%' }, // Bluebells foreground lower left
];

export function Stage3LittleWorld({
  language,
  collectedStars,
  buttercupHighlightId,
  onClearButtercupHighlight,
  onCollectStar,
  onNextLevel,
}: Stage3LittleWorldProps) {
  const t = TRANSLATIONS[language];
  const [foundToast, setFoundToast] = useState(false);

  const count = collectedStars.length;
  const allCollected = count === STAGE3_HIDDEN_STARS.length;
  const countText = language === 'ar' ? toArabicDigits(count) : String(count);
  const totalText = language === 'ar' ? toArabicDigits(5) : '5';

  const handleFindStar = (starId: number) => {
    if (collectedStars.includes(starId)) return;
    soundFx.playStarFound();
    onCollectStar(starId);
    onClearButtercupHighlight();
    setFoundToast(true);
    setTimeout(() => setFoundToast(false), 1800);
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-3 sm:p-5 overflow-hidden">
      {/* Generated Fantasy Cloud & Flower Garden Backdrop — Fully Unobstructed */}
      <div className="absolute inset-0">
        <img
          src={SCENE_IMAGES.fantasyWorld}
          alt="Whimsical dreamy cloud and flower garden"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#4E2A84]/10" />
      </div>

      {/* Top Objective + Star Counter */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
        <div className="bg-white/92 backdrop-blur-md border-2 border-[#CFA8FF] rounded-full px-4 py-1.5 shadow-sm flex items-center gap-2">
          <StarSVG className="w-4 h-4" fill="#FDE68A" />
          <span className="font-storybook text-base sm:text-xl font-bold text-[#4E2A84]">
            {allCollected ? t.stage3.allCollected : t.stage3.findStars}
          </span>
        </div>

        <div className="bg-white/92 backdrop-blur-md border-2 border-[#CFA8FF] rounded-full px-4 py-1.5 shadow-sm flex items-center gap-2 tabular-nums">
          <StarSVG className="w-4 h-4" fill="#FDE68A" />
          <span className="font-bold text-sm sm:text-base text-[#4E2A84]">
            {language === 'ar'
              ? `${countText}/${totalText} نجوم`
              : `${countText}/${totalText} STARS`}
          </span>
        </div>
      </div>

      {/* Found Star Toast */}
      {foundToast && !allCollected && (
        <div className="relative z-30 self-center mt-2 bg-white/95 border-2 border-[#CFA8FF] rounded-full px-5 py-1.5 shadow-md flex items-center gap-2 animate-float-gentle">
          <StarSVG className="w-4 h-4" fill="#FDE68A" />
          <span className="font-storybook text-base font-bold text-[#4E2A84]">
            {t.stage3.foundStarToast}
          </span>
        </div>
      )}

      {/* Unobstructed Interactive Scene: 5 Findable Hidden Stars */}
      <div className="relative z-10 flex-1 w-full">
        {STAGE3_HIDDEN_STARS.map((star) => {
          const isFound = collectedStars.includes(star.id);
          const isHighlighted = buttercupHighlightId === star.id && !isFound;
          return (
            <button
              key={star.id}
              type="button"
              onClick={() => handleFindStar(star.id)}
              aria-label="Hidden star"
              style={{ left: star.left, top: star.top }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center focus:outline-none ${
                isFound ? 'pointer-events-none' : isHighlighted ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              {isFound ? (
                /* Discovered bright star */
                <div className="relative flex items-center justify-center animate-float-gentle">
                  <div className="absolute inset-0 bg-[#FDE68A]/65 blur-md rounded-full" />
                  <StarSVG className="w-9 h-9 sm:w-11 sm:h-11 drop-shadow-md" fill="#FDE68A" />
                </div>
              ) : isHighlighted ? (
                /* Highlighted brightly ONLY when Buttercup helps from the Help modal */
                <div className="relative flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#FDE68A]/55 border-2 border-white animate-ping" />
                  <StarSVG className="w-7 h-7 absolute drop-shadow-md" fill="#FEF08A" stroke="#4E2A84" />
                  <SparkleSVG className="w-5 h-5 absolute -top-3 -end-2 animate-twinkle" fill="#FFFFFF" />
                </div>
              ) : (
                /* Completely hidden — zero yellow silhouette, shadow, or visual tell */
                <span className="sr-only">Hidden star</span>
              )}
            </button>
          );
        })}

        {/* Magical Gate Opens when 5/5 Collected */}
        {allCollected && (
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center justify-center px-4 pointer-events-none">
            <div className="bg-white/92 backdrop-blur-md border-2 border-[#CFA8FF] rounded-3xl px-6 py-3 shadow-lg text-center">
              <div className="flex items-center justify-center gap-2">
                <SparkleSVG className="w-5 h-5 animate-twinkle" fill="#FDE68A" />
                <span className="font-storybook text-xl sm:text-2xl font-bold text-[#4E2A84]">
                  {t.stage3.gateOpen}
                </span>
                <SparkleSVG className="w-5 h-5 animate-twinkle" fill="#95D2EC" />
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#4E2A84]/80 mt-0.5">
                {t.stage3.allCollected}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Uniform Compact Completion Banner */}
      <div className="relative z-20 min-h-[46px] flex items-center justify-center mb-1">
        {allCollected && (
          <LevelCompletedBanner
            language={language}
            onContinue={onNextLevel}
          />
        )}
      </div>
    </div>
  );
}
