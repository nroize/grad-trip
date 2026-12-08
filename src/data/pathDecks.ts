import {
  ALL_CREW_PHOTOS,
  BOOKING_TIMELINE,
  BUDGET_ROWS,
  CITY_PROFILES,
  CLOSURE_AUDIT,
  CUT_LEVERS,
  CityProfile,
  CrewPhotoItem,
  KOSHER_PITFALLS,
  ROUTE_CITIES,
  RouteCityCoord,
  SLIDES,
  SlideDefinition,
  TripPath,
  WEATHER_CITIES,
  WILDCARDS,
} from './slidesData';
import {
  CalDay,
  INDO_CHINA_BOOKING_TIMELINE,
  INDO_CHINA_BUDGET_ROWS,
  INDO_CHINA_CALENDAR,
  INDO_CHINA_CHABAD_ANCHORS,
  INDO_CHINA_CITY_PROFILES,
  INDO_CHINA_CLOSURE_AUDIT,
  INDO_CHINA_CREW_PHOTOS,
  INDO_CHINA_CUT_LEVERS,
  INDO_CHINA_KIT_ITEMS,
  INDO_CHINA_KOSHER_PITFALLS,
  INDO_CHINA_ROUTE_CITIES,
  INDO_CHINA_SCAMS,
  INDO_CHINA_SLIDES,
  INDO_CHINA_TRADEOFFS,
  INDO_CHINA_WEATHER,
  INDO_CHINA_WILDCARDS,
} from './indoChinaData';

