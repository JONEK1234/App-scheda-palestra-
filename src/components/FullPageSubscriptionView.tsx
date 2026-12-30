import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  CreditCard,
  Clock,
  RefreshCw,
  Edit3,
  Save,
  Trash2,
  AlertTriangle,
  Sparkles,
  Check,
  History,
  X,
} from 'lucide-react';
import { GymRenewalRecord, GymSubscriptionState } from '../types/workout';
import {
  getTodayISO,
  addCalendarMonths,
  formatItalianDateLong,
  formatItalianDateShort,
  formatItalianNumericDate,
  getDaysRemaining,
} from '../utils/subscriptionDates';

interface FullPageSubscriptionViewProps {
  subscription: GymSubscriptionState;
  onUpdateSubscription: (next: GymSubscriptionState) => void;
  onBackToWorkout: () => void;
}

interface PlanOption {
  months: number;
  label: string;
  subtitle: string;
  accentClass: string;
  activeBorderClass: string;
  badgeClass: string;
}

const THREE_MAIN_PLANS: PlanOption[] = [
  {
    months: 1,
    label: '1 Mese',
    subtitle: 'Piano Mensile',
    accentClass: 'text-emerald-400',
    activeBorderClass: 'border-emerald-500 bg-emerald-950/40 ring-1 ring-emerald-500/50',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  },
  {
    months: 3,
    label: '3 Mesi',
    subtitle: 'Piano Trimestrale',
    accentClass: 'text-amber-400',
    activeBorderClass: 'border-amber-500 bg-amber-950/40 ring-1 ring-amber-500/50',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  },
  {
    months: 6,
    label: '6 Mesi',
    subtitle: 'Piano Semestrale',
    accentClass: 'text-blue-400',
    activeBorderClass: 'border-blue-500 bg-blue-950/40 ring-1 ring-blue-500/50',
    badgeClass: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  },
];

