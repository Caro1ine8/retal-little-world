export type Language = 'en' | 'ar';
export type StageId = 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type ToolId = 'map' | 'potion' | 'key';

export interface GameProgress {
  language: Language;
  hasChosenLanguage: boolean;
  currentStage: StageId;
  highestUnlockedStage: StageId;
  extinguishedCandles: number[];
  collectedStars: number[];
  collectedTools: ToolId[];
  completedChallenges: number[];
  pauseCompleted: boolean;
  letterOpened: boolean;
}

const STORAGE_KEY = 'retals_little_world_save_v1';

export const DEFAULT_PROGRESS: GameProgress = {
  language: 'en',
  hasChosenLanguage: false,
  currentStage: 1,
  highestUnlockedStage: 1,
  extinguishedCandles: [],
  collectedStars: [],
  collectedTools: [],
  completedChallenges: [],
  pauseCompleted: false,
  letterOpened: false,
};

export function loadProgress(): GameProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<GameProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      language: parsed.language === 'ar' ? 'ar' : 'en',
      currentStage: clampStage(parsed.currentStage),
      highestUnlockedStage: clampStage(parsed.highestUnlockedStage),
      extinguishedCandles: Array.isArray(parsed.extinguishedCandles) ? parsed.extinguishedCandles : [],
      collectedStars: Array.isArray(parsed.collectedStars) ? parsed.collectedStars : [],
      collectedTools: Array.isArray(parsed.collectedTools) ? parsed.collectedTools : [],
      completedChallenges: Array.isArray(parsed.completedChallenges) ? parsed.completedChallenges : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: GameProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetProgressStorage(keepLanguage?: Language): GameProgress {
  const next: GameProgress = {
    ...DEFAULT_PROGRESS,
    language: keepLanguage ?? 'en',
    hasChosenLanguage: false,
  };
  saveProgress(next);
  return next;
}

function clampStage(val: unknown): StageId {
  const n = typeof val === 'number' ? val : 1;
  if (n >= 1 && n <= 7) return n as StageId;
  return 1;
}

export function toArabicDigits(num: number): string {
  const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(num)
    .split('')
    .map((ch) => (ch >= '0' && ch <= '9' ? digits[Number(ch)] : ch))
    .join('');
}
