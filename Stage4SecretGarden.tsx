import React, { useState } from 'react';
import { SCENE_IMAGES } from '../../assets/scenes';
import { TRANSLATIONS } from '../../data/translations';
import { Language, ToolId } from '../../types/game';
import { soundFx } from '../../utils/soundFx';
import { LevelCompletedBanner } from '../Modals';
import {
  ButterflySVG,
  LuckyPotionSVG,
  MagicMapSVG,
  RibbonBowSVG,
  SecretKeySVG,
  SparkleSVG,
  StarSVG,
} from '../StorybookMotifs';

interface Stage4SecretGardenProps {
  language: Language;
  collectedTools: ToolId[];
  onCollectTool: (tool: ToolId) => void;
  onNextLevel: () => void;
}

const GIFT_ITEMS: { id: ToolId; boxColor: string; lidColor: string }[] = [
  { id: 'map', boxColor: '#F8C8D0', lidColor: '#FBCFE8' },
  { id: 'potion', boxColor: '#95D2EC', lidColor: '#BAE6FD' },
  { id: 'key', boxColor: '#CFA8FF', lidColor: '#DDD6FE' },
];

export function Stage4SecretGarden({
  language,
  collectedTools,
  onCollectTool,
  onNextLevel,
}: Stage4SecretGardenProps) {
  const t = TRANSLATIONS[language];
  const [justOpened, setJustOpened] = useState<ToolId | null>(null);

  const allCollected = GIFT_ITEMS.every((g) => collectedTools.includes(g.id));

  const handleOpenGift = (tool: ToolId) => {
    if (collectedTools.includes(tool)) return;
    soundFx.playGiftOpen();
    setJustOpened(tool);
    onCollectTool(tool);
    setTimeout(() => setJustOpened(null), 1300);
  };

  const renderToolIcon = (tool: ToolId) => {
    if (tool === 'map') return <MagicMapSVG className="w-16 h-16 sm:w-20 sm:h-20" />;
    if (tool === 'potion') return <LuckyPotionSVG className="w-16 h-16 sm:w-20 sm:h-20" />;
    return <SecretKeySVG className="w-16 h-16 sm:w-20 sm:h-20" />;
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between p-3 sm:p-5 overflow-hidden">
      {/* Secret Garden Scene Backdrop */}
      <div className="absolute inset-0">
        <img
          src={SCENE_IMAGES.secretGarden}
          alt="Enchanted secret garden clearing"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#4E2A84]/10" />
      </div>

      {/* Animated Butterflies & Stars in the Garden */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-14 left-10 animate-butterfly-a">
          <ButterflySVG wingColor="#F8C8D0" accentColor="#CFA8FF" className="w-10 h-10" />
        </div>
        <div className="absolute top-20 right-14 animate-butterfly-b">
          <ButterflySVG wingColor="#95D2EC" accentColor="#F8C8D0" className="w-9 h-9" />
        </div>
        <StarSVG className="w-5 h-5 absolute top-10 left-1/2 animate-twinkle" fill="#FFFDF5" />
      </div>

      {/* Prompt Header */}
      <div className="relative z-10 mt-1 text-center">
        <div className="inline-flex items-center gap-2 bg-white/92 backdrop-blur-md border-2 border-[#F8C8D0] rounded-full px-5 py-2 shadow-sm">
          <RibbonBowSVG color="#CFA8FF" className="w-6 h-4" />
          <span className="font-storybook text-lg sm:text-2xl font-bold text-[#4E2A84]">
            {allCollected ? t.stage4.allCollected : t.stage4.openAllThree}
          </span>
        </div>
        {!allCollected && (
          <p className="mt-1.5 text-xs sm:text-sm font-medium text-[#4E2A84] bg-white/80 rounded-full px-4 py-0.5 inline-block shadow-xs">
            {t.stage4.chooseSurprise}
          </p>
        )}
      </div>

      {/* Center Garden Table with 3 Identical-Shape, Identical-Size Gift Boxes */}
      <div className="relative z-10 w-full max-w-2xl my-auto flex flex-col items-center">
        <div className="relative w-full bg-[#FFF9FC]/92 backdrop-blur-md border-2 border-[#CFA8FF]/70 rounded-[34px] px-4 py-6 sm:px-8 sm:py-8 shadow-xl">
          {/* Tablecloth Lace Trim */}
          <div className="absolute inset-x-6 top-0 h-3 lace-scallop opacity-80 pointer-events-none" />

          <div className="grid grid-cols-3 gap-3 sm:gap-6 items-end">
            {GIFT_ITEMS.map((gift) => {
              const isOpened = collectedTools.includes(gift.id);
              const isPopping = justOpened === gift.id;

              return (
                <div key={gift.id} className="flex flex-col items-center text-center">
                  {/* Revealed Tool Floating Above Opened Gift */}
                  <div className="h-24 sm:h-28 flex flex-col items-center justify-end mb-1">
                    {isOpened ? (
                      <div
                        className={`flex flex-col items-center transition-transform duration-500 ${
                          isPopping ? 'scale-110 -translate-y-2' : 'animate-float-gentle'
                        }`}
                      >
                        <div className="relative">
                          {isPopping && (
                            <SparkleSVG className="w-7 h-7 absolute -top-3 -end-3 animate-twinkle" fill="#FDE68A" />
                          )}
                          {renderToolIcon(gift.id)}
                        </div>
                      </div>
                    ) : (
                      <div className="h-6 flex items-center">
                        <SparkleSVG className="w-4 h-4 opacity-70 animate-twinkle" fill="#FFFFFF" />
                      </div>
                    )}
                  </div>

                  {/* Identical Gift Box Geometry (Only Color Differs) */}
                  <button
                    type="button"
                    disabled={isOpened}
                    onClick={() => handleOpenGift(gift.id)}
                    aria-label={t.tools[gift.id].name}
                    className={`group relative w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center transition-transform duration-200 ${
                      isOpened
                        ? 'cursor-default opacity-85'
                        : 'cursor-pointer hover:-translate-y-1.5 active:scale-95'
                    }`}
                  >
                    <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md overflow-visible">
                      {/* Box Base (identical dimensions for all 3) */}
                      <rect
                        x="20"
                        y="44"
                        width="80"
                        height="64"
                        rx="10"
                        fill={gift.boxColor}
                        stroke="#4E2A84"
                        strokeWidth="2.6"
                      />
                      {/* Vertical Satin Ribbon */}
                      <rect
                        x="53"
                        y="44"
                        width="14"
                        height="64"
                        fill="#FFFDF9"
                        fillOpacity="0.88"
                        stroke="#4E2A84"
                        strokeWidth="1.6"
                      />
                      {/* Horizontal Satin Ribbon */}
                      <rect
                        x="20"
                        y="69"
                        width="80"
                        height="12"
                        fill="#FFFDF9"
                        fillOpacity="0.88"
                        stroke="#4E2A84"
                        strokeWidth="1.6"
                      />

                      {/* Box Lid + Bow (lifts & tilts smoothly when opened) */}
                      <g
                        className="transition-transform duration-500 ease-out"
                        style={{
                          transformOrigin: '20px 44px',
                          transform: isOpened ? 'translate(-10px, -18px) rotate(-18deg)' : 'translate(0, 0) rotate(0deg)',
                        }}
                      >
                        <rect
                          x="15"
                          y="32"
                          width="90"
                          height="16"
                          rx="6"
                          fill={gift.lidColor}
                          stroke="#4E2A84"
                          strokeWidth="2.6"
                        />
                        <rect
                          x="53"
                          y="32"
                          width="14"
                          height="16"
                          fill="#FFFDF9"
                          stroke="#4E2A84"
                          strokeWidth="1.6"
                        />
                        {/* Coquette Silk Gift Bow with Flowing Tails */}
                        <path
                          d="M57 33C50 40 43 46 37 50L42 47L44 51C49 46 54 40 58 34Z"
                          fill="#FFFDF9"
                          stroke="#4E2A84"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M63 33C70 40 77 46 83 50L78 47L76 51C71 46 66 40 62 34Z"
                          fill="#FFFDF9"
                          stroke="#4E2A84"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M56 30C47 17 31 13 27 21C24 27 29 36 41 35C48 34.5 53 33 56 31Z"
                          fill="#FFFDF9"
                          stroke="#4E2A84"
                          strokeWidth="2.1"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M64 30C73 17 89 13 93 21C96 27 91 36 79 35C72 34.5 67 33 64 31Z"
                          fill="#FFFDF9"
                          stroke="#4E2A84"
                          strokeWidth="2.1"
                          strokeLinejoin="round"
                        />
                        <path d="M35 22C40 20 46 23 51 28" stroke="#CFA8FF" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M85 22C80 20 74 23 69 28" stroke="#CFA8FF" strokeWidth="1.5" strokeLinecap="round" />
                        <rect x="54" y="25" width="12" height="10" rx="4.5" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="2.1" />
                        <circle cx="60" cy="30" r="2.6" fill="#F8C8D0" stroke="#4E2A84" strokeWidth="1.1" />
                      </g>
                    </svg>
                  </button>

                  {/* Tool Title once opened */}
                  <div className="min-h-[36px] mt-1.5 flex items-center justify-center">
                    {isOpened && (
                      <span className="font-storybook font-bold text-xs sm:text-base text-[#4E2A84] leading-tight">
                        {t.tools[gift.id].name}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Uniform Compact Completion Banner */}
      <div className="relative z-10 min-h-[46px] flex items-center justify-center mb-1">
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
