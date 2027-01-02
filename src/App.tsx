import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { AdminView } from './components/AdminView';
import { Header, type ActiveTab } from './components/Header';
import { MyBookingsView } from './components/MyBookingsView';
import { MySpecialRequestsBanner } from './components/MySpecialRequestsBanner';
import { SpecialRequestModal } from './components/SpecialRequestModal';
import { SpotGrid } from './components/SpotGrid';
import { WeeklyConfirmationBanner } from './components/WeeklyConfirmationBanner';
import { useLanguage } from './i18n/LanguageContext';
import {
  getNotificationPermission,
  requestNotificationPermission,
  sendWebNotification,
  type NotificationPermissionState,
} from './services/notificationService';
import { parkingRepository } from './services/parkingRepository';
import type {
  AppState,
  Booking,
  DailySpotOverride,
  ParkingSpot,
  Site,
  SpecialRequest,
  SpotType,
} from './types/parking';
import { getTodayDateStr } from './utils/dateUtils';

const QUICK_SWITCH_USER_IDS = ['u-superadmin', 'u-admin', 'u-pernilla', 'u-aleksandra'];

interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info';
}

export function App() {
  const { t } = useLanguage();
  const [state, setState] = useState<AppState>(() => parkingRepository.loadState());
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [currentUserId, setCurrentUserId] = useState<string>('u-aleksandra');
  const [isSpecialRequestOpen, setIsSpecialRequestOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [notifPermission, setNotifPermission] = useState<NotificationPermissionState>(() =>
    getNotificationPermission()
  );
  const isRemoteUpdateRef = useRef(false);

  useEffect(() => {
    if (!parkingRepository.subscribe) return;
    const unsubscribe = parkingRepository.subscribe((remote) => {
      isRemoteUpdateRef.current = true;
      setState((prev) => ({
        ...remote,
        activeSiteId: remote.sites.some((s) => s.id === prev.activeSiteId)
          ? prev.activeSiteId
          : remote.sites[0].id,
      }));
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (isRemoteUpdateRef.current) {
      isRemoteUpdateRef.current = false;
      return;
    }
    parkingRepository.saveState(state);
  }, [state]);

  const showToast = (text: string, tone: 'success' | 'info' = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 5000);
  };

  const currentUser =
    state.users.find((u) => u.id === currentUserId) ?? state.users[0];

  const activeSite =
    state.sites.find((s) => s.id === state.activeSiteId) ?? state.sites[0];

  const isSuperadmin = currentUser.role === 'superadmin';
  const isSiteAdmin =
    isSuperadmin || activeSite.adminUserIds.includes(currentUser.id);

  const quickSwitchUsers = state.users.filter((u) =>
    QUICK_SWITCH_USER_IDS.includes(u.id)
  );

  const siteSpots = state.spots.filter((s) => s.siteId === activeSite.id);

  const myPermanentSpot = siteSpots.find(
    (s) => s.type === 'permanent' && s.permanentOwnerId === currentUser.id
  );

  const today = getTodayDateStr();

  const pendingRequestsCount = state.specialRequests.filter(
    (r) => r.siteId === activeSite.id && r.status === 'pending'
  ).length;

  const myUpcomingCount = state.bookings.filter(
    (b) => b.userId === currentUser.id && b.date >= today
  ).length;

  const mySpecialRequests = state.specialRequests.filter(
    (r) => r.siteId === activeSite.id && r.userId === currentUser.id
  );

  // Site switching & Superadmin actions
  const handleSwitchSite = (siteId: string) => {
    const site = state.sites.find((s) => s.id === siteId);
    setState((prev) => ({ ...prev, activeSiteId: siteId }));
    if (site) showToast(t.toastSwitchedSite(site.name), 'info');
  };

  const handleCreateSite = (name: string, timezone: string, adminUserId: string) => {
    const id = `site-${Date.now()}`;
    const newSite: Site = {
      id,
      name,
      timezone,
      adminUserIds: adminUserId ? [adminUserId] : [],
    };
    setState((prev) => ({
      ...prev,
      activeSiteId: id,
      sites: [...prev.sites, newSite],
    }));
    showToast(t.toastSiteCreated(name));
  };

  const handleUpdateSiteTimezone = (siteId: string, timezone: string) => {
    const site = state.sites.find((s) => s.id === siteId);
    setState((prev) => ({
      ...prev,
      sites: prev.sites.map((s) => (s.id === siteId ? { ...s, timezone } : s)),
    }));
    if (site) showToast(t.toastSiteUpdated(site.name));
  };

  const handleUpdateSiteAdmin = (siteId: string, adminUserId: string) => {
    const site = state.sites.find((s) => s.id === siteId);
    setState((prev) => ({
      ...prev,
      sites: prev.sites.map((s) =>
        s.id === siteId ? { ...s, adminUserIds: adminUserId ? [adminUserId] : [] } : s
      ),
    }));
    if (site) showToast(t.toastSiteUpdated(site.name));
  };

  const handleAddSpot = (siteId: string, spotName: string, type: SpotType) => {
    const siteSpotCount = state.spots.filter((s) => s.siteId === siteId).length;
    const newSpot: ParkingSpot = {
      id: spotName,
      siteId,
      number: siteSpotCount + 1,
      type,
      permanentOwnerId: null,
      weeklyStatus: type === 'permanent' ? 'pending' : 'confirmed',
      currentWeekReleased: false,
      closedFromDate: null,
    };
    setState((prev) => ({
      ...prev,
      spots: [...prev.spots, newSpot],
    }));
    showToast(t.toastSpotAdded(spotName));
  };

  const handleCloseSpotFromDate = (
    siteId: string,
    spotId: string,
    closedFromDate: string
  ) => {
    setState((prev) => ({
      ...prev,
      spots: prev.spots.map((s) =>
        s.siteId === siteId && s.id === spotId ? { ...s, closedFromDate } : s
      ),
    }));
    showToast(t.toastSpotClosed(spotId, closedFromDate), 'info');
  };

  const handleReactivateSpot = (siteId: string, spotId: string) => {
    setState((prev) => ({
      ...prev,
      spots: prev.spots.map((s) =>
        s.siteId === siteId && s.id === spotId ? { ...s, closedFromDate: null } : s
      ),
    }));
    showToast(t.toastSpotReactivated(spotId));
  };

  // Handlers for permanent spot two-week management
  const handleConfirmWeek = (spotId: string, dates: string[]) => {
    setState((prev) => ({
      ...prev,
      spots: prev.spots.map((s) => {
        if (s.siteId !== activeSite.id || s.id !== spotId) return s;
        const nextOverrides: Record<string, DailySpotOverride> = {
          ...(s.dailyOverrides ?? {}),
        };
        dates.forEach((d) => {
          nextOverrides[d] = 'retained';
        });
        return {
          ...s,
          weeklyStatus: 'confirmed',
          dailyOverrides: nextOverrides,
        };
      }),
    }));
    showToast(t.toastConfirmedWeek(spotId));
  };

  const handleRetainCurrentWeek = (spotId: string, dates: string[]) => {
    setState((prev) => ({
      ...prev,
      spots: prev.spots.map((s) => {
        if (s.siteId !== activeSite.id || s.id !== spotId) return s;
        const nextOverrides: Record<string, DailySpotOverride> = {
          ...(s.dailyOverrides ?? {}),
        };
        dates.forEach((d) => {
          nextOverrides[d] = 'retained';
        });
        return {
          ...s,
          currentWeekReleased: false,
          dailyOverrides: nextOverrides,
        };
      }),
    }));
    showToast(t.toastRetainedWeek(spotId));
  };

  const handleReleaseWeek = (spotId: string, dates: string[], isNextWeek: boolean) => {
    setState((prev) => ({
      ...prev,
      spots: prev.spots.map((s) => {
        if (s.siteId !== activeSite.id || s.id !== spotId) return s;
        const nextOverrides: Record<string, DailySpotOverride> = {
          ...(s.dailyOverrides ?? {}),
        };
        dates.forEach((d) => {
          nextOverrides[d] = 'released';
        });
        return {
          ...s,
          ...(isNextWeek ? { weeklyStatus: 'released' as const } : { currentWeekReleased: true }),
          dailyOverrides: nextOverrides,
        };
      }),
    }));
    showToast(t.toastReleasedWeek(spotId, isNextWeek), 'info');
  };

  const handleToggleDay = (spotId: string, date: string, currentlyReleased: boolean) => {
    const newOverride: DailySpotOverride = currentlyReleased ? 'retained' : 'released';
    setState((prev) => ({
      ...prev,
      spots: prev.spots.map((s) => {
        if (s.siteId !== activeSite.id || s.id !== spotId) return s;
        return {
          ...s,
          dailyOverrides: {
            ...(s.dailyOverrides ?? {}),
            [date]: newOverride,
          },
        };
      }),
    }));
    showToast(
      t.toastToggledDay(spotId, date, newOverride === 'released'),
      newOverride === 'released' ? 'info' : 'success'
    );
  };

  const handleBookSpot = (
    spotId: string,
    date: string,
    needsEvCharging: boolean,
    targetUserId?: string
  ) => {
    const bookingUser =
      (targetUserId && state.users.find((u) => u.id === targetUserId)) || currentUser;

    const newBooking: Booking = {
      id: `b-${Date.now()}`,
      siteId: activeSite.id,
      spotId,
      userId: bookingUser.id,
      userName: bookingUser.name,
      date,
      needsEvCharging,
      source: 'standard',
      createdAt: today,
    };

    setState((prev) => ({
      ...prev,
      bookings: [...prev.bookings, newBooking],
    }));

    const bookedForOtherName =
      bookingUser.id !== currentUser.id ? bookingUser.name : undefined;
    showToast(t.toastBookedSpot(spotId, needsEvCharging, bookedForOtherName));
  };

  const handleCancelBooking = (bookingId: string) => {
    setState((prev) => ({
      ...prev,
      bookings: prev.bookings.filter((b) => b.id !== bookingId),
    }));
    showToast(t.toastCancelledBooking, 'info');
  };

  const handleSubmitSpecialRequest = (data: {
    date: string;
    needsEvCharging: boolean;
    reason: string;
  }) => {
    const newRequest: SpecialRequest = {
      id: `sr-${Date.now()}`,
      siteId: activeSite.id,
      userId: currentUser.id,
      userName: currentUser.name,
      date: data.date,
      needsEvCharging: data.needsEvCharging,
      reason: data.reason,
      status: 'pending',
      createdAt: today,
    };

    setState((prev) => ({
      ...prev,
      specialRequests: [newRequest, ...prev.specialRequests],
    }));

    showToast(t.toastSentRequest);
  };

  const handleApproveRequest = (requestId: string, spotId: string) => {
    const req = state.specialRequests.find((r) => r.id === requestId);
    if (!req) return;

    const spot = state.spots.find((s) => s.siteId === req.siteId && s.id === spotId);

    const newBooking: Booking = {
      id: `b-sr-${Date.now()}`,
      siteId: req.siteId,
      spotId,
      userId: req.userId,
      userName: req.userName,
      date: req.date,
      needsEvCharging: req.needsEvCharging && spot?.type === 'ev',
      source: 'special_request',
      createdAt: today,
    };

    setState((prev) => ({
      ...prev,
      specialRequests: prev.specialRequests.map((r) =>
        r.id === requestId
          ? { ...r, status: 'approved', assignedSpotId: spotId }
          : r
      ),
      bookings: [...prev.bookings, newBooking],
    }));

    showToast(t.toastApprovedRequest(req.userName, spotId));
  };

  const handleRejectRequest = (requestId: string) => {
    setState((prev) => ({
      ...prev,
      specialRequests: prev.specialRequests.map((r) =>
        r.id === requestId ? { ...r, status: 'rejected' } : r
      ),
    }));
    showToast(t.toastRejectedRequest, 'info');
  };

  const handleAssignPermanentOwner = (spotId: string, ownerId: string | null) => {
    setState((prev) => ({
      ...prev,
      spots: prev.spots.map((s) =>
        s.siteId === activeSite.id && s.id === spotId
          ? {
              ...s,
              permanentOwnerId: ownerId,
              weeklyStatus: ownerId ? 'pending' : 'released',
              currentWeekReleased: ownerId ? false : true,
            }
          : s
      ),
    }));
    showToast(t.toastUpdatedOwner(spotId));
  };

  const handleSimulateNewWeek = () => {
    const releasedSpots: string[] = [];

    setState((prev) => {
      const updatedSpots = prev.spots.map((s) => {
        if (s.siteId !== activeSite.id || s.type !== 'permanent') return s;

        const wasConfirmed = s.weeklyStatus === 'confirmed';
        if (!wasConfirmed) {
          releasedSpots.push(s.id);
        }

        return {
          ...s,
          currentWeekReleased: !wasConfirmed || !s.permanentOwnerId,
          weeklyStatus: s.permanentOwnerId ? ('pending' as const) : ('released' as const),
        };
      });

      return {
        ...prev,
        simulatedWeekOffset: prev.simulatedWeekOffset + 1,
        spots: updatedSpots,
      };
    });

    if (releasedSpots.length > 0) {
      showToast(t.toastSimulatedReleased(releasedSpots), 'info');
    } else {
      showToast(t.toastSimulatedAllConfirmed);
    }
  };

  const handleResetTestData = () => {
    const fresh = parkingRepository.resetState();
    setState(fresh);
    showToast(t.toastResetData, 'info');
  };

  const handleEnableNotifications = async () => {
    const perm = await requestNotificationPermission();
    setNotifPermission(perm);
    if (perm === 'granted') {
      await sendWebNotification(t.appName, t.notifSentToast, 'jobbpakering-enabled');
    } else if (perm === 'denied') {
      showToast(t.notifDeniedToast, 'info');
    }
  };

  const handleTestBookingNotification = async () => {
    const todayBooking = state.bookings.find(
      (b) => b.siteId === activeSite.id && b.date === today
    );
    const spotLabel = todayBooking?.spotId ?? 'Plats 7';
    const ok = await sendWebNotification(
      t.notifBookingTitle(spotLabel),
      t.notifBookingBody(activeSite.name),
      'jobbpakering-booking-0715'
    );
    setNotifPermission(getNotificationPermission());
    if (ok) {
      showToast(t.notifSentToast);
    } else {
      showToast(t.notifDeniedToast, 'info');
    }
  };

  const handleTestMondayNotification = async () => {
    const permSpot = myPermanentSpot ?? siteSpots.find((s) => s.type === 'permanent');
    const spotLabel = permSpot?.id ?? 'Plats 2';
    const ok = await sendWebNotification(
      t.notifMondayTitle(spotLabel),
      t.notifMondayBody,
      'jobbpakering-monday-0715'
    );
    setNotifPermission(getNotificationPermission());
    if (ok) {
      showToast(t.notifSentToast);
    } else {
      showToast(t.notifDeniedToast, 'info');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        currentUser={currentUser}
        allUsers={state.users}
        quickSwitchUsers={quickSwitchUsers}
        onSwitchUser={(id) => {
          setCurrentUserId(id);
          const u = state.users.find((x) => x.id === id);
          if (u) showToast(t.toastSwitchedUser(u.name), 'info');
        }}
        sites={state.sites}
        activeSite={activeSite}
        onSwitchSite={handleSwitchSite}
        pendingRequestsCount={pendingRequestsCount}
        myBookingsCount={myUpcomingCount}
        totalSpotsCount={siteSpots.length}
        notifPermission={notifPermission}
        onEnableNotifications={handleEnableNotifications}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-4 bottom-4 z-50 max-w-md animate-fade-in">
          <div
            className={`flex items-start gap-3 rounded-2xl border p-4 shadow-lg ${
              toast.tone === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : 'border-indigo-200 bg-white text-slate-900'
            }`}
          >
            {toast.tone === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
            )}
            <p className="text-sm font-medium">{toast.text}</p>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="cursor-pointer ml-2 rounded-lg p-0.5 text-slate-400 hover:text-slate-600"
              aria-label={t.abortBtn}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === 'overview' && (
          <div className="space-y-5">
            {myPermanentSpot && (
              <WeeklyConfirmationBanner
                spot={myPermanentSpot}
                bookings={state.bookings.filter((b) => b.siteId === activeSite.id)}
                simulatedWeekOffset={state.simulatedWeekOffset}
                onConfirmWeek={handleConfirmWeek}
                onReleaseWeek={handleReleaseWeek}
                onRetainCurrentWeek={handleRetainCurrentWeek}
                onToggleDay={handleToggleDay}
              />
            )}

            <MySpecialRequestsBanner requests={mySpecialRequests} />

            <SpotGrid
              state={state}
              activeSite={activeSite}
              currentUser={currentUser}
              canBookForOthers={isSiteAdmin}
              onBookSpot={handleBookSpot}
              onCancelBooking={handleCancelBooking}
              onOpenSpecialRequest={() => setIsSpecialRequestOpen(true)}
            />
          </div>
        )}

        {activeTab === 'my-bookings' && (
          <MyBookingsView
            state={state}
            activeSite={activeSite}
            currentUser={currentUser}
            onCancelBooking={handleCancelBooking}
            onOpenSpecialRequest={() => setIsSpecialRequestOpen(true)}
          />
        )}

        {activeTab === 'admin' && (
          <AdminView
            state={state}
            activeSite={activeSite}
            currentUser={currentUser}
            onSwitchToAdmin={() => setCurrentUserId('u-admin')}
            onSimulateNewWeek={handleSimulateNewWeek}
            onResetTestData={handleResetTestData}
            onApproveRequest={handleApproveRequest}
            onRejectRequest={handleRejectRequest}
            onAssignPermanentOwner={handleAssignPermanentOwner}
            onUpdateSiteTimezone={handleUpdateSiteTimezone}
            onUpdateSiteAdmin={handleUpdateSiteAdmin}
            onCreateSite={handleCreateSite}
            onAddSpot={handleAddSpot}
            onCloseSpotFromDate={handleCloseSpotFromDate}
            onReactivateSpot={handleReactivateSpot}
            onTestBookingNotification={handleTestBookingNotification}
            onTestMondayNotification={handleTestMondayNotification}
          />
        )}
      </main>

      <SpecialRequestModal
        isOpen={isSpecialRequestOpen}
        onClose={() => setIsSpecialRequestOpen(false)}
        onSubmit={handleSubmitSpecialRequest}
      />
    </div>
  );
}

export default App;
