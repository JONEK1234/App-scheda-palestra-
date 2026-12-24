const CARD_PHOTO_IDX_KEY = 'ironroutine_card_photo_idx_v1';
const PROGRESSION_IDX_KEY = 'ironroutine_progression_idx_v1';
const LAST_REF_IDX_KEY = 'ironroutine_last_ref_idx_v1';
const LAST_ZOOMED_PHOTO_KEY = 'ironroutine_last_zoomed_photo_v1';

export interface SavedZoomedPhoto {
  exerciseId: string;
  url: string;
  label?: string;
}

function readIndexMap(key: string): Record<string, number> {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeIndexMap(key: string, map: Record<string, number>): void {
  try {
    localStorage.setItem(key, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

function clampIndex(idx: number | undefined, length: number): number {
  if (length <= 0 || typeof idx !== 'number' || !Number.isFinite(idx)) return 0;
  return Math.max(0, Math.min(length - 1, Math.floor(idx)));
}

export function getSavedCardPhotoIdx(exerciseId: string, length: number): number {
  const map = readIndexMap(CARD_PHOTO_IDX_KEY);
  return clampIndex(map[exerciseId], length);
}

export function saveCardPhotoIdx(exerciseId: string, idx: number): void {
  const map = readIndexMap(CARD_PHOTO_IDX_KEY);
  map[exerciseId] = idx;
  writeIndexMap(CARD_PHOTO_IDX_KEY, map);
}

export function getSavedProgressionIdx(exerciseId: string, length: number): number {
  const map = readIndexMap(PROGRESSION_IDX_KEY);
  return clampIndex(map[exerciseId], length);
}

export function saveProgressionIdx(exerciseId: string, idx: number): void {
  const map = readIndexMap(PROGRESSION_IDX_KEY);
  map[exerciseId] = idx;
  writeIndexMap(PROGRESSION_IDX_KEY, map);
}

export function getSavedLastRefIdx(exerciseId: string, length: number): number | null {
  const map = readIndexMap(LAST_REF_IDX_KEY);
  if (typeof map[exerciseId] !== 'number') return null;
  return clampIndex(map[exerciseId], length);
}

export function saveLastRefIdx(exerciseId: string, idx: number): void {
  const map = readIndexMap(LAST_REF_IDX_KEY);
  map[exerciseId] = idx;
  writeIndexMap(LAST_REF_IDX_KEY, map);
}

export function getSavedZoomedPhoto(): SavedZoomedPhoto | null {
  try {
    const raw = localStorage.getItem(LAST_ZOOMED_PHOTO_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.exerciseId === 'string' &&
      typeof parsed.url === 'string'
    ) {
      return {
        exerciseId: parsed.exerciseId,
        url: parsed.url,
        label: typeof parsed.label === 'string' ? parsed.label : undefined,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function saveZoomedPhoto(photo: SavedZoomedPhoto): void {
  try {
    localStorage.setItem(LAST_ZOOMED_PHOTO_KEY, JSON.stringify(photo));
  } catch {
    // ignore storage quota errors
  }
}

export function clearSavedZoomedPhoto(): void {
  try {
    localStorage.removeItem(LAST_ZOOMED_PHOTO_KEY);
  } catch {
    // ignore
  }
}
