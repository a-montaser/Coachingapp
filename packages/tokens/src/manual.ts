// Values the handoff gives in prose (§4–§8), not in the §3 tables. Each cites its section.
// `DS` = the "Coach For All — Liquid Glass" design system (cfa components/bundle.css) on the design canvas,
// the reference for sizes the handoff leaves out (DECISIONS D23). Colours and type are Khatwa's (D82).
// `provisional` = in neither; listed in the phase report for design to confirm.

export const tray = {
  dim: 'rgba(0,30,67,0.45)', // §6.2; navy, not black (D82)
} as const;

export const layout = {
  sideMargin: 16, // §3.2
  cardGap: 20, // §3.2
  sectionGap: 24, // §3.2
} as const;

export const motion = {
  trayDimMs: 250, // §6.2, §8
  traySpringMs: 500, // §6.2
  trayDotMs: 200, // §6.2
  trayCloseDelayMs: 250, // §6.2
  tabMinimiseMs: 250, // §8
  toastHoldMs: 2600, // §5, §8
  navTitleRise: 6, // §8
  ringDrawMs: 800, // §8 confirmation ring
  tickMs: 450, // §8 confirmation tick
  typingPulseMs: 400, // §8 typing dots (provisional)
  typingStaggerMs: 150, // §8 "pulsing in sequence" (provisional)
  lensSpring: { damping: 18, stiffness: 220, mass: 0.8 }, // iOS 26 tab selection lens (provisional, tuned by eye)
  // iOS 26 selection lens under the finger (tab bar, segmented control; D49). Provisional, tuned by eye.
  lensDragSpring: { damping: 26, stiffness: 520, mass: 0.6 }, // follows a drag a beat behind, so it stretches
  lensPressSpring: { damping: 16, stiffness: 320, mass: 0.7 }, // the swell on touch down and release
  lensPressScale: 1.18, // how much the lens swells while touched
  lensStretch: 0.22, // extra width while travelling, at a full segment's distance
  lensSquash: 0.12, // matching loss of height
} as const;

// The bundled All Round Gothic files (D82): Demi for headlines and labels, Book for body text.
export const font = { demi: 'AllRoundGothic-Demi', book: 'AllRoundGothic-Book' } as const;

export const icon = { regular: 22, small: 17, xsmall: 14 } as const; // DS .ic / .ic.s / .ic.xs

// Apple's home indicator: 5 pt tall, 8 pt above the screen edge, inside the bottom safe-area inset.
export const homeIndicator = { height: 5, fromBottom: 8 } as const;

