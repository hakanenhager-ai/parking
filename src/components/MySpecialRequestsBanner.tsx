import { CalendarClock, CheckCircle2, Clock, XCircle, Zap } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { SpecialRequest } from '../types/parking';
import { formatSwedishDateLong, getTomorrowDateStr } from '../utils/dateUtils';

interface MySpecialRequestsBannerProps {
  requests: SpecialRequest[];
}

export function MySpecialRequestsBanner({ requests }: MySpecialRequestsBannerProps) {
  const { locale, t } = useLanguage();
  const tomorrow = getTomorrowDateStr();

  const futureRequests = requests
    .filter((r) => r.date > tomorrow)
    .sort((a, b) => a.date.localeCompare(b.date));

  if (futureRequests.length === 0) return null;

  return (
    <section className="rounded-2xl border border-indigo-200 bg-white p-3.5 shadow-xs">
      <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-indigo-900 uppercase">
        <CalendarClock className="h-4 w-4 text-indigo-600" />
        {t.yourSpecialRequests}
      </div>

      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {futureRequests.map((req) => (
          <div
            key={req.id}
            className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 ${
              req.status === 'approved'
                ? 'border-emerald-300 bg-emerald-50/70'
                : req.status === 'rejected'
                ? 'border-rose-200 bg-rose-50/60'
                : 'border-amber-200 bg-amber-50/70'
            }`}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-900">
                  {formatSwedishDateLong(req.date, locale)}
                </span>
                {req.needsEvCharging && (
                  <span className="inline-flex items-center gap-0.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                    <Zap className="h-2.5 w-2.5" />
                    {t.evShort}
                  </span>
                )}
              </div>
              <p className="mt-0.5 truncate text-[11px] text-slate-600" title={req.reason}>
                {req.reason}
              </p>
            </div>

            <div className="shrink-0">
              {req.status === 'pending' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                  <Clock className="h-3 w-3" />
                  {t.srWaiting}
                </span>
              )}
              {req.status === 'approved' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                  <CheckCircle2 className="h-3 w-3" />
                  {t.srApproved(req.assignedSpotId)}
                </span>
              )}
              {req.status === 'rejected' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-1 text-[11px] font-semibold text-rose-800">
                  <XCircle className="h-3 w-3" />
                  {t.srRejected}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
