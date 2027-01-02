export type Language = 'sv' | 'en' | 'de' | 'fr';

export const LANGUAGE_OPTIONS: { code: Language; label: string; locale: string }[] = [
  { code: 'sv', label: 'Svenska', locale: 'sv-SE' },
  { code: 'en', label: 'English', locale: 'en-GB' },
  { code: 'de', label: 'Deutsch', locale: 'de-DE' },
  { code: 'fr', label: 'Français', locale: 'fr-FR' },
];

export interface Translations {
  appName: string;
  appSubtitle: (count: number) => string;
  testView: string;
  selectAnyTestUser: string;
  roleSuperadmin: string;
  roleAdmin: string;
  rolePermanent: string;
  roleUser: string;
  groupSuperadmins: string;
  groupAdmins: string;
  siteLabel: string;
  groupPermanent: string;
  groupBookers: string;
  tabOverview: string;
  tabMyBookings: string;
  tabAdmin: string;

  // Weekly confirmation banner
  managePermanentSpot: (spotId: string) => string;
  managePermanentHint: string;
  currentWeek: (week: number) => string;
  nextWeek: (week: number) => string;
  bookFullWeek: string;
  confirmFullWeek: string;
  releaseFullWeek: string;
  statusConfirmed: string;
  statusReleased: string;
  statusPending: string;
  dayTodayTag: string;
  dayReleased: string;
  dayMySpot: string;
  dayPastTitle: string;
  dayBookedByTitle: (name: string) => string;
  dayReleasedTitle: string;
  dayRetainedTitle: string;

  // Special requests banner
  yourSpecialRequests: string;
  evShort: string;
  srWaiting: string;
  srApproved: (spotId?: string) => string;
  srRejected: string;

  // SpotGrid
  parkingOverview: (count: number) => string;
  greenAvailableCount: (count: number, isTomorrow: boolean) => string;
  bookingRulePrefix: string;
  bookingRuleStrong: string;
  legendGreen: string;
  legendGray: string;
  filterAll: (count: number) => string;
  filterOnlyAvailable: (count: number) => string;
  todayLabel: (date: string) => string;
  tomorrowLabel: (date: string) => string;
  makeSpecialRequest: string;
  alreadyBookedBanner: (spotId: string, date: string, ev: boolean) => string;
  withEvCharging: string;
  cancelBtn: string;
  cancelCutoffDisabled: string;
  badgeClosed: string;
  closedFromLabel: (d: string) => string;
  noAvailableSpots: (isTomorrow: boolean) => string;
  evSpotTitle: string;
  evSpotSubtitle: string;
  poolSubtitle: string;
  permanentFallback: string;
  badgeFree: string;
  badgeFixed: string;
  badgeYours: string;
  badgeBooked: string;
  releasedByOwner: (name: string) => string;
  greenBookable: string;
  bookBtn: string;
  alreadyBookedBtn: string;
  notAvailable: string;
  viewOnlyToday: string;

  // BookingConfirmModal
  bookSpotTitle: (spotId: string) => string;
  evSpotDesc: string;
  releasedPermanentDesc: string;
  standardSpotDesc: string;
  dateLabel: string;
  bookForLabel: string;
  needChargerLabel: string;
  needChargerHint: string;
  abortBtn: string;
  confirmBookingBtn: string;

  // SpecialRequestModal
  srModalTitle: string;
  srModalSubtitle: string;
  desiredDate: string;
  needEvLabel: string;
  reasonLabel: string;
  reasonPlaceholder: string;
  srDateError: string;
  srReasonError: string;
  sendRequestBtn: string;

  // MyBookingsView
  yourPermanentSpot: (spotId: string) => string;
  nextWeekStatusLabel: string;
  upcomingBookingsTitle: string;
  loggedInAs: string;
  noUpcomingBookings: string;
  todayBadge: string;
  evChargingBadge: string;
  specialRequestBadge: string;
  mySpecialRequestsTitle: string;
  mySpecialRequestsSubtitle: string;
  noSpecialRequests: string;
  wantsEvCharging: string;
  waitingApproval: string;
  approvedWithSpot: (spotId?: string) => string;
  pastBookingsTitle: string;
  withEvLabel: string;
  standardParkingLabel: string;

  // AdminView
  adminAuthRequired: string;
  adminAuthDesc: string;
  switchToAdminBtn: string;
  adminPanelTitle: string;
  adminPanelSubtitle: string;
  simulateNewWeek: string;
  resetTestData: string;
  incomingRequestsTitle: (count: number) => string;
  incomingRequestsSubtitle: string;
  noPendingRequests: string;
  approveBtn: string;
  rejectBtn: string;
  previouslyHandled: string;
  approvedBadge: (spotId?: string) => string;
  spotsOverviewTitle: (count: number) => string;
  spotsOverviewSubtitle: (today: string, tomorrow: string) => string;
  colSpot: string;
  colType: string;
  colOwner: string;
  colWeekStatus: string;
  colToday: (date: string) => string;
  colTomorrow: (date: string) => string;
  typeEv: string;
  typePermanent: string;
  typeStandard: string;
  noOwnerOption: string;
  freeLabel: string;
  billingTitle: string;
  billingSubtitle: string;
  allPeriods: string;
  exportCsvBtn: string;
  colUsername: string;
  colStandardDays: string;
  colEvDays: string;
  colTotalDays: string;
  noBillingHistory: string;
  approveModalTitle: string;
  approveModalDesc: (name: string, date: string) => string;
  approveEvHint: string;
  chooseFreeSpot: string;
  approveAndAssignBtn: string;

  // Toasts
  toastConfirmedWeek: (spotId: string) => string;
  toastRetainedWeek: (spotId: string) => string;
  toastReleasedWeek: (spotId: string, isNextWeek: boolean) => string;
  toastToggledDay: (spotId: string, date: string, released: boolean) => string;
  toastBookedSpot: (spotId: string, ev: boolean, userName?: string) => string;
  toastCancelledBooking: string;
  toastSentRequest: string;
  toastApprovedRequest: (name: string, spotId: string) => string;
  toastRejectedRequest: string;
  toastUpdatedOwner: (spotId: string) => string;
  toastSimulatedReleased: (spots: string[]) => string;
  toastSimulatedAllConfirmed: string;
  toastResetData: string;
  toastSwitchedUser: (name: string) => string;
  toastSiteCreated: (name: string) => string;
  toastSiteUpdated: (name: string) => string;
  toastSpotAdded: (id: string) => string;
  toastSpotClosed: (id: string, date: string) => string;
  toastSpotReactivated: (id: string) => string;
  toastSwitchedSite: (name: string) => string;

  // Site & Superadmin
  superadminTitle: string;
  superadminSubtitle: string;
  createSiteTitle: string;
  siteNameLabel: string;
  siteNamePlaceholder: string;
  siteTimezoneLabel: string;
  siteAdminLabel: string;
  createSiteBtn: string;
  manageSitesTitle: string;
  siteSettingsTitle: (siteName: string) => string;
  localTimeLabel: (time: string) => string;
  addSpotTitle: string;
  spotNameLabel: string;
  spotNamePlaceholder: string;
  spotTypeLabel: string;
  addSpotBtn: string;
  colActions: string;
  closeSpotBtn: string;
  reactivateSpotBtn: string;
  closeFromDatePrompt: string;
  activeStatus: string;
  closedFromStatus: (d: string) => string;
  siteAdminsCol: string;

