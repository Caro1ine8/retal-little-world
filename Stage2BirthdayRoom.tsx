import React, { useState } from 'react';
import { SCENE_IMAGES } from '../../assets/scenes';
import { TRANSLATIONS } from '../../data/translations';
import { Language, toArabicDigits } from '../../types/game';
import { soundFx } from '../../utils/soundFx';
import { LevelCompletedBanner } from '../Modals';
import { HeartSVG, RibbonBowSVG, SparkleSVG, StarSVG } from '../StorybookMotifs';

interface Stage2BirthdayRoomProps {
  language: Language;
  extinguishedCandles: number[];
  onExtinguishCandle: (candleId: number) => void;
  onNextLevel: () => void;
}

const TOTAL_CANDLES = 5;
const CANDLE_POSITIONS = [138, 154, 170, 186, 202];
const CANDLE_COLORS = ['#F8C8D0', '#95D2EC', '#CFA8FF', '#F8C8D0', '#95D2EC'];

interface BurstEffect {
  id: number;
  x: number;
}

export function Stage2BirthdayRoom({
  language,
  extinguishedCandles,
  onExtinguishCandle,
  onNextLevel,
}: Stage2BirthdayRoomProps) {
  const t = TRANSLATIONS[language];
  const [bursts, setBursts] = useState<BurstEffect[]>([]);

  const remaining = TOTAL_CANDLES - extinguishedCandles.length;
  const allOut = remaining === 0;

  const triggerBurst = (x: number) => {
    const id = Date.now() + Math.random();
    setBursts((prev) => [...prev, { id, x }]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 950);
  };

  const handleCandleTap = (candleIdx: number) => {
    if (extinguishedCandles.includes(candleIdx)) return;
    soundFx.playCandleOut();
    triggerBurst(CANDLE_POSITIONS[candleIdx]);
    onExtinguishCandle(candleIdx);
  };

  const remainingDisplay = language === 'ar' ? toArabicDigits(remaining) : String(remaining);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between p-3 sm:p-5 overflow-hidden">
      {/* Generated Celebration Hall Backdrop */}
      <div className="absolute inset-0">
        <img
          src={SCENE_IMAGES.birthdayRoom}
          alt="Pastel birthday celebration hall"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#4E2A84]/15 via-transparent to-[#FFF9FC]/45" />
      </div>

      {/* Prompt Header */}
      <div className="relative z-10 mt-1 flex flex-col items-center text-center">
        <div className="bg-white/92 backdrop-blur-md border border-[#F8C8D0] rounded-full px-5 py-1.5 shadow-sm flex items-center gap-2">
          <RibbonBowSVG color="#F8C8D0" className="w-5 h-3.5" />
          <span className="font-storybook text-base sm:text-xl font-bold text-[#4E2A84]">
            {t.stage2.tapCake}
          </span>
          <StarSVG className="w-4 h-4" fill="#FDE68A" />
        </div>
        {!allOut && (
          <p className="mt-1 text-xs font-semibold text-[#4E2A84] bg-white/82 rounded-full px-3 py-0.5 shadow-xs tabular-nums">
            {t.stage2.candlesRemaining(remaining).replace(String(remaining), remainingDisplay)}
          </p>
        )}
      </div>

      {/* Luxurious Multi-Tier Pastel Patisserie Cake (Candles only interactive, static flames) */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto w-full max-w-md">
        <div
          className="absolute -bottom-4 w-72 sm:w-88 h-10 rounded-full blur-md pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,255,255,0.88) 0%, rgba(207,168,255,0.35) 60%, transparent 100%)',
          }}
        />

        <div className="relative w-full max-w-[335px] sm:max-w-[385px] select-none">
          <svg
            viewBox="0 0 340 320"
            className="w-full h-auto drop-shadow-xl overflow-visible"
            role="img"
            aria-label={t.stage2.title}
          >
            <defs>
              <linearGradient id="tierPinkGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F5B5C3" />
                <stop offset="35%" stopColor="#FAD6DF" />
                <stop offset="100%" stopColor="#F3ABC0" />
              </linearGradient>
              <linearGradient id="tierLilacGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#C194F8" />
                <stop offset="35%" stopColor="#E1CBFF" />
                <stop offset="100%" stopColor="#BA8CF4" />
              </linearGradient>
              <linearGradient id="tierBlueGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#85C7E4" />
                <stop offset="35%" stopColor="#BDE4F5" />
                <stop offset="100%" stopColor="#7DC2E0" />
              </linearGradient>
              <linearGradient id="standGold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#E9D5FF" />
                <stop offset="50%" stopColor="#FFFDF9" />
                <stop offset="100%" stopColor="#F8C8D0" />
              </linearGradient>
            </defs>

            {/* Delicate Scalloped Porcelain & Champagne-Gold Cake Platter (Cake untouched) */}
            <g>
              {/* Soft ground shadow beneath stand */}
              <ellipse cx="170" cy="307" rx="58" ry="6" fill="#4E2A84" fillOpacity="0.1" />
              {/* Fluted Ivory Pedestal Base */}
              <path
                d="M153 284C153 292 142 299 130 303C130 306 148 308 170 308C192 308 210 306 210 303C198 299 187 292 187 284Z"
                fill="#FFFDF9"
                stroke="#4E2A84"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <path
                d="M142 301C158 304 182 304 198 301"
                fill="none"
                stroke="#FDE68A"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Wide Scalloped Porcelain Platter Rim */}
              <ellipse cx="170" cy="280" rx="134" ry="15" fill="#FDE68A" fillOpacity="0.6" stroke="#4E2A84" strokeWidth="2.1" />
              <ellipse cx="170" cy="277" rx="130" ry="13" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.8" />
              <ellipse cx="170" cy="275" rx="118" ry="9" fill="#FFF5FA" stroke="#CFA8FF" strokeWidth="1.2" />
              {/* Tiny scalloped gold-pearl beads along platter edge */}
              {[56, 74, 92, 110, 128, 146, 164, 182, 200, 218, 236, 254, 272, 286].map((sx) => {
                const norm = (sx - 170) / 130;
                const sy = 285 + Math.sqrt(Math.max(0, 1 - norm * norm)) * 7;
                return (
                  <circle key={sx} cx={sx} cy={sy} r="2.6" fill="#FFFDF9" stroke="#CFA8FF" strokeWidth="1" />
                );
              })}
            </g>

            <g>
              {/* BOTTOM TIER */}
              <path
                d="M56 204C56 196 63 192 72 192H268C277 192 284 196 284 204V262C284 272 276 278 264 278H76C64 278 56 272 56 262Z"
                fill="url(#tierPinkGrad)"
                stroke="#4E2A84"
                strokeWidth="2.4"
              />
              {/* Soft Cream Lace Frosting Drip */}
              <path
                d="M56 205C68 220 80 220 92 206C104 220 116 220 128 206C140 220 152 220 164 206C176 220 188 220 200 206C212 220 224 220 236 206C248 220 260 220 272 206C278 212 282 210 284 205V196C284 192 278 190 270 190H70C62 190 56 192 56 196Z"
                fill="#FFFDF9"
                stroke="#4E2A84"
                strokeWidth="1.9"
              />
              {/* Satin Waist Ribbon + Hanging Pearl Garland */}
              <rect x="57" y="255" width="226" height="9" fill="#CFA8FF" fillOpacity="0.65" />
              <path
                d="M66 228Q92 246 118 228Q144 246 170 228Q196 246 222 228Q248 246 274 228"
                fill="none"
                stroke="#FFFDF9"
                strokeWidth="2.2"
                strokeDasharray="1.5 4.5"
                strokeLinecap="round"
              />
              {/* Piped Pearl Shell Border on Bottom Base */}
              {[68, 84, 100, 116, 132, 148, 164, 180, 196, 212, 228, 244, 260, 272].map((px) => (
                <circle key={px} cx={px} cy="272" r="3.8" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.1" />
              ))}
              {/* Twin Roses with Mint Leaves on Bottom Tier */}
              {[92, 248].map((rx) => (
                <g key={rx} transform={`translate(${rx}, 242)`}>
                  <ellipse cx="-8" cy="2" rx="6" ry="3" transform="rotate(-25 -8 2)" fill="#86EFAC" stroke="#4E2A84" strokeWidth="1.1" />
                  <ellipse cx="8" cy="2" rx="6" ry="3" transform="rotate(25 8 2)" fill="#86EFAC" stroke="#4E2A84" strokeWidth="1.1" />
                  <circle cx="0" cy="0" r="8" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.5" />
                  <circle cx="0" cy="0" r="4.5" fill="#F8C8D0" />
                  <path d="M-2 -1C0 -3 3 -1 1 2C-1 3 -3 1 -2 -1Z" fill="#EC4899" fillOpacity="0.55" />
                </g>
              ))}

              {/* MIDDLE TIER */}
              <path
                d="M84 144C84 137 90 133 98 133H242C250 133 256 137 256 144V194H84Z"
                fill="url(#tierLilacGrad)"
                stroke="#4E2A84"
                strokeWidth="2.4"
              />
              <path
                d="M84 146C96 160 108 160 120 147C132 160 144 160 156 147C168 160 180 160 192 147C204 160 216 160 228 147C240 160 250 156 256 146V136C256 132 250 130 242 130H98C90 130 84 132 84 136Z"
                fill="#FFFDF9"
                stroke="#4E2A84"
                strokeWidth="1.9"
              />
              {/* Tiny golden star sprinkles & center pink satin bow */}
              <circle cx="110" cy="175" r="2.2" fill="#FDE68A" />
              <circle cx="230" cy="175" r="2.2" fill="#FDE68A" />
              <circle cx="126" cy="166" r="1.8" fill="#FFFDF9" />
              <circle cx="214" cy="166" r="1.8" fill="#FFFDF9" />
              <g transform="translate(141, 159) scale(0.8)">
                <path d="M32 23C26 30 19 37 11 43L17 40L19 45C25 38 30 31 35 24Z" fill="#F8C8D0" stroke="#4E2A84" strokeWidth="1.9" strokeLinejoin="round" />
                <path d="M40 23C46 30 53 37 61 43L55 40L53 45C47 38 42 31 37 24Z" fill="#F8C8D0" stroke="#4E2A84" strokeWidth="1.9" strokeLinejoin="round" />
                <path d="M32 20C24 8 10 4 6 12C3 18 7 28 18 27C24 26.5 29 24 32 22Z" fill="#F8C8D0" stroke="#4E2A84" strokeWidth="2" strokeLinejoin="round" />
                <path d="M40 20C48 8 62 4 66 12C69 18 65 28 54 27C48 26.5 43 24 40 22Z" fill="#F8C8D0" stroke="#4E2A84" strokeWidth="2" strokeLinejoin="round" />
                <path d="M12 13C16 11 22 14 27 19" stroke="#FFFDF9" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.85" />
                <path d="M60 13C56 11 50 14 45 19" stroke="#FFFDF9" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.85" />
                <rect x="30" y="15" width="12" height="11" rx="5" fill="#F8C8D0" stroke="#4E2A84" strokeWidth="2" />
                <circle cx="36" cy="20.5" r="2.7" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.2" />
              </g>
              {[94, 108, 122, 136, 150, 164, 178, 192, 206, 220, 234, 246].map((px) => (
                <circle key={px} cx={px} cy="192" r="3.2" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1" />
              ))}

              {/* TOP TIER */}
              <path
                d="M114 90C114 84 120 80 128 80H212C220 80 226 84 226 90V133H114Z"
                fill="url(#tierBlueGrad)"
                stroke="#4E2A84"
                strokeWidth="2.4"
              />
              <path
                d="M114 93C124 104 134 104 144 93C154 104 164 104 174 93C184 104 194 104 204 93C214 104 222 100 226 93V84C226 80 220 78 212 78H128C120 78 114 80 114 84Z"
                fill="#FFFDF9"
                stroke="#4E2A84"
                strokeWidth="1.8"
              />
              {[124, 138, 152, 166, 180, 194, 208, 218].map((px) => (
                <circle key={px} cx={px} cy="131" r="2.8" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1" />
              ))}
              {/* Delicate Rosebud Trio on Top Tier */}
              <g transform="translate(170, 114)">
                <ellipse cx="-10" cy="2" rx="5" ry="2.4" transform="rotate(-20 -10 2)" fill="#86EFAC" stroke="#4E2A84" strokeWidth="1" />
                <ellipse cx="10" cy="2" rx="5" ry="2.4" transform="rotate(20 10 2)" fill="#86EFAC" stroke="#4E2A84" strokeWidth="1" />
                <circle cx="0" cy="0" r="6.5" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.3" />
                <circle cx="0" cy="0" r="3.5" fill="#F8C8D0" />
              </g>
            </g>

            {/* 5 Slender Dainty Candles with Completely Static Flames */}
            {CANDLE_POSITIONS.map((cx, idx) => {
              const isOut = extinguishedCandles.includes(idx);
              return (
                <g
                  key={cx}
                  onClick={() => handleCandleTap(idx)}
                  className={isOut ? 'cursor-default' : 'cursor-pointer'}
                >
                  <rect x={cx - 8} y="40" width="16" height="42" fill="transparent" />
                  <rect
                    x={cx - 3.2}
                    y="57"
                    width="6.4"
                    height="22"
                    rx="3"
                    fill={CANDLE_COLORS[idx]}
                    stroke="#4E2A84"
                    strokeWidth="1.6"
                  />
                  <path d={`M${cx - 2} 65L${cx + 2} 62`} stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
                  <path d={`M${cx - 2} 72L${cx + 2} 69`} stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" />
                  <line x1={cx} y1="57" x2={cx} y2="53" stroke="#4E2A84" strokeWidth="1.4" strokeLinecap="round" />

                  {!isOut ? (
                    /* Static golden flame — no flicker/movement */
                    <g>
                      <circle cx={cx} cy="46.5" r="7" fill="#FDE68A" fillOpacity="0.45" />
                      <path
                        d={`M${cx} 38.5C${cx + 4} 43.2 ${cx + 3.4} 50.5 ${cx} 52.5C${cx - 3.4} 50.5 ${cx - 4} 43.2 ${cx} 38.5Z`}
                        fill="#FBBF24"
                        stroke="#F59E0B"
                        strokeWidth="1"
                      />
                      <path
                        d={`M${cx} 43.5C${cx + 1.6} 46 ${cx + 1.4} 49.5 ${cx} 51.5C${cx - 1.4} 49.5 ${cx - 1.6} 46 ${cx} 43.5Z`}
                        fill="#FFFBEB"
                      />
                    </g>
                  ) : (
                    <path
                      d={`M${cx} 52C${cx - 3} 47 ${cx + 3} 42 ${cx} 37`}
                      stroke="#4E2A84"
                      strokeOpacity="0.35"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      className="animate-smoke-rise"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {bursts.map((burst) => (
            <div
              key={burst.id}
              className="absolute top-6 pointer-events-none animate-sparkle-burst"
              style={{ left: `${(burst.x / 340) * 100}%` }}
            >
              <div className="flex items-center gap-1 -translate-x-1/2">
                <StarSVG className="w-4 h-4" fill="#FDE68A" />
                <HeartSVG className="w-3.5 h-3.5" fill="#F8C8D0" />
                <SparkleSVG className="w-4 h-4" fill="#95D2EC" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Uniform Compact Completion Banner */}
      <div className="relative z-10 min-h-[46px] flex items-center justify-center mb-1">
        {allOut && (
          <LevelCompletedBanner
            language={language}
            actionLabel={t.stage2.nextLevel}
            onContinue={onNextLevel}
          />
        )}
      </div>
    </div>
  );
}
