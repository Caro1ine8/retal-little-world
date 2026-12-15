import React, { useEffect, useState } from 'react';
import { SCENE_IMAGES } from '../../assets/scenes';
import { TRANSLATIONS } from '../../data/translations';
import { Language } from '../../types/game';
import { ButterflySVG, RibbonBowSVG, SparkleSVG } from '../StorybookMotifs';

interface Stage6LittlePauseProps {
  language: Language;
  pauseCompleted: boolean;
  onMarkPauseDone: () => void;
  onContinue: () => void;
}

export function Stage6LittlePause({
  language,
  pauseCompleted,
  onMarkPauseDone,
  onContinue,
}: Stage6LittlePauseProps) {
  const t = TRANSLATIONS[language];
  const [showContinue, setShowContinue] = useState(pauseCompleted);

  useEffect(() => {
    if (pauseCompleted) {
      setShowContinue(true);
      return;
    }
    const timer = window.setTimeout(() => {
      setShowContinue(true);
      onMarkPauseDone();
    }, 3400);
    return () => window.clearTimeout(timer);
  }, [pauseCompleted, onMarkPauseDone]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-end p-4 sm:p-6 overflow-hidden">
      {/* Serene Meadow Backdrop */}
      <div className="absolute inset-0">
        <img
          src={SCENE_IMAGES.littlePause}
          alt="Calm dreamy pastel meadow"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#95D2EC]/12 via-transparent to-[#CFA8FF]/18" />
      </div>

      {/* Six Graceful Butterflies Moving Across Distinct Areas of the Meadow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[12%] left-[10%] animate-butterfly-a">
          <ButterflySVG wingColor="#F8C8D0" accentColor="#FFFDF9" className="w-11 h-11" />
        </div>
        <div className="absolute top-[16%] right-[12%] animate-butterfly-b">
          <ButterflySVG wingColor="#CFA8FF" accentColor="#95D2EC" className="w-12 h-12" />
        </div>
        <div className="absolute top-[36%] left-[26%] animate-butterfly-c">
          <ButterflySVG wingColor="#95D2EC" accentColor="#F8C8D0" className="w-10 h-10" />
        </div>
        <div className="absolute top-[32%] right-[22%] animate-butterfly-d">
          <ButterflySVG wingColor="#F8C8D0" accentColor="#CFA8FF" className="w-10 h-10" />
        </div>
        <div className="absolute bottom-[28%] left-[15%] animate-butterfly-d">
          <ButterflySVG wingColor="#CFA8FF" accentColor="#FFFDF9" className="w-9 h-9" />
        </div>
        <div className="absolute bottom-[26%] right-[16%] animate-butterfly-c">
          <ButterflySVG wingColor="#95D2EC" accentColor="#FFFDF9" className="w-10 h-10" />
        </div>

        {/* Soft Glowing Sparkles & Gentle Light Orbs */}
        <SparkleSVG className="w-5 h-5 absolute top-[14%] left-[48%] animate-twinkle" fill="#FFFDF9" />
        <SparkleSVG className="w-4 h-4 absolute top-[44%] left-[14%] animate-twinkle" fill="#FDE68A" />
        <SparkleSVG className="w-4 h-4 absolute top-[40%] right-[14%] animate-twinkle" fill="#FFFFFF" />
        <div className="w-24 h-24 rounded-full bg-white/25 blur-2xl absolute top-1/4 left-1/3 animate-float-slow" />
        <div className="w-28 h-28 rounded-full bg-[#F8C8D0]/20 blur-2xl absolute bottom-1/3 right-1/3 animate-float-gentle" />
      </div>

      {/* Compact, Airy Message Box near Bottom so Meadow Stays Uncovered */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-xs sm:max-w-sm mb-2">
        <div className="bg-white/78 backdrop-blur-md border border-white/90 rounded-2xl px-5 py-3 shadow-md">
          <p className="font-storybook text-base sm:text-xl font-semibold text-[#4E2A84] leading-snug text-balance">
            {t.stage6.pauseMessage}
          </p>

          <div
            className={`mt-2.5 transition-all duration-700 ${
              showContinue ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none h-0 mt-0 overflow-hidden'
            }`}
          >
            <button
              type="button"
              onClick={onContinue}
              className="min-h-[38px] px-5 py-1.5 rounded-full bg-[#4E2A84] hover:bg-[#3d1f6a] text-white font-storybook text-sm sm:text-base font-bold tracking-wide inline-flex items-center gap-2 shadow-sm transition-transform active:scale-95 cursor-pointer"
            >
              <RibbonBowSVG color="#F8C8D0" className="w-4 h-3" />
              <span>{t.stage6.continueBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
