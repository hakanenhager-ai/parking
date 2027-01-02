import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  BellOff,
  Building2,
  Car,
  CalendarCheck,
  ChevronDown,
  LayoutDashboard,
  ShieldCheck,
  UserCircle,
} from 'lucide-react';
import { FlagIcon, useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import type { NotificationPermissionState } from '../services/notificationService';
import type { Site, User } from '../types/parking';
import { getSiteLocalTime } from '../utils/dateUtils';

export type ActiveTab = 'overview' | 'my-bookings' | 'admin';

interface HeaderProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  currentUser: User;
  allUsers: User[];
  quickSwitchUsers: User[];
  onSwitchUser: (userId: string) => void;
  sites: Site[];
  activeSite: Site;
  onSwitchSite: (siteId: string) => void;
  pendingRequestsCount: number;
  myBookingsCount: number;
  totalSpotsCount: number;
  notifPermission: NotificationPermissionState;
  onEnableNotifications: () => void;
}

export function Header({
  activeTab,
  onTabChange,
  currentUser,
  allUsers,
  quickSwitchUsers,
  onSwitchUser,
  sites,
  activeSite,
  onSwitchSite,
  pendingRequestsCount,
  myBookingsCount,
  totalSpotsCount,
  notifPermission,
  onEnableNotifications,
}: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const roleShortLabels: Record<User['role'], string> = {
    superadmin: t.roleSuperadmin,
    admin: t.roleAdmin,
    permanent: t.rolePermanent,
    user: t.roleUser,
  };

  const superadminUsers = allUsers.filter((u) => u.role === 'superadmin');
  const adminUsers = allUsers.filter((u) => u.role === 'admin');
  const permanentUsers = allUsers.filter((u) => u.role === 'permanent');
  const regularUsers = allUsers.filter((u) => u.role === 'user');
  const currentLangOption =
    LANGUAGE_OPTIONS.find((o) => o.code === language) ?? LANGUAGE_OPTIONS[0];
  const siteTime = getSiteLocalTime(activeSite.timezone);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top bar: Brand + Site Switcher + Role Switcher + Language Dropdown */}
        <div className="flex flex-col gap-2.5 py-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {!logoError ? (
                <div className="flex h-10 items-center rounded-xl border border-slate-200 bg-white px-2.5 py-1 shadow-2xs">
                  <img
                    src="https://www.cellmark.com/wp-content/uploads/2019/12/cellmark-logo.png"
                    alt="CellMark"
                    onError={() => setLogoError(true)}
                    className="h-6 w-auto object-contain"
                  />
                </div>
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                  <Car className="h-5 w-5" />
                </div>
              )}
              <div>
                <h1 className="text-base font-bold tracking-tight text-slate-900">{t.appName}</h1>
                <p className="text-xs text-slate-500">
                  {activeSite.name} · {t.appSubtitle(totalSpotsCount)}
                </p>
              </div>
            </div>

            {/* Site Selector */}
            <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5">
              <Building2 className="h-3.5 w-3.5 text-indigo-600" />
              <span className="text-xs font-medium text-slate-500">{t.siteLabel}</span>
              <select
                aria-label={t.siteLabel}
                value={activeSite.id}
                onChange={(e) => onSwitchSite(e.target.value)}
                className="cursor-pointer rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-slate-800 focus:outline-none"
              >
                {sites.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <span
                title={activeSite.timezone}
                className="hidden sm:inline rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-medium text-slate-600"
              >
                {siteTime.formatted}
              </span>
            </div>

            {/* Mobile Language Dropdown */}
            <div className="relative xl:hidden" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-label="Language"
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs hover:bg-slate-50"
              >
                <FlagIcon lang={language} />
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>
              {langMenuOpen && (
                <div className="absolute right-0 mt-1.5 w-40 rounded-xl border border-slate-200 bg-white p-1 shadow-lg z-50">
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        setLanguage(opt.code);
                        setLangMenuOpen(false);
                      }}
                      className={`cursor-pointer flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        opt.code === language
                          ? 'bg-indigo-50 text-indigo-700'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <FlagIcon lang={opt.code} />
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Role Switcher */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1.5">
              <span className="flex items-center gap-1 px-1.5 text-xs font-medium text-slate-500">
                <UserCircle className="h-3.5 w-3.5" />
                {t.testView}
              </span>
              <div className="flex flex-wrap gap-1">
                {quickSwitchUsers.map((u) => {
                  const isSelected = u.id === currentUser.id;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => onSwitchUser(u.id)}
                      className={`cursor-pointer rounded-lg px-2 py-1 text-xs font-medium transition-all ${
                        isSelected
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'text-slate-700 hover:bg-white hover:text-slate-900'
                      }`}
                    >
                      <span>{u.name}</span>
                      <span
                        className={`ml-1 hidden sm:inline text-[10px] ${
                          isSelected ? 'text-indigo-100' : 'text-slate-400'
                        }`}
                      >
                        ({roleShortLabels[u.role]})
                      </span>
                    </button>
                  );
                })}
              </div>

              <select
                aria-label={t.selectAnyTestUser}
                value={currentUser.id}
                onChange={(e) => onSwitchUser(e.target.value)}
                className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
              >
                <optgroup label={t.groupSuperadmins}>
                  {superadminUsers.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label={t.groupAdmins}>
                  {adminUsers.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label={t.groupPermanent}>
                  {permanentUsers.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.title})
                    </option>
                  ))}
                </optgroup>
                <optgroup label={t.groupBookers}>
                  {regularUsers.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* Notification Permission Button */}
            {notifPermission !== 'unsupported' && (
              <button
                type="button"
                onClick={onEnableNotifications}
                className={`cursor-pointer inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  notifPermission === 'granted'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : notifPermission === 'denied'
                    ? 'border-rose-200 bg-rose-50 text-rose-700'
                    : 'border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                }`}
              >
                {notifPermission === 'denied' ? (
                  <BellOff className="h-3.5 w-3.5" />
                ) : (
                  <Bell className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">
                  {notifPermission === 'granted'
                    ? t.notifEnabledBadge
                    : notifPermission === 'denied'
                    ? t.notifBlockedBadge
                    : t.notifEnableBtn}
                </span>
              </button>
            )}

            {/* Desktop Language Flag Dropdown */}
            <div className="relative hidden xl:block" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-label="Language"
                className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-2xs hover:bg-slate-50"
              >
                <FlagIcon lang={language} />
                <span>{currentLangOption.label}</span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>

              {langMenuOpen && (
                <div className="absolute right-0 mt-1.5 w-44 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg z-50">
                  {LANGUAGE_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        setLanguage(opt.code);
                        setLangMenuOpen(false);
                      }}
                      className={`cursor-pointer flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
                        opt.code === language
                          ? 'bg-indigo-50 text-indigo-700 font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <FlagIcon lang={opt.code} />
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="-mb-px flex gap-1 overflow-x-auto" aria-label="Huvudnavigering">
          <button
            type="button"
            onClick={() => onTabChange('overview')}
            className={`cursor-pointer inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === 'overview'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            {t.tabOverview}
          </button>

          <button
            type="button"
            onClick={() => onTabChange('my-bookings')}
            className={`cursor-pointer inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === 'my-bookings'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            <CalendarCheck className="h-4 w-4" />
            {t.tabMyBookings}
            {myBookingsCount > 0 && (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                {myBookingsCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onTabChange('admin')}
            className={`cursor-pointer inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === 'admin'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            {t.tabAdmin}
            {pendingRequestsCount > 0 && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">
                {pendingRequestsCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
