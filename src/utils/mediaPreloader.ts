import { DayOfWeekId, Exercise, WorkoutDay } from '../types/workout';

const preloadedUrls = new Set<string>();
const MEDIA_CACHE_NAME = 'ironroutine-media-v1';

export function extractYoutubeId(url: string): string | null {
  if (!url) return null;
  const match = url.match(/(?:embed\/|shorts\/|v=|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
  return match ? match[1] : null;
}

function warmImageUrl(url: string): Promise<void> {
  if (!url || preloadedUrls.has(url)) return Promise.resolve();
  preloadedUrls.add(url);

  return new Promise((resolve) => {
    // Also persist into Cache Storage if available (speeds up subsequent gym visits offline)
    if (typeof caches !== 'undefined' && url.startsWith('/assets/exercises/')) {
      caches
        .open(MEDIA_CACHE_NAME)
        .then((cache) =>
          cache.match(url).then((hit) => {
            if (!hit) {
              return cache.add(url).catch(() => {});
            }
          })
        )
        .catch(() => {});
    }

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve();
    img.onerror = () => {
      // Allow future retries if offline/failed
      preloadedUrls.delete(url);
      resolve();
    };
    img.src = url;
  });
}

export function getExerciseImageUrls(exercise: Exercise): string[] {
  const urls: string[] = [];
  if (exercise.referenceImages) {
    exercise.referenceImages.forEach((r) => {
      if (r.url) urls.push(r.url);
    });
  }
  if (exercise.progressionImages) {
    exercise.progressionImages.forEach((p) => {
      if (p.url) urls.push(p.url);
    });
  }
  return urls;
}

export function preloadExerciseMedia(exercise: Exercise): void {
  const imgs = getExerciseImageUrls(exercise);
  imgs.forEach((u) => {
    void warmImageUrl(u);
  });

  // Preload lightweight YouTube thumbnail when online
  if (typeof navigator === 'undefined' || navigator.onLine) {
    const videos =
      exercise.extraVideos && exercise.extraVideos.length > 0
        ? exercise.extraVideos
        : [{ url: exercise.videoTutorialUrl }];
    videos.forEach((v) => {
      const id = extractYoutubeId(v.url);
      if (id) {
        void warmImageUrl(`https://i.ytimg.com/vi/${id}/mqdefault.jpg`);
      }
    });
  }
}

/**
 * Progressively warms images for the active workout day first (in small batches of 3
 * so mobile connections aren't congested), then gently caches the remaining days when idle.
 */
export function preloadWorkoutDaysMedia(
  days: WorkoutDay[],
  priorityDayId: DayOfWeekId
): () => void {
  let cancelled = false;

  const activeDay = days.find((d) => d.id === priorityDayId);
  const otherDays = days.filter((d) => d.id !== priorityDayId);

  const priorityUrls: string[] = [];
  const secondaryUrls: string[] = [];

  if (activeDay) {
    activeDay.exercises.forEach((ex) => {
      priorityUrls.push(...getExerciseImageUrls(ex));
    });
  }

  otherDays.forEach((day) => {
    day.exercises.forEach((ex) => {
      secondaryUrls.push(...getExerciseImageUrls(ex));
    });
  });

  const runBatches = async (urls: string[], batchSize: number, delayMs: number) => {
    for (let i = 0; i < urls.length; i += batchSize) {
      if (cancelled) return;
      const chunk = urls.slice(i, i + batchSize);
      await Promise.all(chunk.map((u) => warmImageUrl(u)));
      if (delayMs > 0 && i + batchSize < urls.length) {
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
  };

  // Start priority day immediately, then idle-cache the rest
  runBatches(priorityUrls, 3, 60).then(() => {
    if (cancelled || secondaryUrls.length === 0) return;
    // Skip heavy background fetches on 2G / Save-Data mode
    const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || conn?.effectiveType === '2g' || conn?.effectiveType === 'slow-2g') {
      return;
    }

    const scheduleIdle =
      typeof window !== 'undefined' && 'requestIdleCallback' in window
        ? (cb: () => void) => (window as unknown as { requestIdleCallback: (fn: () => void) => number }).requestIdleCallback(cb)
        : (cb: () => void) => window.setTimeout(cb, 1200);

    scheduleIdle(() => {
      if (!cancelled) {
        void runBatches(secondaryUrls, 2, 150);
      }
    });
  });

  return () => {
    cancelled = true;
  };
}
