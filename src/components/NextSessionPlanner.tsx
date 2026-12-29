import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CalendarClock,
  Check,
  Clock,
  Dumbbell,
  Layers,
  Minus,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  StickyNote,
  Target,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {
  DayOfWeekId,
  Exercise,
  ExerciseProgressionTarget,
  OverloadWeekConfig,
  ProgressionPlanMode,
  ProgressionPlanStore,
  ProgressiveOverloadStore,
  StoredSetLog,
  WorkoutDay,
  WorkoutSessionLogs,
} from '../types/workout';
import {
  addDaysToIsoDate,
  applyDeltaToSets,
  formatItalianShortDate,
  formatItalianWeekdayDate,
  formatPlanDeltaSummary,
  formatRelativeDaysLabel,
  getBaseSetsForExercise,
  getCurrentTimeLabel,
  getNextOccurrenceForWeekday,
  getTodayIsoDate,
  getUpcomingOccurrencesForWeekday,
  getWeekNumberForDate,
  summarizeSetsCompact,
} from '../utils/progressiveOverload';

interface NextSessionPlannerProps {
  selectedDay: WorkoutDay;
  store: ProgressiveOverloadStore;
  weekConfig: OverloadWeekConfig;
  currentLogs: WorkoutSessionLogs;
  plans: ProgressionPlanStore;
  onUpdatePlans: (next: ProgressionPlanStore) => void;
  onUpdateStore: (next: ProgressiveOverloadStore) => void;
  onApplyTargetToHome: (exerciseId: string, nextSets: StoredSetLog[]) => void;
}

const REP_PRESETS = [1, 2, 3, 4];
const WEIGHT_PRESETS = [0.5, 1, 2, 2.5, 5];

