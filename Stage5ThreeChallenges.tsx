import React, { useState } from 'react';
import { SCENE_IMAGES } from '../../assets/scenes';
import { TRANSLATIONS } from '../../data/translations';
import { Language } from '../../types/game';
import { soundFx } from '../../utils/soundFx';
import { LevelCompletedBanner } from '../Modals';
import {
  LuckyPotionSVG,
  MagicMapSVG,
  RibbonBowSVG,
  SecretKeySVG,
  SparkleSVG,
  StarSVG,
} from '../StorybookMotifs';

interface Stage5ThreeChallengesProps {
  language: Language;
  completedChallenges: number[];
  onCompleteChallenge: (challengeNum: number) => void;
  onNextLevel: () => void;
}

export function Stage5ThreeChallenges({
  language,
  completedChallenges,
  onCompleteChallenge,
  onNextLevel,
}: Stage5ThreeChallengesProps) {
  const t = TRANSLATIONS[language];
  const [wrongMsg, setWrongMsg] = useState<string | null>(null);
  const [showInlineHint, setShowInlineHint] = useState(false);

  const c1Done = completedChallenges.includes(1);
  const c2Done = completedChallenges.includes(2);
  const c3Done = completedChallenges.includes(3);

  const activeChallenge = !c1Done ? 1 : !c2Done ? 2 : !c3Done ? 3 : 4;
  const allDone = c1Done && c2Done && c3Done;

  const triggerWrong = () => {
    soundFx.playGentleError();
    setWrongMsg(t.stage5.wrongChoice);
    setTimeout(() => {
      setWrongMsg((prev) => (prev === t.stage5.wrongChoice ? null : prev));
    }, 2400);
  };

  const handleChallenge1Pick = (isCorrect: boolean) => {
    if (c1Done) return;
    if (isCorrect) {
      soundFx.playGiftOpen();
      setWrongMsg(null);
      setShowInlineHint(false);
      onCompleteChallenge(1);
    } else {
      triggerWrong();
    }
  };

  const handleChallenge2Pick = (isCorrect: boolean) => {
    if (!c1Done || c2Done) return;
    if (isCorrect) {
      soundFx.playStarFound();
      setWrongMsg(null);
      setShowInlineHint(false);
      onCompleteChallenge(2);
    } else {
      triggerWrong();
    }
  };

  const handleChallenge3Pick = (isCorrect: boolean) => {
    if (!c2Done || c3Done) return;
    if (isCorrect) {
      soundFx.playStageComplete();
      setWrongMsg(null);
      setShowInlineHint(false);
      onCompleteChallenge(3);
    } else {
      triggerWrong();
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-3 sm:p-5 overflow-hidden">
      {/* Single Cohesive Outdoor Scene Backdrop */}
      <div className="absolute inset-0">
        <img
          src={SCENE_IMAGES.threeChallenges}
          alt="Fairytale outdoor meadow path, bridge over stream, and ancient gate"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#4E2A84]/12" />
      </div>

      {/* Illuminated Path Glow once Challenge 1 is solved */}
      {c1Done && (
        <div
          className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none transition-opacity duration-700"
          style={{
            background:
              'radial-gradient(ellipse at 52% 68%, rgba(253, 230, 138, 0.38) 0%, rgba(207, 168, 255, 0.2) 40%, transparent 72%)',
          }}
        />
      )}

      {/* Top Challenge Header Card */}
      <div className="relative z-20 flex flex-col items-center gap-1.5">
        <div className="w-full max-w-2xl bg-white/93 backdrop-blur-md border-2 border-[#CFA8FF] rounded-3xl px-4 py-2 sm:px-5 shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FFF9FC] border border-[#F8C8D0] flex items-center justify-center shrink-0">
              {activeChallenge === 1 && <MagicMapSVG className="w-8 h-8" />}
              {activeChallenge === 2 && <LuckyPotionSVG className="w-8 h-8" />}
              {(activeChallenge === 3 || activeChallenge === 4) && <SecretKeySVG className="w-8 h-8" />}
            </div>
            <div>
              <h2 className="font-storybook text-base sm:text-xl font-bold text-[#4E2A84]">
                {activeChallenge === 1
                  ? t.stage5.challenge1Title
                  : activeChallenge === 2
                  ? t.stage5.challenge2Title
                  : activeChallenge === 3
                  ? t.stage5.challenge3Title
                  : t.stage5.allChallengesDone}
              </h2>
              <p className="text-xs sm:text-sm text-[#4E2A84]/85">
                {activeChallenge === 1
                  ? t.stage5.challenge1Prompt
                  : activeChallenge === 2
                  ? t.stage5.challenge2Prompt
                  : activeChallenge === 3
                  ? t.stage5.challenge3Prompt
                  : t.stage5.challenge3Done}
              </p>
            </div>
          </div>

          {!allDone && (
            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                setShowInlineHint((v) => !v);
              }}
              className="self-start sm:self-center px-3.5 py-1 rounded-full bg-[#CFA8FF]/40 hover:bg-[#CFA8FF]/70 text-[#4E2A84] text-xs font-semibold border border-[#4E2A84]/20 cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.hud.help}
            </button>
          )}
        </div>

        {showInlineHint && !allDone && (
          <div className="bg-white/95 border border-[#CFA8FF] rounded-2xl px-4 py-1.5 text-xs sm:text-sm text-[#4E2A84] shadow-sm max-w-lg text-center">
            {activeChallenge === 1
              ? t.stage5.challenge1Hint
              : activeChallenge === 2
              ? t.stage5.challenge2Hint
              : t.stage5.challenge3Hint}
          </div>
        )}

        {wrongMsg && (
          <div className="bg-[#FFF9FC] border border-[#F8C8D0] rounded-full px-4 py-1 text-xs sm:text-sm font-semibold text-[#4E2A84] shadow-md">
            {wrongMsg}
          </div>
        )}
      </div>

      {/* Interactive Challenge Action Area */}
      <div className="relative z-10 flex-1 flex items-center justify-center w-full max-w-3xl mx-auto my-1">
        {/* CHALLENGE 1: Richly Illustrated Fairytale Path Vignettes — Correct Path at RIGHT (3rd) */}
        {activeChallenge === 1 && (
          <div className="w-full grid grid-cols-3 gap-2.5 sm:gap-5 items-center">
            {/* Path 1 (Wrong - Left): Winding sunset-cobblestone trail leading to distant bridge + 3-leaf clover */}
            <button
              type="button"
              onClick={() => handleChallenge1Pick(false)}
              className="group bg-white/95 hover:bg-white border-2 border-[#CFA8FF]/85 hover:border-[#4E2A84]/55 rounded-3xl p-1.5 sm:p-2.5 flex flex-col items-center shadow-lg transition-transform hover:-translate-y-1 active:scale-95 cursor-pointer"
            >
              <svg viewBox="0 0 180 168" className="w-full max-w-[190px] h-auto rounded-2xl" aria-hidden="true">
                <defs>
                  <linearGradient id="skyP1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8AD0EC" />
                    <stop offset="55%" stopColor="#E6DBFF" />
                    <stop offset="100%" stopColor="#FCE7F3" />
                  </linearGradient>
                  <linearGradient id="meadowP1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#CCFBF1" />
                    <stop offset="40%" stopColor="#99F6C8" />
                    <stop offset="100%" stopColor="#5EEAD4" />
                  </linearGradient>
                  <linearGradient id="trailP1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFF5E6" />
                    <stop offset="100%" stopColor="#F5DCC4" />
                  </linearGradient>
                  <clipPath id="clipP1">
                    <rect x="4" y="4" width="172" height="160" rx="22" />
                  </clipPath>
                </defs>
                <g clipPath="url(#clipP1)">
                  <rect x="4" y="4" width="172" height="160" fill="url(#skyP1)" />
                  {/* Soft fluffy storybook clouds */}
                  <path d="M16 30C22 22 36 22 42 29C49 27 56 32 54 38H14C10 36 11 31 16 30Z" fill="#FFFDF9" fillOpacity="0.92" />
                  <path d="M118 24C124 17 137 17 143 23C149 22 155 27 152 32H116C112 30 113 25 118 24Z" fill="#FFFDF9" fillOpacity="0.88" />
                  <circle cx="94" cy="22" r="7" fill="#FEF3C7" fillOpacity="0.85" />
                  <path d="M68 18L69 21L72 22L69 23L68 26L67 23L64 22L67 21Z" fill="#FFFDF9" />
                  {/* Distant misty lilac hills & trees */}
                  <path d="M4 66Q48 44 96 58Q140 44 176 58V80H4Z" fill="#DDD6FE" fillOpacity="0.72" />
                  <ellipse cx="32" cy="54" rx="18" ry="13" fill="#C4B5FD" fillOpacity="0.7" />
                  <ellipse cx="148" cy="53" rx="20" ry="14" fill="#FBCFE8" fillOpacity="0.75" />
                  {/* Background rolling meadow */}
                  <path d="M4 68Q54 55 96 63Q138 54 176 66V164H4Z" fill="#BEF2D0" />
                  {/* Tiny distant fairytale arch bridge at horizon */}
                  <g transform="translate(75, 52)">
                    <path d="M2 15C8 6 24 6 30 15" fill="none" stroke="#B79CED" strokeWidth="3.5" strokeLinecap="round" />
                    <path d="M4 15C9 8 23 8 28 15" fill="none" stroke="#FFFDF9" strokeWidth="1.6" strokeLinecap="round" />
                  </g>
                  {/* Foreground lush meadow */}
                  <path d="M4 76Q60 60 110 72Q148 64 176 74V164H4Z" fill="url(#meadowP1)" />
                  {/* Winding perspective cobblestone path from bottom-left to bridge */}
                  <path
                    d="M20 164C26 130 52 106 80 86C94 76 92 67 86 62H96C104 68 108 79 94 94C76 113 68 134 72 164Z"
                    fill="url(#trailP1)"
                    stroke="#C4B5FD"
                    strokeWidth="1.6"
                  />
                  {/* Individual shaded cobblestones */}
                  <ellipse cx="44" cy="149" rx="12" ry="5.5" fill="#FFFDF9" stroke="#D8B4FE" strokeWidth="1.2" />
                  <ellipse cx="52" cy="133" rx="10.5" ry="5" fill="#FFF7ED" stroke="#D8B4FE" strokeWidth="1.1" />
                  <ellipse cx="64" cy="117" rx="9" ry="4.4" fill="#FFFDF9" stroke="#D8B4FE" strokeWidth="1.1" />
                  <ellipse cx="77" cy="102" rx="8" ry="3.8" fill="#FFF7ED" stroke="#D8B4FE" strokeWidth="1" />
                  <ellipse cx="89" cy="88" rx="6.6" ry="3.2" fill="#FFFDF9" stroke="#D8B4FE" strokeWidth="1" />
                  <ellipse cx="94" cy="75" rx="5.2" ry="2.5" fill="#FFF7ED" stroke="#D8B4FE" strokeWidth="0.9" />
                  {/* Flowering garden shrubs on edges */}
                  <circle cx="18" cy="72" r="16" fill="#86EFAC" stroke="#34D399" strokeWidth="1.3" />
                  <circle cx="32" cy="77" r="11" fill="#A7F3D0" stroke="#34D399" strokeWidth="1.1" />
                  <circle cx="162" cy="70" r="17" fill="#86EFAC" stroke="#34D399" strokeWidth="1.3" />
                  <circle cx="148" cy="76" r="11" fill="#A7F3D0" stroke="#34D399" strokeWidth="1.1" />
                  <circle cx="15" cy="68" r="2.8" fill="#F8C8D0" />
                  <circle cx="24" cy="75" r="2.4" fill="#FFFDF9" />
                  <circle cx="156" cy="66" r="2.8" fill="#F8C8D0" />
                  <circle cx="166" cy="74" r="2.3" fill="#FFFDF9" />
                  {/* Multi-petal daisies & meadow blossoms */}
                  <g transform="translate(22, 114)">
                    <circle cx="0" cy="-3.5" r="2.3" fill="#FFFDF9" />
                    <circle cx="3.3" cy="-1" r="2.3" fill="#FFFDF9" />
                    <circle cx="2" cy="3" r="2.3" fill="#FFFDF9" />
                    <circle cx="-2" cy="3" r="2.3" fill="#FFFDF9" />
                    <circle cx="-3.3" cy="-1" r="2.3" fill="#FFFDF9" />
                    <circle cx="0" cy="0" r="2" fill="#FDE68A" />
                  </g>
                  <g transform="translate(148, 128)">
                    <circle cx="0" cy="-3.2" r="2.2" fill="#F8C8D0" />
                    <circle cx="3" cy="-1" r="2.2" fill="#F8C8D0" />
                    <circle cx="2" cy="2.8" r="2.2" fill="#F8C8D0" />
                    <circle cx="-2" cy="2.8" r="2.2" fill="#F8C8D0" />
                    <circle cx="-3" cy="-1" r="2.2" fill="#F8C8D0" />
                    <circle cx="0" cy="0" r="1.8" fill="#FFFDF9" />
                  </g>
                  {/* Grass tufts */}
                  <path d="M110 144L107 137M112 144L113 136M114 144L118 138" stroke="#16A34A" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M36 94L34 89M38 94L39 88" stroke="#16A34A" strokeWidth="1.1" strokeLinecap="round" />
                  {/* 3-Leaf Meadow Clover */}
                  <g transform="translate(112, 108)">
                    <path d="M12 27C12 19 12 14 12 10" stroke="#15803D" strokeWidth="1.9" strokeLinecap="round" />
                    <circle cx="7.4" cy="11.5" r="4.6" fill="#6EE7B7" stroke="#166534" strokeWidth="1.3" />
                    <circle cx="16.6" cy="11.5" r="4.6" fill="#6EE7B7" stroke="#166534" strokeWidth="1.3" />
                    <circle cx="12" cy="5.4" r="4.6" fill="#6EE7B7" stroke="#166534" strokeWidth="1.3" />
                  </g>
                </g>
                {/* Inner soft pearl frame */}
                <rect x="4" y="4" width="172" height="160" rx="22" fill="none" stroke="#CFA8FF" strokeWidth="1.8" />
                <rect x="7" y="7" width="166" height="154" rx="19" fill="none" stroke="#FFFDF9" strokeWidth="1" strokeOpacity="0.8" />
              </svg>
            </button>

            {/* Path 2 (Wrong - Center): Graceful S-curve fairytale trail leading to distant bridge + identical 3-leaf clover */}
            <button
              type="button"
              onClick={() => handleChallenge1Pick(false)}
              className="group bg-white/95 hover:bg-white border-2 border-[#CFA8FF]/85 hover:border-[#4E2A84]/55 rounded-3xl p-1.5 sm:p-2.5 flex flex-col items-center shadow-lg transition-transform hover:-translate-y-1 active:scale-95 cursor-pointer"
            >
              <svg viewBox="0 0 180 168" className="w-full max-w-[190px] h-auto rounded-2xl" aria-hidden="true">
                <defs>
                  <linearGradient id="skyP2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8AD0EC" />
                    <stop offset="55%" stopColor="#E6DBFF" />
                    <stop offset="100%" stopColor="#FCE7F3" />
                  </linearGradient>
                  <linearGradient id="meadowP2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#CCFBF1" />
                    <stop offset="40%" stopColor="#99F6C8" />
                    <stop offset="100%" stopColor="#5EEAD4" />
                  </linearGradient>
                  <linearGradient id="trailP2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFF5E6" />
                    <stop offset="100%" stopColor="#F5DCC4" />
                  </linearGradient>
                  <clipPath id="clipP2">
                    <rect x="4" y="4" width="172" height="160" rx="22" />
                  </clipPath>
                </defs>
                <g clipPath="url(#clipP2)">
                  <rect x="4" y="4" width="172" height="160" fill="url(#skyP2)" />
                  <path d="M110 28C116 21 129 21 135 27C142 25 148 30 146 36H108C104 34 105 29 110 28Z" fill="#FFFDF9" fillOpacity="0.92" />
                  <path d="M22 25C28 19 40 19 45 25C51 24 56 28 53 33H20C16 31 17 26 22 25Z" fill="#FFFDF9" fillOpacity="0.86" />
                  <circle cx="82" cy="22" r="7" fill="#FEF3C7" fillOpacity="0.85" />
                  <path d="M150 18L151 21L154 22L151 23L150 26L149 23L146 22L149 21Z" fill="#FFFDF9" />
                  <path d="M4 66Q52 46 92 58Q136 44 176 58V80H4Z" fill="#DDD6FE" fillOpacity="0.72" />
                  <ellipse cx="36" cy="53" rx="19" ry="13" fill="#FBCFE8" fillOpacity="0.72" />
                  <ellipse cx="144" cy="54" rx="18" ry="13" fill="#C4B5FD" fillOpacity="0.72" />
                  <path d="M4 68Q50 56 92 63Q136 54 176 66V164H4Z" fill="#BEF2D0" />
                  {/* Distant arched bridge */}
                  <g transform="translate(75, 52)">
                    <path d="M2 15C8 6 24 6 30 15" fill="none" stroke="#B79CED" strokeWidth="3.5" strokeLinecap="round" />
                    <path d="M4 15C9 8 23 8 28 15" fill="none" stroke="#FFFDF9" strokeWidth="1.6" strokeLinecap="round" />
                  </g>
                  <path d="M4 75Q56 62 104 72Q144 62 176 74V164H4Z" fill="url(#meadowP2)" />
                  {/* Graceful S-Curve Cobblestone Path */}
                  <path
                    d="M62 164C64 134 58 112 78 94C96 78 92 68 85 62H96C106 69 112 81 96 98C80 115 102 135 110 164Z"
                    fill="url(#trailP2)"
                    stroke="#C4B5FD"
                    strokeWidth="1.6"
                  />
                  <ellipse cx="86" cy="149" rx="12" ry="5.5" fill="#FFFDF9" stroke="#D8B4FE" strokeWidth="1.2" />
                  <ellipse cx="79" cy="133" rx="10.5" ry="5" fill="#FFF7ED" stroke="#D8B4FE" strokeWidth="1.1" />
                  <ellipse cx="78" cy="117" rx="9" ry="4.4" fill="#FFFDF9" stroke="#D8B4FE" strokeWidth="1.1" />
                  <ellipse cx="86" cy="102" rx="8" ry="3.8" fill="#FFF7ED" stroke="#D8B4FE" strokeWidth="1" />
                  <ellipse cx="93" cy="88" rx="6.6" ry="3.2" fill="#FFFDF9" stroke="#D8B4FE" strokeWidth="1" />
                  <ellipse cx="94" cy="75" rx="5.2" ry="2.5" fill="#FFF7ED" stroke="#D8B4FE" strokeWidth="0.9" />
                  {/* Flowering Shrubs */}
                  <circle cx="19" cy="70" r="17" fill="#86EFAC" stroke="#34D399" strokeWidth="1.3" />
                  <circle cx="33" cy="76" r="11" fill="#A7F3D0" stroke="#34D399" strokeWidth="1.1" />
                  <circle cx="161" cy="71" r="16" fill="#86EFAC" stroke="#34D399" strokeWidth="1.3" />
                  <circle cx="147" cy="76" r="11" fill="#A7F3D0" stroke="#34D399" strokeWidth="1.1" />
                  <circle cx="20" cy="66" r="2.8" fill="#F8C8D0" />
                  <circle cx="30" cy="74" r="2.4" fill="#FFFDF9" />
                  <circle cx="155" cy="68" r="2.8" fill="#F8C8D0" />
                  <circle cx="165" cy="75" r="2.3" fill="#FFFDF9" />
                  {/* Daisies & Meadow Blossoms */}
                  <g transform="translate(144, 114)">
                    <circle cx="0" cy="-3.5" r="2.3" fill="#FFFDF9" />
                    <circle cx="3.3" cy="-1" r="2.3" fill="#FFFDF9" />
                    <circle cx="2" cy="3" r="2.3" fill="#FFFDF9" />
                    <circle cx="-2" cy="3" r="2.3" fill="#FFFDF9" />
                    <circle cx="-3.3" cy="-1" r="2.3" fill="#FFFDF9" />
                    <circle cx="0" cy="0" r="2" fill="#FDE68A" />
                  </g>
                  <g transform="translate(34, 140)">
                    <circle cx="0" cy="-3.2" r="2.2" fill="#F8C8D0" />
                    <circle cx="3" cy="-1" r="2.2" fill="#F8C8D0" />
                    <circle cx="2" cy="2.8" r="2.2" fill="#F8C8D0" />
                    <circle cx="-2" cy="2.8" r="2.2" fill="#F8C8D0" />
                    <circle cx="-3" cy="-1" r="2.2" fill="#F8C8D0" />
                    <circle cx="0" cy="0" r="1.8" fill="#FFFDF9" />
                  </g>
                  <path d="M126 144L123 137M128 144L129 136M130 144L134 138" stroke="#16A34A" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M52 94L50 89M54 94L55 88" stroke="#16A34A" strokeWidth="1.1" strokeLinecap="round" />
                  {/* Identical 3-Leaf Meadow Clover */}
                  <g transform="translate(26, 104)">
                    <path d="M12 27C12 19 12 14 12 10" stroke="#15803D" strokeWidth="1.9" strokeLinecap="round" />
                    <circle cx="7.4" cy="11.5" r="4.6" fill="#6EE7B7" stroke="#166534" strokeWidth="1.3" />
                    <circle cx="16.6" cy="11.5" r="4.6" fill="#6EE7B7" stroke="#166534" strokeWidth="1.3" />
                    <circle cx="12" cy="5.4" r="4.6" fill="#6EE7B7" stroke="#166534" strokeWidth="1.3" />
                  </g>
                </g>
                <rect x="4" y="4" width="172" height="160" rx="22" fill="none" stroke="#CFA8FF" strokeWidth="1.8" />
                <rect x="7" y="7" width="166" height="154" rx="19" fill="none" stroke="#FFFDF9" strokeWidth="1" strokeOpacity="0.8" />
              </svg>
            </button>

            {/* Path 3 (CORRECT - Right): Sweeping fairytale trail leading to distant bridge + subtle twin-leaf lilac bud sprout */}
            <button
              type="button"
              onClick={() => handleChallenge1Pick(true)}
              className="group bg-white/95 hover:bg-white border-2 border-[#CFA8FF]/85 hover:border-[#4E2A84]/55 rounded-3xl p-1.5 sm:p-2.5 flex flex-col items-center shadow-lg transition-transform hover:-translate-y-1 active:scale-95 cursor-pointer"
            >
              <svg viewBox="0 0 180 168" className="w-full max-w-[190px] h-auto rounded-2xl" aria-hidden="true">
                <defs>
                  <linearGradient id="skyP3" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8AD0EC" />
                    <stop offset="55%" stopColor="#E6DBFF" />
                    <stop offset="100%" stopColor="#FCE7F3" />
                  </linearGradient>
                  <linearGradient id="meadowP3" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#CCFBF1" />
                    <stop offset="40%" stopColor="#99F6C8" />
                    <stop offset="100%" stopColor="#5EEAD4" />
                  </linearGradient>
                  <linearGradient id="trailP3" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFF5E6" />
                    <stop offset="100%" stopColor="#F5DCC4" />
                  </linearGradient>
                  <clipPath id="clipP3">
                    <rect x="4" y="4" width="172" height="160" rx="22" />
                  </clipPath>
                </defs>
                <g clipPath="url(#clipP3)">
                  <rect x="4" y="4" width="172" height="160" fill="url(#skyP3)" />
                  <path d="M68 27C74 20 88 20 94 26C101 24 108 29 106 35H66C62 33 63 28 68 27Z" fill="#FFFDF9" fillOpacity="0.92" />
                  <path d="M132 24C137 19 147 19 152 24C157 24 161 28 158 32H130C127 30 128 25 132 24Z" fill="#FFFDF9" fillOpacity="0.86" />
                  <circle cx="32" cy="24" r="7" fill="#FEF3C7" fillOpacity="0.85" />
                  <path d="M122 16L123 19L126 20L123 21L122 24L121 21L118 20L121 19Z" fill="#FFFDF9" />
                  <path d="M4 66Q46 46 90 58Q138 45 176 58V80H4Z" fill="#DDD6FE" fillOpacity="0.72" />
                  <ellipse cx="30" cy="54" rx="18" ry="13" fill="#C4B5FD" fillOpacity="0.72" />
                  <ellipse cx="148" cy="53" rx="19" ry="13" fill="#FBCFE8" fillOpacity="0.74" />
                  <path d="M4 68Q48 56 90 63Q138 54 176 66V164H4Z" fill="#BEF2D0" />
                  {/* Distant arched bridge */}
                  <g transform="translate(75, 52)">
                    <path d="M2 15C8 6 24 6 30 15" fill="none" stroke="#B79CED" strokeWidth="3.5" strokeLinecap="round" />
                    <path d="M4 15C9 8 23 8 28 15" fill="none" stroke="#FFFDF9" strokeWidth="1.6" strokeLinecap="round" />
                  </g>
                  <path d="M4 74Q52 60 98 71Q144 62 176 75V164H4Z" fill="url(#meadowP3)" />
                  {/* Winding Path curving from bottom-right up to distant bridge */}
                  <path
                    d="M108 164C112 134 104 113 86 94C72 79 76 68 84 62H94C88 67 86 76 100 86C128 106 154 130 160 164Z"
                    fill="url(#trailP3)"
                    stroke="#C4B5FD"
                    strokeWidth="1.6"
                  />
                  <ellipse cx="136" cy="149" rx="12" ry="5.5" fill="#FFFDF9" stroke="#D8B4FE" strokeWidth="1.2" />
                  <ellipse cx="128" cy="133" rx="10.5" ry="5" fill="#FFF7ED" stroke="#D8B4FE" strokeWidth="1.1" />
                  <ellipse cx="116" cy="117" rx="9" ry="4.4" fill="#FFFDF9" stroke="#D8B4FE" strokeWidth="1.1" />
                  <ellipse cx="103" cy="102" rx="8" ry="3.8" fill="#FFF7ED" stroke="#D8B4FE" strokeWidth="1" />
                  <ellipse cx="91" cy="88" rx="6.6" ry="3.2" fill="#FFFDF9" stroke="#D8B4FE" strokeWidth="1" />
                  <ellipse cx="86" cy="75" rx="5.2" ry="2.5" fill="#FFF7ED" stroke="#D8B4FE" strokeWidth="0.9" />
                  {/* Flowering Shrubs */}
                  <circle cx="18" cy="71" r="16" fill="#86EFAC" stroke="#34D399" strokeWidth="1.3" />
                  <circle cx="32" cy="76" r="11" fill="#A7F3D0" stroke="#34D399" strokeWidth="1.1" />
                  <circle cx="162" cy="70" r="17" fill="#86EFAC" stroke="#34D399" strokeWidth="1.3" />
                  <circle cx="148" cy="76" r="11" fill="#A7F3D0" stroke="#34D399" strokeWidth="1.1" />
                  <circle cx="16" cy="67" r="2.8" fill="#F8C8D0" />
                  <circle cx="28" cy="74" r="2.3" fill="#FFFDF9" />
                  <circle cx="157" cy="66" r="2.8" fill="#F8C8D0" />
                  <circle cx="167" cy="74" r="2.4" fill="#FFFDF9" />
                  {/* Daisies & Meadow Blossoms */}
                  <g transform="translate(152, 114)">
                    <circle cx="0" cy="-3.5" r="2.3" fill="#FFFDF9" />
                    <circle cx="3.3" cy="-1" r="2.3" fill="#FFFDF9" />
                    <circle cx="2" cy="3" r="2.3" fill="#FFFDF9" />
                    <circle cx="-2" cy="3" r="2.3" fill="#FFFDF9" />
                    <circle cx="-3.3" cy="-1" r="2.3" fill="#FFFDF9" />
                    <circle cx="0" cy="0" r="2" fill="#FDE68A" />
                  </g>
                  <g transform="translate(36, 142)">
                    <circle cx="0" cy="-3.2" r="2.2" fill="#F8C8D0" />
                    <circle cx="3" cy="-1" r="2.2" fill="#F8C8D0" />
                    <circle cx="2" cy="2.8" r="2.2" fill="#F8C8D0" />
                    <circle cx="-2" cy="2.8" r="2.2" fill="#F8C8D0" />
                    <circle cx="-3" cy="-1" r="2.2" fill="#F8C8D0" />
                    <circle cx="0" cy="0" r="1.8" fill="#FFFDF9" />
                  </g>
                  <path d="M68 144L65 137M70 144L71 136M72 144L76 138" stroke="#16A34A" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M138 94L136 89M140 94L141 88" stroke="#16A34A" strokeWidth="1.1" strokeLinecap="round" />
                  {/* Subtle different plant: delicate twin-leaf lilac bud sprout */}
                  <g transform="translate(34, 105)">
                    <path d="M12 27C12 18 13 11 16 5" stroke="#15803D" strokeWidth="1.9" strokeLinecap="round" />
                    <ellipse cx="7" cy="17" rx="5.5" ry="2.8" transform="rotate(-30 7 17)" fill="#A7F3D0" stroke="#166534" strokeWidth="1.2" />
                    <ellipse cx="16.5" cy="14" rx="5.5" ry="2.8" transform="rotate(28 16.5 14)" fill="#A7F3D0" stroke="#166534" strokeWidth="1.2" />
                    <path d="M16 2C12.5 4.5 12.5 9 16 10.2C19.5 9 19.5 4.5 16 2Z" fill="#CFA8FF" stroke="#4E2A84" strokeWidth="1.2" />
                  </g>
                </g>
                <rect x="4" y="4" width="172" height="160" rx="22" fill="none" stroke="#CFA8FF" strokeWidth="1.8" />
                <rect x="7" y="7" width="166" height="154" rx="19" fill="none" stroke="#FFFDF9" strokeWidth="1" strokeOpacity="0.8" />
              </svg>
            </button>
          </div>
        )}

        {/* CHALLENGE 2: Rich Botanical Fairytale Flowers — Answer at LEFT (1st) */}
        {activeChallenge === 2 && (
          <div className="w-full grid grid-cols-3 gap-3 sm:gap-6 items-center">
            {/* Flower 1 (CORRECT - Left): Enchanted Four-Petal Lilac Moonbloom with Pearl Center */}
            <button
              type="button"
              onClick={() => handleChallenge2Pick(true)}
              className="bg-white/94 hover:bg-white border-2 border-[#CFA8FF] rounded-3xl p-3 sm:p-5 flex flex-col items-center shadow-lg transition-transform hover:-translate-y-1 active:scale-95 cursor-pointer"
            >
              <svg viewBox="0 0 110 110" className="w-20 h-20 sm:w-28 sm:h-28" aria-hidden="true">
                <defs>
                  <radialGradient id="moonPetal" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F5E8FF" />
                    <stop offset="70%" stopColor="#CFA8FF" />
                    <stop offset="100%" stopColor="#A78BFA" />
                  </radialGradient>
                </defs>
                {/* Graceful stem & veined leaves */}
                <path d="M55 100C55 82 54 68 55 54" stroke="#22C55E" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M55 84C42 84 32 76 34 68C44 68 52 74 55 84Z" fill="#86EFAC" stroke="#15803D" strokeWidth="1.6" />
                <path d="M55 78C68 78 78 70 76 62C66 62 58 68 55 78Z" fill="#86EFAC" stroke="#15803D" strokeWidth="1.6" />
                {/* Outer diagonal halo glow */}
                <circle cx="55" cy="40" r="24" fill="#CFA8FF" fillOpacity="0.16" />
                {/* Four sculpted lilac petals */}
                <path d="M55 8C64 20 64 32 55 39C46 32 46 20 55 8Z" fill="url(#moonPetal)" stroke="#4E2A84" strokeWidth="1.9" strokeLinejoin="round" />
                <path d="M55 72C64 60 64 48 55 41C46 48 46 60 55 72Z" fill="url(#moonPetal)" stroke="#4E2A84" strokeWidth="1.9" strokeLinejoin="round" />
                <path d="M23 40C35 31 47 31 54 40C47 49 35 49 23 40Z" fill="url(#moonPetal)" stroke="#4E2A84" strokeWidth="1.9" strokeLinejoin="round" />
                <path d="M87 40C75 31 63 31 56 40C63 49 75 49 87 40Z" fill="url(#moonPetal)" stroke="#4E2A84" strokeWidth="1.9" strokeLinejoin="round" />
                {/* Delicate petal veins */}
                <path d="M55 17V33M55 47V63M32 40H48M62 40H78" stroke="#FFFDF9" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.8" />
                {/* Luminous Pearl Center */}
                <circle cx="55" cy="40" r="8.5" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.8" />
                <circle cx="53" cy="38" r="2.6" fill="#FDE68A" />
              </svg>
            </button>

            {/* Flower 2 (Wrong - Center): Cascading Sky-Blue Fairy Bellflowers */}
            <button
              type="button"
              onClick={() => handleChallenge2Pick(false)}
              className="bg-white/94 hover:bg-white border-2 border-[#95D2EC] rounded-3xl p-3 sm:p-5 flex flex-col items-center shadow-lg transition-transform hover:-translate-y-1 active:scale-95 cursor-pointer"
            >
              <svg viewBox="0 0 110 110" className="w-20 h-20 sm:w-28 sm:h-28" aria-hidden="true">
                <defs>
                  <linearGradient id="bellBlue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E0F2FE" />
                    <stop offset="100%" stopColor="#7DD3FC" />
                  </linearGradient>
                </defs>
                {/* Arching fairytale stem */}
                <path d="M36 98C36 62 42 26 68 22C78 21 84 28 84 36" stroke="#22C55E" strokeWidth="3.2" strokeLinecap="round" fill="none" />
                <path d="M37 82C22 76 18 64 26 56C34 62 37 70 37 82Z" fill="#86EFAC" stroke="#15803D" strokeWidth="1.6" />
                <path d="M38 72C52 72 60 66 60 58C50 58 42 63 38 72Z" fill="#86EFAC" stroke="#15803D" strokeWidth="1.6" />
                {/* Upper Hanging Bell */}
                <g transform="translate(84, 34)">
                  <path d="M0 0C-10 4 -12 16 -14 23C-6 21 0 25 0 25C0 25 6 21 14 23C12 16 10 4 0 0Z" fill="url(#bellBlue)" stroke="#4E2A84" strokeWidth="1.8" strokeLinejoin="round" />
                  <circle cx="0" cy="25" r="2.6" fill="#FDE68A" stroke="#4E2A84" strokeWidth="1" />
                </g>
                {/* Second Smaller Bell */}
                <g transform="translate(56, 30)">
                  <path d="M0 0C-8 3 -10 13 -11 18C-5 17 0 20 0 20C0 20 5 17 11 18C10 13 8 3 0 0Z" fill="url(#bellBlue)" stroke="#4E2A84" strokeWidth="1.8" strokeLinejoin="round" />
                  <circle cx="0" cy="20" r="2.2" fill="#FDE68A" stroke="#4E2A84" strokeWidth="1" />
                </g>
              </svg>
            </button>

            {/* Flower 3 (Wrong - Right): Velvet Multi-Layered Pastel Garden Rose */}
            <button
              type="button"
              onClick={() => handleChallenge2Pick(false)}
              className="bg-white/94 hover:bg-white border-2 border-[#F8C8D0] rounded-3xl p-3 sm:p-5 flex flex-col items-center shadow-lg transition-transform hover:-translate-y-1 active:scale-95 cursor-pointer"
            >
              <svg viewBox="0 0 110 110" className="w-20 h-20 sm:w-28 sm:h-28" aria-hidden="true">
                <defs>
                  <radialGradient id="roseGrad" cx="45%" cy="40%" r="55%">
                    <stop offset="0%" stopColor="#FFE4EC" />
                    <stop offset="65%" stopColor="#F8C8D0" />
                    <stop offset="100%" stopColor="#F48FB1" />
                  </radialGradient>
                </defs>
                <path d="M55 100V56" stroke="#22C55E" strokeWidth="3.2" strokeLinecap="round" />
                {/* Serrated Rose Leaves */}
                <path d="M55 82C42 78 32 70 34 62C44 62 52 70 55 82Z" fill="#86EFAC" stroke="#15803D" strokeWidth="1.6" />
                <path d="M55 76C68 72 78 64 76 56C66 56 58 64 55 76Z" fill="#86EFAC" stroke="#15803D" strokeWidth="1.6" />
                {/* Outer Layered Petals */}
                <circle cx="42" cy="40" r="14" fill="url(#roseGrad)" stroke="#4E2A84" strokeWidth="1.7" />
                <circle cx="68" cy="40" r="14" fill="url(#roseGrad)" stroke="#4E2A84" strokeWidth="1.7" />
                <circle cx="55" cy="28" r="14" fill="url(#roseGrad)" stroke="#4E2A84" strokeWidth="1.7" />
                <circle cx="55" cy="48" r="14" fill="url(#roseGrad)" stroke="#4E2A84" strokeWidth="1.7" />
                {/* Inner Swirl */}
                <circle cx="55" cy="39" r="12" fill="#FADCE3" stroke="#4E2A84" strokeWidth="1.7" />
                <path
                  d="M55 32C60 32 63 36 61 41C59 45 52 46 49 42C46 38 50 32 55 32Z"
                  fill="#F48FB1"
                  stroke="#4E2A84"
                  strokeWidth="1.6"
                />
                <path d="M55 36C57 36 58 39 56 40C54 41 53 38 55 36Z" fill="#FFFDF9" />
              </svg>
            </button>
          </div>
        )}

        {/* CHALLENGE 3: Match Lock Symbol to Secret Key Emblem — Answer at CENTER (2nd) */}
        {activeChallenge === 3 && (
          <div className="w-full flex flex-col items-center gap-3">
            <div className="bg-white/92 backdrop-blur-md border-2 border-[#CFA8FF] rounded-2xl px-4 py-1.5 flex items-center gap-3 shadow-md">
              <SecretKeySVG className="w-10 h-10" />
              <span className="text-xs sm:text-sm font-semibold text-[#4E2A84]">
                {t.stage5.keySymbolLabel}
              </span>
            </div>

            <div className="w-full grid grid-cols-3 gap-3 sm:gap-6">
              {/* Lock 1 (Wrong - Left): Ornate Rose-Pearl Fairytale Padlock */}
              <button
                type="button"
                onClick={() => handleChallenge3Pick(false)}
                className="bg-white/94 hover:bg-white border-2 border-[#F8C8D0] rounded-3xl p-3 sm:p-4 flex flex-col items-center shadow-lg transition-transform hover:-translate-y-1 active:scale-95 cursor-pointer"
              >
                <svg viewBox="0 0 96 104" className="w-18 h-20 sm:w-22 sm:h-24" aria-hidden="true">
                  <defs>
                    <linearGradient id="lockPink" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FDE2E8" />
                      <stop offset="55%" stopColor="#F8C8D0" />
                      <stop offset="100%" stopColor="#EEA3B4" />
                    </linearGradient>
                  </defs>
                  {/* Gold-Lilac Shackle with Collar */}
                  <path d="M30 42V26C30 13 66 13 66 26V42" stroke="#4E2A84" strokeWidth="7" strokeLinecap="round" fill="none" />
                  <path d="M30 42V26C30 13 66 13 66 26V42" stroke="#E9D5FF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  <rect x="24" y="38" width="12" height="6" rx="3" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.5" />
                  <rect x="60" y="38" width="12" height="6" rx="3" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.5" />
                  {/* Sculpted Shield Lock Body */}
                  <path
                    d="M18 44C18 40 21 38 26 38H70C75 38 78 40 78 44V74C78 88 64 96 48 98C32 96 18 88 18 74Z"
                    fill="url(#lockPink)"
                    stroke="#4E2A84"
                    strokeWidth="2.4"
                  />
                  <path
                    d="M23 47C23 44 25 43 28 43H68C71 43 73 44 73 47V73C73 84 61 91 48 93C35 91 23 84 23 73Z"
                    fill="none"
                    stroke="#FFFDF9"
                    strokeWidth="1.4"
                    strokeOpacity="0.85"
                  />
                  {/* Pearl Medallion + Scaled-Down Heart Emblem */}
                  <circle cx="48" cy="66" r="15" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.8" />
                  <g transform="translate(48, 66.5) scale(0.72) translate(-48, -65)">
                    <path
                      d="M48 75C48 75 37 68 37 60.5C37 57 39.8 54.8 42.8 54.8C45.2 54.8 47 56.2 48 57.8C49 56.2 50.8 54.8 53.2 54.8C56.2 54.8 59 57 59 60.5C59 68 48 75 48 75Z"
                      fill="#F48FB1"
                      stroke="#4E2A84"
                      strokeWidth="2"
                    />
                  </g>
                </svg>
              </button>

              {/* Lock 2 (CORRECT - Center): Ornate Royal-Lilac Padlock with Crescent-Star Emblem */}
              <button
                type="button"
                onClick={() => handleChallenge3Pick(true)}
                className="bg-white/94 hover:bg-white border-2 border-[#CFA8FF] rounded-3xl p-3 sm:p-4 flex flex-col items-center shadow-lg transition-transform hover:-translate-y-1 active:scale-95 cursor-pointer"
              >
                <svg viewBox="0 0 96 104" className="w-18 h-20 sm:w-22 sm:h-24" aria-hidden="true">
                  <defs>
                    <linearGradient id="lockLilac" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#EFE4FF" />
                      <stop offset="55%" stopColor="#CFA8FF" />
                      <stop offset="100%" stopColor="#B381F7" />
                    </linearGradient>
                  </defs>
                  <path d="M30 42V26C30 13 66 13 66 26V42" stroke="#4E2A84" strokeWidth="7" strokeLinecap="round" fill="none" />
                  <path d="M30 42V26C30 13 66 13 66 26V42" stroke="#FDE68A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
                  <rect x="24" y="38" width="12" height="6" rx="3" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.5" />
                  <rect x="60" y="38" width="12" height="6" rx="3" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.5" />
                  <path
                    d="M18 44C18 40 21 38 26 38H70C75 38 78 40 78 44V74C78 88 64 96 48 98C32 96 18 88 18 74Z"
                    fill="url(#lockLilac)"
                    stroke="#4E2A84"
                    strokeWidth="2.4"
                  />
                  <path
                    d="M23 47C23 44 25 43 28 43H68C71 43 73 44 73 47V73C73 84 61 91 48 93C35 91 23 84 23 73Z"
                    fill="none"
                    stroke="#FFFDF9"
                    strokeWidth="1.4"
                    strokeOpacity="0.85"
                  />
                  <circle cx="48" cy="66" r="15" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.8" />
                  <path
                    d="M49.5 57.5C44.5 58 41.8 62.6 43.2 67.2C44.5 71 48.8 73 52.5 71.5C49.3 71.5 47 69.2 46.8 66C46.6 62.8 47.7 59.7 49.5 57.5Z"
                    fill="#4E2A84"
                  />
                  <path
                    d="M52.8 60.8L53.9 63.3L56.6 63.7L54.6 65.6L55.1 68.2L52.8 66.9L50.5 68.2L51 65.6L49 63.7L51.7 63.3Z"
                    fill="#FDE68A"
                    stroke="#4E2A84"
                    strokeWidth="1"
                  />
                </svg>
              </button>

              {/* Lock 3 (Wrong - Right): Ornate Sky-Blue Fairytale Padlock with Diamond Emblem */}
              <button
                type="button"
                onClick={() => handleChallenge3Pick(false)}
                className="bg-white/94 hover:bg-white border-2 border-[#95D2EC] rounded-3xl p-3 sm:p-4 flex flex-col items-center shadow-lg transition-transform hover:-translate-y-1 active:scale-95 cursor-pointer"
              >
                <svg viewBox="0 0 96 104" className="w-18 h-20 sm:w-22 sm:h-24" aria-hidden="true">
                  <defs>
                    <linearGradient id="lockSky" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#E0F4FC" />
                      <stop offset="55%" stopColor="#95D2EC" />
                      <stop offset="100%" stopColor="#6BB8DC" />
                    </linearGradient>
                  </defs>
                  <path d="M30 42V26C30 13 66 13 66 26V42" stroke="#4E2A84" strokeWidth="7" strokeLinecap="round" fill="none" />
                  <path d="M30 42V26C30 13 66 13 66 26V42" stroke="#E9D5FF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  <rect x="24" y="38" width="12" height="6" rx="3" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.5" />
                  <rect x="60" y="38" width="12" height="6" rx="3" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.5" />
                  <path
                    d="M18 44C18 40 21 38 26 38H70C75 38 78 40 78 44V74C78 88 64 96 48 98C32 96 18 88 18 74Z"
                    fill="url(#lockSky)"
                    stroke="#4E2A84"
                    strokeWidth="2.4"
                  />
                  <path
                    d="M23 47C23 44 25 43 28 43H68C71 43 73 44 73 47V73C73 84 61 91 48 93C35 91 23 84 23 73Z"
                    fill="none"
                    stroke="#FFFDF9"
                    strokeWidth="1.4"
                    strokeOpacity="0.85"
                  />
                  <circle cx="48" cy="66" r="15" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.8" />
                  <path d="M48 54L58 66L48 78L38 66Z" fill="#95D2EC" stroke="#4E2A84" strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M48 59L53 66L48 73L43 66Z" fill="#FFFDF9" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* ALL 3 CHALLENGES COMPLETED — Gate Message Above, Uniform Next Level Banner Below */}
        {allDone && (
          <div className="bg-white/92 backdrop-blur-md border-2 border-[#CFA8FF] rounded-3xl px-6 py-3.5 text-center shadow-lg">
            <div className="flex items-center justify-center gap-2 mb-1">
              <SparkleSVG className="w-5 h-5 animate-twinkle" fill="#FDE68A" />
              <RibbonBowSVG color="#F8C8D0" className="w-7 h-4.5" />
              <StarSVG className="w-4 h-4 animate-twinkle" fill="#95D2EC" />
            </div>
            <p className="font-storybook text-lg sm:text-xl font-bold text-[#4E2A84]">
              {t.stage5.challenge3Done}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Area: Challenge Status Pills OR Uniform Next Level Banner */}
      <div className="relative z-10 min-h-[46px] flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-semibold text-[#4E2A84]">
        {allDone ? (
          <LevelCompletedBanner
            language={language}
            onContinue={onNextLevel}
          />
        ) : (
          <>
            <div className={`px-3 py-1 rounded-full bg-white/88 border ${c1Done ? 'border-[#4E2A84]' : 'border-white opacity-75'}`}>
              {t.stage5.challenge1Title}
            </div>
            <div className={`px-3 py-1 rounded-full bg-white/88 border ${c2Done ? 'border-[#4E2A84]' : 'border-white opacity-75'}`}>
              {t.stage5.challenge2Title}
            </div>
            <div className={`px-3 py-1 rounded-full bg-white/88 border ${c3Done ? 'border-[#4E2A84]' : 'border-white opacity-75'}`}>
              {t.stage5.challenge3Title}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
