import React, { useState } from 'react';
import { X } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { Language, ToolId } from '../types/game';
import {
  BagIconSVG,
  HeartSVG,
  LuckyPotionSVG,
  MagicMapSVG,
  RibbonBowSVG,
  SecretKeySVG,
  SparkleSVG,
  StarSVG,
  TransparentCharacterImg,
} from './StorybookMotifs';

export function BagModal({
  language,
  collectedTools,
  onClose,
}: {
  language: Language;
  collectedTools: ToolId[];
  onClose: () => void;
}) {
  const t = TRANSLATIONS[language];
  const allTools: ToolId[] = ['map', 'potion', 'key'];

  const renderToolArt = (id: ToolId) => {
    if (id === 'map') return <MagicMapSVG className="w-14 h-14 mx-auto" />;
    if (id === 'potion') return <LuckyPotionSVG className="w-14 h-14 mx-auto" />;
    return <SecretKeySVG className="w-14 h-14 mx-auto" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#4E2A84]/35 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#FFF9FC] lace-frame rounded-3xl p-6 sm:p-7 text-[#4E2A84] max-h-[90dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center -mt-9 mb-2">
          <RibbonBowSVG color="#F8C8D0" className="w-12 h-8" />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t.hud.close}
          className="absolute top-4 end-4 w-9 h-9 rounded-full bg-[#F8C8D0]/50 hover:bg-[#F8C8D0] flex items-center justify-center text-[#4E2A84] cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-center gap-2.5 mb-2">
          <BagIconSVG className="w-6 h-6" />
          <h2 className="font-storybook text-2xl font-bold text-center">{t.hud.bagTitle}</h2>
        </div>

        {collectedTools.length === 0 && (
          <p className="text-center text-sm text-[#4E2A84]/75 mb-5">{t.hud.bagEmpty}</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
          {allTools.map((toolId) => {
            const hasTool = collectedTools.includes(toolId);
            return (
              <div
                key={toolId}
                className={`rounded-2xl p-4 text-center border transition-all ${
                  hasTool
                    ? 'bg-white border-[#CFA8FF] shadow-sm'
                    : 'bg-[#4E2A84]/[0.03] border-dashed border-[#4E2A84]/20 opacity-65'
                }`}
              >
                {hasTool ? (
                  <>
                    {renderToolArt(toolId)}
                    <h3 className="font-storybook font-bold text-base mt-2 text-[#4E2A84]">
                      {t.tools[toolId].name}
                    </h3>
                    <p className="text-xs text-[#4E2A84]/75 mt-1 leading-relaxed">
                      {t.tools[toolId].description}
                    </p>
                  </>
                ) : (
                  <div className="py-5 flex flex-col items-center justify-center gap-2">
                    <StarSVG className="w-7 h-7 opacity-40" fill="#CFA8FF" />
                    <span className="text-xs font-medium text-[#4E2A84]/60">{t.hud.bagLockedSlot}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-full bg-[#4E2A84] text-white text-sm font-semibold hover:bg-[#3e206b] transition-colors cursor-pointer"
          >
            {t.hud.close}
          </button>
        </div>
      </div>
    </div>
  );
}

export function HelpModal({
  language,
  hintText,
  isStage3 = false,
  collectedStars = [],
  onTriggerButtercupHelp,
  onClose,
}: {
  language: Language;
  hintText: string;
  isStage3?: boolean;
  collectedStars?: number[];
  onTriggerButtercupHelp?: (starId: number) => void;
  onClose: () => void;
}) {
  const t = TRANSLATIONS[language];
  const uncollectedStarIds = [0, 1, 2, 3, 4].filter((id) => !collectedStars.includes(id));
  const [cluePointer, setCluePointer] = useState(0);

  const activeStarHintId =
    uncollectedStarIds.length > 0
      ? uncollectedStarIds[cluePointer % uncollectedStarIds.length]
      : 0;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#4E2A84]/35 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${
          isStage3 ? 'max-w-xl' : 'max-w-md'
        } bg-[#FFF9FC] border-2 border-[#CFA8FF] rounded-3xl p-5 sm:p-6 text-[#4E2A84] shadow-xl max-h-[90dvh] overflow-y-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.hud.close}
          className="absolute top-4 end-4 w-8 h-8 rounded-full bg-[#F8C8D0]/50 hover:bg-[#F8C8D0] flex items-center justify-center text-[#4E2A84] cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center justify-center gap-2 mb-4">
          <SparkleSVG className="w-5 h-5" fill="#F8C8D0" />
          <h2 className="font-storybook text-2xl font-bold">{t.hud.helpTitle}</h2>
          <SparkleSVG className="w-5 h-5" fill="#95D2EC" />
        </div>

        {isStage3 ? (
          /* Stage 3 Dedicated Help Modal: Rainbow Dash section + Buttercup section (no name text) */
          <div className="space-y-4">
            <p className="text-center text-xs sm:text-sm text-[#4E2A84]/80">{hintText}</p>

            {/* Section 1: Rainbow Dash Clue Helper */}
            <div className="flex items-center gap-3 sm:gap-4 bg-white/75 rounded-2xl p-3 border border-[#95D2EC]/60">
              <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center">
                <TransparentCharacterImg
                  character="rainbow-dash"
                  alt="Clue helper"
                  className="w-full h-full object-contain drop-shadow-sm"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="relative bg-white border-2 border-[#CFA8FF] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm text-[#4E2A84] leading-relaxed shadow-xs">
                  <StarSVG className="w-3.5 h-3.5 absolute -top-2 -start-2" fill="#CFA8FF" />
                  <StarSVG className="w-3 h-3 absolute -bottom-1.5 -end-1.5" fill="#F8C8D0" />
                  <p>
                    {uncollectedStarIds.length === 0
                      ? t.stage3.allCollected
                      : t.stage3.rainbowHints[activeStarHintId]}
                  </p>
                </div>
                {uncollectedStarIds.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setCluePointer((p) => p + 1)}
                    className="mt-2 px-3.5 py-1 rounded-full bg-[#95D2EC]/50 hover:bg-[#95D2EC] text-[#4E2A84] text-xs font-semibold cursor-pointer transition-colors"
                  >
                    {t.stage3.nextClueBtn}
                  </button>
                )}
              </div>
            </div>

            {/* Section 2: Buttercup Star Shimmer Helper */}
            <div className="flex items-center gap-3 sm:gap-4 bg-white/75 rounded-2xl p-3 border border-[#F8C8D0]/70">
              <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center">
                <TransparentCharacterImg
                  character="buttercup"
                  alt="Star shimmer helper"
                  className="w-full h-full object-contain drop-shadow-sm"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="relative bg-white border-2 border-[#CFA8FF] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm text-[#4E2A84] leading-relaxed shadow-xs">
                  <StarSVG className="w-3.5 h-3.5 absolute -top-2 -end-2" fill="#95D2EC" />
                  <StarSVG className="w-3 h-3 absolute -bottom-1.5 -start-1.5" fill="#FDE68A" />
                  <p>
                    {uncollectedStarIds.length === 0
                      ? t.stage3.allCollected
                      : t.stage3.buttercupBubble}
                  </p>
                </div>
                {uncollectedStarIds.length > 0 && onTriggerButtercupHelp && (
                  <button
                    type="button"
                    onClick={() => {
                      onTriggerButtercupHelp(uncollectedStarIds[0]);
                      onClose();
                    }}
                    className="mt-2 px-4 py-1.5 rounded-full bg-[#4E2A84] hover:bg-[#3e206b] text-white text-xs font-semibold cursor-pointer transition-colors"
                  >
                    {t.stage3.revealStarBtn}
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-center text-sm sm:text-base leading-relaxed text-[#4E2A84]/85">
            {hintText}
          </p>
        )}

        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-full bg-[#CFA8FF]/55 hover:bg-[#CFA8FF] text-[#4E2A84] text-sm font-semibold transition-colors cursor-pointer"
          >
            {t.hud.close}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ConfirmResetModal({
  language,
  onConfirm,
  onCancel,
}: {
  language: Language;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const t = TRANSLATIONS[language];
  return (
    <div
      className="fixed inset-0 z-50 bg-[#4E2A84]/40 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onCancel}
    >
      <div
        className="relative w-full max-w-md bg-[#FFF9FC] lace-frame rounded-3xl p-6 text-center text-[#4E2A84]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-center mb-2">
          <RibbonBowSVG color="#F8C8D0" className="w-10 h-7" />
        </div>
        <h2 className="font-storybook text-2xl font-bold mb-2">{t.stage7.confirmTitle}</h2>
        <p className="text-sm text-[#4E2A84]/80 leading-relaxed mb-6">{t.stage7.confirmBody}</p>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-full bg-[#95D2EC]/50 hover:bg-[#95D2EC] text-[#4E2A84] text-sm font-semibold cursor-pointer transition-colors"
          >
            {t.stage7.confirmCancel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-full bg-[#4E2A84] hover:bg-[#3d1f6a] text-white text-sm font-semibold cursor-pointer transition-colors"
          >
            {t.stage7.confirmYes}
          </button>
        </div>
      </div>
    </div>
  );
}

export function LevelCompletedBanner({
  language,
  actionLabel,
  onContinue,
}: {
  language: Language;
  actionLabel?: string;
  onContinue: () => void;
}) {
  const t = TRANSLATIONS[language];
  const label = actionLabel ?? t.stage2.nextLevel;
  return (
    <button
      type="button"
      onClick={onContinue}
      className="w-[180px] sm:w-[200px] h-[42px] px-5 rounded-full bg-[#4E2A84] hover:bg-[#3d1f6a] text-white border border-white/60 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-md cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
    >
      <StarSVG className="w-3.5 h-3.5 shrink-0" fill="#FDE68A" stroke="#FFFFFF" />
      <span>{label}</span>
      <RibbonBowSVG color="#F8C8D0" className="w-4 h-3 shrink-0" />
    </button>
  );
}
