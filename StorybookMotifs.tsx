import React, { useEffect, useState } from 'react';
import { CHARACTER_ASSETS } from '../config/birthdayContent';

export function RibbonBowSVG({
  color = '#F8C8D0',
  stroke = '#4E2A84',
  className = 'w-7 h-5',
}: {
  color?: string;
  stroke?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 72 48" fill="none" className={className} aria-hidden="true">
      {/* Flowing Swallowtail Left & Right Ribbon Tails */}
      <path
        d="M32 23C26 30 19 37 11 43L17 40L19 45C25 38 30 31 35 24Z"
        fill={color}
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M40 23C46 30 53 37 61 43L55 40L53 45C47 38 42 31 37 24Z"
        fill={color}
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />

      {/* Plump Coquette Silk Loops */}
      <path
        d="M32 20C24 8 10 4 6 12C3 18 7 28 18 27C24 26.5 29 24 32 22Z"
        fill={color}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M40 20C48 8 62 4 66 12C69 18 65 28 54 27C48 26.5 43 24 40 22Z"
        fill={color}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Soft Inner Satin Crease Highlights */}
      <path
        d="M12 13C16 11 22 14 27 19"
        stroke="#FFFDF9"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
      <path
        d="M60 13C56 11 50 14 45 19"
        stroke="#FFFDF9"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.8"
      />
      <path
        d="M15 22C20 22 25 21 29 20"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      <path
        d="M57 22C52 22 47 21 43 20"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />

      {/* Sculpted Satin Center Knot with Pearl Sheen */}
      <rect
        x="30"
        y="15"
        width="12"
        height="11"
        rx="5"
        fill={color}
        stroke={stroke}
        strokeWidth="2"
      />
      <circle cx="36" cy="20.5" r="2.8" fill="#FFFDF9" stroke={stroke} strokeWidth="1.2" />
    </svg>
  );
}

export function BagIconSVG({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 13V10C12 6.686 14.686 4 18 4C21.314 4 24 6.686 24 10V13"
        stroke="#4E2A84"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect
        x="6"
        y="12"
        width="24"
        height="19"
        rx="6"
        fill="#F8C8D0"
        stroke="#4E2A84"
        strokeWidth="2.2"
      />
      <path
        d="M6 17C10.5 21 25.5 21 30 17"
        stroke="#4E2A84"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="#CFA8FF"
        fillOpacity="0.45"
      />
      <circle cx="18" cy="20" r="2.3" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.6" />
    </svg>
  );
}