export const CHINA_ONLY_CALENDAR: CalDay[] = [
  { key: 'a26', label: '26', kind: 'muted', tooltip: 'Apr 26 · Spring Canton Fair underway' },
  { key: 'a27', label: '27', kind: 'muted', tooltip: 'Apr 27 · Spring Canton Fair underway' },
  { key: 'a28', label: '28', kind: 'muted', tooltip: 'Apr 28 · Spring Canton Fair underway' },
  { key: 'a29', label: '29', kind: 'muted', tooltip: 'Apr 29 · Spring Canton Fair underway' },
  { key: 'a30', label: '30', kind: 'muted', tooltip: 'Apr 30 · Pre-holiday travel surge' },
  { key: 'm1', label: '1', monthTag: 'May', kind: 'holiday', badge: 'Peak', tooltip: 'May 1 · China Labor Day Golden Week begins (2-3x hotel spikes)' },
  { key: 'm2', label: '2', kind: 'holiday', tooltip: 'May 2 · Golden Week peak (7:55 a.m. EDT Forbidden City ticket drop)' },
  { key: 'm3', label: '3', kind: 'holiday', tooltip: 'May 3 · Golden Week & Canton Fair peak crowds' },
  { key: 'm4', label: '4', kind: 'holiday', tooltip: 'May 4 · Golden Week & Canton Fair peak crowds' },
  { key: 'm5', label: '5', kind: 'holiday', badge: 'Ends', tooltip: 'May 5 · Golden Week & Spring Canton Fair end' },
  { key: 'm6', label: '6', kind: 'normal', tooltip: 'May 6 · Post-holiday crowds clear out' },
  { key: 'm7', label: '7', kind: 'flight', badge: 'YYZ', tooltip: 'Fri May 7 · Fly Toronto (YYZ) to Beijing (PEK)' },
  { key: 'm8', label: '8', kind: 'trip', badge: 'BJ', tooltip: 'Sat May 8 · Arrive Beijing (4 nights)' },
  { key: 'm9', label: '9', kind: 'trip', tooltip: 'Sun May 9 · Beijing · Forbidden City (open Sun) & Temple of Heaven' },
  { key: 'm10', label: '10', kind: 'trip', tooltip: 'Mon May 10 · Beijing · Jinshanling Great Wall hike' },
  { key: 'm11', label: '11', kind: 'trip', tooltip: 'Tue May 11 · Beijing · 1937 Marco Polo Bridge & Lama Temple' },
  { key: 'm12', label: '12', kind: 'trip', badge: 'XA', tooltip: "Wed May 12 · Bullet train to Xi'an (3 nights) · Ming Wall bike lap" },
  { key: 'm13', label: '13', kind: 'trip', tooltip: "Thu May 13 · Xi'an · Terracotta Army & Wild Goose Pagoda" },
  { key: 'm14', label: '14', kind: 'trip', tooltip: "Fri May 14 · Xi'an · Mount Hua summit & Plank Walk in the Sky" },
  { key: 'm15', label: '15', kind: 'trip', badge: 'CQ', tooltip: 'Sat May 15 · Bullet train to Chongqing (2 nights) · Hongyadong dusk' },
  { key: 'm16', label: '16', kind: 'trip', tooltip: 'Sun May 16 · Chongqing · WWII bunkers & Stilwell HQ (open Sun)' },
  { key: 'm17', label: '17', kind: 'trip', badge: 'ZJJ', tooltip: 'Mon May 17 · Direct bullet train to Zhangjiajie (3 nights) · Tianmen' },
  { key: 'm18', label: '18', kind: 'trip', tooltip: 'Tue May 18 · Zhangjiajie · Avatar Park Day 1 & Bailong Lift' },
  { key: 'm19', label: '19', kind: 'trip', tooltip: 'Wed May 19 · Zhangjiajie · Park Day 2 weather buffer & canyon' },
  { key: 'm20', label: '20', kind: 'trip', badge: 'YS', tooltip: 'Thu May 20 · Bullet train to Yangshuo (3 nights) · Laozhai sunset' },
  { key: 'm21', label: '21', kind: 'trip', tooltip: 'Fri May 21 · Yangshuo · Xianggong sunrise, e-bikes & bamboo raft' },
  { key: 'm22', label: '22', kind: 'trip', tooltip: 'Sat May 22 · Yangshuo · Moon Hill & karst climbing' },
  { key: 'm23', label: '23', kind: 'trip', badge: 'GZ', tooltip: 'Sun May 23 · Bullet train to Guangzhou (2 nights) · Whampoa 1924 (open Sun)' },
  { key: 'm24', label: '24', kind: 'trip', tooltip: 'Mon May 24 · Guangzhou · Full weekday wholesale markets & Da Fo Si' },
  { key: 'm25', label: '25', kind: 'trip', badge: 'SZ', tooltip: 'Tue May 25 · 30m train to Shenzhen (2 nights) · Huaqiangbei SEG' },
  { key: 'm26', label: '26', kind: 'trip', tooltip: 'Wed May 26 · Shenzhen · Dapeng Fort coast hike & Meituan drone tea' },
  { key: 'm27', label: '27', kind: 'trip', badge: 'HK', tooltip: 'Thu May 27 · 14m train to Hong Kong (1 night) · 1941 WWII tunnels' },
  { key: 'm28', label: '28', kind: 'flight', badge: 'Home', tooltip: 'Fri May 28 · Cathay CX 828 15h nonstop · lands YYZ at 2:00 p.m.' },
  { key: 'm29', label: '29', kind: 'recovery', badge: 'Rest', tooltip: 'Sat May 29 · Full recovery weekend at home' },
  { key: 'm30', label: '30', kind: 'recovery', tooltip: 'Sun May 30 · Full recovery weekend before work starts' },
  { key: 'm31', label: '31', kind: 'normal', tooltip: 'May 31 · Back home and recovered' },
  { key: 'j1', label: '1', monthTag: 'Jun', kind: 'normal', tooltip: 'Jun 1 · Southern humidity & heat climb' },
  { key: 'j2', label: '2', kind: 'normal', tooltip: 'Jun 2' },
  { key: 'j3', label: '3', kind: 'normal', tooltip: 'Jun 3' },
  { key: 'j4', label: '4', kind: 'normal', tooltip: 'Jun 4' },
  { key: 'j5', label: '5', kind: 'normal', tooltip: 'Jun 5' },
  { key: 'j6', label: '6', kind: 'normal', tooltip: 'Jun 6' },
  { key: 'j7', label: '7', kind: 'normal', tooltip: 'Jun 7 · Pre-festival rail rush' },
  { key: 'j8', label: '8', kind: 'normal', tooltip: 'Jun 8 · Pre-festival rail rush' },
  { key: 'j9', label: '9', kind: 'holiday', badge: 'Boat', tooltip: 'Wed Jun 9 · Dragon Boat Festival & June heat (12 days after we leave)' },
  { key: 'j10', label: '10', kind: 'muted', tooltip: 'Jun 10 · Peak summer heat begins' },
  { key: 'j11', label: '11', kind: 'muted', tooltip: 'Jun 11' },
  { key: 'j12', label: '12', kind: 'muted', tooltip: 'Jun 12' },
  { key: 'j13', label: '13', kind: 'muted', tooltip: 'Jun 13' },
];