  // Web Notifications
  notifEnableBtn: string;
  notifEnabledBadge: string;
  notifBlockedBadge: string;
  notifTestBookingBtn: string;
  notifTestMondayBtn: string;
  notifBookingTitle: (spotId: string) => string;
  notifBookingBody: (siteName: string) => string;
  notifMondayTitle: (spotId: string) => string;
  notifMondayBody: string;
  notifSentToast: string;
  notifDeniedToast: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  sv: {
    appName: 'JobbParkering',
    appSubtitle: (c) => `Kontorets parkeringsbokning · ${c} platser`,
    testView: 'Testvy:',
    selectAnyTestUser: 'Välj valfri testanvändare',
    roleSuperadmin: 'Superadmin',
    roleAdmin: 'Admin',
    rolePermanent: 'Permanent',
    roleUser: 'Bokare',
    groupSuperadmins: 'Superadministratör',
    groupAdmins: 'Site-administratör',
    siteLabel: 'Site:',
    groupPermanent: 'Permanenta innehavare',
    groupBookers: 'Vanliga bokare',
    tabOverview: 'Översikt & Boka',
    tabMyBookings: 'Mina bokningar',
    tabAdmin: 'Admin',

    managePermanentSpot: (id) => `Hantera din permanenta plats (${id})`,
    managePermanentHint: 'Använd snabbknappar för hela veckan eller klicka på en enskild dag för att justera.',
    currentWeek: (w) => `Innevarande vecka (v.${w})`,
    nextWeek: (w) => `Nästkommande vecka (v.${w})`,
    bookFullWeek: 'Boka hela veckan',
    confirmFullWeek: 'Bekräfta hela veckan',
    releaseFullWeek: 'Släpp hela',
    statusConfirmed: 'Bekräftad',
    statusReleased: 'Släppt',
    statusPending: 'Väntar på bekräftelse',
    dayTodayTag: 'Idag',
    dayReleased: 'Släppt',
    dayMySpot: 'Min plats',
    dayPastTitle: 'Passerat datum',
    dayBookedByTitle: (n) => `Bokad av ${n}`,
    dayReleasedTitle: 'Släppt – klicka för att ta tillbaka denna dag',
    dayRetainedTitle: 'Bokad av dig – klicka för att släppa denna dag',

    yourSpecialRequests: 'Dina Special Requests (framtida datum)',
    evShort: 'EL',
    srWaiting: 'Väntar',
    srApproved: (id) => `Godkänd · ${id}`,
    srRejected: 'Nekad',

    parkingOverview: (c) => `Parkeringsöversikt (${c} platser)`,
    greenAvailableCount: (c, tm) => `${c} gröna / lediga ${tm ? 'imorgon' : 'idag'}`,
    bookingRulePrefix: 'Bokning gäller',
    bookingRuleStrong: 'en dag i förväg',
    legendGreen: 'Grön = Bokningsbar',
    legendGray: 'Grå = Upptagen / Permanent',
    filterAll: (c) => `Alla (${c})`,
    filterOnlyAvailable: (c) => `Endast lediga (${c})`,
    todayLabel: (d) => `Idag (${d})`,
    tomorrowLabel: (d) => `Imorgon (${d})`,
    makeSpecialRequest: 'Gör en Special Request',
    alreadyBookedBanner: (id, d, ev) =>
      `Du har bokat ${id} för imorgon (${d})${ev ? ' med elladdning' : ''}.`,
    withEvCharging: 'med elladdning',
    cancelBtn: 'Avboka',
    cancelCutoffDisabled: 'Kan ej avbokas efter kl 07:00 idag',
    badgeClosed: 'Stängd',
    closedFromLabel: (d) => `Stängd fr.o.m. ${d}`,
    noAvailableSpots: (tm) => `Inga lediga (gröna) platser kvar för ${tm ? 'imorgon' : 'idag'}.`,
    evSpotTitle: 'El-laddningsplats',
    evSpotSubtitle: 'El-laddningsplats',
    poolSubtitle: 'CellMark (Pool)',
    permanentFallback: 'Permanent',
    badgeFree: 'Ledig',
    badgeFixed: 'Fast',
    badgeYours: 'Din',
    badgeBooked: 'Bokad',
    releasedByOwner: (n) => `Släppt av ${n}`,
    greenBookable: 'Grön / Bokningsbar',
    bookBtn: 'Boka',
    alreadyBookedBtn: 'Redan bokad',
    notAvailable: 'Ej ledig',
    viewOnlyToday: 'Visning (Idag)',

    bookSpotTitle: (id) => `Boka parkeringsplats ${id}`,
    evSpotDesc: 'Plats med elladdning',
    releasedPermanentDesc: 'Tillfälligt släppt permanent plats',
    standardSpotDesc: 'Standardplats',
    dateLabel: 'Datum:',
    bookForLabel: 'Boka för:',
    needChargerLabel: 'Jag behöver använda laddstolpen',
    needChargerHint: 'Kryssa i om du ska ladda bilen så att det registreras korrekt i debiteringsunderlaget.',
    abortBtn: 'Avbryt',
    confirmBookingBtn: 'Bekräfta bokning',

    srModalTitle: 'Gör en Special Request',
    srModalSubtitle: 'För bokning längre fram i tiden än nästkommande dag',
    desiredDate: 'Önskat datum',
    needEvLabel: 'Jag behöver elladdning (laddstolpe)',
    reasonLabel: 'Kommentar / Anledning',
    reasonPlaceholder: 'T.ex. kundbesök, heldagsmöte eller tjänsteresa...',
    srDateError: 'Välj ett datum längre fram i tiden än imorgon.',
    srReasonError: 'Ange en kort kommentar eller anledning till din förfrågan.',
    sendRequestBtn: 'Skicka förfrågan',

    yourPermanentSpot: (id) => `Din permanenta plats: ${id}`,
    nextWeekStatusLabel: 'Status för nästkommande vecka:',
    upcomingBookingsTitle: 'Kommande & Aktuella bokningar',
    loggedInAs: 'Inloggad som',
    noUpcomingBookings: 'Du har inga kommande parkeringsbokningar just nu.',
    todayBadge: 'Idag',
    evChargingBadge: 'Elladdning',
    specialRequestBadge: 'Special Request',
    mySpecialRequestsTitle: 'Mina Special Requests',
    mySpecialRequestsSubtitle: 'Förfrågningar om parkering längre fram i tiden som hanteras av administratör.',
    noSpecialRequests: 'Du har inte skickat några Special Requests ännu.',
    wantsEvCharging: 'Önskar elladdning',
    waitingApproval: 'Väntar på godkännande',
    approvedWithSpot: (id) => `Godkänd · ${id}`,
    pastBookingsTitle: 'Tidigare bokningar (Historik)',
    withEvLabel: 'Med elladdning',
    standardParkingLabel: 'Standardparkering',

    adminAuthRequired: 'Administratörsbehörighet krävs',
    adminAuthDesc:
      'Växla till Reception / Admin i rollväxlaren för att hantera Special Requests, permanenta platser och debiteringsunderlag.',
    switchToAdminBtn: 'Växla till Reception / Admin',
    adminPanelTitle: 'Admin-panel & Testverktyg',
    adminPanelSubtitle: 'Hantera inkomna förfrågningar, permanenta platser, veckosimulering och debiteringsunderlag.',
    simulateNewWeek: 'Simulera ny vecka',
    resetTestData: 'Återställ testdata',
    incomingRequestsTitle: (c) => `Inkomna Special Requests (${c} väntande)`,
    incomingRequestsSubtitle: 'Godkänn och tilldela en ledig plats för önskat datum, eller neka förfrågan.',
    noPendingRequests: 'Inga väntande Special Requests just nu.',
    approveBtn: 'Godkänn',
    rejectBtn: 'Neka',
    previouslyHandled: 'Tidigare hanterade',
    approvedBadge: (id) => `Godkänd (${id})`,
    spotsOverviewTitle: (c) => `Översikt över alla ${c} platser (Idag & Imorgon)`,
    spotsOverviewSubtitle: (t, tm) =>
      `Se beläggning idag (${t}) och imorgon (${tm}), samt hantera innehavare av permanenta platser.`,
    colSpot: 'Plats',
    colType: 'Typ',
    colOwner: 'Permanent innehavare',
    colWeekStatus: 'Veckostatus',
    colToday: (d) => `Idag (${d})`,
    colTomorrow: (d) => `Imorgon (${d})`,
    typeEv: 'Elladdning',
    typePermanent: 'Permanent',
    typeStandard: 'Standard',
    noOwnerOption: 'Ingen (släppt)',
    freeLabel: 'Ledig',
    billingTitle: 'Debiteringsunderlag & Export',
    billingSubtitle: 'Summering av bokade standarddagar och dagar med elladdning per användare.',
    allPeriods: 'Alla perioder',
    exportCsvBtn: 'Exportera till Excel',
    colUsername: 'Användarnamn',
    colStandardDays: 'Antal bokade standarddagar',
    colEvDays: 'Antal dagar med elladdning',
    colTotalDays: 'Totalt antal dagar',
    noBillingHistory: 'Ingen bokningshistorik för vald period.',
    approveModalTitle: 'Godkänn Special Request',
    approveModalDesc: (n, d) => `Tilldela en ledig plats till ${n} för ${d}.`,
    approveEvHint: 'Användaren har angett behov av elladdning (rekommenderas: Plats 92).',
    chooseFreeSpot: 'Välj ledig plats',
    approveAndAssignBtn: 'Godkänn & tilldela plats',

    toastConfirmedWeek: (id) => `Du har bekräftat ${id} för nästkommande vecka!`,
    toastRetainedWeek: (id) => `${id} är bokad/behållen för innevarande vecka!`,
    toastReleasedWeek: (id, next) =>
      `${id} är nu släppt för ${next ? 'nästkommande vecka' : 'innevarande vecka'} och visas som grön för kollegor.`,
    toastToggledDay: (id, d, rel) =>
      rel
        ? `${id} släppt för ${d} (nu grön/bokningsbar).`
        : `${id} återtagen som din plats för ${d}.`,
    toastBookedSpot: (id, ev, name) =>
      `${id} bokad för imorgon${name ? ` åt ${name}` : ''}${ev ? ' (med elladdning)' : ''}!`,
    toastCancelledBooking: 'Bokningen har avbokats.',
    toastSentRequest: 'Din Special Request har skickats till administratören!',
    toastApprovedRequest: (n, id) => `Förfrågan godkänd! ${n} har tilldelats ${id}.`,
    toastRejectedRequest: 'Förfrågan har nekats.',
    toastUpdatedOwner: (id) => `Permanent innehavare för ${id} har uppdaterats.`,
    toastSimulatedReleased: (s) =>
      `Ny vecka simulerad! Obekräftade permanenta platser (${s.join(', ')}) har släppts fria för bokning.`,
    toastSimulatedAllConfirmed:
      'Ny vecka simulerad! Alla permanenta platser var bekräftade och behålls av sina innehavare.',
    toastResetData: 'Testdata har återställts till standardkonfigurationen.',
    toastSwitchedUser: (n) => `Växlade vy till ${n}`,
    toastSiteCreated: (n) => `Ny site "${n}" har skapats!`,
    toastSiteUpdated: (n) => `Inställningar för "${n}" har uppdaterats.`,
    toastSpotAdded: (id) => `Ny parkering "${id}" har lagts till.`,
    toastSpotClosed: (id, d) => `${id} är stängd fr.o.m. ${d}. All historik är bevarad.`,
    toastSpotReactivated: (id) => `${id} har aktiverats igen och är bokningsbar.`,
    toastSwitchedSite: (n) => `Bytte site till ${n}`,

    superadminTitle: 'Superadministratör – Hantera siter',
    superadminSubtitle: 'Skapa nya siter (t.ex. Paris, Düsseldorf), välj tidszon och utse administratörer per site.',
    createSiteTitle: 'Skapa ny site',
    siteNameLabel: 'Sitens namn',
    siteNamePlaceholder: 'T.ex. Paris',
    siteTimezoneLabel: 'Tidszon',
    siteAdminLabel: 'Site-administratör',
    createSiteBtn: 'Skapa site',
    manageSitesTitle: 'Befintliga siter & administratörer',
    siteSettingsTitle: (n) => `Site-inställningar för ${n}`,
    localTimeLabel: (tm) => `Lokal tid just nu: ${tm} (avbokningsgräns kl 07:00)`,
    addSpotTitle: 'Lägg till ny parkering',
    spotNameLabel: 'Platsnamn / Nummer',
    spotNamePlaceholder: 'T.ex. Plats 95',
    spotTypeLabel: 'Typ',
    addSpotBtn: 'Lägg till parkering',
    colActions: 'Status / Åtgärd',
    closeSpotBtn: 'Stäng från datum',
    reactivateSpotBtn: 'Aktivera igen',
    closeFromDatePrompt: 'Från vilket datum (YYYY-MM-DD) ska platsen stängas?',
    activeStatus: 'Aktiv',
    closedFromStatus: (d) => `Stängd fr.o.m. ${d}`,
    siteAdminsCol: 'Administratör(er)',

    notifEnableBtn: 'Aktivera notiser',
    notifEnabledBadge: 'Notiser på',
    notifBlockedBadge: 'Notiser blockade',
    notifTestBookingBtn: 'Testa 07:15-notis (Bokning)',
    notifTestMondayBtn: 'Testa måndagsnotis (07:15)',
    notifBookingTitle: (id) => `${id} bokad idag`,
    notifBookingBody: (site) => `God morgon! Du har ${site}-parkering bokad idag. Ha en bra dag på kontoret!`,
    notifMondayTitle: (id) => `Se över ${id} inför nästa vecka`,
    notifMondayBody: 'Måndag kl 07:15: Bekräfta nästa vecka eller gör justeringar för innevarande vecka om något ändrats.',
    notifSentToast: 'Notis skickad till din enhet!',
    notifDeniedToast: 'Notiser är blockerade i webbläsaren. Tillåt dem i webbläsarens inställningar.',
  },

