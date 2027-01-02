import { useMemo, useState } from 'react';
import {
  Ban,
  BellRing,
  Building2,
  Check,
  Clock,
  Download,
  FastForward,
  Plus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { AppState, Site, SpecialRequest, SpotType, User } from '../types/parking';
import {
  computeBillingSummary,
  exportBillingToExcel,
  getAvailableSpotsForDate,
  getSpotAvailability,
} from '../services/parkingLogic';
import {
  COMMON_TIMEZONES,
  formatMonthSwedish,
  formatSwedishDate,
  formatSwedishDateLong,
  getMonthKey,
  getSiteLocalTime,
  getTodayDateStr,
  getTomorrowDateStr,
} from '../utils/dateUtils';

interface AdminViewProps {
  state: AppState;
  activeSite: Site;
  currentUser: User;
  onSwitchToAdmin: () => void;
  onSimulateNewWeek: () => void;
  onResetTestData: () => void;
  onApproveRequest: (requestId: string, spotId: string) => void;
  onRejectRequest: (requestId: string) => void;
  onAssignPermanentOwner: (spotId: string, ownerId: string | null) => void;
  onUpdateSiteTimezone: (siteId: string, timezone: string) => void;
  onUpdateSiteAdmin: (siteId: string, adminUserId: string) => void;
  onCreateSite: (name: string, timezone: string, adminUserId: string) => void;
  onAddSpot: (siteId: string, spotName: string, type: SpotType) => void;
  onCloseSpotFromDate: (siteId: string, spotId: string, closedFromDate: string) => void;
  onReactivateSpot: (siteId: string, spotId: string) => void;
  onTestBookingNotification: () => void;
  onTestMondayNotification: () => void;
}

export function AdminView({
  state,
  activeSite,
  currentUser,
  onSwitchToAdmin,
  onSimulateNewWeek,
  onResetTestData,
  onApproveRequest,
  onRejectRequest,
  onAssignPermanentOwner,
  onUpdateSiteTimezone,
  onUpdateSiteAdmin,
  onCreateSite,
  onAddSpot,
  onCloseSpotFromDate,
  onReactivateSpot,
  onTestBookingNotification,
  onTestMondayNotification,
}: AdminViewProps) {
  const { locale, t } = useLanguage();
  const today = getTodayDateStr();
  const tomorrow = getTomorrowDateStr();

  const isSuperadmin = currentUser.role === 'superadmin';
  const isSiteAdmin = isSuperadmin || activeSite.adminUserIds.includes(currentUser.id);

  // Special request approve modal
  const [approvingReq, setApprovingReq] = useState<SpecialRequest | null>(null);
  const [selectedSpotId, setSelectedSpotId] = useState<string>('');
  const [monthFilter, setMonthFilter] = useState<string>('all');

  // Superadmin: Create new site form
  const [newSiteName, setNewSiteName] = useState('');
  const [newSiteTimezone, setNewSiteTimezone] = useState('Europe/Paris');
  const [newSiteAdminId, setNewSiteAdminId] = useState('u-admin');

  // Site Admin: Add new spot form
  const [newSpotName, setNewSpotName] = useState('');
  const [newSpotType, setNewSpotType] = useState<SpotType>('standard');

  // Site Admin: Close spot modal
  const [closingSpotId, setClosingSpotId] = useState<string | null>(null);
  const [closeDate, setCloseDate] = useState(today);

  const siteSpots = useMemo(
    () => state.spots.filter((s) => s.siteId === activeSite.id),
    [state.spots, activeSite.id]
  );
  const siteBookings = useMemo(
    () => state.bookings.filter((b) => b.siteId === activeSite.id),
    [state.bookings, activeSite.id]
  );
  const siteRequests = useMemo(
    () => state.specialRequests.filter((r) => r.siteId === activeSite.id),
    [state.specialRequests, activeSite.id]
  );

  const availableMonths = useMemo(() => {
    const keys = new Set<string>();
    siteBookings.forEach((b) => keys.add(getMonthKey(b.date)));
    return Array.from(keys).sort((a, b) => b.localeCompare(a));
  }, [siteBookings]);

  const billingRows = useMemo(
    () => computeBillingSummary(siteBookings, monthFilter),
    [siteBookings, monthFilter]
  );

  if (!isSiteAdmin) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-slate-900">{t.adminAuthRequired}</h2>
        <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">{t.adminAuthDesc}</p>
        <button
          type="button"
          onClick={onSwitchToAdmin}
          className="cursor-pointer mt-5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
        >
          {t.switchToAdminBtn}
        </button>
      </div>
    );
  }

  const pendingRequests = siteRequests.filter((r) => r.status === 'pending');
  const handledRequests = siteRequests.filter((r) => r.status !== 'pending');
  const siteTime = getSiteLocalTime(activeSite.timezone);

  const openApproveDialog = (req: SpecialRequest) => {
    const freeSpots = getAvailableSpotsForDate(state, req.date, activeSite.id);
    const preferred =
      req.needsEvCharging && freeSpots.some((s) => s.type === 'ev')
        ? freeSpots.find((s) => s.type === 'ev')?.id ?? ''
        : freeSpots[0]?.id ?? '';
    setSelectedSpotId(preferred);
    setApprovingReq(req);
  };

  const handleConfirmApprove = () => {
    if (!approvingReq || !selectedSpotId) return;
    onApproveRequest(approvingReq.id, selectedSpotId);
    setApprovingReq(null);
    setSelectedSpotId('');
  };

  const handleCreateSiteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSiteName.trim()) return;
    onCreateSite(newSiteName.trim(), newSiteTimezone, newSiteAdminId);
    setNewSiteName('');
  };

  const handleAddSpotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSpotName.trim()) return;
    onAddSpot(activeSite.id, newSpotName.trim(), newSpotType);
    setNewSpotName('');
  };

  const periodLabel =
    monthFilter === 'all' ? t.allPeriods : formatMonthSwedish(monthFilter, locale);

  return (
    <div className="space-y-8">
      {/* SUPERADMIN SECTION */}
      {isSuperadmin && (
        <section className="rounded-2xl border-2 border-indigo-200 bg-indigo-50/40 p-5 shadow-xs">
          <div className="flex items-center gap-2.5 border-b border-indigo-200/70 pb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">{t.superadminTitle}</h2>
              <p className="text-xs text-slate-600">{t.superadminSubtitle}</p>
            </div>
          </div>

          {/* Create new site */}
          <form
            onSubmit={handleCreateSiteSubmit}
            className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-indigo-200/80 bg-white p-4 sm:grid-cols-4 sm:items-end"
          >
            <div>
              <label htmlFor="new-site-name" className="block text-xs font-semibold text-slate-700">
                {t.siteNameLabel}
              </label>
              <input
                id="new-site-name"
                type="text"
                value={newSiteName}
                onChange={(e) => setNewSiteName(e.target.value)}
                placeholder={t.siteNamePlaceholder}
                required
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="new-site-tz" className="block text-xs font-semibold text-slate-700">
                {t.siteTimezoneLabel}
              </label>
              <select
                id="new-site-tz"
                value={newSiteTimezone}
                onChange={(e) => setNewSiteTimezone(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              >
                {COMMON_TIMEZONES.map((tz) => (
                  <option key={tz.value} value={tz.value}>
                    {tz.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="new-site-admin" className="block text-xs font-semibold text-slate-700">
                {t.siteAdminLabel}
              </label>
              <select
                id="new-site-admin"
                value={newSiteAdminId}
                onChange={(e) => setNewSiteAdminId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              >
                {state.users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="cursor-pointer inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              {t.createSiteBtn}
            </button>
          </form>

          {/* Existing sites & appointed admins */}
          <div className="mt-4 overflow-x-auto rounded-xl border border-indigo-200/80 bg-white p-3">
            <p className="mb-2 text-xs font-bold text-slate-700 uppercase">{t.manageSitesTitle}</p>
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase">
                  <th className="py-2 pr-4">{t.siteNameLabel}</th>
                  <th className="py-2 pr-4">{t.siteTimezoneLabel}</th>
                  <th className="py-2">{t.siteAdminsCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {state.sites.map((site) => (
                  <tr key={site.id}>
                    <td className="py-2.5 pr-4 font-bold text-slate-900">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 text-indigo-600" />
                        {site.name}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4">
                      <select
                        aria-label={`${t.siteTimezoneLabel} ${site.name}`}
                        value={site.timezone}
                        onChange={(e) => onUpdateSiteTimezone(site.id, e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-800"
                      >
                        {COMMON_TIMEZONES.map((tz) => (
                          <option key={tz.value} value={tz.value}>
                            {tz.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2.5">
                      <select
                        aria-label={`${t.siteAdminLabel} ${site.name}`}
                        value={site.adminUserIds[0] ?? ''}
                        onChange={(e) => onUpdateSiteAdmin(site.id, e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-800"
                      >
                        {state.users.map((u) => (
                          <option key={u.id} value={u.id}>
                            {u.name}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Top Admin Tools & Site Timezone Settings */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {t.adminPanelTitle} · {activeSite.name}
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">{t.adminPanelSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onSimulateNewWeek}
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-amber-600"
            >
              <FastForward className="h-4 w-4" />
              {t.simulateNewWeek}
            </button>

            <button
              type="button"
              onClick={onResetTestData}
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              {t.resetTestData}
            </button>
          </div>
        </div>

        {/* 07:15 Web Notification Test Buttons */}
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50/50 px-4 py-2.5">
          <BellRing className="h-4 w-4 text-indigo-600" />
          <button
            type="button"
            onClick={onTestBookingNotification}
            className="cursor-pointer rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50"
          >
            {t.notifTestBookingBtn}
          </button>
          <button
            type="button"
            onClick={onTestMondayNotification}
            className="cursor-pointer rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50"
          >
            {t.notifTestMondayBtn}
          </button>
        </div>

        {/* Site Timezone Picker */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="flex items-center gap-2 text-xs text-slate-700">
            <Clock className="h-4 w-4 text-indigo-600" />
            <span className="font-semibold">{t.siteSettingsTitle(activeSite.name)}:</span>
            <span>{t.localTimeLabel(siteTime.formatted)}</span>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="active-site-tz" className="text-xs font-semibold text-slate-600">
              {t.siteTimezoneLabel}:
            </label>
            <select
              id="active-site-tz"
              value={activeSite.timezone}
              onChange={(e) => onUpdateSiteTimezone(activeSite.id, e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none"
            >
              {COMMON_TIMEZONES.map((tz) => (
                <option key={tz.value} value={tz.value}>
                  {tz.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 1. Inkomna Special Requests */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              {t.incomingRequestsTitle(pendingRequests.length)}
            </h3>
            <p className="text-xs text-slate-500">{t.incomingRequestsSubtitle}</p>
          </div>
        </div>

        {pendingRequests.length === 0 ? (
          <div className="py-6 text-center text-sm text-slate-500">{t.noPendingRequests}</div>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {pendingRequests.map((req) => (
              <div
                key={req.id}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-900">{req.userName}</span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-sm font-medium text-indigo-700">
                      {formatSwedishDateLong(req.date, locale)}
                    </span>
                    {req.needsEvCharging && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                        <Zap className="h-3 w-3" />
                        {t.wantsEvCharging}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600">{req.reason}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openApproveDialog(req)}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-emerald-700"
                  >
                    <Check className="h-3.5 w-3.5" />
                    {t.approveBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRejectRequest(req.id)}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                  >
                    <X className="h-3.5 w-3.5" />
                    {t.rejectBtn}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {handledRequests.length > 0 && (
          <div className="mt-4 border-t border-slate-100 pt-4">
            <p className="mb-2 text-xs font-semibold tracking-wide text-slate-400 uppercase">
              {t.previouslyHandled}
            </p>
            <div className="space-y-1.5">
              {handledRequests.map((req) => (
                <div
                  key={req.id}
                  className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600"
                >
                  <span>
                    <strong>{req.userName}</strong> – {formatSwedishDate(req.date, locale)} (
                    {req.reason})
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-semibold ${
                      req.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {req.status === 'approved'
                      ? t.approvedBadge(req.assignedSpotId)
                      : t.srRejected}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 2. Översikt över alla platser + Lägg till + Stäng/Aktivera */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              {t.spotsOverviewTitle(siteSpots.length)}
            </h3>
            <p className="text-xs text-slate-500">
              {t.spotsOverviewSubtitle(
                formatSwedishDate(today, locale),
                formatSwedishDate(tomorrow, locale)
              )}
            </p>
          </div>

          {/* Add new parking spot form */}
          <form onSubmit={handleAddSpotSubmit} className="flex flex-wrap items-end gap-2">
            <div>
              <label htmlFor="new-spot-name" className="block text-[11px] font-semibold text-slate-600">
                {t.spotNameLabel}
              </label>
              <input
                id="new-spot-name"
                type="text"
                value={newSpotName}
                onChange={(e) => setNewSpotName(e.target.value)}
                placeholder={t.spotNamePlaceholder}
                required
                className="mt-0.5 w-36 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="new-spot-type" className="block text-[11px] font-semibold text-slate-600">
                {t.spotTypeLabel}
              </label>
              <select
                id="new-spot-type"
                value={newSpotType}
                onChange={(e) => setNewSpotType(e.target.value as SpotType)}
                className="mt-0.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
              >
                <option value="standard">{t.typeStandard}</option>
                <option value="permanent">{t.typePermanent}</option>
                <option value="ev">{t.typeEv}</option>
              </select>
            </div>
            <button
              type="submit"
              className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700"
            >
              <Plus className="h-3.5 w-3.5" />
              {t.addSpotBtn}
            </button>
          </form>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                <th className="py-2.5 pr-4">{t.colSpot}</th>
                <th className="py-2.5 pr-4">{t.colType}</th>
                <th className="py-2.5 pr-4">{t.colOwner}</th>
                <th className="py-2.5 pr-4">{t.colWeekStatus}</th>
                <th className="py-2.5 pr-4">{t.colToday(formatSwedishDate(today, locale))}</th>
                <th className="py-2.5 pr-4">{t.colTomorrow(formatSwedishDate(tomorrow, locale))}</th>
                <th className="py-2.5 text-right">{t.colActions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {siteSpots.map((spot) => {
                const todayAvail = getSpotAvailability(spot, today, siteBookings, state.users);
                const tomorrowAvail = getSpotAvailability(
                  spot,
                  tomorrow,
                  siteBookings,
                  state.users
                );

                return (
                  <tr key={spot.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-bold text-slate-900">{spot.id}</td>
                    <td className="py-3 pr-4">
                      {spot.type === 'ev' ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                          <Zap className="h-3 w-3" />
                          {t.typeEv}
                        </span>
                      ) : spot.type === 'permanent' ? (
                        <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                          {t.typePermanent}
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                          {t.typeStandard}
                        </span>
                      )}
                    </td>

                    <td className="py-3 pr-4">
                      {spot.type === 'permanent' ? (
                        <select
                          aria-label={`${t.colOwner} ${spot.id}`}
                          value={spot.permanentOwnerId ?? ''}
                          onChange={(e) =>
                            onAssignPermanentOwner(spot.id, e.target.value || null)
                          }
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-indigo-500 focus:outline-none"
                        >
                          <option value="">{t.noOwnerOption}</option>
                          {state.users.map((u) => (
                            <option key={u.id} value={u.id}>
                              {u.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="text-xs text-slate-400">–</span>
                      )}
                    </td>

                    <td className="py-3 pr-4">
                      {spot.type === 'permanent' ? (
                        <span
                          className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            spot.weeklyStatus === 'confirmed'
                              ? 'bg-emerald-100 text-emerald-800'
                              : spot.weeklyStatus === 'released'
                              ? 'bg-slate-200 text-slate-700'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {spot.weeklyStatus === 'confirmed'
                            ? t.statusConfirmed
                            : spot.weeklyStatus === 'released'
                            ? t.statusReleased
                            : t.srWaiting}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">–</span>
                      )}
                    </td>

                    <td className="py-3 pr-4 text-xs">
                      {todayAvail.reason === 'closed' ? (
                        <span className="font-medium text-rose-600">{t.badgeClosed}</span>
                      ) : todayAvail.available ? (
                        <span className="font-medium text-emerald-700">{t.freeLabel}</span>
                      ) : (
                        <span className="font-medium text-slate-800">
                          {todayAvail.bookedBy}
                          {todayAvail.booking?.needsEvCharging && ' ⚡'}
                        </span>
                      )}
                    </td>

                    <td className="py-3 pr-4 text-xs">
                      {tomorrowAvail.reason === 'closed' ? (
                        <span className="font-medium text-rose-600">{t.badgeClosed}</span>
                      ) : tomorrowAvail.available ? (
                        <span className="font-medium text-emerald-700">{t.freeLabel}</span>
                      ) : (
                        <span className="font-medium text-slate-800">
                          {tomorrowAvail.bookedBy}
                          {tomorrowAvail.booking?.needsEvCharging && ' ⚡'}
                        </span>
                      )}
                    </td>

                    <td className="py-3 text-right text-xs">
                      {spot.closedFromDate ? (
                        <div className="inline-flex items-center gap-2">
                          <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-800">
                            {t.closedFromStatus(spot.closedFromDate)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onReactivateSpot(activeSite.id, spot.id)}
                            className="cursor-pointer rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100"
                          >
                            {t.reactivateSpotBtn}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setCloseDate(today);
                            setClosingSpotId(spot.id);
                          }}
                          className="cursor-pointer inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-100"
                        >
                          <Ban className="h-3 w-3" />
                          {t.closeSpotBtn}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Debiteringsunderlag & Export */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              {t.billingTitle} · {activeSite.name}
            </h3>
            <p className="text-xs text-slate-500">{t.billingSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label={t.allPeriods}
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:border-indigo-500 focus:outline-none"
            >
              <option value="all">{t.allPeriods}</option>
              {availableMonths.map((m) => (
                <option key={m} value={m}>
                  {formatMonthSwedish(m, locale)}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() =>
                exportBillingToExcel(billingRows, `${activeSite.name}-${periodLabel}`, {
                  username: t.colUsername,
                  standardDays: t.colStandardDays,
                  evDays: t.colEvDays,
                  totalDays: t.colTotalDays,
                  sheetName: t.billingTitle,
                })
              }
              className="cursor-pointer inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700"
            >
              <Download className="h-4 w-4" />
              {t.exportCsvBtn}
            </button>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[500px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                <th className="py-2.5 pr-4">{t.colUsername}</th>
                <th className="py-2.5 pr-4 text-right">{t.colStandardDays}</th>
                <th className="py-2.5 pr-4 text-right">{t.colEvDays}</th>
                <th className="py-2.5 text-right">{t.colTotalDays}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {billingRows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-sm text-slate-500">
                    {t.noBillingHistory}
                  </td>
                </tr>
              ) : (
                billingRows.map((row) => (
                  <tr key={row.userId} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-4 font-semibold text-slate-900">{row.userName}</td>
                    <td className="py-3 pr-4 text-right tabular-nums text-slate-700">
                      {row.standardDays}
                    </td>
                    <td className="py-3 pr-4 text-right tabular-nums">
                      {row.evChargingDays > 0 ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                          <Zap className="h-3 w-3" />
                          {row.evChargingDays}
                        </span>
                      ) : (
                        <span className="text-slate-400">0</span>
                      )}
                    </td>
                    <td className="py-3 text-right font-bold tabular-nums text-slate-900">
                      {row.totalDays}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Approve Special Request Modal */}
      {approvingReq && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">{t.approveModalTitle}</h3>
            <p className="mt-1 text-sm text-slate-600">
              {t.approveModalDesc(
                approvingReq.userName,
                formatSwedishDateLong(approvingReq.date, locale)
              )}
            </p>

            {approvingReq.needsEvCharging && (
              <div className="mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800">
                <Zap className="h-4 w-4" />
                {t.approveEvHint}
              </div>
            )}

            <div className="mt-4">
              <label htmlFor="assign-spot" className="block text-sm font-medium text-slate-700">
                {t.chooseFreeSpot}
              </label>
              <select
                id="assign-spot"
                value={selectedSpotId}
                onChange={(e) => setSelectedSpotId(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
              >
                {getAvailableSpotsForDate(state, approvingReq.date, activeSite.id).map((spot) => (
                  <option key={spot.id} value={spot.id}>
                    {spot.id} –{' '}
                    {spot.type === 'ev'
                      ? t.typeEv
                      : spot.type === 'permanent'
                      ? t.typePermanent
                      : t.typeStandard}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setApprovingReq(null)}
                className="cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {t.abortBtn}
              </button>
              <button
                type="button"
                disabled={!selectedSpotId}
                onClick={handleConfirmApprove}
                className="cursor-pointer rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-50"
              >
                {t.approveAndAssignBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Close Spot From Date Modal */}
      {closingSpotId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h3 className="text-base font-bold text-slate-900">
              {t.closeSpotBtn}: {closingSpotId}
            </h3>
            <p className="mt-1 text-xs text-slate-600">{t.closeFromDatePrompt}</p>

            <input
              type="date"
              value={closeDate}
              onChange={(e) => setCloseDate(e.target.value)}
              className="mt-3 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
            />

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setClosingSpotId(null)}
                className="cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {t.abortBtn}
              </button>
              <button
                type="button"
                disabled={!closeDate}
                onClick={() => {
                  onCloseSpotFromDate(activeSite.id, closingSpotId, closeDate);
                  setClosingSpotId(null);
                }}
                className="cursor-pointer rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                {t.closeSpotBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