export interface PathDeckData {
  path: TripPath;
  brandTitle: string;
  shortLabel: string;
  coverH1: string;
  coverLead: string;
  coverMeta: string;
  coverImage: string;
  coverAlt: string;
  pitchH1: string;
  pitchSubtitle: string;
  pillars: { title: string; cue: string }[];
  timingH1: string;
  timingSubtitle: string;
  timingReasons: { figure: string; figureTone: 'jade' | 'accent' | 'plain'; title: string; cue: string }[];
  timingSummary: { comf: string; big: string };
  routeH1: string;
  routeSubtitle: string;
  flightsH1: string;
  flightsSubtitle: string;
  flightCards: {
    airline: string;
    role: string;
    highlightWhenGoBig: boolean;
    price: number;
    lines: { label: string; text: string }[];
  }[];
  flightsFootnote: (isGoBig: boolean) => string;
  kosherH1: string;
  kosherSubtitle: string;
  kosherChabadHeading: string;
  kosherBlurb: string;
  kosherCtaLabel: string;
  budgetSubtitle: string;
  budgetTrimHeading: string;
  weatherH1: string;
  weatherSubtitle: string;
  holidayBand: { title: string; sub: string; active?: boolean }[];
  clockH1: string;
  clockSubtitle: string;
  clockRightHeading: string;
  kitH1: string;
  kitSubtitle: string;
  kitItems: { figure: string; title: string; cue: string }[];
  safetyH1: string;
  safetySubtitle: string;
  safetyRulesTitle: string;
  safetyRules: { bold: string; text: string }[];
  scamsTitle: string;
  scams: { name: string; cue: string }[];
  tradeoffsH1: string;
  tradeoffsSubtitle: string;
  tradeoffsLeftHeading: string;
  tradeoffsRightHeading: string;
  tradeoffs: { title: string; cue: string }[];
  routeCities: RouteCityCoord[];
  cityProfiles: Record<string, CityProfile>;
  slides: SlideDefinition[];
  allCrewPhotos: CrewPhotoItem[];
  calendarDays: CalDay[];
  budgetRows: { label: string; comf: number; big: number; color: string; isLodging?: boolean; isShared?: boolean }[];
  cutLevers: { id: string; label: string; save: number }[];
  weatherCities: { city: string; dates: string; low: number; high: number; rain: number; days: number; note: string }[];
  bookingTimeline: { window: string; what: string; critical?: boolean }[];
  closureAudit: { site: string; rule: string; date: string }[];
  kosherPitfalls: { term: string; zh: string; fix: string }[];
  chabadAnchors: { city: string; spot: string; price: string }[];
  wildcards: { id: string; shortName: string; title: string; delta: string; addValue: number; desc: string }[];
}