export const NextSessionPlanner: React.FC<NextSessionPlannerProps> = ({
  selectedDay,
  store,
  weekConfig,
  currentLogs,
  plans,
  onUpdatePlans,
  onUpdateStore,
  onApplyTargetToHome,
}) => {
  const dayId: DayOfWeekId = selectedDay.id;
  const dayPlans = plans[dayId] || {};

  const upcomingDates = useMemo(
    () => getUpcomingOccurrencesForWeekday(selectedDay.dayNumber, 4),
    [selectedDay.dayNumber]
  );

  const defaultNextDate = upcomingDates[0] || getNextOccurrenceForWeekday(selectedDay.dayNumber);
  const nextWeekNumber = getWeekNumberForDate(defaultNextDate, weekConfig);

  const [filterMode, setFilterMode] = useState<'all' | 'planned'>('all');
  const [editingExerciseId, setEditingExerciseId] = useState<string | null>(null);
  const [draftDate, setDraftDate] = useState<string>(defaultNextDate);
  const [draftMode, setDraftMode] = useState<ProgressionPlanMode>('reps');
  const [draftDeltaReps, setDraftDeltaReps] = useState<string>('2');
  const [draftDeltaWeight, setDraftDeltaWeight] = useState<string>('2');
  const [draftNote, setDraftNote] = useState<string>('');
  const [appliedFeedbackId, setAppliedFeedbackId] = useState<string | null>(null);
  const [savedDoneFeedbackId, setSavedDoneFeedbackId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    setEditingExerciseId(null);
    setConfirmDeleteId(null);
    setDraftDate(defaultNextDate);
  }, [dayId, defaultNextDate]);

  const plannedCount = useMemo(
    () => selectedDay.exercises.filter((ex) => Boolean(dayPlans[ex.id])).length,
    [selectedDay.exercises, dayPlans]
  );

  const pendingCount = useMemo(
    () =>
      selectedDay.exercises.filter((ex) => {
        const p = dayPlans[ex.id];
        return p && p.status !== 'done';
      }).length,
    [selectedDay.exercises, dayPlans]
  );

  const visibleExercises = useMemo(() => {
    if (filterMode === 'planned') {
      return selectedDay.exercises.filter((ex) => Boolean(dayPlans[ex.id]));
    }
    return selectedDay.exercises;
  }, [selectedDay.exercises, dayPlans, filterMode]);

  const openEditor = (exercise: Exercise, existing?: ExerciseProgressionTarget) => {
    setConfirmDeleteId(null);
    if (existing) {
      setDraftDate(existing.targetDate || defaultNextDate);
      setDraftMode(existing.mode);
      setDraftDeltaReps(existing.deltaReps !== undefined ? String(existing.deltaReps) : '2');
      setDraftDeltaWeight(existing.deltaWeightKg !== undefined ? String(existing.deltaWeightKg) : '2');
      setDraftNote(existing.note || '');
    } else {
      setDraftDate(defaultNextDate);
      setDraftMode(exercise.isTimeBased ? 'maintain' : 'reps');
      setDraftDeltaReps('2');
      setDraftDeltaWeight('2');
      setDraftNote('');
    }
    setEditingExerciseId(exercise.id);
  };

  const handleSavePlan = (exercise: Exercise) => {
    const parsedReps = parseInt(draftDeltaReps, 10);
    const parsedWeight = parseFloat(draftDeltaWeight.replace(',', '.'));
    const safeReps = Number.isFinite(parsedReps) && parsedReps !== 0 ? parsedReps : 0;
    const safeWeight = Number.isFinite(parsedWeight) && parsedWeight !== 0 ? +parsedWeight.toFixed(1) : 0;
    const cleanedNote = draftNote.trim() || undefined;

    const target: ExerciseProgressionTarget = {
      exerciseId: exercise.id,
      targetDate: draftDate || defaultNextDate,
      mode: draftMode,
      ...(draftMode === 'reps' || draftMode === 'both' ? { deltaReps: safeReps } : {}),
      ...(draftMode === 'weight' || draftMode === 'both' ? { deltaWeightKg: safeWeight } : {}),
      ...(cleanedNote ? { note: cleanedNote } : {}),
      status: 'pending',
      updatedAt: Date.now(),
    };

    onUpdatePlans({
      ...plans,
      [dayId]: {
        ...(plans[dayId] || {}),
        [exercise.id]: target,
      },
    });
    setEditingExerciseId(null);
  };

  const handleDeletePlan = (exerciseId: string) => {
    const nextDayPlans = { ...(plans[dayId] || {}) };
    delete nextDayPlans[exerciseId];
    onUpdatePlans({
      ...plans,
      [dayId]: nextDayPlans,
    });
    setConfirmDeleteId(null);
    if (editingExerciseId === exerciseId) {
      setEditingExerciseId(null);
    }
  };

  const handlePostponePlan = (plan: ExerciseProgressionTarget) => {
    const nextDate = addDaysToIsoDate(plan.targetDate || defaultNextDate, 7);
    onUpdatePlans({
      ...plans,
      [dayId]: {
        ...(plans[dayId] || {}),
        [plan.exerciseId]: {
          ...plan,
          targetDate: nextDate,
          status: 'postponed',
          updatedAt: Date.now(),
        },
      },
    });
  };

  const handleReopenPlan = (plan: ExerciseProgressionTarget) => {
    onUpdatePlans({
      ...plans,
      [dayId]: {
        ...(plans[dayId] || {}),
        [plan.exerciseId]: {
          ...plan,
          status: 'pending',
          updatedAt: Date.now(),
        },
      },
    });
  };

  const handleMarkDoneAndSave = (exercise: Exercise, plan: ExerciseProgressionTarget) => {
    const { sets: baseSets } = getBaseSetsForExercise(exercise, store, dayId, currentLogs);
    const targetSets = applyDeltaToSets(baseSets, plan, exercise.isTimeBased).map((s) => ({
      ...s,
      completed: true,
    }));
    const todayIso = getTodayIsoDate();
    const existingExercises = store[dayId]?.[todayIso]?.exercises || {};

    onUpdateStore({
      ...store,
      [dayId]: {
        ...(store[dayId] || {}),
        [todayIso]: {
          date: todayIso,
          exercises: {
            ...existingExercises,
            [exercise.id]: {
              exerciseId: exercise.id,
              exerciseName: exercise.name,
              sets: targetSets,
              ...(plan.note?.trim() ? { exerciseNote: plan.note.trim() } : {}),
              savedAt: Date.now(),
              savedTimeLabel: getCurrentTimeLabel(),
              isTimeBased: exercise.isTimeBased,
            },
          },
        },
      },
    });

    onUpdatePlans({
      ...plans,
      [dayId]: {
        ...(plans[dayId] || {}),
        [exercise.id]: {
          ...plan,
          status: 'done',
          updatedAt: Date.now(),
        },
      },
    });

    setSavedDoneFeedbackId(exercise.id);
    window.setTimeout(() => {
      setSavedDoneFeedbackId((prev) => (prev === exercise.id ? null : prev));
    }, 2200);
  };

  const handleApplyToHome = (exercise: Exercise, plan: ExerciseProgressionTarget) => {
    const { sets: baseSets } = getBaseSetsForExercise(exercise, store, dayId, currentLogs);
    const nextSets = applyDeltaToSets(baseSets, plan, exercise.isTimeBased);
    onApplyTargetToHome(exercise.id, nextSets);
    setAppliedFeedbackId(exercise.id);
    window.setTimeout(() => {
      setAppliedFeedbackId((prev) => (prev === exercise.id ? null : prev));
    }, 2200);
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Upcoming Weekday Summary Card */}
      <div className="relative rounded-3xl bg-gradient-to-br from-amber-950/35 via-zinc-950 to-black border border-amber-500/35 p-5 sm:p-6 shadow-2xl overflow-hidden">
        <div
          className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: selectedDay.accentColor }}
        />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-amber-500 text-black inline-flex items-center gap-1">
                  <CalendarClock className="w-3 h-3" />
                  <span>Prossimo {selectedDay.dayName}</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-zinc-900/90 border border-amber-500/35 text-amber-300">
                  Settimana #{nextWeekNumber}
                </span>
                <span className="text-[11px] font-semibold text-emerald-300">
                  {formatRelativeDaysLabel(defaultNextDate)}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                {formatItalianWeekdayDate(defaultNextDate)}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400">
                Pianifica aumenti <strong className="text-zinc-200">singolarmente per esercizio</strong> (+rip, +kg o note). Quando arriverà il giorno potrai salvarli o rimandarli a più tardi.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="rounded-2xl bg-zinc-900/80 border border-zinc-800 px-3.5 py-2 text-center">
                <span className="block font-mono text-lg font-black text-amber-400 leading-none">
                  {pendingCount}
                </span>
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                  Attivi
                </span>
              </div>
            </div>
          </div>

          {/* Upcoming 4 Occurrences Calendar Strip */}
          <div className="pt-3 border-t border-zinc-800/80 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block">
              Prossime date di {selectedDay.dayName}
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {upcomingDates.map((iso, idx) => {
                const wk = getWeekNumberForDate(iso, weekConfig);
                const countForIso = selectedDay.exercises.filter(
                  (ex) => dayPlans[ex.id]?.targetDate === iso && dayPlans[ex.id]?.status !== 'done'
                ).length;

                return (
                  <div
                    key={iso}
                    className={`rounded-xl px-3 py-2 border flex flex-col gap-0.5 ${
                      idx === 0
                        ? 'bg-amber-500/15 border-amber-500/40'
                        : 'bg-zinc-900/60 border-zinc-800/80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-black text-white">
                        {formatItalianShortDate(iso)}
                      </span>
                      <span className="text-[10px] font-bold text-amber-300">S#{wk}</span>
                    </div>
                    <div className="flex items-center justify-between gap-1 text-[10px]">
                      <span className="text-zinc-400">{formatRelativeDaysLabel(iso)}</span>
                      {countForIso > 0 && (
                        <span className="font-bold text-emerald-400">
                          {countForIso} {countForIso === 1 ? 'piano' : 'piani'}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-950 border border-zinc-800">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              filterMode === 'all'
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Tutti ({selectedDay.exercises.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('planned')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              filterMode === 'planned'
                ? 'bg-amber-500 text-black'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Pianificati ({plannedCount})
          </button>
        </div>

        <span className="text-[11px] text-zinc-500">
          Ogni aumento si imposta solo dove vuoi tu
        </span>
      </div>

      {/* Exercise Planner Cards */}
      {visibleExercises.length === 0 ? (
        <div className="rounded-2xl bg-zinc-950 border border-zinc-800 border-dashed p-8 text-center space-y-2">
          <Target className="w-7 h-7 text-zinc-600 mx-auto" />
          <p className="text-sm font-bold text-zinc-300">
            Nessun esercizio pianificato per {selectedDay.dayName}
          </p>
          <p className="text-xs text-zinc-500">
            Torna su &quot;Tutti&quot; e scegli su quale esercizio impostare il prossimo aumento.
          </p>
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-bold text-white cursor-pointer"
          >
            Mostra tutti gli esercizi
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {visibleExercises.map((exercise) => {
            const plan = dayPlans[exercise.id];
            const isEditing = editingExerciseId === exercise.id;
            const { sets: baseSets, sourceDate } = getBaseSetsForExercise(
              exercise,
              store,
              dayId,
              currentLogs
            );
            const baseSummary = summarizeSetsCompact(baseSets, exercise.isTimeBased);
            const targetSets = plan
              ? applyDeltaToSets(baseSets, plan, exercise.isTimeBased)
              : null;
            const targetSummary = targetSets
              ? summarizeSetsCompact(targetSets, exercise.isTimeBased)
              : null;

            // Live editor preview
            const parsedDraftReps = parseInt(draftDeltaReps, 10);
            const parsedDraftWeight = parseFloat(draftDeltaWeight.replace(',', '.'));
            const draftPreviewSets = isEditing
              ? applyDeltaToSets(
                  baseSets,
                  {
                    mode: draftMode,
                    deltaReps: Number.isFinite(parsedDraftReps) ? parsedDraftReps : 0,
                    deltaWeightKg: Number.isFinite(parsedDraftWeight) ? +parsedDraftWeight.toFixed(1) : 0,
                  },
                  exercise.isTimeBased
                )
              : [];
            const draftPreviewSummary = isEditing
              ? summarizeSetsCompact(draftPreviewSets, exercise.isTimeBased)
              : '';

            const hasPlanNote = Boolean(plan?.note && plan.note.trim().length > 0);
            const planWeekNum = plan ? getWeekNumberForDate(plan.targetDate, weekConfig) : nextWeekNumber;

            return (
              <div
                key={exercise.id}
                className={`rounded-2xl bg-zinc-950 border transition-all overflow-hidden shadow-lg ${
                  plan?.status === 'done'
                    ? 'border-emerald-500/35'
                    : plan
                    ? 'border-amber-500/40'
                    : 'border-zinc-800/90'
                }`}
              >
                {exercise.isSuperset && (
                  <div className="bg-gradient-to-r from-red-950/70 to-zinc-900 border-b border-red-500/25 px-3.5 py-1 flex items-center gap-1.5 text-[10px] text-red-400 font-bold tracking-wide">
                    <Layers className="w-3 h-3" />
                    <span>SUPERSET</span>
                  </div>
                )}

                {/* Header */}
                <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                        {exercise.category}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-md font-mono text-[11px] font-bold"
                        style={{
                          backgroundColor: `${selectedDay.accentColor}2a`,
                          color: selectedDay.accentColor,
                        }}
                      >
                        {exercise.prescription}
                      </span>

                      {plan && (
                        <>
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-black border inline-flex items-center gap-1 ${
                              plan.status === 'done'
                                ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                                : plan.status === 'postponed'
                                ? 'bg-sky-500/15 border-sky-500/35 text-sky-300'
                                : 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                            }`}
                          >
                            {plan.status === 'done' ? (
                              <>
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                                <span>Fatto</span>
                              </>
                            ) : plan.status === 'postponed' ? (
                              <>
                                <Clock className="w-2.5 h-2.5" />
                                <span>Rimandato</span>
                              </>
                            ) : (
                              <>
                                <Target className="w-2.5 h-2.5" />
                                <span>{formatPlanDeltaSummary(plan)}</span>
                              </>
                            )}
                          </span>

                          <span className="px-2 py-0.5 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] font-bold text-zinc-300 inline-flex items-center gap-1">
                            <Calendar className="w-2.5 h-2.5 text-amber-400" />
                            <span>
                              {formatItalianShortDate(plan.targetDate)} • S#{planWeekNum}
                            </span>
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-white leading-snug">
                      {exercise.name}
                    </h3>

                    <div className="flex items-center gap-2 flex-wrap text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <Dumbbell className="w-3 h-3 text-zinc-500" />
                        <span>
                          {sourceDate ? `Ultimo (${formatItalianShortDate(sourceDate)}): ` : 'Base: '}
                          <strong className="font-mono text-zinc-200">{baseSummary}</strong>
                        </span>
                      </span>
                      {plan && targetSummary && plan.status !== 'done' && (
                        <>
                          <ArrowRight className="w-3 h-3 text-amber-400 shrink-0" />
                          <span className="inline-flex items-center gap-1 text-emerald-300 font-bold">
                            <span>Obiettivo:</span>
                            <strong className="font-mono text-emerald-200">{targetSummary}</strong>
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Right Actions */}
                  {!isEditing && (
                    <div className="flex items-center gap-1.5 shrink-0 self-start sm:self-center">
                      {plan ? (
                        <>
                          <button
                            type="button"
                            onClick={() => openEditor(exercise, plan)}
                            className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-amber-400 transition cursor-pointer"
                            title="Modifica piano"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDeleteId(confirmDeleteId === exercise.id ? null : exercise.id)
                            }
                            className={`p-2 rounded-xl border transition cursor-pointer ${
                              confirmDeleteId === exercise.id
                                ? 'bg-rose-600 text-white border-rose-500'
                                : 'bg-zinc-900 hover:bg-rose-950/40 border-zinc-800 hover:border-rose-500/40 text-zinc-400 hover:text-rose-400'
                            }`}
                            title="Elimina piano"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openEditor(exercise)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-black transition active:scale-95 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Pianifica</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Inline delete confirm */}
                {plan && confirmDeleteId === exercise.id && (
                  <div className="mx-4 mb-3 p-2.5 rounded-xl bg-rose-950/30 border border-rose-500/40 flex items-center justify-between gap-2 text-xs">
                    <span className="text-rose-200 font-semibold">
                      Rimuovere l&apos;obiettivo pianificato per <strong>{exercise.name}</strong>?
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-200 font-semibold cursor-pointer"
                      >
                        Annulla
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletePlan(exercise.id)}
                        className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-black cursor-pointer"
                      >
                        Elimina
                      </button>
                    </div>
                  </div>
                )}

                {/* Saved Plan Body: Note + Quick Actions */}
                {plan && !isEditing && (
                  <div className="px-4 pb-4 pt-2 border-t border-zinc-900 space-y-2.5">
                    {hasPlanNote && (
                      <div className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2 text-xs text-amber-200">
                        <StickyNote className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{plan.note}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[11px] text-zinc-400 inline-flex items-center gap-1">
                        <CalendarClock className="w-3 h-3 text-amber-400" />
                        <span>
                          Previsto: <strong className="text-zinc-200">{formatItalianWeekdayDate(plan.targetDate)}</strong> ({formatRelativeDaysLabel(plan.targetDate)})
                        </span>
                      </span>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        {plan.status === 'done' ? (
                          <button
                            type="button"
                            onClick={() => handleReopenPlan(plan)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-[11px] font-bold cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Riapri</span>
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => handleApplyToHome(exercise, plan)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition cursor-pointer ${
                                appliedFeedbackId === exercise.id
                                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                                  : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-700 text-zinc-200'
                              }`}
                              title="Imposta questi kg e ripetizioni nella scheda della Home"
                            >
                              {appliedFeedbackId === exercise.id ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  <span>Applicato in Home</span>
                                </>
                              ) : (
                                <>
                                  <TrendingUp className="w-3 h-3 text-amber-400" />
                                  <span>Applica in Home</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => handlePostponePlan(plan)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-sky-300 text-[11px] font-bold transition cursor-pointer"
                              title="Rimanda alla settimana prossima (+7 giorni)"
                            >
                              <Clock className="w-3 h-3" />
                              <span>Più tardi</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleMarkDoneAndSave(exercise, plan)}
                              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-black transition cursor-pointer ${
                                savedDoneFeedbackId === exercise.id
                                  ? 'bg-emerald-500 text-black'
                                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                              }`}
                              title="Salva obiettivo nello storico di oggi e segna come fatto"
                            >
                              <Save className="w-3 h-3" />
                              <span>
                                {savedDoneFeedbackId === exercise.id ? 'Salvato!' : 'Fatto e Salva'}
                              </span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Inline Planner Editor */}
                {isEditing && (
                  <div className="px-4 pb-4 pt-3 border-t border-amber-500/30 bg-zinc-900/40 space-y-3.5 animate-fade-in">
                    {/* 1. Target Date */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-amber-400" />
                        <span>Quando provare questo aumento</span>
                      </label>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {upcomingDates.map((iso) => {
                          const wk = getWeekNumberForDate(iso, weekConfig);
                          const active = draftDate === iso;
                          return (
                            <button
                              key={iso}
                              type="button"
                              onClick={() => setDraftDate(iso)}
                              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                                active
                                  ? 'bg-amber-500 text-black border-amber-400'
                                  : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-zinc-600'
                              }`}
                            >
                              {formatItalianShortDate(iso)} • S#{wk}
                            </button>
                          );
                        })}
                        <input
                          type="date"
                          value={draftDate}
                          onChange={(e) => setDraftDate(e.target.value)}
                          className="bg-zinc-950 border border-zinc-700 rounded-lg px-2 py-1 text-[11px] font-mono text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    {/* 2. Progression Mode */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">
                        Cosa aumentare
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        {(
                          [
                            { id: 'reps', label: '+ Ripetizioni' },
                            { id: 'weight', label: '+ Peso (kg)' },
                            { id: 'both', label: 'Entrambi' },
                            { id: 'maintain', label: 'Mantieni' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setDraftMode(opt.id)}
                            className={`py-2 px-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                              draftMode === opt.id
                                ? 'bg-amber-500 text-black border-amber-400'
                                : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-zinc-700'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 3. Reps Increase Picker */}
                    {(draftMode === 'reps' || draftMode === 'both') && (
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-bold text-zinc-300 block">
                          Quante ripetizioni in più per serie?
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {REP_PRESETS.map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => setDraftDeltaReps(String(n))}
                              className={`px-3 py-1.5 rounded-lg text-xs font-black border transition cursor-pointer ${
                                draftDeltaReps === String(n)
                                  ? 'bg-emerald-500 text-black border-emerald-400'
                                  : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-emerald-500/50'
                              }`}
                            >
                              +{n} rip
                            </button>
                          ))}
                          <div className="inline-flex items-center bg-zinc-950 border border-zinc-700 rounded-lg p-0.5 gap-0.5 ml-auto sm:ml-0">
                            <button
                              type="button"
                              onClick={() => {
                                const cur = parseInt(draftDeltaReps || '0', 10) || 0;
                                setDraftDeltaReps(String(cur - 1));
                              }}
                              className="w-7 h-7 rounded-md bg-zinc-900 hover:bg-zinc-800 text-zinc-200 flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <input
                              type="number"
                              value={draftDeltaReps}
                              onChange={(e) => setDraftDeltaReps(e.target.value)}
                              className="w-12 text-center bg-transparent font-mono text-xs font-black text-white focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const cur = parseInt(draftDeltaReps || '0', 10) || 0;
                                setDraftDeltaReps(String(cur + 1));
                              }}
                              className="w-7 h-7 rounded-md bg-zinc-900 hover:bg-zinc-800 text-zinc-200 flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* 4. Weight Increase Picker */}
                    {(draftMode === 'weight' || draftMode === 'both') && (
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-bold text-zinc-300 block">
                          Quanti kg in più?
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {WEIGHT_PRESETS.map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => setDraftDeltaWeight(String(n))}
                              className={`px-3 py-1.5 rounded-lg text-xs font-black border transition cursor-pointer ${
                                draftDeltaWeight === String(n)
                                  ? 'bg-emerald-500 text-black border-emerald-400'
                                  : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-emerald-500/50'
                              }`}
                            >
                              +{n} kg
                            </button>
                          ))}
                          <div className="inline-flex items-center bg-zinc-950 border border-zinc-700 rounded-lg p-0.5 gap-0.5 ml-auto sm:ml-0">
                            <button
                              type="button"
                              onClick={() => {
                                const cur = parseFloat((draftDeltaWeight || '0').replace(',', '.')) || 0;
                                setDraftDeltaWeight(String(+(cur - 0.5).toFixed(1)));
                              }}
                              className="w-7 h-7 rounded-md bg-zinc-900 hover:bg-zinc-800 text-zinc-200 flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <input
                              type="text"
                              inputMode="decimal"
                              value={draftDeltaWeight}
                              onChange={(e) => setDraftDeltaWeight(e.target.value)}
                              className="w-12 text-center bg-transparent font-mono text-xs font-black text-white focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const cur = parseFloat((draftDeltaWeight || '0').replace(',', '.')) || 0;
                                setDraftDeltaWeight(String(+(cur + 0.5).toFixed(1)));
                              }}
                              className="w-7 h-7 rounded-md bg-zinc-900 hover:bg-zinc-800 text-zinc-200 flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Live Preview */}
                    <div className="px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between gap-2 flex-wrap text-xs">
                      <span className="text-zinc-400">
                        Attuale: <strong className="font-mono text-zinc-200">{baseSummary}</strong>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="text-emerald-300 font-bold">
                        Nuovo obiettivo:{' '}
                        <strong className="font-mono text-emerald-200">{draftPreviewSummary}</strong>
                      </span>
                    </div>

                    {/* Optional Note */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-bold text-zinc-400 flex items-center gap-1">
                          <StickyNote className="w-3 h-3 text-amber-400" />
                          <span>Nota per il prossimo allenamento (opzionale)</span>
                        </label>
                        {draftNote.trim().length > 0 && (
                          <button
                            type="button"
                            onClick={() => setDraftNote('')}
                            className="text-[11px] text-zinc-400 hover:text-rose-400 cursor-pointer"
                          >
                            Rimuovi nota
                          </button>
                        )}
                      </div>
                      <textarea
                        rows={2}
                        value={draftNote}
                        onChange={(e) => setDraftNote(e.target.value)}
                        placeholder="Es. solo se chiudo bene l'ultima serie senza compensi, altrimenti rimando..."
                        className="w-full bg-zinc-950 border border-zinc-700 focus:border-amber-500 rounded-xl px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none resize-none"
                      />
                    </div>

                    {/* Footer Buttons */}
                    <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                      {plan ? (
                        <button
                          type="button"
                          onClick={() => handleDeletePlan(exercise.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-950/30 hover:bg-rose-950/60 border border-rose-500/35 text-rose-300 text-xs font-bold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Rimuovi piano</span>
                        </button>
                      ) : (
                        <span />
                      )}

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingExerciseId(null)}
                          className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs font-semibold cursor-pointer"
                        >
                          Annulla
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSavePlan(exercise)}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-black cursor-pointer"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>Salva piano</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
