import React, { useState } from 'react';
import { FINAL_SURPRISE_CONTENT } from '../../config/birthdayContent';
import { TRANSLATIONS } from '../../data/translations';
import { Language } from '../../types/game';
import { soundFx } from '../../utils/soundFx';
import {
  HeartSVG,
  PearlDividerSVG,
  RibbonBowSVG,
  SparkleSVG,
  StarSVG,
} from '../StorybookMotifs';

interface Stage7FinalSurpriseProps {
  language: Language;
  letterOpened: boolean;
  onOpenLetter: () => void;
  onRequestPlayAgain: () => void;
}

export function Stage7FinalSurprise({
  language,
  letterOpened,
  onOpenLetter,
  onRequestPlayAgain,
}: Stage7FinalSurpriseProps) {
  const t = TRANSLATIONS[language];
  const [portraitFailed, setPortraitFailed] = useState(false);

  const letterCopy = FINAL_SURPRISE_CONTENT.letter[language];
  const captionCopy = FINAL_SURPRISE_CONTENT.portraitCaption[language];

  const handleOpenEnvelope = () => {
    if (letterOpened) return;
    soundFx.playEnvelopeOpen();
    onOpenLetter();
  };

  return (
    <div
      className="relative w-full h-full overflow-y-auto p-4 sm:p-8"
      style={{
        background:
          'linear-gradient(180deg, rgba(149, 210, 236, 0.42) 0%, rgba(207, 168, 255, 0.35) 55%, rgba(248, 200, 208, 0.4) 100%)',
      }}
    >
      {/* Ambient Floating Sparkles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <SparkleSVG className="w-6 h-6 absolute top-24 left-[12%] animate-twinkle" fill="#FFFDF9" />
        <StarSVG className="w-5 h-5 absolute top-36 right-[14%] animate-twinkle" fill="#FDE68A" />
        <HeartSVG className="w-5 h-5 absolute bottom-28 left-[16%] animate-float-slow" fill="#F8C8D0" />
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center pb-10">
        {/* Header */}
        <div className="text-center mb-6">
          <p className="text-xs sm:text-sm font-semibold tracking-widest text-[#4E2A84]/75 mb-1">
            {t.stage7.title}
          </p>
          <h2 className="font-storybook text-2xl sm:text-4xl font-bold text-[#4E2A84]">
            {t.stage7.subtitle}
          </h2>
        </div>

        {/* Closed Envelope View OR Smoothly Opened Greeting Card */}
        {!letterOpened ? (
          <div className="my-6 flex flex-col items-center">
            <button
              type="button"
              onClick={handleOpenEnvelope}
              className="group relative w-72 sm:w-96 cursor-pointer transition-transform duration-300 hover:-translate-y-1.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#4E2A84] rounded-3xl"
            >
              {/* Ornate Pastel Lace-Trimmed Stationery Envelope with Silk Ribbon Bow & Pearl Seal */}
              <svg viewBox="0 0 380 260" className="w-full h-auto drop-shadow-xl overflow-visible">
                <defs>
                  <linearGradient id="envBody" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFFDF9" />
                    <stop offset="60%" stopColor="#FFF5FA" />
                    <stop offset="100%" stopColor="#FBE8F0" />
                  </linearGradient>
                  <linearGradient id="envFlap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFFDF9" />
                    <stop offset="100%" stopColor="#F8DCE8" />
                  </linearGradient>
                  <linearGradient id="envRibbon" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#F4B2C2" />
                    <stop offset="50%" stopColor="#FAD2DC" />
                    <stop offset="100%" stopColor="#F4B2C2" />
                  </linearGradient>
                </defs>

                {/* Soft Envelope Shadow */}
                <rect x="24" y="34" width="332" height="206" rx="24" fill="#4E2A84" fillOpacity="0.08" />

                {/* Envelope Outer Body */}
                <rect
                  x="18"
                  y="24"
                  width="344"
                  height="210"
                  rx="24"
                  fill="url(#envBody)"
                  stroke="#4E2A84"
                  strokeWidth="2.6"
                />

                {/* Delicate Inner Stitched Border */}
                <rect
                  x="27"
                  y="33"
                  width="326"
                  height="192"
                  rx="18"
                  fill="none"
                  stroke="#CFA8FF"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />

                {/* Lower Side & Bottom Envelope Folds */}
                <path
                  d="M22 224L142 132L190 162L238 132L358 224"
                  fill="#F3E8FF"
                  fillOpacity="0.35"
                  stroke="#CFA8FF"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />

                {/* Horizontal Pastel Satin Ribbon */}
                <rect x="18" y="130" width="344" height="16" fill="url(#envRibbon)" stroke="#4E2A84" strokeWidth="1.5" />

                {/* Graceful V-Shaped Envelope Flap */}
                <path
                  d="M22 30C22 26 26 24 32 24H348C354 24 358 26 358 30L198 148C193 152 187 152 182 148Z"
                  fill="url(#envFlap)"
                  stroke="#4E2A84"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                {/* Scalloped Lace Trim Dots along Flap */}
                {[55, 80, 105, 130, 155, 225, 250, 275, 300, 325].map((lx) => {
                  const progress = Math.abs(lx - 190) / 168;
                  const ly = 148 - progress * 116;
                  return (
                    <circle key={lx} cx={lx} cy={ly} r="2.3" fill="#FFFDF9" stroke="#CFA8FF" strokeWidth="1" />
                  );
                })}

                {/* Sculpted Coquette Pink Silk Bow with Swallowtail Ribbons + Pearl Heart Seal */}
                <g transform="translate(144, 110)">
                  <path d="M40 25C30 37 19 48 8 56L16 52L18 59C28 49 36 38 43 27Z" fill="#F8C8D0" stroke="#4E2A84" strokeWidth="1.9" strokeLinejoin="round" />
                  <path d="M52 25C62 37 73 48 84 56L76 52L74 59C64 49 56 38 49 27Z" fill="#F8C8D0" stroke="#4E2A84" strokeWidth="1.9" strokeLinejoin="round" />
                  <path d="M39 22C28 6 9 1 3 12C-1 20 5 33 19 32C28 31 35 28 39 25Z" fill="#F8C8D0" stroke="#4E2A84" strokeWidth="2.1" strokeLinejoin="round" />
                  <path d="M53 22C64 6 83 1 89 12C93 20 87 33 73 32C64 31 57 28 53 25Z" fill="#F8C8D0" stroke="#4E2A84" strokeWidth="2.1" strokeLinejoin="round" />
                  <path d="M12 13C18 11 26 15 33 21" stroke="#FFFDF9" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.85" />
                  <path d="M80 13C74 11 66 15 59 21" stroke="#FFFDF9" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.85" />
                  <path d="M16 25C23 25 29 24 35 22" stroke="#4E2A84" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.45" />
                  <path d="M76 25C69 25 63 24 57 22" stroke="#4E2A84" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.45" />
                  <rect x="37" y="14" width="18" height="17" rx="7" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="2" />
                  <path
                    d="M46 27.5C46 27.5 40.5 24 40.5 20C40.5 18.1 42 17 43.5 17C44.7 17 45.5 17.8 46 18.7C46.5 17.8 47.3 17 48.5 17C50 17 51.5 18.1 51.5 20C51.5 24 46 27.5 46 27.5Z"
                    fill="#CFA8FF"
                    stroke="#4E2A84"
                    strokeWidth="1.3"
                  />
                </g>
              </svg>

              <div className="mt-4 inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#4E2A84] text-white font-storybook text-lg sm:text-xl font-bold shadow-md group-hover:bg-[#3d1f6a] transition-colors">
                <RibbonBowSVG color="#F8C8D0" className="w-5 h-3.5" />
                <span>{t.stage7.openLetter}</span>
              </div>
            </button>
          </div>
        ) : (
          /* Opened Greeting Card (Short, Elegant, Full Message At Once) + Portrait Below on Scroll */
          <div className="w-full flex flex-col items-center gap-10">
            {/* Open Greeting Card Rising Smoothly */}
            <article className="relative w-full max-w-xl bg-[#FFFDF9] lace-frame rounded-[32px] px-6 py-8 sm:px-10 sm:py-10 shadow-xl transition-all duration-700 translate-y-0 opacity-100">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <RibbonBowSVG color="#F8C8D0" className="w-14 h-9" />
              </div>

              <div className="flex items-center justify-center gap-2 mb-4">
                <StarSVG className="w-4 h-4" fill="#FDE68A" />
                <HeartSVG className="w-4 h-4" fill="#F8C8D0" />
                <StarSVG className="w-4 h-4" fill="#95D2EC" />
              </div>

              {/* Full Message Appears All At Once */}
              {letterCopy.salutation && (
                <h3
                  dir="ltr"
                  className="font-storybook text-2xl sm:text-3xl font-bold text-[#4E2A84] mb-4"
                >
                  {letterCopy.salutation}
                </h3>
              )}

              <div
                dir="ltr"
                className="space-y-4 font-storybook text-lg sm:text-xl leading-relaxed text-[#4E2A84]/90 text-left"
              >
                {letterCopy.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <PearlDividerSVG className="w-44 h-5 mt-6 mx-auto" />

              {letterCopy.signature && (
                <p
                  dir="ltr"
                  className="font-storybook italic text-xl font-semibold text-[#4E2A84] text-end mt-4"
                >
                  {letterCopy.signature}
                </p>
              )}
            </article>

            {/* Personal Portrait Section (Discovered When Scrolling Down) */}
            <section className="w-full max-w-lg flex flex-col items-center mt-2">
              <div className="relative inline-flex flex-col items-center bg-[#FFF9FC] lace-frame rounded-[28px] p-4 sm:p-5 shadow-xl">
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <RibbonBowSVG color="#CFA8FF" className="w-11 h-7" />
                </div>

                {!portraitFailed ? (
                  <img
                    src={FINAL_SURPRISE_CONTENT.portraitImageUrl}
                    alt="Retal"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-auto max-w-full max-h-[420px] h-auto object-contain rounded-2xl border border-[#CFA8FF]/50"
                  />
                ) : (
                  /* Adaptive Pearl-Framed Keepsake Fallback Artwork when no photo file is added yet */
                  <div className="w-64 sm:w-76 py-10 px-6 rounded-2xl bg-gradient-to-b from-[#95D2EC]/25 via-[#FFF9FC] to-[#F8C8D0]/30 border border-[#CFA8FF]/50 flex flex-col items-center justify-center text-center">
                    <div className="w-24 h-24 rounded-full bg-white border-2 border-[#CFA8FF] flex items-center justify-center shadow-sm mb-3">
                      <HeartSVG className="w-11 h-11" fill="#F8C8D0" />
                    </div>
                    <StarSVG className="w-6 h-6 animate-twinkle" fill="#FDE68A" />
                  </div>
                )}
              </div>

              {/* Short Editable Caption Beneath Portrait */}
              <p
                dir="ltr"
                className="mt-5 font-storybook text-xl sm:text-2xl font-semibold text-[#4E2A84] text-center max-w-md text-balance"
              >
                {captionCopy}
              </p>
            </section>

            {/* PLAY AGAIN Button with Confirmation */}
            <div className="pt-2">
              <button
                type="button"
                onClick={onRequestPlayAgain}
                className="min-h-[48px] px-8 py-2.5 rounded-full bg-white/95 hover:bg-white border-2 border-[#4E2A84] text-[#4E2A84] font-storybook text-lg font-bold flex items-center gap-2.5 shadow-sm transition-transform active:scale-95 cursor-pointer"
              >
                <RibbonBowSVG color="#F8C8D0" className="w-5 h-3.5" />
                <span>{t.stage7.playAgain}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