export const FullPageSubscriptionView: React.FC<FullPageSubscriptionViewProps> = ({
  subscription,
  onUpdateSubscription,
  onBackToWorkout,
}) => {
  const todayISO = getTodayISO();
  const daysRemaining = getDaysRemaining(subscription.expiryDate);

  // Renewal state: defaults automatically to today's real date
  const [renewalDateISO, setRenewalDateISO] = useState<string>(todayISO);
  const [selectedMonths, setSelectedMonths] = useState<number>(1);
  const [renewalNotes, setRenewalNotes] = useState<string>('');
  const [justRenewedMessage, setJustRenewedMessage] = useState<string | null>(null);

  // Manual expiry date edit state
  const [isEditingExpiry, setIsEditingExpiry] = useState(false);
  const [manualExpiryISO, setManualExpiryISO] = useState(subscription.expiryDate);
  const [manualPlanLabel, setManualPlanLabel] = useState(
    subscription.activePlanLabel || 'Abbonamento Palestra'
  );

  // Inline delete confirmation for history items
  const [deletingRecordId, setDeletingRecordId] = useState<string | null>(null);

  const previewNewExpiryISO = addCalendarMonths(renewalDateISO || todayISO, selectedMonths);

  const selectedPlanLabel =
    selectedMonths === 1
      ? 'Piano 1 Mese'
      : selectedMonths === 3
      ? 'Piano 3 Mesi'
      : selectedMonths === 6
      ? 'Piano 6 Mesi'
      : 'Piano 12 Mesi';

  const handleConfirmRenewal = (e: React.FormEvent) => {
    e.preventDefault();
    const startISO = renewalDateISO || getTodayISO();
    const newExpiryISO = addCalendarMonths(startISO, selectedMonths);

    const record: GymRenewalRecord = {
      id: `ren_${Date.now()}`,
      planMonths: selectedMonths,
      planLabel: selectedPlanLabel,
      renewedDate: startISO,
      previousExpiryDate: subscription.expiryDate,
      newExpiryDate: newExpiryISO,
      notes: renewalNotes.trim() || undefined,
      createdAt: Date.now(),
    };

    onUpdateSubscription({
      expiryDate: newExpiryISO,
      activePlanLabel: selectedPlanLabel,
      history: [record, ...subscription.history],
    });

    setManualExpiryISO(newExpiryISO);
    setManualPlanLabel(selectedPlanLabel);
    setRenewalNotes('');
    setJustRenewedMessage(
      `Abbonamento rinnovato (${selectedPlanLabel})! Nuova scadenza: ${formatItalianDateLong(newExpiryISO)}.`
    );
    setTimeout(() => setJustRenewedMessage(null), 5000);
  };

  const handleSaveManualExpiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualExpiryISO) return;
    onUpdateSubscription({
      ...subscription,
      expiryDate: manualExpiryISO,
      activePlanLabel: manualPlanLabel.trim() || 'Abbonamento Palestra',
    });
    setIsEditingExpiry(false);
  };

  const handleDeleteHistoryRecord = (id: string) => {
    onUpdateSubscription({
      ...subscription,
      history: subscription.history.filter((r) => r.id !== id),
    });
    setDeletingRecordId(null);
  };

  // Status badge computation
  const isExpired = daysRemaining < 0;
  const isExpiringToday = daysRemaining === 0;
  const isExpiringSoon = daysRemaining > 0 && daysRemaining <= 7;

  return (
    <div
      className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col overflow-y-auto selection:bg-red-600 selection:text-white"
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      {/* Top Sticky Navigation Header */}
      <header className="sticky top-0 z-30 bg-zinc-950/95 border-b border-zinc-800 backdrop-blur-md px-4 sm:px-6 pb-3.5 safe-top-header shrink-0 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToWorkout}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-200 hover:text-white text-xs font-bold transition active:scale-95 cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 text-red-500 stroke-[2.5]" />
            <span>← Torna alla Scheda</span>
          </button>

          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-600/20 text-red-400 border border-red-500/30">
            Abbonamento Palestra
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-24">
        {/* Success Banner */}
        {justRenewedMessage && (
          <div className="rounded-2xl bg-emerald-950/60 border border-emerald-500/50 p-4 flex items-center gap-3 text-emerald-200 text-xs sm:text-sm font-bold shadow-lg animate-fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{justRenewedMessage}</span>
          </div>
        )}

        {/* 1. CURRENT SUBSCRIPTION STATUS HERO CARD */}
        <div className="relative rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-950 to-black border border-zinc-800 p-6 sm:p-8 shadow-2xl overflow-hidden">
          <div
            className={`absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none ${
              isExpired ? 'bg-red-600' : isExpiringSoon ? 'bg-amber-500' : 'bg-emerald-500'
            }`}
          />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-zinc-800 text-zinc-300 border border-zinc-700">
                  {subscription.activePlanLabel || 'Abbonamento Palestra'}
                </span>

                {isExpired ? (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-500/20 text-red-400 border border-red-500/40 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    <span>Scaduto da {Math.abs(daysRemaining)} {Math.abs(daysRemaining) === 1 ? 'giorno' : 'giorni'}</span>
                  </span>
                ) : isExpiringToday ? (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-500/20 text-red-300 border border-red-500/40 flex items-center gap-1 animate-pulse">
                    <Clock className="w-3 h-3" />
                    <span>Scade Oggi!</span>
                  </span>
                ) : isExpiringSoon ? (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>Scade tra {daysRemaining} {daysRemaining === 1 ? 'giorno' : 'giorni'}</span>
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Attivo • {daysRemaining} giorni rimasti</span>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 pt-1">
                <div className="w-11 h-11 rounded-2xl bg-red-600/15 border border-red-500/30 flex items-center justify-center text-red-400 shrink-0">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">
                    Data di Scadenza Abbonamento
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    {formatItalianDateLong(subscription.expiryDate)}
                  </h1>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setManualExpiryISO(subscription.expiryDate);
                setManualPlanLabel(subscription.activePlanLabel || 'Abbonamento Palestra');
                setIsEditingExpiry(!isEditingExpiry);
              }}
              className="self-start sm:self-center inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-bold transition active:scale-95 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-amber-400" />
              <span>{isEditingExpiry ? 'Chiudi Modifica' : 'Modifica Data Manuale'}</span>
            </button>
          </div>

          {/* Inline Manual Date Editor */}
          {isEditingExpiry && (
            <form
              onSubmit={handleSaveManualExpiry}
              className="mt-5 pt-5 border-t border-zinc-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end animate-fade-in"
            >
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                  Nuova Data Scadenza
                </label>
                <input
                  type="date"
                  required
                  value={manualExpiryISO}
                  onChange={(e) => setManualExpiryISO(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-500 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                  Nome Piano / Etichetta
                </label>
                <input
                  type="text"
                  value={manualPlanLabel}
                  onChange={(e) => setManualPlanLabel(e.target.value)}
                  placeholder="Es. Abbonamento Palestra"
                  className="w-full bg-zinc-900 border border-zinc-700 focus:border-amber-500 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-black text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Salva Data</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingExpiry(false)}
                  className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* 2. RINNOVO ABBONAMENTO (AUTOMATICALLY PICKS TODAY + 3 PLANS) */}
        <form
          onSubmit={handleConfirmRenewal}
          className="rounded-3xl bg-zinc-950 border border-zinc-800 p-5 sm:p-7 space-y-6 shadow-xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-black text-white tracking-tight">
                  Rinnova Abbonamento Palestra
                </h2>
                <p className="text-xs text-zinc-400">
                  Prende automaticamente la data di oggi e calcola la nuova scadenza in base al piano scelto.
                </p>
              </div>
            </div>
          </div>

          {/* Step 1: Renewal Start Date (auto today, adjustable if needed) */}
          <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Giorno del Rinnovo (Automatico)</span>
              </span>
              <p className="text-xs text-zinc-300 mt-0.5">
                Il calcolo parte dal giorno{' '}
                <strong className="text-white">
                  {formatItalianDateLong(renewalDateISO || todayISO)}
                </strong>
                {renewalDateISO === todayISO ? ' (Oggi)' : ''}.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <input
                type="date"
                value={renewalDateISO}
                onChange={(e) => setRenewalDateISO(e.target.value || todayISO)}
                className="bg-zinc-950 border border-zinc-700 focus:border-emerald-500 rounded-xl px-3 py-1.5 text-xs font-mono text-white focus:outline-none cursor-pointer"
              />
              {renewalDateISO !== todayISO && (
                <button
                  type="button"
                  onClick={() => setRenewalDateISO(todayISO)}
                  className="px-2.5 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-emerald-400 text-xs font-bold cursor-pointer"
                >
                  Oggi
                </button>
              )}
            </div>
          </div>

          {/* Step 2: Select Plan (3 Main Plans side-by-side + optional 12 Months) */}
          <div className="space-y-3">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400">
              Scegli il Piano di Rinnovo:
            </span>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
              {THREE_MAIN_PLANS.map((plan) => {
                const isSelected = selectedMonths === plan.months;
                const planExpiryISO = addCalendarMonths(renewalDateISO || todayISO, plan.months);

                return (
                  <button
                    key={plan.months}
                    type="button"
                    onClick={() => setSelectedMonths(plan.months)}
                    className={`p-3.5 sm:p-5 rounded-2xl border transition-all duration-200 text-left cursor-pointer flex flex-col justify-between gap-2.5 relative ${
                      isSelected
                        ? plan.activeBorderClass
                        : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${plan.badgeClass}`}
                      >
                        {plan.subtitle}
                      </span>
                      {isSelected && (
                        <Check className={`w-4 h-4 shrink-0 ${plan.accentClass}`} />
                      )}
                    </div>

                    <div>
                      <span className="text-base sm:text-xl font-black text-white block">
                        {plan.label}
                      </span>
                      <span className="text-[10px] sm:text-xs text-zinc-400 block mt-1">
                        Scade il:
                      </span>
                      <span className={`text-xs sm:text-sm font-bold block ${plan.accentClass}`}>
                        {formatItalianDateShort(planExpiryISO)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Optional 12-Month (Annual) quick chip */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => setSelectedMonths(12)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer flex items-center gap-2 ${
                  selectedMonths === 12
                    ? 'bg-purple-950/40 border-purple-500 text-purple-300'
                    : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                <CreditCard className="w-3.5 h-3.5 text-purple-400" />
                <span>Piano Annuale (12 Mesi)</span>
                <span className="font-mono text-[11px] opacity-80">
                  → {formatItalianDateShort(addCalendarMonths(renewalDateISO || todayISO, 12))}
                </span>
              </button>
            </div>
          </div>

          {/* Optional Note */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
              Nota Rinnovo (Opzionale)
            </label>
            <input
              type="text"
              value={renewalNotes}
              onChange={(e) => setRenewalNotes(e.target.value)}
              placeholder="Es. Rinnovato in segreteria, quota mensile pagata..."
              className="w-full bg-zinc-900 border border-zinc-800 focus:border-emerald-500 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none"
            />
          </div>

          {/* Preview & Confirm Button */}
          <div className="rounded-2xl bg-gradient-to-r from-emerald-950/50 via-zinc-900 to-zinc-900 border border-emerald-500/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block">
                Riepilogo Nuova Scadenza
              </span>
              <div className="text-sm sm:text-base font-black text-white mt-0.5">
                {selectedPlanLabel} • Scadrà il{' '}
                <span className="text-emerald-400">
                  {formatItalianDateLong(previewNewExpiryISO)}
                </span>
              </div>
              <span className="text-[11px] text-zinc-400">
                Dal {formatItalianNumericDate(renewalDateISO || todayISO)} al{' '}
                {formatItalianNumericDate(previewNewExpiryISO)}
              </span>
            </div>

            <button
              type="submit"
              className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs sm:text-sm transition shadow-lg shadow-emerald-950/40 flex items-center justify-center gap-2 cursor-pointer active:scale-95 shrink-0"
            >
              <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
              <span>Conferma Rinnovo</span>
            </button>
          </div>
        </form>

        {/* 3. STORICO RINNOVI */}
        <div className="rounded-3xl bg-zinc-950 border border-zinc-800 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black uppercase tracking-wider text-zinc-300 flex items-center gap-2">
              <History className="w-4 h-4 text-amber-400" />
              <span>Storico Rinnovi Abbonamento ({subscription.history.length})</span>
            </h3>
          </div>

          {subscription.history.length === 0 ? (
            <div className="text-center py-8 rounded-2xl bg-zinc-900/40 border border-zinc-900 text-xs text-zinc-500">
              Nessun rinnovo ancora registrato. Quando rinnoverai il tuo abbonamento, lo storico apparirà qui.
            </div>
          ) : (
            <div className="space-y-3">
              {subscription.history.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {rec.planLabel}
                      </span>
                      <span className="text-xs font-bold text-white">
                        Rinnovato il {formatItalianNumericDate(rec.renewedDate)}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-300">
                      Nuova scadenza:{' '}
                      <strong className="text-emerald-400">
                        {formatItalianDateLong(rec.newExpiryDate)}
                      </strong>{' '}
                      <span className="text-zinc-500">
                        (precedente: {formatItalianNumericDate(rec.previousExpiryDate)})
                      </span>
                    </p>
                    {rec.notes && (
                      <p className="text-[11px] text-zinc-400 italic">"{rec.notes}"</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    {deletingRecordId === rec.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleDeleteHistoryRecord(rec.id)}
                          className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white text-[11px] font-bold cursor-pointer"
                        >
                          Elimina
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingRecordId(null)}
                          className="px-2.5 py-1 rounded-lg bg-zinc-800 text-zinc-300 text-[11px] font-semibold cursor-pointer"
                        >
                          Annulla
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDeletingRecordId(rec.id)}
                        className="p-2 rounded-xl bg-zinc-900 hover:bg-red-950/40 border border-zinc-800 hover:border-red-500/40 text-zinc-400 hover:text-red-400 transition cursor-pointer"
                        title="Rimuovi dallo storico"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