export function StarSVG({
  className = 'w-6 h-6',
  fill = '#FDE68A',
  stroke = '#4E2A84',
}: {
  className?: string;
  fill?: string;
  stroke?: string;
}) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 3L22.2 12.1L32 13.4L24.8 20.2L26.6 30L18 25.2L9.4 30L11.2 20.2L4 13.4L13.8 12.1L18 3Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeartSVG({
  className = 'w-5 h-5',
  fill = '#F8C8D0',
  stroke = '#4E2A84',
}: {
  className?: string;
  fill?: string;
  stroke?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 27.2C16 27.2 5 20.4 5 11.8C5 8.1 7.9 5.3 11.4 5.3C13.6 5.3 15.2 6.5 16 8.1C16.8 6.5 18.4 5.3 20.6 5.3C24.1 5.3 27 8.1 27 11.8C27 20.4 16 27.2 16 27.2Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleSVG({
  className = 'w-5 h-5',
  fill = '#FFFFFF',
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 2C14.8 9.2 18.8 13.2 26 14C18.8 14.8 14.8 18.8 14 26C13.2 18.8 9.2 14.8 2 14C9.2 13.2 13.2 9.2 14 2Z"
        fill={fill}
        stroke="#CFA8FF"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ButterflySVG({
  wingColor = '#CFA8FF',
  accentColor = '#F8C8D0',
  className = 'w-11 h-11',
}: {
  wingColor?: string;
  accentColor?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 64 56" fill="none" className={className} aria-hidden="true">
      <g className="animate-flutter">
        {/* Graceful upper swallowtail-style wings */}
        <path
          d="M31 27C24 10 8 4 5 14C2 23 15 30 30 28Z"
          fill={wingColor}
          stroke="#4E2A84"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M33 27C40 10 56 4 59 14C62 23 49 30 34 28Z"
          fill={wingColor}
          stroke="#4E2A84"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Delicate lower teardrop wings */}
        <path
          d="M30 29C19 31 11 40 15 47C19 52 28 45 31 32Z"
          fill={accentColor}
          stroke="#4E2A84"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M34 29C45 31 53 40 49 47C45 52 36 45 33 32Z"
          fill={accentColor}
          stroke="#4E2A84"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Inner translucent wing markings & pearl dots */}
        <path d="M24 23C18 15 12 13 10 16C9 19 15 24 24 24Z" fill="#FFFDF9" fillOpacity="0.65" />
        <path d="M40 23C46 15 52 13 54 16C55 19 49 24 40 24Z" fill="#FFFDF9" fillOpacity="0.65" />
        <circle cx="15" cy="17" r="2" fill="#FFFDF9" />
        <circle cx="49" cy="17" r="2" fill="#FFFDF9" />
        <circle cx="20" cy="41" r="1.8" fill="#FFFDF9" />
        <circle cx="44" cy="41" r="1.8" fill="#FFFDF9" />
      </g>
      {/* Slender body & curled antennae */}
      <rect x="30.4" y="18" width="3.2" height="20" rx="1.6" fill="#4E2A84" />
      <circle cx="32" cy="17" r="2.3" fill="#4E2A84" />
      <path d="M31 16C28 10 24 8 21 10" stroke="#4E2A84" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M33 16C36 10 40 8 43 10" stroke="#4E2A84" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function PearlDividerSVG({ className = 'w-48 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 12H86" stroke="#CFA8FF" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M134 12H208" stroke="#CFA8FF" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="94" cy="12" r="2.5" fill="#FFFDF9" stroke="#CFA8FF" strokeWidth="1.2" />
      <circle cx="126" cy="12" r="2.5" fill="#FFFDF9" stroke="#CFA8FF" strokeWidth="1.2" />
      <path
        d="M110 4L112.5 9.5L118 12L112.5 14.5L110 20L107.5 14.5L102 12L107.5 9.5L110 4Z"
        fill="#F8C8D0"
        stroke="#4E2A84"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function MagicMapSVG({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 18L28 13L44 19L60 13V53L44 59L28 53L12 58V18Z"
        fill="#FFF5E8"
        stroke="#4E2A84"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M28 13V53" stroke="#CFA8FF" strokeWidth="2" strokeDasharray="3 3" />
      <path d="M44 19V59" stroke="#CFA8FF" strokeWidth="2" strokeDasharray="3 3" />
      <path
        d="M19 42C24 38 28 31 35 33C42 35 45 27 52 25"
        stroke="#F89CB0"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <path
        d="M52 21L54 25L58 26L54 27L52 31L50 27L46 26L50 25L52 21Z"
        fill="#FDE68A"
        stroke="#4E2A84"
        strokeWidth="1.4"
      />
      <circle cx="21" cy="43" r="3" fill="#95D2EC" stroke="#4E2A84" strokeWidth="1.5" />
    </svg>
  );
}

export function LuckyPotionSVG({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      <rect x="29" y="10" width="14" height="8" rx="2.5" fill="#F8C8D0" stroke="#4E2A84" strokeWidth="2.2" />
      <path d="M27 18H45" stroke="#4E2A84" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M31 18V26L18 42C15.5 45.5 18 56 24 58H48C54 56 56.5 45.5 54 42L41 26V18"
        fill="#E5F6FD"
        stroke="#4E2A84"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M21 44C28 41 44 47 51 43C52.5 48 50.5 54.5 47 56H25C21.5 54.5 19.5 48 21 44Z"
        fill="#95D2EC"
      />
      <circle cx="31" cy="48" r="2.2" fill="#FFFFFF" />
      <circle cx="41" cy="51" r="1.6" fill="#FFFFFF" />
      <path
        d="M36 33L37.8 36.6L41.8 37.2L38.9 40L39.6 44L36 42.1L32.4 44L33.1 40L30.2 37.2L34.2 36.6L36 33Z"
        fill="#CFA8FF"
        stroke="#4E2A84"
        strokeWidth="1.3"
      />
    </svg>
  );
}

export function SecretKeySVG({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      {/* Ornate Crescent-Star Bow on the Key */}
      <circle cx="24" cy="36" r="14" fill="#CFA8FF" stroke="#4E2A84" strokeWidth="2.4" />
      <circle cx="24" cy="36" r="8.5" fill="#FFFDF9" stroke="#4E2A84" strokeWidth="1.8" />
      {/* Engraved Crescent-Star Symbol inside key bow */}
      <path
        d="M25.5 31.2C22.4 31.5 20.5 34.4 21.4 37.3C22.2 39.8 24.9 41 27.3 40.1C25.3 40.1 23.8 38.6 23.6 36.5C23.4 34.4 24.2 32.5 25.5 31.2Z"
        fill="#4E2A84"
      />
      <path
        d="M27.5 33.2L28.2 34.8L29.8 35.1L28.6 36.2L28.9 37.8L27.5 37L26.1 37.8L26.4 36.2L25.2 35.1L26.8 34.8L27.5 33.2Z"
        fill="#FDE68A"
        stroke="#4E2A84"
        strokeWidth="0.9"
      />
      {/* Key shaft & teeth */}
      <path d="M38 36H61" stroke="#4E2A84" strokeWidth="4.4" strokeLinecap="round" />
      <path d="M38 36H61" stroke="#CFA8FF" strokeWidth="2" strokeLinecap="round" />
      <path d="M51 36V45" stroke="#4E2A84" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M58 36V43" stroke="#4E2A84" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

const processedCharacterCache = new Map<string, string>();
const inFlightLoads = new Map<string, Promise<string>>();

function stripWhiteBackgroundAndHalo(src: string): Promise<string> {
  const existing = processedCharacterCache.get(src);
  if (existing) return Promise.resolve(existing);

  const inFlight = inFlightLoads.get(src);
  if (inFlight) return inFlight;

  const promise = new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0);
        const w = canvas.width;
        const h = canvas.height;
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        // Catch both pure/neutral off-white and faint white-blended JPEG fringe pixels
        const isExteriorWhiteOrLightNeutral = (idx: number) => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const min = Math.min(r, g, b);
          return min > 205;
        };

        const enqueueIfMatch = (x: number, y: number) => {
          if (x < 0 || x >= w || y < 0 || y >= h) return;
          const idx = y * w + x;
          if (visited[idx]) return;
          if (isExteriorWhiteOrLightNeutral(idx)) {
            visited[idx] = 1;
            queue[tail++] = idx;
          }
        };

        for (let x = 0; x < w; x++) {
          enqueueIfMatch(x, 0);
          enqueueIfMatch(x, h - 1);
        }
        for (let y = 0; y < h; y++) {
          enqueueIfMatch(0, y);
          enqueueIfMatch(w - 1, y);
        }

        while (head < tail) {
          const idx = queue[head++];
          const p = idx * 4;
          data[p + 3] = 0;
          const x = idx % w;
          const y = (idx - x) / w;
          enqueueIfMatch(x + 1, y);
          enqueueIfMatch(x - 1, y);
          enqueueIfMatch(x, y + 1);
          enqueueIfMatch(x, y - 1);
        }

        // 2-pass outer-border halo choke: strip any pale white-blended anti-alias fringe
        // touching transparent background pixels so zero white outline remains
        for (let pass = 0; pass < 2; pass++) {
          const toClear: number[] = [];
          for (let y = 1; y < h - 1; y++) {
            for (let x = 1; x < w - 1; x++) {
              const idx = y * w + x;
              const p = idx * 4;
              if (data[p + 3] === 0) continue;

              const touchesTransparent =
                data[(idx - 1) * 4 + 3] === 0 ||
                data[(idx + 1) * 4 + 3] === 0 ||
                data[(idx - w) * 4 + 3] === 0 ||
                data[(idx + w) * 4 + 3] === 0;

              if (!touchesTransparent) continue;

              const r = data[p];
              const g = data[p + 1];
              const b = data[p + 2];
              const min = Math.min(r, g, b);
              const max = Math.max(r, g, b);
              const lum = (r + g + b) / 3;

              if (min > 170 || (lum > 150 && max - min < 42)) {
                toClear.push(idx);
              } else if (min > 140 || (lum > 125 && max - min < 32)) {
                data[p + 3] = Math.round(data[p + 3] * 0.25);
              }
            }
          }
          for (const idx of toClear) {
            data[idx * 4 + 3] = 0;
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const result = canvas.toDataURL('image/png');
        processedCharacterCache.set(src, result);
        resolve(result);
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });

  inFlightLoads.set(src, promise);
  return promise;
}

export function preloadCharacterImages(): void {
  void stripWhiteBackgroundAndHalo(CHARACTER_ASSETS.rainbowDash);
  void stripWhiteBackgroundAndHalo(CHARACTER_ASSETS.buttercup);
}

/**
 * Displays Rainbow Dash / Buttercup strictly from the attached images,
 * waiting for white-background & halo removal so no white outline ever appears.
 */
export function TransparentCharacterImg({
  character,
  className = '',
  alt,
}: {
  character: 'rainbow-dash' | 'buttercup';
  className?: string;
  alt: string;
}) {
  const src = character === 'rainbow-dash' ? CHARACTER_ASSETS.rainbowDash : CHARACTER_ASSETS.buttercup;
  const [displayUrl, setDisplayUrl] = useState<string | null>(() => processedCharacterCache.get(src) || null);

  useEffect(() => {
    let active = true;
    stripWhiteBackgroundAndHalo(src).then((cleanUrl) => {
      if (active) setDisplayUrl(cleanUrl);
    });
    return () => {
      active = false;
    };
  }, [src]);

  if (!displayUrl) {
    return <div className={className} aria-hidden="true" />;
  }

  return (
    <img
      src={displayUrl}
      alt={alt}
      referrerPolicy="no-referrer"
      className={`select-none pointer-events-none object-contain ${className}`}
    />
  );
}