  en: {
    appName: 'WorkParking',
    appSubtitle: (c) => `Office parking booking · ${c} spots`,
    testView: 'Test view:',
    selectAnyTestUser: 'Select any test user',
    roleSuperadmin: 'Superadmin',
    roleAdmin: 'Admin',
    rolePermanent: 'Permanent',
    roleUser: 'Booker',
    groupSuperadmins: 'Super Administrator',
    groupAdmins: 'Site Administrator',
    siteLabel: 'Site:',
    groupPermanent: 'Permanent holders',
    groupBookers: 'Regular bookers',
    tabOverview: 'Overview & Book',
    tabMyBookings: 'My Bookings',
    tabAdmin: 'Admin',

    managePermanentSpot: (id) => `Manage your permanent spot (${id})`,
    managePermanentHint: 'Use quick buttons for the full week or click an individual day to adjust.',
    currentWeek: (w) => `Current week (W${w})`,
    nextWeek: (w) => `Next week (W${w})`,
    bookFullWeek: 'Book full week',
    confirmFullWeek: 'Confirm full week',
    releaseFullWeek: 'Release all',
    statusConfirmed: 'Confirmed',
    statusReleased: 'Released',
    statusPending: 'Awaiting confirmation',
    dayTodayTag: 'Today',
    dayReleased: 'Released',
    dayMySpot: 'My spot',
    dayPastTitle: 'Past date',
    dayBookedByTitle: (n) => `Booked by ${n}`,
    dayReleasedTitle: 'Released – click to reclaim this day',
    dayRetainedTitle: 'Booked by you – click to release this day',

    yourSpecialRequests: 'Your Special Requests (future dates)',
    evShort: 'EV',
    srWaiting: 'Pending',
    srApproved: (id) => `Approved · ${id}`,
    srRejected: 'Rejected',

    parkingOverview: (c) => `Parking Overview (${c} spots)`,
    greenAvailableCount: (c, tm) => `${c} green / available ${tm ? 'tomorrow' : 'today'}`,
    bookingRulePrefix: 'Booking applies',
    bookingRuleStrong: 'one day in advance',
    legendGreen: 'Green = Bookable',
    legendGray: 'Gray = Occupied / Permanent',
    filterAll: (c) => `All (${c})`,
    filterOnlyAvailable: (c) => `Available only (${c})`,
    todayLabel: (d) => `Today (${d})`,
    tomorrowLabel: (d) => `Tomorrow (${d})`,
    makeSpecialRequest: 'Make a Special Request',
    alreadyBookedBanner: (id, d, ev) =>
      `You have booked ${id} for tomorrow (${d})${ev ? ' with EV charging' : ''}.`,
    withEvCharging: 'with EV charging',
    cancelBtn: 'Cancel',
    cancelCutoffDisabled: 'Cannot cancel after 07:00 today',
    badgeClosed: 'Closed',
    closedFromLabel: (d) => `Closed from ${d}`,
    noAvailableSpots: (tm) => `No available (green) spots left for ${tm ? 'tomorrow' : 'today'}.`,
    evSpotTitle: 'EV Charging Spot',
    evSpotSubtitle: 'EV Charging Spot',
    poolSubtitle: 'CellMark (Pool)',
    permanentFallback: 'Permanent',
    badgeFree: 'Free',
    badgeFixed: 'Fixed',
    badgeYours: 'Yours',
    badgeBooked: 'Booked',
    releasedByOwner: (n) => `Released by ${n}`,
    greenBookable: 'Green / Bookable',
    bookBtn: 'Book',
    alreadyBookedBtn: 'Already booked',
    notAvailable: 'Unavailable',
    viewOnlyToday: 'View only (Today)',

    bookSpotTitle: (id) => `Book parking spot ${id}`,
    evSpotDesc: 'Spot with EV charging',
    releasedPermanentDesc: 'Temporarily released permanent spot',
    standardSpotDesc: 'Standard spot',
    dateLabel: 'Date:',
    bookForLabel: 'Book for:',
    needChargerLabel: 'I need to use the EV charger',
    needChargerHint: 'Check if you will charge your car so it is recorded in the billing report.',
    abortBtn: 'Cancel',
    confirmBookingBtn: 'Confirm booking',

    srModalTitle: 'Make a Special Request',
    srModalSubtitle: 'For bookings further ahead than tomorrow',
    desiredDate: 'Requested date',
    needEvLabel: 'I need EV charging',
    reasonLabel: 'Comment / Reason',
    reasonPlaceholder: 'E.g. client visit, full-day workshop, or business trip...',
    srDateError: 'Please choose a date further ahead than tomorrow.',
    srReasonError: 'Please enter a short comment or reason for your request.',
    sendRequestBtn: 'Send request',

    yourPermanentSpot: (id) => `Your permanent spot: ${id}`,
    nextWeekStatusLabel: 'Status for next week:',
    upcomingBookingsTitle: 'Upcoming & Current Bookings',
    loggedInAs: 'Logged in as',
    noUpcomingBookings: 'You have no upcoming parking bookings right now.',
    todayBadge: 'Today',
    evChargingBadge: 'EV Charging',
    specialRequestBadge: 'Special Request',
    mySpecialRequestsTitle: 'My Special Requests',
    mySpecialRequestsSubtitle: 'Requests for future parking handled by an administrator.',
    noSpecialRequests: 'You have not submitted any Special Requests yet.',
    wantsEvCharging: 'Requests EV charging',
    waitingApproval: 'Awaiting approval',
    approvedWithSpot: (id) => `Approved · ${id}`,
    pastBookingsTitle: 'Past Bookings (History)',
    withEvLabel: 'With EV charging',
    standardParkingLabel: 'Standard parking',

    adminAuthRequired: 'Administrator access required',
    adminAuthDesc:
      'Switch to Reception / Admin in the role switcher to manage Special Requests, permanent spots, and billing reports.',
    switchToAdminBtn: 'Switch to Reception / Admin',
    adminPanelTitle: 'Admin Panel & Test Tools',
    adminPanelSubtitle: 'Manage incoming requests, permanent spots, week simulation, and billing.',
    simulateNewWeek: 'Simulate new week',
    resetTestData: 'Reset test data',
    incomingRequestsTitle: (c) => `Incoming Special Requests (${c} pending)`,
    incomingRequestsSubtitle: 'Approve and assign an available spot for the requested date, or reject.',
    noPendingRequests: 'No pending Special Requests right now.',
    approveBtn: 'Approve',
    rejectBtn: 'Reject',
    previouslyHandled: 'Previously handled',
    approvedBadge: (id) => `Approved (${id})`,
    spotsOverviewTitle: (c) => `Overview of all ${c} spots (Today & Tomorrow)`,
    spotsOverviewSubtitle: (t, tm) =>
      `View occupancy today (${t}) and tomorrow (${tm}), and manage permanent spot holders.`,
    colSpot: 'Spot',
    colType: 'Type',
    colOwner: 'Permanent holder',
    colWeekStatus: 'Week status',
    colToday: (d) => `Today (${d})`,
    colTomorrow: (d) => `Tomorrow (${d})`,
    typeEv: 'EV Charging',
    typePermanent: 'Permanent',
    typeStandard: 'Standard',
    noOwnerOption: 'None (released)',
    freeLabel: 'Free',
    billingTitle: 'Billing Report & Export',
    billingSubtitle: 'Summary of booked standard days and EV charging days per user.',
    allPeriods: 'All periods',
    exportCsvBtn: 'Export to Excel',
    colUsername: 'Username',
    colStandardDays: 'Standard days',
    colEvDays: 'EV charging days',
    colTotalDays: 'Total days',
    noBillingHistory: 'No booking history for the selected period.',
    approveModalTitle: 'Approve Special Request',
    approveModalDesc: (n, d) => `Assign an available spot to ${n} for ${d}.`,
    approveEvHint: 'The user requested EV charging (recommended: Plats 92).',
    chooseFreeSpot: 'Choose available spot',
    approveAndAssignBtn: 'Approve & assign spot',

    toastConfirmedWeek: (id) => `You have confirmed ${id} for next week!`,
    toastRetainedWeek: (id) => `${id} is booked/retained for the current week!`,
    toastReleasedWeek: (id, next) =>
      `${id} is now released for ${next ? 'next week' : 'current week'} and shown in green to colleagues.`,
    toastToggledDay: (id, d, rel) =>
      rel ? `${id} released for ${d} (now green/bookable).` : `${id} reclaimed as your spot for ${d}.`,
    toastBookedSpot: (id, ev, name) =>
      `${id} booked for tomorrow${name ? ` for ${name}` : ''}${ev ? ' (with EV charging)' : ''}!`,
    toastCancelledBooking: 'Booking cancelled.',
    toastSentRequest: 'Your Special Request has been sent to the administrator!',
    toastApprovedRequest: (n, id) => `Request approved! ${n} has been assigned ${id}.`,
    toastRejectedRequest: 'Request rejected.',
    toastUpdatedOwner: (id) => `Permanent holder for ${id} updated.`,
    toastSimulatedReleased: (s) =>
      `New week simulated! Unconfirmed permanent spots (${s.join(', ')}) have been released.`,
    toastSimulatedAllConfirmed:
      'New week simulated! All permanent spots were confirmed and kept by their holders.',
    toastResetData: 'Test data has been reset to default configuration.',
    toastSwitchedUser: (n) => `Switched view to ${n}`,
    toastSiteCreated: (n) => `New site "${n}" created!`,
    toastSiteUpdated: (n) => `Settings for "${n}" updated.`,
    toastSpotAdded: (id) => `New parking spot "${id}" added.`,
    toastSpotClosed: (id, d) => `${id} is closed from ${d}. All history is preserved.`,
    toastSpotReactivated: (id) => `${id} has been reactivated.`,
    toastSwitchedSite: (n) => `Switched site to ${n}`,

    superadminTitle: 'Super Administrator – Manage Sites',
    superadminSubtitle: 'Create new sites (e.g. Paris, Düsseldorf), set timezone, and appoint site administrators.',
    createSiteTitle: 'Create new site',
    siteNameLabel: 'Site name',
    siteNamePlaceholder: 'E.g. Paris',
    siteTimezoneLabel: 'Timezone',
    siteAdminLabel: 'Site administrator',
    createSiteBtn: 'Create site',
    manageSitesTitle: 'Existing sites & administrators',
    siteSettingsTitle: (n) => `Site settings for ${n}`,
    localTimeLabel: (tm) => `Current local time: ${tm} (cancel cutoff at 07:00)`,
    addSpotTitle: 'Add new parking spot',
    spotNameLabel: 'Spot name / number',
    spotNamePlaceholder: 'E.g. Spot 95',
    spotTypeLabel: 'Type',
    addSpotBtn: 'Add spot',
    colActions: 'Status / Action',
    closeSpotBtn: 'Close from date',
    reactivateSpotBtn: 'Reactivate',
    closeFromDatePrompt: 'From which date (YYYY-MM-DD) should the spot be closed?',
    activeStatus: 'Active',
    closedFromStatus: (d) => `Closed from ${d}`,
    siteAdminsCol: 'Administrator(s)',

    notifEnableBtn: 'Enable notifications',
    notifEnabledBadge: 'Notifications on',
    notifBlockedBadge: 'Notifications blocked',
    notifTestBookingBtn: 'Test 07:15 notice (Booking)',
    notifTestMondayBtn: 'Test Monday notice (07:15)',
    notifBookingTitle: (id) => `${id} booked today`,
    notifBookingBody: (site) => `Good morning! You have parking booked today at ${site}. Have a great day!`,
    notifMondayTitle: (id) => `Review ${id} for next week`,
    notifMondayBody: 'Monday 07:15: Confirm next week or adjust the current week if your plans have changed.',
    notifSentToast: 'Notification sent to your device!',
    notifDeniedToast: 'Notifications are blocked in your browser. Allow them in browser settings.',
  },