export const CHINA_DECK: PathDeckData = {
  path: 'china',
  brandTitle: 'China 2027',
  shortLabel: 'China Only',
  coverH1: 'China, May 2027',
  coverLead: "20 nights from Beijing to Hong Kong: Great Wall hikes, Xi'an wall biking, cooking classes, karst climbing, and Shenzhen hardware markets.",
  coverMeta: 'May 7-28, 2027 · 20 Nights · 8 Stops · 30-Day Visa-Free · CA$5,620 to CA$6,500',
  coverImage: '/images/cover_great_wall.jpg',
  coverAlt: 'Morning light along the Jinshanling Great Wall ridge north of Beijing',
  pitchH1: 'Hikes, workshops, and big cities',
  pitchSubtitle: 'Every stop centers on actually doing something: day hikes, cooking classes, rock climbing, and electronics markets.',
  pillars: [
    {
      title: 'Day hikes, biking & climbing',
      cue: "10 km on Jinshanling Great Wall, a 14 km lap of Xi'an's Ming Wall, Mount Hua's Plank Walk, Zhangjiajie ladders & Yangshuo crags.",
    },
    {
      title: 'Cooking classes & Shenzhen parts',
      cue: "Fold dumplings in a Beijing hutong, pull biangbiang noodles in Xi'an, make vegan dim sum in Guangzhou & build something in Huaqiangbei.",
    },
    {
      title: 'Skywalks, WWII bunkers & tech',
      cue: "Walk Chongqing's 250 m sky ledge, drop off Canton Tower (450 m), explore 1941 war tunnels in HK & hail robotaxis in Shenzhen.",
    },
    {
      title: 'One direction, nonstop home',
      cue: 'Beijing straight south to Hong Kong with no backtracking, solid kosher-adjacent food options, and Cathay CX 828 15h nonstop home.',
    },
  ],
  timingH1: 'Why May 7 to 28 works',
  timingSubtitle: 'Lands right between two major Chinese holidays and gets us back Friday afternoon with the weekend free.',
  timingReasons: [
    {
      figure: 'CA$0 Visa',
      figureTone: 'jade',
      title: '30-day visa-free for Canadians',
      cue: 'Extended through Dec 31, 2028 for ordinary passports, plus 90-day visa-free Hong Kong.',
    },
    {
      figure: '0 Holidays',
      figureTone: 'accent',
      title: 'Between both spring holidays',
      cue: 'Starts right after Golden Week & Canton Fair (May 1-5) and finishes 12 days before Dragon Boat (Jun 9) and summer heat.',
    },
    {
      figure: 'Fri 2:00 PM',
      figureTone: 'plain',
      title: 'Full weekend back home',
      cue: 'Cathay CX 828 flies 15h nonstop HKG to YYZ on Friday May 28, leaving Saturday and Sunday to sleep off jet lag.',
    },
  ],
  timingSummary: { comf: 'CA$5,620 / pp', big: 'CA$6,500 / pp' },
  routeH1: 'Beijing to Hong Kong, north to south',
  routeSubtitle: 'Eight stops, 20 nights, no one-night mainland stops. Click any city to preview.',
  flightsH1: 'Toronto to Beijing, nonstop home from HK',
  flightsSubtitle: 'Open-jaw fares checked on Google Flights (Dec 7, 2026) for May 7-28, 2027.',
  flightCards: [
    {
      airline: 'Cathay Pacific',
      role: 'Smart Go Big · Nonstop home',
      highlightWhenGoBig: true,
      price: 2117,
      lines: [
        { label: 'Out:', text: '10:25 a.m. YYZ to 6:25 p.m.+1 PEK (20h, 1 stop HKG · A350)' },
        { label: 'Home:', text: '11:00 a.m. HKG to 2:00 p.m. YYZ (15h nonstop · Fri afternoon)' },
      ],
    },
    {
      airline: 'Korean Air',
      role: 'Comfortable · Seoul stopover option',
      highlightWhenGoBig: false,
      price: 2019,
      lines: [
        { label: 'Out:', text: '12:30 p.m. YYZ to 9:30 p.m.+1 PEK (21h via Seoul · A350)' },
        { label: 'Home:', text: '1:40 a.m. HKG to 9:55 a.m. YYZ (20h 15m via Seoul ICN)' },
      ],
    },
  ],
  flightsFootnote: (isGoBig) =>
    `Also checked: Air Canada via YVR (CA$2,123) and Turkish via IST (CA$1,964 · 33.5h return). eSIM, vaccines & CA$0 visa add CA$${isGoBig ? '275' : '245'}/pp.`,
  kosherH1: 'Eating kosher-adjacent in China',
  kosherSubtitle: 'Five ingredients to watch out for, four kosher meat stops, and one phone-ready Mandarin card.',
  kosherChabadHeading: 'Four Chabad & kosher meat stops',
  kosherBlurb:
    "Doing all four kosher meat dinners adds roughly +CA$100 to +CA$140/pp over local veg meals (already built into Smart Go Big's CA$42/day food budget).",
  kosherCtaLabel: 'Open Mandarin dietary card (K)',
  budgetSubtitle: 'All-in 20-night China-only CAD per person · target CA$5,000 to CA$7,000.',
  budgetTrimHeading: 'Cut up to CA$910/pp',
  weatherH1: 'May 2027 weather & holiday timing',
  weatherSubtitle: 'Dry spring weather up north, warmer and rainier down south, missing both May/June holidays.',
  holidayBand: [
    { title: 'May 1-5 · Skipped', sub: 'Golden Week & Spring Canton Fair' },
    { title: 'May 7-28 · Our window', sub: '20 shoulder nights · home Fri afternoon', active: true },
    { title: 'June 9 · Skipped', sub: 'Dragon Boat crowds & 40C summer heat' },
  ],
  clockH1: 'Booking timeline & closure check',
  clockSubtitle: 'Monday museum closures and weekday electronics markets checked against the May 2027 calendar.',
  clockRightHeading: 'Open-day audit (May 2027)',
  kitH1: '45-minute pre-trip China setup',
  kitSubtitle: 'Knock out these four steps before flying and day-to-day logistics are easy.',
  kitItems: [
    {
      figure: 'CA$0',
      title: '30-day visa-free (Canadians)',
      cue: 'Runs through Dec 2028 + 90-day visa-free Hong Kong. Passport needs 6+ months left.',
    },
    {
      figure: 'No VPN',
      title: 'China + HK roaming eSIM (~CA$50)',
      cue: 'Routes via HK/Singapore so Google, WhatsApp & Instagram work normally on cellular.',
    },
    {
      figure: '0% Fee',
      title: 'Alipay & WeChat Pay (<= ¥200 tip)',
      cue: 'Link a no-FX Canadian card pre-flight; keep single bills under ¥200 (~CA$43) to skip the 3% fee.',
    },
    {
      figure: 'Amap',
      title: 'Maps, DiDi & travel clinic',
      cue: 'Amap (English Mode) or Apple Maps + DiDi inside Alipay · Hep A/B & Typhoid in March.',
    },
  ],
  safetyH1: 'Safety & four tourist scams',
  safetySubtitle: 'Very low street crime across all 8 stops; a few basic rules keep everything smooth.',
  safetyRulesTitle: 'Canada advisories & local rules',
  safetyRules: [
    {
      bold: 'Yellow Advisory (Dec 2026):',
      text: 'Exercise a high degree of caution in Mainland China & Hong Kong (Xinjiang/Tibet are thousands of km away).',
    },
    {
      bold: 'Street safety:',
      text: 'Walking around late at night is fine in every city on this route.',
    },
    {
      bold: 'Strict drug / CBD rules:',
      text: "No cannabis or CBD at borders; steer clear of protests and don't photograph military sites.",
    },
    {
      bold: 'Emergency & ROCA:',
      text: 'Register with Canada ROCA before flying · Dial 110 (Mainland) or 999 (HK).',
    },
  ],
  scamsTitle: 'Four common scams to walk past',
  scams: [
    { name: 'Tea House / Art Student Scam', cue: "Don't follow random friendly strangers near Tiananmen or Guangzhou to a tea room." },
    { name: 'Unlicensed Station Taxis', cue: 'Ignore drivers hustling at exits; book DiDi inside Alipay or use the official taxi line.' },
    { name: 'Huaqiangbei Sealed Boxes', cue: 'Skip sealed "new" phones at tiny stalls; test loose hardware modules on the spot.' },
    { name: 'HK Dried-Seafood "Tael" Pricing', cue: 'Quotes per 37.5 g tael instead of 600 g catty (16x jump) in TST / Causeway Bay.' },
  ],
  tradeoffsH1: 'Honest trade-offs & wildcard vote',
  tradeoffsSubtitle: 'The real downsides upfront, plus four optional upgrades we can vote on.',
  tradeoffsLeftHeading: 'Five honest trade-offs',
  tradeoffsRightHeading: 'Pick one optional upgrade',
  tradeoffs: [
    { title: '12-hour jet lag', cue: 'Helped by a 6:25 p.m. Beijing arrival & landing home Fri at 2 p.m.' },
    { title: 'Southern May rain & humidity', cue: '14-18 rain days south; 3 nights in Zhangjiajie leaves buffer for fog.' },
    { title: 'Moving every 2-3 nights', cue: 'Early starts & 7 trains. More hiking trip than beach vacation.' },
    { title: '45 min of pre-trip app setup', cue: 'Alipay ID check, eSIM, T-15d rail & May 2 Forbidden City ticket drop.' },
    { title: 'Dietary care in Chongqing & Hunan', cue: 'Handled via Susu Fufu clear-oil hotpot & the Mandarin dietary card.' },
  ],
  routeCities: ROUTE_CITIES,
  cityProfiles: CITY_PROFILES,
  slides: SLIDES,
  allCrewPhotos: ALL_CREW_PHOTOS,
  calendarDays: CHINA_ONLY_CALENDAR,
  budgetRows: BUDGET_ROWS,
  cutLevers: CUT_LEVERS,
  weatherCities: WEATHER_CITIES,
  bookingTimeline: BOOKING_TIMELINE,
  closureAudit: CLOSURE_AUDIT,
  kosherPitfalls: KOSHER_PITFALLS,
  chabadAnchors: [
    { city: 'Beijing', spot: "Chabad Dini's · kosher Chinese & schnitzel", price: '~CA$22-32/pp' },
    { city: 'Guangzhou', spot: 'Chabad King Solomon · Glatt meat dinner', price: '~CA$43-55/pp' },
    { city: 'Shenzhen', spot: 'Chabad Shenzhen · meat delivery (sandwiches $17)', price: '~CA$48-62/pp' },
    { city: 'Hong Kong', spot: 'Mul Hayam (Mehadrin · sets $32) & Chabad', price: '~CA$55-75/pp' },
  ],
  wildcards: WILDCARDS,
};

