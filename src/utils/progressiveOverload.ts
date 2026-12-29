import {
  DayOfWeekId,
  Exercise,
  ExerciseProgressionTarget,
  OverloadWeekConfig,
  ProgressionPlanStore,
  ProgressiveExerciseSnapshot,
  ProgressiveOverloadStore,
  StoredSetLog,
} from '../types/workout';

export const PROGRESSIVE_STORE_KEY = 'ironroutine_progressive_overload_v1';
export const WEEK_CONFIG_KEY = 'ironroutine_overload_week_config_v1';
export const EXERCISE_NOTES_KEY = 'ironroutine_exercise_notes_v1';
export const PROGRESSION_PLANS_KEY = 'ironroutine_progression_plans_v1';

const MS_PER_WEEK = 7 * 24 * 60 * 60 * 1000;

const ITALIAN_MONTHS = [
  'gennaio',
  'febbraio',
  'marzo',
  'aprile',
  'maggio',
  'giugno',
  'luglio',
  'agosto',
  'settembre',
  'ottobre',
  'novembre',
  'dicembre',
];

const ITALIAN_SHORT_MONTHS = [
  'gen',
  'feb',
  'mar',
  'apr',
  'mag',
  'giu',
  'lug',
  'ago',
  'set',
  'ott',
  'nov',
  'dic',
];

const ITALIAN_WEEKDAYS = [
  'Domenica',
  'Lunedì',
  'Martedì',
  'Mercoledì',
  'Giovedì',
  'Venerdì',
  'Sabato',
];

export function createEmptyProgressiveStore(): ProgressiveOverloadStore {
  return {
    1: {},
    2: {},
    3: {},
  };
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getCurrentTimeLabel(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function parseLocalIsoDate(isoDate: string): Date {
  const parts = isoDate.split('-').map((p) => parseInt(p, 10));
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), today.getDate());
  }
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function getMondayStartMs(isoDate: string): number {
  const dt = parseLocalIsoDate(isoDate);
  const day = dt.getDay(); // 0=Sun, 1=Mon...
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + diffToMonday);
  return monday.getTime();
}

export function formatItalianDate(isoDate: string): string {
  const dt = parseLocalIsoDate(isoDate);
  return `${dt.getDate()} ${ITALIAN_MONTHS[dt.getMonth()]} ${dt.getFullYear()}`;
}

export function formatItalianDayMonth(isoDate: string): string {
  const dt = parseLocalIsoDate(isoDate);
  return `${dt.getDate()} ${ITALIAN_MONTHS[dt.getMonth()]}`;
}

export function formatItalianShortDate(isoDate: string): string {
  const dt = parseLocalIsoDate(isoDate);
  return `${dt.getDate()} ${ITALIAN_SHORT_MONTHS[dt.getMonth()]}`;
}

export function formatItalianWeekdayDate(isoDate: string): string {
  const dt = parseLocalIsoDate(isoDate);
  return `${ITALIAN_WEEKDAYS[dt.getDay()]} ${dt.getDate()} ${ITALIAN_MONTHS[dt.getMonth()]} ${dt.getFullYear()}`;
}

export function getWeekNumberForDate(isoDate: string, config: OverloadWeekConfig): number {
  const anchorMonday = getMondayStartMs(config.anchorDate);
  const targetMonday = getMondayStartMs(isoDate);
  const diffWeeks = Math.round((targetMonday - anchorMonday) / MS_PER_WEEK);
  return Math.max(1, config.anchorWeek + diffWeeks);
}

export function createWeekConfigFromDate(isoDate: string, weekNumber: number): OverloadWeekConfig {
  const safeWeek = Math.max(1, Math.floor(weekNumber) || 1);
  return {
    anchorDate: isoDate,
    anchorWeek: safeWeek,
  };
}

export function loadProgressiveStore(): ProgressiveOverloadStore {
  try {
    const raw = localStorage.getItem(PROGRESSIVE_STORE_KEY);
    if (!raw) return createEmptyProgressiveStore();
    const parsed = JSON.parse(raw);
    return {
      1: parsed && typeof parsed[1] === 'object' ? parsed[1] : {},
      2: parsed && typeof parsed[2] === 'object' ? parsed[2] : {},
      3: parsed && typeof parsed[3] === 'object' ? parsed[3] : {},
    };
  } catch {
    return createEmptyProgressiveStore();
  }
}

