import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { Language, StageId, ToolId, toArabicDigits } from '../types/game';
import { BagIconSVG, RibbonBowSVG } from './StorybookMotifs';

interface BottomHudProps {
  language: Language;
  currentStage: StageId;
  canGoBack: boolean;
  canGoNext: boolean;
  collectedTools: ToolId[];
  muted: boolean;
  onOpenBag: () => void;
  onOpenHelp: () => void;
  onBack: () => void;
  onNext: () => void;
  onToggleLanguage: () => void;
  onToggleMute: () => void;
}

export function BottomHud({
  language,
  canGoBack,
  canGoNext,
  collectedTools,
  muted,
  onOpenBag,
  onOpenHelp,
  onBack,
  onNext,
  onToggleLanguage,
  onToggleMute,
}: BottomHudProps) {
  const t = TRANSLATIONS[language];
  const toolCountText =
    language === 'ar'
      ? `${toArabicDigits(collectedTools.length)}/${toArabicDigits(3)}`
      : `${collectedTools.length}/3`;

  return (
    <footer className="w-full max-w-5xl mx-auto px-3 pb-3 sm:px-6 sm:pb-4 z-30 shrink-0">
      <div className="bg-white/90 backdrop-blur-md border-2 border-[#F8C8D0]/80 rounded-3xl px-3 py-2.5 sm:px-5 sm:py-3 shadow-sm flex flex-wrap items-center justify-between gap-2">
        {/* Left group: BAG + HELP */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenBag}
            className="relative min-h-[42px] px-3.5 sm:px-4 py-1.5 rounded-full bg-[#F8C8D0]/65 hover:bg-[#F8C8D0] text-[#4E2A84] border border-[#4E2A84]/20 font-semibold text-xs sm:text-sm flex items-center gap-2 transition-transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RibbonBowSVG color="#CFA8FF" className="w-5 h-3.5 -mt-0.5 hidden sm:block" />
            <BagIconSVG className="w-5 h-5 shrink-0" />
            <span>{t.hud.bag}</span>
            <span className="text-xs opacity-75 tabular-nums">({toolCountText})</span>
          </button>

          <button
            type="button"
            onClick={onOpenHelp}
            className="relative min-h-[42px] px-3.5 sm:px-4 py-1.5 rounded-full bg-[#CFA8FF]/45 hover:bg-[#CFA8FF]/75 text-[#4E2A84] border border-[#4E2A84]/20 font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RibbonBowSVG color="#F8C8D0" className="w-5 h-3.5 hidden sm:block" />
            <span>{t.hud.help}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? t.hud.soundOff : t.hud.soundOn}
            title={muted ? t.hud.soundOff : t.hud.soundOn}
            className="min-h-[42px] min-w-[42px] p-2 rounded-full bg-[#95D2EC]/35 hover:bg-[#95D2EC]/65 text-[#4E2A84] border border-[#4E2A84]/15 flex items-center justify-center transition-transform active:scale-95 cursor-pointer shrink-0"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Right group: BACK + NEXT + AR / EN */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            disabled={!canGoBack}
            onClick={onBack}
            className={`min-h-[42px] px-3.5 sm:px-4 py-1.5 rounded-full border font-semibold text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 ${
              canGoBack
                ? 'bg-[#95D2EC]/45 hover:bg-[#95D2EC]/80 text-[#4E2A84] border-[#4E2A84]/20 active:scale-95 cursor-pointer'
                : 'bg-slate-100 text-[#4E2A84]/35 border-[#4E2A84]/10 cursor-not-allowed'
            }`}
          >
            {t.hud.back}
          </button>

          <button
            type="button"
            disabled={!canGoNext}
            onClick={onNext}
            className={`relative min-h-[42px] px-4 sm:px-5 py-1.5 rounded-full border font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
              canGoNext
                ? 'bg-[#4E2A84] hover:bg-[#3e206b] text-white border-[#4E2A84] shadow-sm active:scale-95 cursor-pointer'
                : 'bg-slate-100 text-[#4E2A84]/35 border-[#4E2A84]/10 cursor-not-allowed'
            }`}
          >
            <span>{t.hud.next}</span>
            {canGoNext && <RibbonBowSVG color="#F8C8D0" className="w-4 h-3" />}
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="min-h-[42px] px-3.5 py-1.5 rounded-full bg-white hover:bg-[#F8C8D0]/35 text-[#4E2A84] border border-[#CFA8FF] font-semibold text-xs sm:text-sm transition-transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.hud.langToggle}
          </button>
        </div>
      </div>
    </footer>
  );
}