export const component = {
  text: { minFontScale: 0.75 /* provisional: how far a label may shrink instead of breaking a word */ },
  glass: {
    rim: 1, // DS: 1 px line edge on bars and cards (D84)
    rimProminent: 1,
    frostedProminentBorder: 1.5,
    contrastRim: 1.5,
    prominentWeight: '600',
    sheenOpacity: 0.35,
  }, // §4.2, §4.3, DS .glass::before
  button: {
    height: 52, // DS control-height (D84)
    smallHeight: 36, // DS .btn.sm
    weight: '600',
    primaryWeight: '600',
    outline: 1.5, // DS secondary: 1.5 control-border
    // DS on-brand: white with navy text on a brand panel or photo, the same in both themes.
    onBrand: { fill: '#ffffff', ink: '#001e43' },
    padding: 24,
    smallPadding: 16,
    iconSize: icon.small,
    reasonGap: 6,
  }, // §5, DS .btn .why
  iconButton: { size: 44, iconSize: icon.regular }, // §5, DS .icbtn
  chip: { height: 36, weight: '400', selectedWeight: '600', padding: 14, outline: 1.5 }, // DS Chip (D84)
  pill: { height: 24, weight: '600', padding: 10, iconSize: 14, gap: 4, tracking: 0.48 }, // DS StatusPill: caption caps, .04em (D84)
  notice: { iconSize: 16, padV: 12, padH: 16 }, // DS Notice (D84): icon, radius-card, padding 12/16
  monthCalendar: { day: 40, dot: 5, dotGap: 2, cellPad: 2, todayRing: 1.5 }, // owner revision D54
  // Home's "Starting soon near you" board (owner's pick, D58): up to 4 rows, today and tomorrow, within 15 km.
  departures: { rows: 4, nearKm: 15, timeWidth: 58, padH: 14, padV: 10, titleTracking: 1.5 },
  filterButton: { size: 44, iconSize: 20, badge: 20, badgePad: 5, badgeOffset: 6, badgeBorder: 2 }, // owner's prototype Explore
  searchField: { height: 44, padding: 14, iconSize: icon.small }, // §5, DS .search
  // DS TextField (D84): 52 pill, 1.5 control-border; an error is a 2.5 ink outline.
  textField: { height: 52, outline: 1.5, errorRing: 2.5 },
  segmented: { height: 44, padding: 4, weight: '400', selectedWeight: '600', outline: 1.5 }, // DS SegmentedControl (D84)
  groupedList: {
    rowMinHeight: 56,
    padding: 16,
    paddingVertical: 10,
    iconTile: 36, // DS ListRow icon tile 36 at radius-sm
    iconTileRadius: 12,
    iconSize: icon.small,
    separatorInset: 64,
  }, // §5, DS .group .li
  // Owner revision D54: smaller cards, less to scroll through.
  instructorCard: { padding: 16, photoWidth: 76, photoHeight: 92, infoGap: 3, starSize: icon.xsmall }, // §5, DS .coach
  workshopCard: {
    bannerRailHeight: 104, // owner revision D54: smaller (was 126, canvas Main .ws img)
    bannerFullHeight: 120, // was 150 (canvas Explore .wcard img)
    railWidth: 232,
    padTop: 12,
    padSide: 14,
    padBottom: 14,
    gap: 3,
    footerTop: 6,
  }, // §5, DS .ws
  price: { fontSize: 15, weight: '600' }, // DS .price.t-sub
  dateTile: {
    width: 60,
    height: 64,
    capsSize: 12,
    capsTracking: 0.72,
    capsWeight: '600',
    daySize: 22,
    dayWeight: '600',
  }, // §5, DS .datetile
  dayPicker: { emptyOpacity: 0.45, tileHeight: 68, gap: 8, numberSize: 20, dotSize: 5 }, // §5, DS .day
  timeSlot: {
    height: 44,
    columns: 3,
    border: 1.5, // DS TimeSlot: 1.5 control-border
    startSize: 15,
    startWeight: '600',
    tailSize: 12,
    tailWeight: '400', // DS TimeSlot span: 13 Book, ink-muted
    morningEndsHour: 12,
    eveningStartsHour: 17,
  }, // §5, DS .slot
  progress: { segments: 3, height: 4, radius: 2, gap: 6 }, // §5, DS .progress
  navBar: {
    height: 52, // space reserved above content for the floating buttons
    padding: 4,
    inset: 16, // canvas Instructor/Workshop: buttons 16 in from the sides
    top: 4, // canvas: 58 from the top of an 852 frame = 4 below the status bar
    clusterPadding: 2, // DS .cluster
    hairlineWidth: 0.5,
    hairlineHeight: 22,
    fadeHeight: 120,
    fadeBlur: 8,
    titleFadeAfter: 150,
  }, // §4.4, §8, canvas Instructor/Workshop, DS .icbtn.glass + .cluster
  tabBar: {
    height: 64,
    padding: 4,
    inset: 16,
    aboveHomeIndicator: 26,
    tabHeight: 56,
    iconSize: icon.regular,
    labelWeight: '600',
    labelSize: 11, // DS TabBar: 11 px Demi labels; badge 11/18
    miniHeight: 52,
    miniPadStart: 14,
    miniPadEnd: 18,
    badgeSize: 18,
    badgePadding: 5,
    badgeTop: -3, // DS .badge top 5 in a 56 pt tab = 3 above the icon
    badgeFromCentre: 4, // DS left: calc(50% + 4px)
  }, // §4.4, DS .tabbar .tab .tabmini .fab .badge
  bottomBar: { inset: 8, radius: 34, padTop: 12, padEnd: 12, padBottom: 22, padStart: 20, gap: 10 }, // §4.4, DS
  sheet: { inset: 8, radius: 28, grabberWidth: 36, grabberHeight: 5 }, // §4.4
  // Opening animation (D83): the figure tips into the K and HATWA slides out of it. Process Blue ground, as
  // the brand's "white on blue" logo files. figure = the figure's height, wordmark = KHATWA's width (pt).
  splash: {
    bg: '#0082cb', // DS brand panel: Process Blue
    ink: '#ffffff',
    figure: 120,
    wordmark: 280,
    morphMs: 2700, // owner D97: one second slower than the original 1700
    holdMs: 450,
    fadeMs: 350,
  },
  welcome: { logoHeight: 150 }, // §7.1; logo with slogan on the brand panel (D82)
  homeWordmarkHeight: 18, // §7.4: the KHATWA wordmark image on the band (D82)
  homeBand: { overlap: 28, bounce: 600 }, // owner revision D55: next-session card overlap; pull-down cover
  emptyState: { iconTile: 64, iconSize: 28, radius: 18 }, // DS EmptyState: 64 mark at radius-icon (28.5%)
  chatBubble: { maxWidth: 260, radius: 20, tail: 6, padH: 14, padV: 8 /* provisional */, gap: 8 }, // §5 Chat bubbles
  threadRow: { photo: 48, gap: 12, padV: 10 /* provisional */, badge: 20, badgePad: 6 }, // §7.13 Messages
  composer: { minHeight: 44, maxHeight: 120 /* provisional */, padH: 14, padV: 10 }, // §7.13 Chat composer
  typingDots: { size: 8, gap: 4 /* provisional */ }, // §5 typing indicator
  starRating: { size: 34, gap: 8 }, // §7.12 Rate sheet: five stars, 34 pt
  mapPin: { padH: 10, padV: 5, selectedScale: 1.15, delta: 0.12 /* provisional */ }, // §7.5 map view
  mapFab: { gap: 12 }, // D68 floating map/list button, above the tab bar
  replySwipe: { activateAt: 12, threshold: 56, max: 80, arrowInset: 32, quoteBar: 2 }, // swipe to reply (D74, provisional); DS quote: 2 pt rule
  avatar: { iconRatio: 0.45 }, // silhouette size inside a photo slot
  profilePhoto: { size: 64, iconSize: 28 /* provisional */ }, // §7.14
  interestTile: {
    height: 92,
    padding: 14,
    gap: 10,
    iconSize: 26,
    codeSize: 20,
    codeWeight: '600',
    border: 1,
    selectedBorder: 1.5,
    tick: 22,
    tickIconSize: icon.xsmall,
    tickInset: 12,
  }, // §7.3, canvas .pick
  hero: { instructor: 340, workshop: 260, overlap: 28, scrimHeight: 110, iconSize: 64 /* provisional */ }, // §7.6, §7.7, DS .hero .scrimtop
  // §7.12 map header. Google static picture (D52): zoom, and the requested size in points (×2 scale); delta = the
  // Apple map's span in degrees, used until a Google key is set.
  bookingMap: { height: 290, zoom: 15, width: 640, delta: 0.01 },
  confirmRing: { size: 88, stroke: 4, tickSize: 40 /* provisional */ }, // §5 Confirmation ring
  noteField: { minHeight: 88 /* provisional */ }, // §7.8 note
  stepper: { button: 36, iconSize: icon.small, valueWidth: 22 }, // §7.7, canvas Workshop .step
  dateButton: { padV: 10, padH: 8, daySize: 20, fullOpacity: 0.45, border: 1.5 }, // §7.7, canvas Workshop .date
  disciplineRail: { width: 76, tile: 64, iconSize: 28, codeSize: 17, gap: 12 }, // §7.4 item 5, canvas Main .cat
  levels: {
    iconCircle: 56,
    iconSize: 28 /* provisional */,
    glyphWidth: 22,
    glyphHeight: 18,
    glyphBarGap: 2 /* provisional */,
  }, // §7.3
  dashedCard: { border: 1.5, minHeight: 64 /* provisional */ }, // §7.14 "Add a family member"
  otp: {
    boxHeight: 60,
    ring: 2,
    length: 6,
    resendSeconds: 60 /* Supabase's resend limit */,
  }, // §7.2
  categoryButton: { padStart: 10, padEnd: 12, gap: 6, iconSize: icon.small, chevronSize: icon.xsmall }, // §6.2, DS .modebtn
  tray: {
    triggerHeight: 40,
    inset: 8,
    radius: 32,
    padTop: 22,
    padSide: 22,
    padBottom: 10,
    headerGap: 16,
    titleSize: 20,
    titleWeight: '600',
    closeSize: 36,
    closeIconSize: icon.regular,
    rowHeight: 56,
    rowGap: 14,
    iconSize: 22,
    labelSize: 14,
    labelWeight: '600',
    labelTracking: 0.28, // +0.02 em at 14 pt
    radioSize: 22,
    radioBorderOff: 1.5,
    radioBorderOn: 2,
    radioDot: 12,
    springDamping: 0.75 /* provisional: "slight overshoot" */,
    dismissDistance: 80 /* provisional */,
    dismissVelocity: 800 /* provisional */,
  }, // §6.2, DS .tray .trow .radio
} as const;