export function saveProgressiveStore(store: ProgressiveOverloadStore): void {
  try {
    localStorage.setItem(PROGRESSIVE_STORE_KEY, JSON.stringify(store));
  } catch {
    // storage quota fallback
  }
}

export function loadWeekConfig(): OverloadWeekConfig {
  try {
    const raw = localStorage.getItem(WEEK_CONFIG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.anchorDate === 'string' && typeof parsed.anchorWeek === 'number') {
        return {
          anchorDate: parsed.anchorDate,
          anchorWeek: Math.max(1, Math.floor(parsed.anchorWeek)),
        };
      }
    }
  } catch {}
  return {
    anchorDate: getTodayIsoDate(),
    anchorWeek: 1,
  };
}

export function saveWeekConfig(config: OverloadWeekConfig): void {
  try {
    localStorage.setItem(WEEK_CONFIG_KEY, JSON.stringify(config));
  } catch {}
}

export function loadExerciseNotes(): Record<string, string> {
  try {
    const raw = localStorage.getItem(EXERCISE_NOTES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveExerciseNotes(notesMap: Record<string, string>): void {
  try {
    localStorage.setItem(EXERCISE_NOTES_KEY, JSON.stringify(notesMap));
  } catch {}
}

export function getSortedDatesForDay(
  store: ProgressiveOverloadStore,
  dayId: DayOfWeekId
): string[] {
  const dayRecords = store[dayId] || {};
  return Object.keys(dayRecords)
    .filter((dateKey) => {
      const entry = dayRecords[dateKey];
      return entry && entry.exercises && Object.keys(entry.exercises).length > 0;
    })
    .sort((a, b) => a.localeCompare(b));
}

export function getLatestSavedDateForExercise(
  store: ProgressiveOverloadStore,
  dayId: DayOfWeekId,
  exerciseId: string
): string | null {
  const dates = getSortedDatesForDay(store, dayId);
  for (let i = dates.length - 1; i >= 0; i--) {
    const d = dates[i];
    if (store[dayId]?.[d]?.exercises?.[exerciseId]) {
      return d;
    }
  }
  return null;
}

function parseNumeric(val: string | undefined): number | null {
  if (!val) return null;
  const cleaned = val.trim().replace(',', '.').match(/^-?\d+(\.\d+)?/);
  if (!cleaned) return null;
  const num = parseFloat(cleaned[0]);
  return Number.isFinite(num) ? num : null;
}

export interface ExerciseDeltaInfo {
  label: string;
  direction: 'up' | 'down' | 'same';
}

export function computeExerciseDelta(
  current: ProgressiveExerciseSnapshot | undefined,
  previous: ProgressiveExerciseSnapshot | undefined
): ExerciseDeltaInfo | null {
  if (!current || !previous || current.isTimeBased) return null;

  const currWeights = current.sets.map((s) => parseNumeric(s.weight)).filter((n): n is number => n !== null);
  const prevWeights = previous.sets.map((s) => parseNumeric(s.weight)).filter((n): n is number => n !== null);

  if (currWeights.length > 0 && prevWeights.length > 0) {
    const currMax = Math.max(...currWeights);
    const prevMax = Math.max(...prevWeights);
    const diff = +(currMax - prevMax).toFixed(1);
    if (diff > 0) return { label: `+${diff} kg`, direction: 'up' };
    if (diff < 0) return { label: `${diff} kg`, direction: 'down' };
  }

  const currReps = current.sets.map((s) => parseNumeric(s.reps)).filter((n): n is number => n !== null);
  const prevReps = previous.sets.map((s) => parseNumeric(s.reps)).filter((n): n is number => n !== null);

  if (currReps.length > 0 && prevReps.length > 0) {
    const currTotal = currReps.reduce((a, b) => a + b, 0);
    const prevTotal = prevReps.reduce((a, b) => a + b, 0);
    const diffReps = currTotal - prevTotal;
    if (diffReps > 0) return { label: `+${diffReps} rep`, direction: 'up' };
    if (diffReps < 0) return { label: `${diffReps} rep`, direction: 'down' };
  }

  return { label: '= Stesso', direction: 'same' };
}

export function createEmptyProgressionPlanStore(): ProgressionPlanStore {
  return {
    1: {},
    2: {},
    3: {},
  };
}

export function loadProgressionPlans(): ProgressionPlanStore {
  try {
    const raw = localStorage.getItem(PROGRESSION_PLANS_KEY);
    if (!raw) return createEmptyProgressionPlanStore();
    const parsed = JSON.parse(raw);
    return {
      1: parsed && typeof parsed[1] === 'object' ? parsed[1] : {},
      2: parsed && typeof parsed[2] === 'object' ? parsed[2] : {},
      3: parsed && typeof parsed[3] === 'object' ? parsed[3] : {},
    };
  } catch {
    return createEmptyProgressionPlanStore();
  }
}

export function saveProgressionPlans(store: ProgressionPlanStore): void {
  try {
    localStorage.setItem(PROGRESSION_PLANS_KEY, JSON.stringify(store));
  } catch {}
}

function toLocalIsoDate(dt: Date): string {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysToIsoDate(isoDate: string, days: number): string {
  const dt = parseLocalIsoDate(isoDate);
  dt.setDate(dt.getDate() + days);
  return toLocalIsoDate(dt);
}

/**
 * Returns the next upcoming occurrence of a weekday (1=Mon, 3=Wed, 5=Fri).
 * Strictly after `fromIso` unless `includeToday` is true and today matches.
 */
export function getNextOccurrenceForWeekday(
  targetDayNumber: number,
  fromIso: string = getTodayIsoDate(),
  includeToday = false
): string {
  const dt = parseLocalIsoDate(fromIso);
  const currentDay = dt.getDay();
  let diff = (targetDayNumber - currentDay + 7) % 7;
  if (diff === 0 && !includeToday) diff = 7;
  dt.setDate(dt.getDate() + diff);
  return toLocalIsoDate(dt);
}

export function getUpcomingOccurrencesForWeekday(
  targetDayNumber: number,
  count = 4,
  fromIso: string = getTodayIsoDate()
): string[] {
  const first = getNextOccurrenceForWeekday(targetDayNumber, fromIso, false);
  return Array.from({ length: count }).map((_, idx) => addDaysToIsoDate(first, idx * 7));
}

export function formatRelativeDaysLabel(isoDate: string, fromIso: string = getTodayIsoDate()): string {
  const target = parseLocalIsoDate(isoDate).getTime();
  const base = parseLocalIsoDate(fromIso).getTime();
  const diffDays = Math.round((target - base) / (24 * 60 * 60 * 1000));
  if (diffDays === 0) return 'Oggi';
  if (diffDays === 1) return 'Domani';
  if (diffDays === -1) return 'Ieri';
  if (diffDays < 0) return `${Math.abs(diffDays)} gg fa`;
  if (diffDays === 7) return 'Tra 1 settimana';
  if (diffDays % 7 === 0 && diffDays >= 14) return `Tra ${diffDays / 7} settimane`;
  return `Tra ${diffDays} giorni`;
}

export function formatPlanDeltaSummary(plan: ExerciseProgressionTarget): string {
  if (plan.mode === 'maintain') return 'Mantieni';
  const parts: string[] = [];
  if ((plan.mode === 'weight' || plan.mode === 'both') && plan.deltaWeightKg) {
    const sign = plan.deltaWeightKg > 0 ? '+' : '';
    parts.push(`${sign}${plan.deltaWeightKg} kg`);
  }
  if ((plan.mode === 'reps' || plan.mode === 'both') && plan.deltaReps) {
    const sign = plan.deltaReps > 0 ? '+' : '';
    parts.push(`${sign}${plan.deltaReps} rip`);
  }
  return parts.length > 0 ? parts.join(' • ') : 'Mantieni';
}

function formatCleanNumber(num: number): string {
  return Number.isInteger(num) ? String(num) : String(+num.toFixed(1));
}

export function applyDeltaToSets(
  baseSets: StoredSetLog[],
  plan: Pick<ExerciseProgressionTarget, 'mode' | 'deltaReps' | 'deltaWeightKg'>,
  isTimeBased?: boolean
): StoredSetLog[] {
  if (isTimeBased) {
    return baseSets.map((s) => ({ ...s, completed: false }));
  }

  return baseSets.map((s) => {
    let nextWeight = s.weight;
    let nextReps = s.reps;

    if ((plan.mode === 'weight' || plan.mode === 'both') && plan.deltaWeightKg) {
      const parsedW = parseNumeric(s.weight);
      if (parsedW !== null) {
        nextWeight = formatCleanNumber(Math.max(0, parsedW + plan.deltaWeightKg));
      } else if (plan.deltaWeightKg > 0) {
        nextWeight = formatCleanNumber(plan.deltaWeightKg);
      }
    }

    if ((plan.mode === 'reps' || plan.mode === 'both') && plan.deltaReps) {
      const parsedR = parseNumeric(s.reps);
      if (parsedR !== null) {
        nextReps = String(Math.max(1, Math.round(parsedR + plan.deltaReps)));
      }
    }

    return {
      weight: nextWeight,
      reps: nextReps,
      completed: false,
      ...(s.note?.trim() ? { note: s.note.trim() } : {}),
    };
  });
}

export function formatSetDisplay(weight?: string, reps?: string): {
  weightLabel: string;
  repsLabel: string;
  isBodyweight: boolean;
  isEmpty: boolean;
} {
  const cleanW = (weight || '').trim();
  const cleanR = (reps || '').trim();

  if (!cleanW && !cleanR) {
    return { weightLabel: '-', repsLabel: '-', isBodyweight: false, isEmpty: true };
  }
  if (!cleanW && cleanR) {
    return { weightLabel: 'Corpo libero', repsLabel: cleanR, isBodyweight: true, isEmpty: false };
  }
  return {
    weightLabel: `${cleanW} kg`,
    repsLabel: cleanR || '-',
    isBodyweight: false,
    isEmpty: false,
  };
}

export function reorderArrayItem<T>(arr: T[], fromIdx: number, toIdx: number): T[] {
  if (fromIdx === toIdx || fromIdx < 0 || toIdx < 0 || fromIdx >= arr.length || toIdx >= arr.length) {
    return arr;
  }
  const next = [...arr];
  const [moved] = next.splice(fromIdx, 1);
  next.splice(toIdx, 0, moved);
  return next;
}

export function summarizeSetsCompact(sets: StoredSetLog[], isTimeBased?: boolean): string {
  if (!sets || sets.length === 0) return '-';
  if (isTimeBased) return (sets[0]?.reps || '').trim() || '-';

  const formatted = sets.map((s) => formatSetDisplay(s.weight, s.reps));
  if (formatted.every((f) => f.isEmpty)) return '-';

  const first = formatted[0];
  const allSame = formatted.every(
    (f) => f.weightLabel === first.weightLabel && f.repsLabel === first.repsLabel
  );
  if (allSame) {
    const shortW = first.isBodyweight ? 'Corpo libero' : first.weightLabel;
    return `${sets.length}×${first.repsLabel} · ${shortW}`;
  }
  return formatted
    .map((f) => (f.isEmpty ? '-' : `${f.isBodyweight ? 'CL' : f.weightLabel.replace(' kg', 'kg')}×${f.repsLabel}`))
    .join(' / ');
}

export function getBaseSetsForExercise(
  exercise: Exercise,
  store: ProgressiveOverloadStore,
  dayId: DayOfWeekId,
  currentLogs: Record<string, StoredSetLog[]>
): { sets: StoredSetLog[]; sourceDate: string | null } {
  const latestDate = getLatestSavedDateForExercise(store, dayId, exercise.id);
  const latestSnap = latestDate ? store[dayId]?.[latestDate]?.exercises?.[exercise.id] : undefined;
  if (latestSnap && latestSnap.sets && latestSnap.sets.length > 0) {
    return {
      sets: latestSnap.sets.map((s) => ({ ...s })),
      sourceDate: latestDate,
    };
  }
  const setsCount = exercise.isTimeBased ? 1 : exercise.setsCount;
  const rawLogs = currentLogs[exercise.id] || [];
  const sets: StoredSetLog[] = Array.from({ length: setsCount }).map((_, idx) => {
    const s = rawLogs[idx];
    return {
      weight: s?.weight ?? (exercise.defaultWeightKg !== undefined ? String(exercise.defaultWeightKg) : ''),
      reps: s?.reps ?? String(exercise.defaultReps).split('+')[0].trim(),
      completed: Boolean(s?.completed),
    };
  });
  return { sets, sourceDate: null };
}