export const INDO_CHINA_DECK: PathDeckData = {
  path: 'indo_china',
  brandTitle: 'Indo + China 2027',
  shortLabel: 'Indonesia + China',
  coverH1: 'Indonesia & China, 2027',
  coverLead: 'A week in East Java & Bali (Ijen blue flames, Bromo 4x4, Ubud silver ring, Mt. Batur, Nusa Penida) plus an overnight flight into 12 nights across China.',
  coverMeta: 'May 7-28, 2027 · 20 Nights · Hotels & Villas · 3 Volcanoes + 5 China Stops · CA$5,950 to CA$6,950',
  coverImage: '/images/cover_rinjani_china.jpg',
  coverAlt: 'Sunrise over Indonesian volcanic caldera ridges and crater lake',
  pitchH1: 'Volcanoes, workshops, and mountain hikes',
  pitchSubtitle: 'East Java & Bali volcanoes, a silver-ring class, and coastal cliffs, followed by five stops from Beijing to Hong Kong.',
  pillars: [
    {
      title: '7 nights in East Java & Bali',
      cue: '1 AM Ijen blue sulfur flames, 3 AM Bromo 4x4 rim climb, Ubud silver-ring class, 2 AM Mt. Batur hike & Nusa Penida cliffs.',
    },
    {
      title: 'Five China stops (12n)',
      cue: 'Dumpling class, 10 km Great Wall hike, 14 km Ming Wall bike lap, noodle pulling, Mt. Hua Plank Walk, Zhangjiajie & HK war tunnels.',
    },
    {
      title: 'Clean overnight country switch',
      cue: "A 1h Surabaya->Bali hop keeps Week 1 moving, then MU 890 flies Bali DPS to Beijing PKX overnight so we don't burn a day in airports.",
    },
    {
      title: 'Hotels, villas & nonstop home',
      cue: 'Private rooms & an Ubud pool villa every night (no camping), straightforward kosher-adjacent dining, and Cathay CX 828 15h nonstop home.',
    },
  ],
  timingH1: 'Dry Java & Bali, shoulder-season China',
  timingSubtitle: "Week 1 hits Indonesia's dry season (missing Ijen's May 7 1st-Friday closure); Weeks 2-3 sit between Chinese holidays.",
  timingReasons: [
    {
      figure: 'Ijen Open',
      figureTone: 'jade',
      title: 'Misses May 7 1st-Friday closure',
      cue: 'Kawah Ijen closes the first Friday of every month (May 7); hiking Mon May 10 gives dry skies and clear blue flames.',
    },
    {
      figure: 'MU 890',
      figureTone: 'accent',
      title: 'Lined up for Sun May 16 flight',
      cue: 'Fri May 14 Chabad Bali Shabbat right after Nusa Penida, then Sun 01:30 a.m. red-eye into open-Sunday Beijing Forbidden City.',
    },
    {
      figure: 'Fri 2:00 PM',
      figureTone: 'plain',
      title: 'Full weekend back home',
      cue: 'Two Hong Kong nights lead into Cathay CX 828 15h nonstop home Friday afternoon May 28, leaving the weekend to recover.',
    },
  ],
  timingSummary: { comf: 'CA$5,950 / pp', big: 'CA$6,950 / pp' },
  routeH1: 'East Java to Hong Kong',
  routeSubtitle: 'Week 1 across East Java (Ijen & Bromo), Ubud & Nusa Penida, overnight MU 890 to Beijing, then south to Hong Kong.',
  flightsH1: 'Toronto to Bali, red-eye to Beijing, nonstop home',
  flightsSubtitle: 'Open-jaw YYZ->DPS & HKG->YYZ paired with a 1h Surabaya->Bali hop and China Eastern MU 890 nonstop (DPS->PKX).',
  flightCards: [
    {
      airline: 'Cathay Open-Jaw + MU 890',
      role: 'Smart Go Big · 15h nonstop home',
      highlightWhenGoBig: true,
      price: 2320,
      lines: [
        { label: 'Out:', text: 'CX 829 + CX 785: YYZ -> HKG -> Bali DPS (1 stop, lands Sat 3:20 p.m.)' },
        { label: 'Bridge:', text: 'China Eastern MU 890 nonstop Sun May 16 · 01:30 DPS -> 09:20 PKX (CA$340 incl.)' },
        { label: 'Home:', text: 'CX 828 nonstop Fri May 28 · 11:00 HKG -> 14:00 YYZ (15h nonstop)' },
      ],
    },
    {
      airline: 'Korean Air / Value Open-Jaw + MU 890',
      role: 'Comfortable · Under CA$6k total',
      highlightWhenGoBig: false,
      price: 2110,
      lines: [
        { label: 'Out:', text: 'YYZ -> Bali DPS (1 stop via Seoul ICN · CA$1,820 open-jaw)' },
        { label: 'Bridge:', text: 'China Eastern MU 890 nonstop Sun May 16 · 01:30 DPS -> 09:20 PKX (CA$290 incl.)' },
        { label: 'Home:', text: 'HKG -> YYZ via Seoul ICN (allows optional 48h Seoul stopover)' },
      ],
    },
  ],
  flightsFootnote: (isGoBig) =>
    `Includes 1h Surabaya (SUB) -> Bali (DPS) flight inside the East Java bundle (~CA$85). Indo e-VOA, Bali levy, CA$0 China visa, eSIM & insurance add CA$${isGoBig ? '350' : '310'}/pp.`,
  kosherH1: 'Eating kosher-adjacent in both countries',
  kosherSubtitle: 'Muslim-majority East Java means no pork, Ubud is full of vegan spots, Bali has Chabad Shabbat, and two phone cards cover local kitchens.',
  kosherChabadHeading: 'Three Chabad & kosher meat stops',
  kosherBlurb:
    "East Java is predominantly Muslim (no pork), Ubud is super easy for vegan food + Fri May 14 Chabad Bali Shabbat, and China still has Dini's & Mul Hayam.",
  kosherCtaLabel: 'Open Bahasa & Mandarin dietary cards (K)',
  budgetSubtitle: 'All-in 20-night Indonesia + China CAD per person · hotels & villas (no camping), both tiers under CA$7k.',
  budgetTrimHeading: 'Cut up to CA$776/pp',
  weatherH1: 'May 2027 weather across both legs',
  weatherSubtitle: "Dry-season skies in East Java & Bali, followed by spring China while skipping May's wettest southern stops.",
  holidayBand: [
    { title: 'May 1-7 · Skipped', sub: 'China Golden Week + Ijen 1st-Fri closure' },
    { title: 'May 8-15 · Dry Indo', sub: 'Ijen, Bromo, Ubud, Mt. Batur & Penida', active: true },
    { title: 'May 16-28 · China', sub: '5 stops · home 12d before Dragon Boat', active: true },
  ],
  clockH1: 'Ijen rules, MU 890 & closure check',
  clockSubtitle: 'Ijen doctor cert & 1st-Friday closure, MU 890 flight days, and Monday China museum closures checked for May 2027.',
  clockRightHeading: 'Open-day & schedule audit',
  kitH1: 'Packing & apps for both countries',
  kitSubtitle: 'Chilly 3 a.m. volcano rims (6-10C), Bali coves, and cashless China cities in one carry-on pack.',
  kitItems: INDO_CHINA_KIT_ITEMS,
  safetyH1: 'Safety & health rules (Indo + China)',
  safetySubtitle: 'Sulfur masks at Ijen, no rental scooters, and a few basic rules keep both weeks smooth.',
  safetyRulesTitle: 'Health, volcanoes & border rules',
  safetyRules: [
    {
      bold: 'Kawah Ijen sulfur safety:',
      text: 'Wear the guide-supplied respirator mask near the blue flames; get the required 10-min clinic Suket Sehat cert (dated within 3 days) in Banyuwangi.',
    },
    {
      bold: 'Travel clinic (6-8 weeks out):',
      text: 'Hep A/B & Typhoid, plus ask about Japanese Encephalitis & Rabies; pack DEET for Bali/Java mosquitoes.',
    },
    {
      bold: 'No scooters & zero drugs:',
      text: "Use hired drivers & Grab in Indo (insurance voids unlicensed scooter crashes); strict zero tolerance on cannabis/CBD at both borders.",
    },
    {
      bold: 'Water & emergency:',
      text: 'Sealed bottled water & sealed beer only (skip cheap local arak); register Canada ROCA · dial 110 (China) / 999 (HK) / 112 (Indo).',
    },
  ],
  scamsTitle: 'Four real pitfalls to avoid',
  scams: INDO_CHINA_SCAMS,
  tradeoffsH1: 'Honest trade-offs & swap options',
  tradeoffsSubtitle: 'Three pre-dawn alarms are real, plus Mount Rinjani and China route swaps if the group wants them.',
  tradeoffsLeftHeading: 'Five honest trade-offs',
  tradeoffsRightHeading: 'Optional swaps & wildcards',
  tradeoffs: INDO_CHINA_TRADEOFFS,
  routeCities: INDO_CHINA_ROUTE_CITIES,
  cityProfiles: INDO_CHINA_CITY_PROFILES,
  slides: INDO_CHINA_SLIDES,
  allCrewPhotos: INDO_CHINA_CREW_PHOTOS,
  calendarDays: INDO_CHINA_CALENDAR,
  budgetRows: INDO_CHINA_BUDGET_ROWS,
  cutLevers: INDO_CHINA_CUT_LEVERS,
  weatherCities: INDO_CHINA_WEATHER,
  bookingTimeline: INDO_CHINA_BOOKING_TIMELINE,
  closureAudit: INDO_CHINA_CLOSURE_AUDIT,
  kosherPitfalls: INDO_CHINA_KOSHER_PITFALLS,
  chabadAnchors: INDO_CHINA_CHABAD_ANCHORS,
  wildcards: INDO_CHINA_WILDCARDS,
};

export function getPathDeck(path: TripPath): PathDeckData {
  return path === 'indo_china' ? INDO_CHINA_DECK : CHINA_DECK;
}
