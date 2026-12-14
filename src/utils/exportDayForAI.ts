import { WorkoutDay, WorkoutSessionLogs } from '../types/workout';

export function formatWorkoutDayForAI(
  day: WorkoutDay,
  logs: WorkoutSessionLogs,
  bodyWeight: string
): string {
  const lines: string[] = [];

  lines.push(`# SCHEDA PALESTRA — ${day.dayName.toUpperCase()}`);
  lines.push(`Titolo: ${day.title}`);
  lines.push(`Focus: ${day.subtitle}`);
  lines.push(`Durata stimata: ${day.estimatedDuration}`);
  if (bodyWeight) {
    lines.push(`Peso corporeo attuale: ${bodyWeight} kg`);
  }
  lines.push('');

  day.exercises.forEach((ex, index) => {
    lines.push(`---`);
    lines.push(`## ${index + 1}. ${ex.name}`);
    lines.push(`Categoria: ${ex.category} | Prescrizione: ${ex.prescription}`);
    if (ex.targetMuscles.length > 0) {
      lines.push(`Muscoli coinvolti: ${ex.targetMuscles.join(', ')}`);
    }
    if (ex.isSuperset && ex.supersetNote) {
      lines.push(`Superset: ${ex.supersetNote}`);
    }
    if (ex.weightNote) {
      lines.push(`Note carico: ${ex.weightNote}`);
    }

    const exLogs = logs[ex.id];
    if (exLogs && exLogs.length > 0) {
      if (ex.isTimeBased) {
        const log = exLogs[0];
        const parts: string[] = [];
        if (log?.reps) parts.push(`Durata/Target: ${log.reps}`);
        if (log?.weight) parts.push(`Dettaglio/Livello: ${log.weight}`);
        if (log?.completed) parts.push(`Stato: Completato`);
        if (parts.length > 0) {
          lines.push(`Dati sessione salvati: ${parts.join(' • ')}`);
        }
      } else {
        const setsSummary = exLogs.slice(0, ex.setsCount).map((s, idx) => {
          const repsPart = s.reps ? `${s.reps} reps` : '-';
          const weightPart = s.weight ? `${s.weight} kg` : 'peso n/d';
          const donePart = s.completed ? ' [✓]' : '';
          return `S${idx + 1}: ${repsPart} x ${weightPart}${donePart}`;
        });
        if (setsSummary.length > 0) {
          lines.push(`Carichi e serie attuali: ${setsSummary.join(' | ')}`);
        }
      }
    }

    lines.push(`Recupero: ${ex.defaultRestSeconds > 0 ? `${ex.defaultRestSeconds} sec` : 'Nessuno / Fine scheda'}`);
    lines.push(`Presa e assetto: ${ex.gripType}`);
    lines.push(`Descrizione e setup: ${ex.setupDescription}`);

    if (ex.executionSteps.length > 0) {
      lines.push('');
      lines.push('Come si esegue (step by step):');
      ex.executionSteps.forEach((step) => {
        lines.push(`- ${step}`);
      });
    }

    if (ex.keyTips.length > 0) {
      lines.push('');
      lines.push('Trucchi e accortezze:');
      ex.keyTips.forEach((tip) => {
        lines.push(`- ${tip}`);
      });
    }

    if (ex.commonMistakes.length > 0) {
      lines.push('');
      lines.push('Errori comuni da evitare:');
      ex.commonMistakes.forEach((err) => {
        lines.push(`- ${err}`);
      });
    }

    if (ex.detailedSections && ex.detailedSections.length > 0) {
      ex.detailedSections.forEach((sec) => {
        lines.push('');
        lines.push(`${sec.title}:`);
        sec.items.forEach((item) => {
          lines.push(`- ${item}`);
        });
      });
    }

    lines.push('');
  });

  return lines.join('\n').trim();
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below if clipboard API is blocked in iframe
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
