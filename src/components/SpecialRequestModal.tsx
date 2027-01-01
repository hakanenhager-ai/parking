import { useState } from 'react';
import { CalendarPlus, X, Zap } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getDayAfterTomorrowDateStr } from '../utils/dateUtils';

interface SpecialRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { date: string; needsEvCharging: boolean; reason: string }) => void;
}

export function SpecialRequestModal({ isOpen, onClose, onSubmit }: SpecialRequestModalProps) {
  const { t } = useLanguage();
  const minDate = getDayAfterTomorrowDateStr();
  const [date, setDate] = useState(minDate);
  const [needsEvCharging, setNeedsEvCharging] = useState(false);
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || date < minDate) {
      setError(t.srDateError);
      return;
    }
    if (!reason.trim()) {
      setError(t.srReasonError);
      return;
    }

    onSubmit({
      date,
      needsEvCharging,
      reason: reason.trim(),
    });
    setReason('');
    setNeedsEvCharging(false);
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <CalendarPlus className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">{t.srModalTitle}</h3>
              <p className="text-xs text-slate-500">{t.srModalSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label={t.abortBtn}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="sr-date" className="block text-sm font-medium text-slate-700">
              {t.desiredDate}
            </label>
            <input
              id="sr-date"
              type="date"
              min={minDate}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              required
            />
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 transition-colors hover:bg-slate-100/70">
            <input
              type="checkbox"
              checked={needsEvCharging}
              onChange={(e) => setNeedsEvCharging(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
              <Zap className="h-4 w-4 text-emerald-600" />
              {t.needEvLabel}
            </div>
          </label>

          <div>
            <label htmlFor="sr-reason" className="block text-sm font-medium text-slate-700">
              {t.reasonLabel}
            </label>
            <textarea
              id="sr-reason"
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={t.reasonPlaceholder}
              className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
              required
            />
          </div>

          {error && (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {t.abortBtn}
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
            >
              {t.sendRequestBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