  de: {
    appName: 'FirmenParken',
    appSubtitle: (c) => `Büroparkplatz-Buchung · ${c} Plätze`,
    testView: 'Testansicht:',
    selectAnyTestUser: 'Beliebigen Testbenutzer wählen',
    roleSuperadmin: 'Superadmin',
    roleAdmin: 'Admin',
    rolePermanent: 'Dauerplatz',
    roleUser: 'Bucher',
    groupSuperadmins: 'Super-Administrator',
    groupAdmins: 'Standort-Administrator',
    siteLabel: 'Standort:',
    groupPermanent: 'Dauerplatz-Inhaber',
    groupBookers: 'Normale Bucher',
    tabOverview: 'Übersicht & Buchen',
    tabMyBookings: 'Meine Buchungen',
    tabAdmin: 'Admin',

    managePermanentSpot: (id) => `Ihren Dauerplatz verwalten (${id})`,
    managePermanentHint: 'Nutzen Sie die Schnellbuttons für die ganze Woche oder klicken Sie auf einzelne Tage.',
    currentWeek: (w) => `Aktuelle Woche (KW ${w})`,
    nextWeek: (w) => `Nächste Woche (KW ${w})`,
    bookFullWeek: 'Ganze Woche buchen',
    confirmFullWeek: 'Ganze Woche bestätigen',
    releaseFullWeek: 'Alle freigeben',
    statusConfirmed: 'Bestätigt',
    statusReleased: 'Freigegeben',
    statusPending: 'Wartet auf Bestätigung',
    dayTodayTag: 'Heute',
    dayReleased: 'Frei',
    dayMySpot: 'Mein Platz',
    dayPastTitle: 'Vergangenes Datum',
    dayBookedByTitle: (n) => `Gebucht von ${n}`,
    dayReleasedTitle: 'Freigegeben – klicken zum Zurücknehmen',
    dayRetainedTitle: 'Von Ihnen gebucht – klicken zum Freigeben',

    yourSpecialRequests: 'Ihre Sonderanfragen (zukünftige Daten)',
    evShort: 'E-Laden',
    srWaiting: 'Ausstehend',
    srApproved: (id) => `Genehmigt · ${id}`,
    srRejected: 'Abgelehnt',

    parkingOverview: (c) => `Parkplatzübersicht (${c} Plätze)`,
    greenAvailableCount: (c, tm) => `${c} grün / frei ${tm ? 'morgen' : 'heute'}`,
    bookingRulePrefix: 'Buchung gilt',
    bookingRuleStrong: 'einen Tag im Voraus',
    legendGreen: 'Grün = Buchbar',
    legendGray: 'Grau = Belegt / Dauerplatz',
    filterAll: (c) => `Alle (${c})`,
    filterOnlyAvailable: (c) => `Nur freie (${c})`,
    todayLabel: (d) => `Heute (${d})`,
    tomorrowLabel: (d) => `Morgen (${d})`,
    makeSpecialRequest: 'Sonderanfrage stellen',
    alreadyBookedBanner: (id, d, ev) =>
      `Sie haben ${id} für morgen (${d})${ev ? ' mit E-Ladung' : ''} gebucht.`,
    withEvCharging: 'mit E-Ladung',
    cancelBtn: 'Stornieren',
    cancelCutoffDisabled: 'Stornierung nach 07:00 Uhr heute nicht möglich',
    badgeClosed: 'Gesperrt',
    closedFromLabel: (d) => `Gesperrt ab ${d}`,
    noAvailableSpots: (tm) => `Keine freien (grünen) Plätze mehr für ${tm ? 'morgen' : 'heute'}.`,
    evSpotTitle: 'E-Ladestation',
    evSpotSubtitle: 'E-Ladestation',
    poolSubtitle: 'CellMark (Pool)',
    permanentFallback: 'Dauerplatz',
    badgeFree: 'Frei',
    badgeFixed: 'Fest',
    badgeYours: 'Ihr Platz',
    badgeBooked: 'Belegt',
    releasedByOwner: (n) => `Freigegeben von ${n}`,
    greenBookable: 'Grün / Buchbar',
    bookBtn: 'Buchen',
    alreadyBookedBtn: 'Bereits gebucht',
    notAvailable: 'Nicht frei',
    viewOnlyToday: 'Nur Ansicht (Heute)',

    bookSpotTitle: (id) => `Parkplatz ${id} buchen`,
    evSpotDesc: 'Platz mit E-Ladestation',
    releasedPermanentDesc: 'Vorübergehend freigegebener Dauerplatz',
    standardSpotDesc: 'Standardplatz',
    dateLabel: 'Datum:',
    bookForLabel: 'Buchen für:',
    needChargerLabel: 'Ich möchte die E-Ladestation nutzen',
    needChargerHint: 'Aktivieren, falls Sie laden möchten, damit es in der Abrechnung erfasst wird.',
    abortBtn: 'Abbrechen',
    confirmBookingBtn: 'Buchung bestätigen',

    srModalTitle: 'Sonderanfrage stellen',
    srModalSubtitle: 'Für Buchungen weiter in der Zukunft als morgen',
    desiredDate: 'Gewünschtes Datum',
    needEvLabel: 'Ich benötige eine E-Ladestation',
    reasonLabel: 'Kommentar / Grund',
    reasonPlaceholder: 'Z. B. Kundenbesuch, ganztägiger Workshop oder Dienstreise...',
    srDateError: 'Bitte wählen Sie ein Datum nach morgen.',
    srReasonError: 'Bitte geben Sie einen kurzen Grund für Ihre Anfrage an.',
    sendRequestBtn: 'Anfrage senden',

    yourPermanentSpot: (id) => `Ihr Dauerplatz: ${id}`,
    nextWeekStatusLabel: 'Status für nächste Woche:',
    upcomingBookingsTitle: 'Kommende & aktuelle Buchungen',
    loggedInAs: 'Angemeldet als',
    noUpcomingBookings: 'Sie haben derzeit keine kommenden Parkplatzbuchungen.',
    todayBadge: 'Heute',
    evChargingBadge: 'E-Ladung',
    specialRequestBadge: 'Sonderanfrage',
    mySpecialRequestsTitle: 'Meine Sonderanfragen',
    mySpecialRequestsSubtitle: 'Anfragen für zukünftige Termine, die vom Admin bearbeitet werden.',
    noSpecialRequests: 'Sie haben noch keine Sonderanfragen gesendet.',
    wantsEvCharging: 'E-Ladung gewünscht',
    waitingApproval: 'Wartet auf Genehmigung',
    approvedWithSpot: (id) => `Genehmigt · ${id}`,
    pastBookingsTitle: 'Vergangene Buchungen (Verlauf)',
    withEvLabel: 'Mit E-Ladung',
    standardParkingLabel: 'Standardparkplatz',

    adminAuthRequired: 'Administratorrechte erforderlich',
    adminAuthDesc:
      'Wechseln Sie im Rollenwechsler zu Reception / Admin, um Sonderanfragen, Dauerplätze und Abrechnungen zu verwalten.',
    switchToAdminBtn: 'Zu Reception / Admin wechseln',
    adminPanelTitle: 'Admin-Bereich & Testwerkzeuge',
    adminPanelSubtitle: 'Verwalten Sie Anfragen, Dauerplätze, Wochensimulation und Abrechnungen.',
    simulateNewWeek: 'Neue Woche simulieren',
    resetTestData: 'Testdaten zurücksetzen',
    incomingRequestsTitle: (c) => `Eingehende Sonderanfragen (${c} ausstehend)`,
    incomingRequestsSubtitle: 'Genehmigen und einen freien Platz zuweisen oder ablehnen.',
    noPendingRequests: 'Derzeit keine ausstehenden Sonderanfragen.',
    approveBtn: 'Genehmigen',
    rejectBtn: 'Ablehnen',
    previouslyHandled: 'Zuvor bearbeitet',
    approvedBadge: (id) => `Genehmigt (${id})`,
    spotsOverviewTitle: (c) => `Übersicht aller ${c} Plätze (Heute & Morgen)`,
    spotsOverviewSubtitle: (t, tm) =>
      `Belegung heute (${t}) und morgen (${tm}) sowie Verwaltung der Dauerplätze.`,
    colSpot: 'Platz',
    colType: 'Typ',
    colOwner: 'Dauerplatz-Inhaber',
    colWeekStatus: 'Wochenstatus',
    colToday: (d) => `Heute (${d})`,
    colTomorrow: (d) => `Morgen (${d})`,
    typeEv: 'E-Ladung',
    typePermanent: 'Dauerplatz',
    typeStandard: 'Standard',
    noOwnerOption: 'Keiner (freigegeben)',
    freeLabel: 'Frei',
    billingTitle: 'Abrechnungsübersicht & Export',
    billingSubtitle: 'Zusammenfassung der Standardtage und E-Ladetage pro Benutzer.',
    allPeriods: 'Alle Zeiträume',
    exportCsvBtn: 'Als Excel exportieren',
    colUsername: 'Benutzername',
    colStandardDays: 'Standardtage',
    colEvDays: 'Tage mit E-Ladung',
    colTotalDays: 'Tage gesamt',
    noBillingHistory: 'Keine Buchungshistorie für den gewählten Zeitraum.',
    approveModalTitle: 'Sonderanfrage genehmigen',
    approveModalDesc: (n, d) => `Freien Platz an ${n} für ${d} zuweisen.`,
    approveEvHint: 'Der Benutzer wünscht E-Ladung (empfohlen: Plats 92).',
    chooseFreeSpot: 'Freien Platz wählen',
    approveAndAssignBtn: 'Genehmigen & zuweisen',

    toastConfirmedWeek: (id) => `Sie haben ${id} für nächste Woche bestätigt!`,
    toastRetainedWeek: (id) => `${id} ist für die aktuelle Woche gebucht/behalten!`,
    toastReleasedWeek: (id, next) =>
      `${id} ist jetzt für ${next ? 'nächste Woche' : 'diese Woche'} freigegeben und grün markiert.`,
    toastToggledDay: (id, d, rel) =>
      rel ? `${id} für ${d} freigegeben (jetzt grün/buchbar).` : `${id} für ${d} wieder beansprucht.`,
    toastBookedSpot: (id, ev, name) =>
      `${id} für morgen gebucht${name ? ` für ${name}` : ''}${ev ? ' (mit E-Ladung)' : ''}!`,
    toastCancelledBooking: 'Buchung storniert.',
    toastSentRequest: 'Ihre Sonderanfrage wurde an den Administrator gesendet!',
    toastApprovedRequest: (n, id) => `Anfrage genehmigt! ${n} wurde ${id} zugewiesen.`,
    toastRejectedRequest: 'Anfrage abgelehnt.',
    toastUpdatedOwner: (id) => `Dauerplatz-Inhaber für ${id} aktualisiert.`,
    toastSimulatedReleased: (s) =>
      `Neue Woche simuliert! Unbestätigte Dauerplätze (${s.join(', ')}) wurden freigegeben.`,
    toastSimulatedAllConfirmed:
      'Neue Woche simuliert! Alle Dauerplätze waren bestätigt und bleiben reserviert.',
    toastResetData: 'Testdaten wurden auf die Standardkonfiguration zurückgesetzt.',
    toastSwitchedUser: (n) => `Ansicht gewechselt zu ${n}`,
    toastSiteCreated: (n) => `Neuer Standort "${n}" erstellt!`,
    toastSiteUpdated: (n) => `Einstellungen für "${n}" aktualisiert.`,
    toastSpotAdded: (id) => `Neuer Parkplatz "${id}" hinzugefügt.`,
    toastSpotClosed: (id, d) => `${id} ist ab ${d} gesperrt. Alle Verlaufsdaten bleiben erhalten.`,
    toastSpotReactivated: (id) => `${id} wurde wieder aktiviert.`,
    toastSwitchedSite: (n) => `Standort gewechselt zu ${n}`,

    superadminTitle: 'Super-Administrator – Standorte verwalten',
    superadminSubtitle: 'Neue Standorte (z. B. Paris) anlegen, Zeitzone festlegen und Standort-Admins ernennen.',
    createSiteTitle: 'Neuen Standort erstellen',
    siteNameLabel: 'Standortname',
    siteNamePlaceholder: 'Z. B. Paris',
    siteTimezoneLabel: 'Zeitzone',
    siteAdminLabel: 'Standort-Admin',
    createSiteBtn: 'Standort erstellen',
    manageSitesTitle: 'Vorhandene Standorte & Administratoren',
    siteSettingsTitle: (n) => `Standort-Einstellungen für ${n}`,
    localTimeLabel: (tm) => `Aktuelle Ortszeit: ${tm} (Stornofrist 07:00 Uhr)`,
    addSpotTitle: 'Neuen Parkplatz hinzufügen',
    spotNameLabel: 'Platzname / Nummer',
    spotNamePlaceholder: 'Z. B. Platz 95',
    spotTypeLabel: 'Typ',
    addSpotBtn: 'Parkplatz hinzufügen',
    colActions: 'Status / Aktion',
    closeSpotBtn: 'Ab Datum sperren',
    reactivateSpotBtn: 'Wieder aktivieren',
    closeFromDatePrompt: 'Ab welchem Datum (YYYY-MM-DD) soll der Platz gesperrt werden?',
    activeStatus: 'Aktiv',
    closedFromStatus: (d) => `Gesperrt ab ${d}`,
    siteAdminsCol: 'Administrator(en)',

    notifEnableBtn: 'Benachrichtigungen',
    notifEnabledBadge: 'Mitteilungen an',
    notifBlockedBadge: 'Blockiert',
    notifTestBookingBtn: '07:15-Mitteilung testen (Buchung)',
    notifTestMondayBtn: 'Montagsmeldung testen (07:15)',
    notifBookingTitle: (id) => `${id} heute gebucht`,
    notifBookingBody: (site) => `Guten Morgen! Ihr Parkplatz bei ${site} ist heute für Sie reserviert.`,
    notifMondayTitle: (id) => `${id} für nächste Woche prüfen`,
    notifMondayBody: 'Montag 07:15: Nächste Woche bestätigen oder aktuelle Woche anpassen.',
    notifSentToast: 'Benachrichtigung an Ihr Gerät gesendet!',
    notifDeniedToast: 'Benachrichtigungen sind im Browser blockiert.',
  },

  fr: {
    appName: 'ParkingBureau',
    appSubtitle: (c) => `Réservation de parking · ${c} places`,
    testView: 'Vue test :',
    selectAnyTestUser: 'Choisir un utilisateur test',
    roleSuperadmin: 'Superadmin',
    roleAdmin: 'Admin',
    rolePermanent: 'Permanent',
    roleUser: 'Utilisateur',
    groupSuperadmins: 'Super-administrateur',
    groupAdmins: 'Administrateur de site',
    siteLabel: 'Site :',
    groupPermanent: 'Titulaires permanents',
    groupBookers: 'Utilisateurs réguliers',
    tabOverview: 'Aperçu & Réserver',
    tabMyBookings: 'Mes réservations',
    tabAdmin: 'Admin',

    managePermanentSpot: (id) => `Gérer votre place permanente (${id})`,
    managePermanentHint: 'Utilisez les boutons rapides pour la semaine ou cliquez sur un jour pour ajuster.',
    currentWeek: (w) => `Semaine en cours (S${w})`,
    nextWeek: (w) => `Semaine prochaine (S${w})`,
    bookFullWeek: 'Réserver la semaine',
    confirmFullWeek: 'Confirmer la semaine',
    releaseFullWeek: 'Tout libérer',
    statusConfirmed: 'Confirmée',
    statusReleased: 'Libérée',
    statusPending: 'En attente',
    dayTodayTag: "Auj.",
    dayReleased: 'Libérée',
    dayMySpot: 'Ma place',
    dayPastTitle: 'Date passée',
    dayBookedByTitle: (n) => `Réservée par ${n}`,
    dayReleasedTitle: 'Libérée – cliquer pour reprendre ce jour',
    dayRetainedTitle: 'Réservée par vous – cliquer pour libérer ce jour',

    yourSpecialRequests: 'Vos demandes spéciales (dates futures)',
    evShort: 'Élec',
    srWaiting: 'En attente',
    srApproved: (id) => `Approuvée · ${id}`,
    srRejected: 'Refusée',

    parkingOverview: (c) => `Aperçu du parking (${c} places)`,
    greenAvailableCount: (c, tm) => `${c} vertes / libres ${tm ? 'demain' : "aujourd'hui"}`,
    bookingRulePrefix: 'Réservation possible',
    bookingRuleStrong: 'un jour à l’avance',
    legendGreen: 'Vert = Réservable',
    legendGray: 'Gris = Occupée / Permanente',
    filterAll: (c) => `Toutes (${c})`,
    filterOnlyAvailable: (c) => `Libres uniquement (${c})`,
    todayLabel: (d) => `Aujourd'hui (${d})`,
    tomorrowLabel: (d) => `Demain (${d})`,
    makeSpecialRequest: 'Faire une demande spéciale',
    alreadyBookedBanner: (id, d, ev) =>
      `Vous avez réservé ${id} pour demain (${d})${ev ? ' avec recharge électrique' : ''}.`,
    withEvCharging: 'avec recharge électrique',
    cancelBtn: 'Annuler',
    cancelCutoffDisabled: "Annulation impossible après 07h00 aujourd'hui",
    badgeClosed: 'Fermée',
    closedFromLabel: (d) => `Fermée dès le ${d}`,
    noAvailableSpots: (tm) => `Aucune place libre (verte) pour ${tm ? 'demain' : "aujourd'hui"}.`,
    evSpotTitle: 'Borne de recharge électrique',
    evSpotSubtitle: 'Borne électrique',
    poolSubtitle: 'CellMark (Pool)',
    permanentFallback: 'Permanente',
    badgeFree: 'Libre',
    badgeFixed: 'Fixe',
    badgeYours: 'À vous',
    badgeBooked: 'Prise',
    releasedByOwner: (n) => `Libérée par ${n}`,
    greenBookable: 'Verte / Réservable',
    bookBtn: 'Réserver',
    alreadyBookedBtn: 'Déjà réservé',
    notAvailable: 'Indisponible',
    viewOnlyToday: "Aperçu (Aujourd'hui)",

    bookSpotTitle: (id) => `Réserver la place ${id}`,
    evSpotDesc: 'Place avec recharge électrique',
    releasedPermanentDesc: 'Place permanente libérée temporairement',
    standardSpotDesc: 'Place standard',
    dateLabel: 'Date :',
    bookForLabel: 'Réserver pour :',
    needChargerLabel: "J'ai besoin d'utiliser la borne de recharge",
    needChargerHint: 'Cochez si vous rechargez votre véhicule pour le suivi de facturation.',
    abortBtn: 'Annuler',
    confirmBookingBtn: 'Confirmer la réservation',

    srModalTitle: 'Faire une demande spéciale',
    srModalSubtitle: 'Pour une réservation au-delà de demain',
    desiredDate: 'Date souhaitée',
    needEvLabel: "J'ai besoin d'une recharge électrique",
    reasonLabel: 'Commentaire / Motif',
    reasonPlaceholder: 'Ex. visite client, réunion toute la journée ou déplacement...',
    srDateError: 'Veuillez choisir une date ultérieure à demain.',
    srReasonError: 'Veuillez indiquer un court motif pour votre demande.',
    sendRequestBtn: 'Envoyer la demande',

    yourPermanentSpot: (id) => `Votre place permanente : ${id}`,
    nextWeekStatusLabel: 'Statut pour la semaine prochaine :',
    upcomingBookingsTitle: 'Réservations à venir et en cours',
    loggedInAs: 'Connecté en tant que',
    noUpcomingBookings: "Vous n'avez aucune réservation à venir pour le moment.",
    todayBadge: "Aujourd'hui",
    evChargingBadge: 'Recharge élec.',
    specialRequestBadge: 'Demande spéciale',
    mySpecialRequestsTitle: 'Mes demandes spéciales',
    mySpecialRequestsSubtitle: "Demandes pour des dates futures traitées par l'administrateur.",
    noSpecialRequests: "Vous n'avez pas encore envoyé de demande spéciale.",
    wantsEvCharging: 'Recharge électrique souhaitée',
    waitingApproval: "En attente d'approbation",
    approvedWithSpot: (id) => `Approuvée · ${id}`,
    pastBookingsTitle: 'Réservations passées (Historique)',
    withEvLabel: 'Avec recharge élec.',
    standardParkingLabel: 'Stationnement standard',

    adminAuthRequired: 'Accès administrateur requis',
    adminAuthDesc:
      'Passez sur Reception / Admin dans le sélecteur de rôle pour gérer les demandes spéciales, les places permanentes et la facturation.',
    switchToAdminBtn: 'Passer à Reception / Admin',
    adminPanelTitle: 'Panneau Admin & Outils de test',
    adminPanelSubtitle: 'Gérez les demandes, les places permanentes, la simulation de semaine et la facturation.',
    simulateNewWeek: 'Simuler nouvelle semaine',
    resetTestData: 'Réinitialiser les données',
    incomingRequestsTitle: (c) => `Demandes spéciales reçues (${c} en attente)`,
    incomingRequestsSubtitle: 'Approuvez et attribuez une place libre ou refusez la demande.',
    noPendingRequests: 'Aucune demande spéciale en attente.',
    approveBtn: 'Approuver',
    rejectBtn: 'Refuser',
    previouslyHandled: 'Traitées précédemment',
    approvedBadge: (id) => `Approuvée (${id})`,
    spotsOverviewTitle: (c) => `Aperçu des ${c} places (Aujourd'hui & Demain)`,
    spotsOverviewSubtitle: (t, tm) =>
      `Occupation aujourd'hui (${t}) et demain (${tm}), et gestion des titulaires permanents.`,
    colSpot: 'Place',
    colType: 'Type',
    colOwner: 'Titulaire permanent',
    colWeekStatus: 'Statut semaine',
    colToday: (d) => `Auj. (${d})`,
    colTomorrow: (d) => `Demain (${d})`,
    typeEv: 'Électrique',
    typePermanent: 'Permanente',
    typeStandard: 'Standard',
    noOwnerOption: 'Aucun (libérée)',
    freeLabel: 'Libre',
    billingTitle: 'Facturation & Export',
    billingSubtitle: 'Résumé des jours standard et des jours avec recharge électrique par utilisateur.',
    allPeriods: 'Toutes les périodes',
    exportCsvBtn: 'Exporter en Excel',
    colUsername: "Nom d'utilisateur",
    colStandardDays: 'Jours standard',
    colEvDays: 'Jours avec recharge',
    colTotalDays: 'Total jours',
    noBillingHistory: 'Aucun historique pour la période sélectionnée.',
    approveModalTitle: 'Approuver la demande spéciale',
    approveModalDesc: (n, d) => `Attribuer une place libre à ${n} pour le ${d}.`,
    approveEvHint: "L'utilisateur a demandé une recharge électrique (recommandé : Plats 92).",
    chooseFreeSpot: 'Choisir une place libre',
    approveAndAssignBtn: 'Approuver & attribuer',

    toastConfirmedWeek: (id) => `Vous avez confirmé ${id} pour la semaine prochaine !`,
    toastRetainedWeek: (id) => `${id} est réservée/conservée pour cette semaine !`,
    toastReleasedWeek: (id, next) =>
      `${id} est maintenant libérée pour ${next ? 'la semaine prochaine' : 'cette semaine'} et affichée en vert.`,
    toastToggledDay: (id, d, rel) =>
      rel ? `${id} libérée pour le ${d} (en vert).` : `${id} reprise pour le ${d}.`,
    toastBookedSpot: (id, ev, name) =>
      `${id} réservée pour demain${name ? ` pour ${name}` : ''}${ev ? ' (avec recharge)' : ''} !`,
    toastCancelledBooking: 'Réservation annulée.',
    toastSentRequest: "Votre demande spéciale a été envoyée à l'administrateur !",
    toastApprovedRequest: (n, id) => `Demande approuvée ! ${n} a reçu la place ${id}.`,
    toastRejectedRequest: 'Demande refusée.',
    toastUpdatedOwner: (id) => `Titulaire permanent de ${id} mis à jour.`,
    toastSimulatedReleased: (s) =>
      `Nouvelle semaine simulée ! Les places non confirmées (${s.join(', ')}) ont été libérées.`,
    toastSimulatedAllConfirmed:
      'Nouvelle semaine simulée ! Toutes les places permanentes étaient confirmées.',
    toastResetData: 'Les données de test ont été réinitialisées.',
    toastSwitchedUser: (n) => `Vue basculée sur ${n}`,
    toastSiteCreated: (n) => `Nouveau site "${n}" créé !`,
    toastSiteUpdated: (n) => `Paramètres pour "${n}" mis à jour.`,
    toastSpotAdded: (id) => `Nouvelle place "${id}" ajoutée.`,
    toastSpotClosed: (id, d) => `${id} est fermée à partir du ${d}. L'historique est conservé.`,
    toastSpotReactivated: (id) => `${id} a été réactivée.`,
    toastSwitchedSite: (n) => `Site changé pour ${n}`,

    superadminTitle: 'Super-administrateur – Gérer les sites',
    superadminSubtitle: 'Créer de nouveaux sites (ex. Paris), définir le fuseau horaire et nommer les admins.',
    createSiteTitle: 'Créer un nouveau site',
    siteNameLabel: 'Nom du site',
    siteNamePlaceholder: 'Ex. Paris',
    siteTimezoneLabel: 'Fuseau horaire',
    siteAdminLabel: 'Administrateur du site',
    createSiteBtn: 'Créer le site',
    manageSitesTitle: 'Sites existants & administrateurs',
    siteSettingsTitle: (n) => `Paramètres du site ${n}`,
    localTimeLabel: (tm) => `Heure locale : ${tm} (limite d'annulation à 07h00)`,
    addSpotTitle: 'Ajouter une nouvelle place',
    spotNameLabel: 'Nom / Numéro',
    spotNamePlaceholder: 'Ex. Place 95',
    spotTypeLabel: 'Type',
    addSpotBtn: 'Ajouter la place',
    colActions: 'Statut / Action',
    closeSpotBtn: 'Fermer à partir du',
    reactivateSpotBtn: 'Réactiver',
    closeFromDatePrompt: 'À partir de quelle date (YYYY-MM-DD) fermer cette place ?',
    activeStatus: 'Active',
    closedFromStatus: (d) => `Fermée dès le ${d}`,
    siteAdminsCol: 'Administrateur(s)',

    notifEnableBtn: 'Activer notifications',
    notifEnabledBadge: 'Notifications actives',
    notifBlockedBadge: 'Bloquées',
    notifTestBookingBtn: 'Tester notif 07h15 (Réservation)',
    notifTestMondayBtn: 'Tester notif lundi (07h15)',
    notifBookingTitle: (id) => `${id} réservée aujourd'hui`,
    notifBookingBody: (site) => `Bonjour ! Votre place à ${site} est réservée pour aujourd'hui.`,
    notifMondayTitle: (id) => `Vérifier ${id} pour la semaine prochaine`,
    notifMondayBody: 'Lundi 07h15 : Confirmez la semaine prochaine ou ajustez cette semaine si besoin.',
    notifSentToast: 'Notification envoyée sur votre appareil !',
    notifDeniedToast: 'Les notifications sont bloquées dans votre navigateur.',
  },
};
