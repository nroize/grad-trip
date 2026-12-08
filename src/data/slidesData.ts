import { AudioMood } from '../audio/SoundEngine';

export type Tier = 'comfortable' | 'goBig';
export type CrewMode = '4p' | '5p_triple' | '5p_3rooms';
export type TripPath = 'china' | 'indo_china';

export type SlideKind =
  | 'cover'
  | 'pitch'
  | 'timing'
  | 'route'
  | 'flights'
  | 'city_do'
  | 'city_stay'
  | 'kosher'
  | 'budget'
  | 'weather'
  | 'clock'
  | 'digital_kit'
  | 'safety'
  | 'tradeoffs';

export type SlideTheme = 'light' | 'dark';

export interface CostSlice {
  comfortable: number;
  goBig: number;
  kind: 'flight' | 'lodging' | 'transit' | 'shared' | 'activity_food' | 'pretrip';
}

export type ChinaCityKey =
  | 'beijing'
  | 'xian'
  | 'chongqing'
  | 'zhangjiajie'
  | 'yangshuo'
  | 'guangzhou'
  | 'shenzhen'
  | 'hongkong';

export type IndoChinaCityKey =
  | 'indo_java'
  | 'indo_ubud'
  | 'indo_penida'
  | 'indo_beijing'
  | 'indo_xian'
  | 'indo_chongqing'
  | 'indo_zhangjiajie'
  | 'indo_hongkong';

export type AnyCityKey = ChinaCityKey | IndoChinaCityKey;

export interface RouteCityCoord {
  key: AnyCityKey;
  stopNumber: number;
  name: string;
  zh: string;
  country?: 'china' | 'indonesia';
  lon: number;
  lat: number;
  nights: number;
  dates: string;
  headline: string;
  legDuration?: string;
  legMode?: 'rail' | 'flight' | 'trek' | 'boat';
  slideId: string;
}

export interface CityHighlight {
  day: string;
  title: string;
  cue: string;
  image: string;
  imageCaption: string;
  /** Historical May daily rain probability (%) for outdoor hikes & weather-exposed outings */
  rainRisk?: number;
  /** Typical May rain intensity when it does rain */
  rainType?: 'light' | 'heavy';
  /** Same-area indoor/covered Plan B revealed when clicking the raindrop pill */
  rainBackup?: {
    title: string;
    cue: string;
    image: string;
  };
}

export interface CityProfile {
  cityIndex: number;
  key: AnyCityKey;
  name: string;
  zh: string;
  country?: 'china' | 'indonesia';
  region: string;
  dates: string;
  nights: number;
  theme: SlideTheme;
  image: string;
  imageCaption: string;
  heroActivityIndex: number;
  collageLabel: string;
  collagePosition: string;
  arrivalRail?: {
    stations: string;
    duration: string;
    costComf: number;
    costBig: number;
    note?: string;
    mode?: 'rail' | 'flight' | 'trek' | 'boat';
  };
  nextLeg?: {
    to: string;
    duration: string;
    costComf: number;
    costBig: number;
    note?: string;
    mode?: 'rail' | 'flight' | 'trek' | 'boat';
  };
  tagline: string;
  highlights: CityHighlight[];
  ticketSummary: {
    comfortable: number;
    goBig: number;
    note: string;
    customLabel?: string;
  };
  stay: {
    area: string;
    comfortable: { name: string; rate4p: number; cue: string; rateSuffix?: string };
    goBig: { name: string; rate4p: number; cue: string; rateSuffix?: string };
  };
  dining: {
    spots: string[];
    chabad?: string;
    nightlife: string;
    showKosherCard?: boolean;
    kosherCardLabel?: string;
  };
  departureCallout?: string;
}

export interface SlideDefinition {
  id: string;
  kind: SlideKind;
  theme: SlideTheme;
  navLabel: string;
  chapter: string;
  dayLabel: string;
  audio: AudioMood;
  cityKey?: AnyCityKey;
  cityIndex?: number;
  isCompanion?: boolean;
  costs: CostSlice[];
}

export const ROUTE_CITIES: RouteCityCoord[] = [
  {
    key: 'beijing',
    stopNumber: 1,
    name: 'Beijing',
    zh: '北京',
    lon: 116.41,
    lat: 39.9,
    nights: 4,
    dates: 'May 8-12',
    headline: '10 km Jinshanling Great Wall hike, hutong dumpling class, park Tai Chi & lake rowing',
    slideId: 'beijing-do',
  },
  {
    key: 'xian',
    stopNumber: 2,
    name: "Xi'an",
    zh: '西安',
    lon: 108.94,
    lat: 34.34,
    nights: 3,
    dates: 'May 12-15',
    headline: '14 km Ming Wall bike loop, hand-pulled noodle class & Mount Hua Plank Walk',
    legDuration: '4h 15m',
    slideId: 'xian-do',
  },
  {
    key: 'chongqing',
    stopNumber: 3,
    name: 'Chongqing',
    zh: '重庆',
    lon: 106.55,
    lat: 29.56,
    nights: 2,
    dates: 'May 15-17',
    headline: 'WWII air-raid tunnels, Yangtze cableway & Raffles 250 m harnessed skywalk',
    legDuration: '5h 15m',
    slideId: 'chongqing-do',
  },
  {
    key: 'zhangjiajie',
    stopNumber: 4,
    name: 'Zhangjiajie',
    zh: '张家界',
    lon: 110.48,
    lat: 29.12,
    nights: 3,
    dates: 'May 17-20',
    headline: '999 stairs up Tianmen, Avatar pillar trails & Yangjiajie cliff ladders',
    legDuration: '2h 15m',
    slideId: 'zhangjiajie-do',
  },
  {
    key: 'yangshuo',
    stopNumber: 5,
    name: 'Yangshuo',
    zh: '阳朔',
    lon: 110.5,
    lat: 24.78,
    nights: 3,
    dates: 'May 20-23',
    headline: '30 km karst e-bike loop, Yulong bamboo raft, limestone climbing & caves',
    legDuration: '7h 30m',
    slideId: 'yangshuo-do',
  },
  {
    key: 'guangzhou',
    stopNumber: 6,
    name: 'Guangzhou',
    zh: '广州',
    lon: 113.26,
    lat: 23.13,
    nights: 2,
    dates: 'May 23-25',
    headline: 'Canton Tower 450 m Sky Drop, vegan dim sum class & wholesale markets',
    legDuration: '2h 10m',
    slideId: 'guangzhou-do',
  },
  {
    key: 'shenzhen',
    stopNumber: 7,
    name: 'Shenzhen',
    zh: '深圳',
    lon: 114.06,
    lat: 22.54,
    nights: 2,
    dates: 'May 25-27',
    headline: 'Huaqiangbei electronics build, robotaxis, drone-delivered tea & Dapeng coast hike',
    legDuration: '30m',
    slideId: 'shenzhen-do',
  },
  {
    key: 'hongkong',
    stopNumber: 8,
    name: 'Hong Kong',
    zh: '香港',
    lon: 114.17,
    lat: 22.32,
    nights: 1,
    dates: 'May 27-28',
    headline: '1941 Shing Mun WWII tunnels, Victoria Peak hike / Sai Kung kayak & nonstop home',
    legDuration: '14m',
    slideId: 'hongkong-do',
  },
];

export const CITY_PROFILES: Record<ChinaCityKey, CityProfile> = {
  beijing: {
    cityIndex: 0,
    key: 'beijing',
    name: 'Beijing',
    zh: '北京',
    region: 'North China · Great Wall & Hutongs',
    dates: 'May 8-12',
    nights: 4,
    theme: 'dark',
    image: '/images/city_beijing.jpg',
    imageCaption: 'Jinshanling Great Wall watchtowers in spring morning light',
    heroActivityIndex: 2,
    collageLabel: 'Beijing · Great Wall',
    collagePosition: 'center 48%',
    tagline: 'Fold dumplings in a Dongcheng courtyard, try morning Tai Chi, hike 10 km on the Great Wall, and row on Kunming Lake.',
    highlights: [
      {
        day: 'Sat · Day 1',
        title: 'Hutong Dumpling Class & Night Bike Ride',
        cue: 'Roll & fold vegan dumplings in Dongcheng · evening bike loop around Gulou',
        image: '/images/activities/act_bj_dumpling.jpg',
        imageCaption: 'Rolling wrappers and folding dumplings in a Dongcheng hutong kitchen',
      },
      {
        day: 'Sun · Day 2',
        title: 'Temple of Heaven Tai Chi, Forbidden City & Jingshan',
        cue: 'Morning Tai Chi with locals · open Sun Forbidden City & climb up Jingshan hill',
        image: '/images/activities/act_bj_forbidden.jpg',
        imageCaption: 'Walking through the Forbidden City before climbing Jingshan hill',
        rainRisk: 20,
        rainType: 'light',
        rainBackup: {
          title: '798 Ink-Brush Calligraphy Workshop & Gongfu Tea Ceremony',
          cue: 'Paint with a local calligrapher in a converted factory loft + guided oolong tea tasting',
          image: '/images/rain/rain_bj_calligraphy.jpg',
        },
      },
      {
        day: 'Mon · Day 3',
        title: 'Jinshanling 10 km Great Wall Ridge Hike',
        cue: '67 unrestored Ming watchtowers · steep ridge climbs (optional Mutianyu toboggan)',
        image: '/images/activities/act_bj_wall.jpg',
        imageCaption: 'Hiking along the unrestored Ming ramparts at Jinshanling',
        rainRisk: 20,
        rainType: 'light',
        rainBackup: {
          title: 'Chaoyang Acrobatic Show & Qianmen Peking Opera Tea House',
          cue: 'Front-row acrobatics + Peking opera & gongfu tea in Dongcheng',
          image: '/images/rain/rain_bj_opera.jpg',
        },
      },
      {
        day: 'Tue · Day 4',
        title: '1937 Marco Polo Bridge & Summer Palace Rowboats',
        cue: 'See WWII Wanping bullet marks · rent wooden rowboats on Kunming Lake',
        image: '/images/activities/act_bj_marcopolo.jpg',
        imageCaption: 'Walking the 1937 Marco Polo Bridge before rowing on Kunming Lake',
        rainRisk: 20,
        rainType: 'light',
        rainBackup: {
          title: 'Peking Opera Mask-Painting Class & Hutong Mahjong Lounge',
          cue: 'Paint a traditional opera mask with an artisan + play mahjong over jasmine tea',
          image: '/images/rain/rain_bj_masks.jpg',
        },
      },
    ],
    ticketSummary: {
      comfortable: 97,
      goBig: 127,
      note: 'Dumpling class, rowboats, Great Wall lift & entries (+CA$30 Wall guide on Go Big)',
    },
    stay: {
      area: 'Dongcheng Hutongs',
      comfortable: { name: 'Qiuguo Hutong Courtyard', rate4p: 78, cue: 'Courtyard rooms steps from the subway' },
      goBig: { name: 'The Orchid Hotel (Gulou)', rate4p: 105, cue: 'Small hutong hotel with rooftop terrace & breakfast' },
    },
    dining: {
      spots: [
        "King's Joy · 3-Michelin-star Buddhist veg",
        'Qingchun Pumen · Sanlitun vegan',
        'Hutong courtyard dumplings & Vegetarian Tiger noodles',
      ],
      chabad: "Chabad Dini's Glatt Kosher · Kung Pao chicken & schnitzel (~CA$22-32/pp)",
      nightlife: 'Gulou craft beer bars & Houhai lakefront',
    },
    nextLeg: { to: "Xi'an", duration: '4h 15m', costComf: 110, costBig: 110 },
  },

  xian: {
    cityIndex: 1,
    key: 'xian',
    name: "Xi'an",
    zh: '西安',
    region: 'Shaanxi · City Wall & Mount Hua',
    dates: 'May 12-15',
    nights: 3,
    theme: 'dark',
    image: '/images/city_xian.jpg',
    imageCaption: 'Mount Hua granite ridge at 2,155 m above the clouds',
    heroActivityIndex: 2,
    collageLabel: "Xi'an · Plank Walk",
    collagePosition: 'center 36%',
    arrivalRail: {
      stations: "Beijing West to Xi'an North · 08:00",
      duration: '4h 15m',
      costComf: 110,
      costBig: 110,
    },
    tagline: "Bike the 14 km loop atop Xi'an's Ming City Wall, pull biangbiang noodles by hand, and clip into Mount Hua's cliffside plank walk.",
    highlights: [
      {
        day: 'Wed · Day 5',
        title: '14 km Ming City Wall Sunset Bike Loop',
        cue: 'Full loop atop the 14th-century ramparts · evening walk through Muslim Quarter',
        image: '/images/activities/act_xa_wall.jpg',
        imageCaption: "Biking the 14 km loop on top of Xi'an's Ming City Wall at dusk",
        rainRisk: 28,
        rainType: 'light',
        rainBackup: {
          title: 'Tang Dynasty Music & Dance Show + Drum Tower Percussion',
          cue: 'Tang orchestra & dance show + covered Muslim Quarter street food',
          image: '/images/rain/rain_xa_tang.jpg',
        },
      },
      {
        day: 'Thu · Day 6',
        title: 'Biangbiang Noodle Class, Terracotta Pit 1 & Clay Lab',
        cue: 'Stretch & slap wide noodles with a local chef · early Pit 1 & clay workshop',
        image: '/images/activities/act_xa_noodle.jpg',
        imageCaption: "Stretching and slapping hand-pulled biangbiang noodles in Xi'an",
      },
      {
        day: 'Fri · Day 7',
        title: 'Mount Hua Summit Hike & Harnessed Plank Walk',
        cue: '30m HSR day trip · clip into steel cables along a 2,155 m granite cliff face',
        image: '/images/activities/act_xa_huashan.jpg',
        imageCaption: "Clipped into the cable along Mount Hua's cliffside Plank Walk",
        rainRisk: 35,
        rainType: 'heavy',
        rainBackup: {
          title: 'Legend of Camel Bells 360° Stunt Show & Huaqing Hot Springs',
          cue: 'Indoor rotating theater with live waterfalls & fire + steaming covered thermal pools',
          image: '/images/rain/rain_xa_camel.jpg',
        },
      },
    ],
    ticketSummary: {
      comfortable: 181,
      goBig: 181,
      note: 'Mount Hua lifts & harness (CA$100), noodle/clay class (CA$20), bikes & Pit 1',
    },
    stay: {
      area: 'South Gate / Bell Tower',
      comfortable: { name: 'CitiGO Hotel South Gate', rate4p: 55, cue: 'Clean modern hotel right by Yongning Gate' },
      goBig: { name: 'Manxin Hotel Bell Tower', rate4p: 68, cue: 'Courtyard hotel a short walk from the city wall' },
    },
    dining: {
      spots: [
        'Your own hand-pulled oil-seared Biangbiang noodles (naturally vegan)',
        'Tianlong Baoyan · Buddhist veg spot',
        'Daxingshan Temple veg & Pusu Teahouse',
      ],
      nightlife: 'Defu Lane bars & South Gate craft beer',
    },
    nextLeg: { to: 'Chongqing', duration: '5h 15m', costComf: 62, costBig: 100, note: '1st Class on Go Big' },
  },

  chongqing: {
    cityIndex: 2,
    key: 'chongqing',
    name: 'Chongqing',
    zh: '重庆',
    region: 'Chongqing · Mountain City & WWII Bunkers',
    dates: 'May 15-17',
    nights: 2,
    theme: 'dark',
    image: '/images/city_chongqing.jpg',
    imageCaption: 'Hongyadong stilt buildings lit up above the Jialing River',
    heroActivityIndex: 0,
    collageLabel: 'Chongqing · 3D City',
    collagePosition: 'center 54%',
    arrivalRail: {
      stations: "Xi'an North to Chongqing West · 08:30",
      duration: '5h 15m',
      costComf: 62,
      costBig: 100,
      note: '1st Class on Go Big',
    },
    tagline: 'Ride a monorail straight through an apartment block, cross the Yangtze by cableway, walk WWII air-raid tunnels, and step onto a 250 m sky ledge.',
    highlights: [
      {
        day: 'Sat · Day 8',
        title: 'Liziba Monorail, Yangtze Cableway & Shibati Stairs',
        cue: 'Ride through a 19-story block · cross the Yangtze by cable car · walk 18 Ladders',
        image: '/images/activities/act_cq_liziba.jpg',
        imageCaption: 'Line 2 monorail passing straight through the Liziba apartment building',
        rainRisk: 38,
        rainType: 'light',
        rainBackup: {
          title: 'Chongqing 1949 Revolving Theater & Ciqikou Teahouses',
          cue: '360° rotating WWII stage show + tea & indoor Sichuan puppet opera',
          image: '/images/rain/rain_cq_1949.jpg',
        },
      },
      {
        day: 'Sun · Day 9',
        title: 'WWII Air-Raid Tunnels, Stilwell HQ & Clear-Oil Hotpot',
        cue: 'Walk carved sandstone bunkers & Stilwell HQ · clear-oil Sichuan vegan hotpot',
        image: '/images/activities/act_cq_wwii.jpg',
        imageCaption: "Inside Chongqing's sandstone WWII Great Air Raid Tunnel",
      },
      {
        day: 'Sun · Evening',
        title: 'Raffles City 250 m Harnessed Skywalk',
        cue: 'Clip into a harness on the outdoor ledge 250 m above the river confluence',
        image: '/images/activities/act_cq_skybridge.jpg',
        imageCaption: '250 m above the Yangtze-Jialing confluence on Raffles Skywalk',
        rainRisk: 40,
        rainType: 'light',
        rainBackup: {
          title: 'Raffles Indoor Crystal Deck & Face-Changing Opera',
          cue: 'Enclosed 250 m glass skybridge + live Bian Lian opera in Jiefangbei',
          image: '/images/rain/rain_cq_bianlian.jpg',
        },
      },
    ],
    ticketSummary: {
      comfortable: 45,
      goBig: 55,
      note: 'Raffles Skywalk harness, Yangtze cableway & WWII tunnels (Stilwell free)',
    },
    stay: {
      area: 'Jiefangbei / Riverview',
      comfortable: { name: 'Atour S Jiefangbei Hongyadong', rate4p: 58, cue: 'High-floor rooms within walking distance of the river' },
      goBig: { name: 'Hyatt Regency / Riverview Suite', rate4p: 88, cue: 'Wide Jialing River skyline views' },
    },
    dining: {
      spots: [
        'Susu Fufu (Taoist Temple) · DIY clear-oil vegan hotpot',
        'Su Su Su Buffet · 80 Sichuan veg dishes for CA$5',
        'Luohan Temple · Buddhist zhai-fan lunch',
      ],
      nightlife: 'Nanbin Road riverfront & Jiujie bars',
      showKosherCard: true,
    },
    nextLeg: { to: 'Zhangjiajie', duration: '2h 15m', costComf: 46, costBig: 46, note: 'Replaces CA$185 flight' },
  },

  zhangjiajie: {
    cityIndex: 3,
    key: 'zhangjiajie',
    name: 'Zhangjiajie',
    zh: '张家界',
    region: 'Hunan · Wulingyuan Sandstone Pillars',
    dates: 'May 17-20',
    nights: 3,
    theme: 'dark',
    image: '/images/city_zhangjiajie.jpg',
    imageCaption: 'Quartz-sandstone pillars rising out of valley fog in Wulingyuan',
    heroActivityIndex: 1,
    collageLabel: 'Zhangjiajie · Pillars',
    collagePosition: 'center 62%',
    arrivalRail: {
      stations: 'Chongqing East to Zhangjiajie West · 08:00',
      duration: '2h 15m',
      costComf: 46,
      costBig: 46,
      note: 'New direct rail replaces flight',
    },
    tagline: "Three days hiking Tianmen Mountain, the Avatar pillars, and Yangjiajie's cliff ladders.",
    highlights: [
      {
        day: 'Mon · Day 10',
        title: 'Tianmen 999 Stairs & Cliff Glass Skywalk',
        cue: "7.5 km mountain cableway · climb the 999 stairs to Heaven's Gate",
        image: '/images/activities/act_zjj_tianmen.jpg',
        imageCaption: "Climbing the 999 stone stairs up to Tianmen's Heaven's Gate",
        rainRisk: 50,
        rainType: 'light',
        rainBackup: {
          title: 'Yellow Dragon Karst Cave & Tujia Brocade Workshop',
          cue: 'Underground boat through a 4-level stalactite cave + local loom workshop',
          image: '/images/rain/rain_zjj_cave.jpg',
        },
      },
      {
        day: 'Tue · Day 11',
        title: 'Avatar Pillars Full-Day Ridge Hike',
        cue: '326 m Bailong cliff elevator · hike Yuanjiajie bridges & Tianzi descent',
        image: '/images/activities/act_zjj_avatar.jpg',
        imageCaption: 'Hiking Yuanjiajie ridge alongside the sandstone pillars',
        rainRisk: 52,
        rainType: 'heavy',
        rainBackup: {
          title: 'Charming Xiangxi Folk Show & 72 Strange Buildings',
          cue: 'Indoor Tujia/Miao dance, drums & acrobatics right in Wulingyuan',
          image: '/images/rain/rain_zjj_xiangxi.jpg',
        },
      },
      {
        day: 'Wed · Day 12',
        title: 'Yangjiajie Cliff Ladders & Golden Whip Canyon',
        cue: 'Climb steep iron ladders on the Natural Great Wall & walk Golden Whip creek',
        image: '/images/activities/act_zjj_canyon.jpg',
        imageCaption: 'Stepping-stones along the creek in Golden Whip Canyon',
        rainRisk: 50,
        rainType: 'light',
        rainBackup: {
          title: 'Miao Silver-Craft Workshop & Mountain Tea House',
          cue: 'Hammer a Hunan silver charm + hot ginger tea waiting out mountain rain',
          image: '/images/rain/rain_zjj_silver.jpg',
        },
      },
    ],
    ticketSummary: {
      comfortable: 143,
      goBig: 143,
      note: 'Tianmen cableway (CA$62) + 4-Day Forest Park pass, Bailong & Tianzi lifts',
    },
    stay: {
      area: 'Wulingyuan East Gate',
      comfortable: { name: 'Hampton by Hilton Forest Park', rate4p: 55, cue: 'Big breakfast buffet right by the park gate' },
      goBig: { name: 'Pullman Zhangjiajie Hotel', rate4p: 78, cue: '5-star resort with garden & pool for sore legs' },
    },
    dining: {
      spots: [
        'Full Hampton / Pullman morning buffets',
        'Veg-oil greens, tofu & steamed Grass Carp (show card)',
        'Pack trail snacks · watch for Hunan pork lard',
      ],
      nightlife: 'Quiet mountain town & CA$15 foot massages',
      showKosherCard: true,
    },
    nextLeg: { to: 'Yangshuo', duration: '7h 30m', costComf: 80, costBig: 127, note: '1st Class on Go Big' },
  },

  yangshuo: {
    cityIndex: 4,
    key: 'yangshuo',
    name: 'Yangshuo',
    zh: '阳朔',
    region: 'Guangxi · Karst Hills & Rivers',
    dates: 'May 20-23',
    nights: 3,
    theme: 'dark',
    image: '/images/city_yangshuo.jpg',
    imageCaption: 'Early light over Yulong River karst hills and bamboo rafts',
    heroActivityIndex: 1,
    collageLabel: 'Yangshuo · Raft & Climb',
    collagePosition: 'center 58%',
    arrivalRail: {
      stations: 'Zhangjiajie West via Guilin North · 07:12',
      duration: '7h 30m',
      costComf: 80,
      costBig: 127,
      note: '1st Class on Go Big',
    },
    tagline: 'Steep karst scrambles, a 30 km e-bike loop through rice paddies, Yulong bamboo rafting, limestone climbing, and caves.',
    highlights: [
      {
        day: 'Thu · Day 13',
        title: 'Laozhai Peak Ladder Climb & Li River Kayak',
        cue: 'Climb steep iron ladders above the 20 RMB river bend · afternoon paddle',
        image: '/images/activities/act_ys_laozhai.jpg',
        imageCaption: 'At the top of Laozhai overlooking the 20 RMB Li River bend',
        rainRisk: 48,
        rainType: 'heavy',
        rainBackup: {
          title: 'Silver Cave Karst Walk & Fan-Painting Studio',
          cue: '2 km dry limestone cave walk + Guangxi ink-wash bamboo fan painting',
          image: '/images/rain/rain_ys_cave.jpg',
        },
      },
      {
        day: 'Fri · Day 14',
        title: '4:45 AM Xianggong Hike, 30 km E-Bike & Raft',
        cue: 'Sunrise hill climb · ride valley backroads · bamboo raft over low weirs',
        image: '/images/activities/act_ys_raft.jpg',
        imageCaption: 'Poled bamboo rafts floating down the Yulong River',
        rainRisk: 50,
        rainType: 'heavy',
        rainBackup: {
          title: 'Yangshuo Market Tour, Vegan Cooking Class & Tea',
          cue: 'Covered wet-market walk, Guangxi wok cooking class & osmanthus tea',
          image: '/images/rain/rain_ys_cook.jpg',
        },
      },
      {
        day: 'Sat · Day 15',
        title: 'Limestone Climbing, Via Ferrata & Mud Caves',
        cue: 'Guided crag climbing & Moon Hill via ferrata + optional karst cave walk',
        image: '/images/activities/act_ys_climb.jpg',
        imageCaption: "Limestone climbing and via ferrata below Yangshuo's Moon Hill arch",
        rainRisk: 48,
        rainType: 'heavy',
        rainBackup: {
          title: 'Water-Cave Thermal Mud Baths & Indoor Tai Chi',
          cue: 'Skip slick cliffs for underground mineral mud caving + covered Tai Chi hall',
          image: '/images/rain/rain_ys_mud.jpg',
        },
      },
    ],
    ticketSummary: {
      comfortable: 59,
      goBig: 159,
      note: 'Raft, e-bikes & hills (+CA$100 Go Big adds guided climbing & cave / show)',
    },
    stay: {
      area: 'Yulong River Karsts',
      comfortable: { name: 'Yangshuo Tea Cozy Lodge', rate4p: 63, cue: 'Quiet balconies overlooking rice paddies' },
      goBig: { name: 'Yangshuo Ancient Garden', rate4p: 90, cue: 'Pool facing the limestone hills' },
    },
    dining: {
      spots: [
        'Scaled Grass Carp Beer Fish (skip catfish)',
        'Kali Mirch · really good Indian veg & vegan curries',
        'Pure Lotus Veg & Cloud 9 riverside tables',
      ],
      nightlife: 'West Street live music & riverside evening show',
      showKosherCard: true,
    },
    nextLeg: { to: 'Guangzhou', duration: '2h 10m', costComf: 34, costBig: 34 },
  },

  guangzhou: {
    cityIndex: 5,
    key: 'guangzhou',
    name: 'Guangzhou',
    zh: '广州',
    region: 'Guangdong · Pearl River & Markets',
    dates: 'May 23-25',
    nights: 2,
    theme: 'dark',
    image: '/images/city_guangzhou.jpg',
    imageCaption: 'Pearl River waterfront facing Canton Tower at dusk',
    heroActivityIndex: 1,
    collageLabel: 'Guangzhou · Dim Sum',
    collagePosition: 'center 55%',
    arrivalRail: {
      stations: 'Yangshuo to Guangzhou South · 09:20',
      duration: '2h 10m',
      costComf: 34,
      costBig: 34,
    },
    tagline: 'Drop 450 m off Canton Tower, make vegan Cantonese dim sum from scratch, ferry to Whampoa, and browse wholesale markets.',
    highlights: [
      {
        day: 'Sun · Day 16',
        title: 'Whampoa Island Ferry & Shamian Bike Loop',
        cue: 'Ferry across the Pearl River to 1924 Military Academy (open Sun) · island bike ride',
        image: '/images/activities/act_gz_whampoa.jpg',
        imageCaption: '1924 Whampoa Military Academy across the Pearl River',
        rainRisk: 55,
        rainType: 'heavy',
        rainBackup: {
          title: 'Live Cantonese Opera Teahouse & Covered Qilou Arcades',
          cue: 'Watch live Cantonese opera over dim sum tea + roam covered street arcades',
          image: '/images/rain/rain_gz_opera.jpg',
        },
      },
      {
        day: 'Sun · Night',
        title: 'Canton Tower 450 m Sky Drop & Party Pier',
        cue: 'Vertical drop ride or Bubble Tram at the top · breweries along Party Pier',
        image: '/images/activities/act_gz_cruise.jpg',
        imageCaption: 'Pearl River waterfront beneath Canton Tower after the Sky Drop',
        rainRisk: 55,
        rainType: 'heavy',
        rainBackup: {
          title: 'Canton Tower 433 m Indoor Deck & Covered Boat',
          cue: 'Enclosed 108th-floor observation deck + dry lower-deck Pearl River cruise',
          image: '/images/rain/rain_gz_tower.jpg',
        },
      },
      {
        day: 'Mon · Day 17',
        title: 'Vegan Dim Sum Class & Wholesale Markets',
        cue: 'Pleat har gow from scratch · browse and haggle at Zhongda & Nanfang stalls',
        image: '/images/activities/act_gz_markets.jpg',
        imageCaption: 'Browsing Zhongda textile and Nanfang electronics wholesale markets',
      },
    ],
    ticketSummary: {
      comfortable: 55,
      goBig: 65,
      note: 'Dim sum class, Canton Tower Sky Drop / Bubble Tram & Whampoa ferry',
    },
    stay: {
      area: 'Shamian Island',
      comfortable: { name: 'Guangdong Victory Hotel', rate4p: 53, cue: 'Quiet tree-lined pedestrian island' },
      goBig: { name: 'Shamian Riverfront Boutique', rate4p: 65, cue: 'Riverfront rooms facing the Pearl River' },
    },
    dining: {
      spots: [
        'Your own handmade vegan Cantonese dim sum',
        'Big Buddha Temple (Da Fo Si) · Zen veg buffet (~CA$32)',
        'Steamed Sea Bass (strictly no oyster sauce)',
      ],
      chabad: 'Chabad King Solomon · Yuexiu Glatt Kosher meat dinner (~CA$43-55/pp)',
      nightlife: 'Party Pier breweries across from Canton Tower',
    },
    nextLeg: { to: 'Shenzhen', duration: '30m', costComf: 16, costBig: 16 },
  },

  shenzhen: {
    cityIndex: 6,
    key: 'shenzhen',
    name: 'Shenzhen',
    zh: '深圳',
    region: 'Guangdong · Hardware Markets & Coast',
    dates: 'May 25-27',
    nights: 2,
    theme: 'dark',
    image: '/images/city_shenzhen.jpg',
    imageCaption: 'Futian and Shenzhen Bay skyline at blue hour',
    heroActivityIndex: 2,
    collageLabel: 'Shenzhen · Parts & Drones',
    collagePosition: 'center 56%',
    arrivalRail: {
      stations: 'Guangzhou South to Shenzhen North · 09:00',
      duration: '30m',
      costComf: 16,
      costBig: 16,
    },
    tagline: 'Buy parts and solder a mini-project in Huaqiangbei, hail driverless robotaxis, fly FPV drones at DJI, and order bubble tea by drone.',
    highlights: [
      {
        day: 'Tue · Day 18',
        title: 'Huaqiangbei Parts Run & Mini-Build',
        cue: 'Pick up ESP32s, OLEDs & switches in SEG Plaza · assemble a small build',
        image: '/images/activities/act_sz_hqb.jpg',
        imageCaption: 'Hunting for PCBs, sensors, and dev boards inside SEG Plaza',
      },
      {
        day: 'Tue · Late',
        title: 'Driverless Robotaxis & DJI Drone Flight Cage',
        cue: 'Hail autonomous Pony.ai / Apollo cabs · fly FPV drones at DJI Flagship & Chaihuo Maker Space',
        image: '/images/activities/act_sz_ev.jpg',
        imageCaption: 'Flying drones in the DJI indoor flight cage after hailing driverless robotaxis',
      },
      {
        day: 'Wed · Day 19',
        title: 'Dapeng Coastal Hike & Meituan Drone Delivery',
        cue: 'Coastal trail by 1394 Ming Fort · order bubble tea delivered by drone',
        image: '/images/activities/act_sz_drone.jpg',
        imageCaption: 'Meituan drone lowering a bubble tea order in Shenzhen Talent Park',
        rainRisk: 55,
        rainType: 'heavy',
        rainBackup: {
          title: 'Full-Body Haptic VR Arena & Indoor Electric Drift Karting',
          cue: 'Multiplayer free-roam VR combat in Nanshan + high-speed indoor electric kart track',
          image: '/images/rain/rain_sz_vr.jpg',
        },
      },
    ],
    ticketSummary: {
      comfortable: 0,
      goBig: 0,
      note: 'Markets, robotaxi, Dapeng trail & park are cheap/free (+CA$115-150 parts budget)',
    },
    stay: {
      area: 'Huaqiangbei / Futian',
      comfortable: { name: 'IntercityHotel Huaqiang North', rate4p: 70, cue: 'Walk straight out into SEG Plaza' },
      goBig: { name: 'Huaqiang Plaza Hotel', rate4p: 82, cue: 'High-floor hotel right above Huaqiangbei' },
    },
    dining: {
      spots: [
        'Qingchun Pumen (MixC World) · vegan dim sum',
        'OCT-Loft vegan cafes & scaled-fish sushi',
        'Talent Park drone-delivered bubble tea',
      ],
      chabad: 'Chabad Shenzhen · meat mains ~CA$48-62/pp delivered (sandwiches ~CA$17)',
      nightlife: 'OCT-Loft live music & Coco Park bars',
    },
    nextLeg: { to: 'Hong Kong', duration: '14m', costComf: 15, costBig: 15, note: 'Co-located border' },
  },

  hongkong: {
    cityIndex: 7,
    key: 'hongkong',
    name: 'Hong Kong',
    zh: '香港',
    region: 'Hong Kong · WWII Tunnels & Harbour',
    dates: 'May 27-28',
    nights: 1,
    theme: 'dark',
    image: '/images/city_hongkong.jpg',
    imageCaption: 'Victoria Peak view overlooking Central and Kowloon at dusk',
    heroActivityIndex: 1,
    collageLabel: 'Hong Kong · Peak Trail',
    collagePosition: 'center 56%',
    arrivalRail: {
      stations: 'Shenzhen Futian to West Kowloon · 08:30',
      duration: '14m',
      costComf: 15,
      costBig: 15,
      note: 'Co-located HK immigration',
    },
    tagline: 'Walk 1941 underground WWII tunnels with headlamps, hike Victoria Peak (or kayak Sai Kung sea arches), and fly nonstop home.',
    highlights: [
      {
        day: 'Thu · Morning',
        title: '1941 Shing Mun WWII Underground Tunnels',
        cue: 'Headlamp walk through overgrown British Gin Drinkers Line bunkers',
        image: '/images/activities/act_hk_shingmun.jpg',
        imageCaption: '1941 British concrete WWII tunnels in the hills at Shing Mun',
        rainRisk: 48,
        rainType: 'heavy',
        rainBackup: {
          title: 'Kowloon Mahjong & Retro Arcade Crawl + Dim Sum',
          cue: 'Play Cantonese mahjong & Mong Kok arcades + dry dim sum feast under awnings',
          image: '/images/rain/rain_hk_arcade.jpg',
        },
      },
      {
        day: 'Thu · Sunset',
        title: 'Victoria Peak Hike (or Sai Kung Kayaking)',
        cue: 'Walk Morning Trail to Lugard Road for sunset · or kayak volcanic sea arches',
        image: '/images/activities/act_hk_peak.jpg',
        imageCaption: 'Evening view over Victoria Harbour from Lugard Road',
        rainRisk: 48,
        rainType: 'heavy',
        rainBackup: {
          title: 'Covered Peak Tram to Sky Terrace & SoHo Speakeasies',
          cue: 'Enclosed tram ride for misty harbour views + hidden Central jazz & cocktail bars',
          image: '/images/rain/rain_hk_tram.jpg',
        },
      },
      {
        day: 'Fri · 11:00 AM',
        title: 'Star Ferry & Cathay CX 828 Nonstop Home',
        cue: '15h nonstop · lands Toronto Fri 2:00 p.m. with the full weekend free',
        image: '/images/activities/act_hk_flight.jpg',
        imageCaption: 'Boarding gate before Cathay CX 828 nonstop home to Toronto',
      },
    ],
    ticketSummary: {
      comfortable: 25,
      goBig: 25,
      note: 'Shing Mun & Peak hikes are free · CA$25 covers Star Ferry, tram & optional kayak',
    },
    stay: {
      area: 'Tsim Sha Tsui / Jordan',
      comfortable: { name: 'The Salisbury YMCA (TST)', rate4p: 115, cue: 'Harbourfront location · book 4-6m ahead' },
      goBig: { name: 'Eaton HK / Harbour-View TST', rate4p: 140, cue: 'Modern hotel with rooftop pool' },
    },
    dining: {
      spots: [
        'Veggie Kingdom · plant-based Cantonese dim sum',
        'LockCha Tea House · HK Park & Tai Kwun',
        'Pure Veggie House & Three Virtues Veg',
      ],
      chabad: 'Mul Hayam Mehadrin meat (~CA$55-75/pp; sets from CA$32) & Chabad Kowloon',
      nightlife: 'SoHo bars & Lan Kwai Fong last night out',
    },
    departureCallout: 'Optional +CA$194 swap to the 7:10 p.m. nonstop adds a full Sai Kung kayak or Lantau hike day.',
  },
};

function toWebpPath(path: string): string {
  return path.replace(/\.(jpe?g|png)$/i, '.webp');
}

export function assetUrl(path: string): string {
  if (!path) return path;
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = toWebpPath(path).replace(/^\/+/, '');
  return `${cleanBase}${cleanPath}`;
}

export function resolveCrewImage(src: string, crew: CrewMode): string {
  const resolved =
    crew !== '4p' && src.startsWith('/images/activities/')
      ? src.replace('/images/activities/', '/images/activities_5p/')
      : src;
  return assetUrl(resolved);
}

export function thumbUrl(src: string, crew: CrewMode = '4p'): string {
  if (!src) return src;
  const resolved =
    crew !== '4p' && src.startsWith('/images/activities/')
      ? src.replace('/images/activities/', '/images/activities_5p/')
      : src;
  const thumbPath = resolved.startsWith('/images/')
    ? resolved.replace('/images/', '/images/thumbs/')
    : resolved;
  return assetUrl(thumbPath);
}

export interface CrewPhotoItem {
  id: string;
  cityKey: RouteCityCoord['key'];
  cityName: string;
  slideId: string;
  activityIdx: number;
  day: string;
  title: string;
  image: string;
  imageCaption: string;
}

export const ALL_CREW_PHOTOS: CrewPhotoItem[] = ROUTE_CITIES.flatMap((rc) => {
  const city = CITY_PROFILES[rc.key as ChinaCityKey];
  return city.highlights.map((h, activityIdx) => ({
    id: `${city.key}-${activityIdx}`,
    cityKey: city.key,
    cityName: city.name,
    slideId: rc.slideId,
    activityIdx,
    day: h.day,
    title: h.title,
    image: h.image,
    imageCaption: h.imageCaption,
  }));
});

/**
 * 28 airy, human-paced slides (exact 4p running totals: CA$5,620 Comfortable / CA$6,500 Go Big).
 * Cities split cleanly into Companion Beats (`city_do` -> `city_stay`) with Magic Move photo continuity!
 */
export const SLIDES: SlideDefinition[] = [
  // ACT I: OPENING (5 slides)
  {
    id: 'cover',
    kind: 'cover',
    theme: 'dark',
    navLabel: 'Cover',
    chapter: 'Grad Trip',
    dayLabel: 'May 7-28, 2027',
    audio: 'map',
    costs: [],
  },
  {
    id: 'pitch',
    kind: 'pitch',
    theme: 'dark',
    navLabel: 'Why China',
    chapter: 'Why This Route',
    dayLabel: 'Waterloo Eng Grad Trip',
    audio: 'map',
    costs: [],
  },
  {
    id: 'timing',
    kind: 'timing',
    theme: 'dark',
    navLabel: 'Why May 2027',
    chapter: 'May Window',
    dayLabel: 'May 7-28 · 20 Nights',
    audio: 'map',
    costs: [],
  },
  {
    id: 'route',
    kind: 'route',
    theme: 'dark',
    navLabel: 'Route Map',
    chapter: 'Full Route',
    dayLabel: '8 Stops · 20 Nights',
    audio: 'map',
    costs: [],
  },
  {
    id: 'flights',
    kind: 'flights',
    theme: 'dark',
    navLabel: 'Flights',
    chapter: 'YYZ to PEK / HKG to YYZ',
    dayLabel: 'Fri May 7 Flight',
    audio: 'flight',
    costs: [
      { comfortable: 2019, goBig: 2117, kind: 'flight' },
      { comfortable: 245, goBig: 275, kind: 'pretrip' },
    ],
  },

  // ACT II: 8 CITIES x 2 AIRY COMPANION BEATS (16 slides)
  // 1. Beijing
  {
    id: 'beijing-do',
    kind: 'city_do',
    theme: 'dark',
    navLabel: 'Beijing',
    chapter: 'Stop 1 of 8 · Highlights',
    dayLabel: 'Days 1-4 · May 8-12',
    audio: 'hike',
    cityKey: 'beijing',
    cityIndex: 0,
    costs: [
      { comfortable: 72, goBig: 102, kind: 'activity_food' },
      { comfortable: 10, goBig: 10, kind: 'transit' },
      { comfortable: 55, goBig: 65, kind: 'shared' },
    ],
  },
  {
    id: 'beijing-stay',
    kind: 'city_stay',
    theme: 'dark',
    navLabel: 'Beijing Stay',
    chapter: 'Stop 1 of 8 · Stay & Food',
    dayLabel: '4 Nights · Dongcheng',
    audio: 'food',
    cityKey: 'beijing',
    cityIndex: 0,
    isCompanion: true,
    costs: [
      { comfortable: 310, goBig: 420, kind: 'lodging' },
      { comfortable: 140, goBig: 168, kind: 'activity_food' },
    ],
  },

  // 2. Xi'an
  {
    id: 'xian-do',
    kind: 'city_do',
    theme: 'dark',
    navLabel: "Xi'an",
    chapter: 'Stop 2 of 8 · Highlights',
    dayLabel: 'Days 5-7 · May 12-15',
    audio: 'hike',
    cityKey: 'xian',
    cityIndex: 1,
    costs: [
      { comfortable: 137, goBig: 137, kind: 'transit' },
      { comfortable: 161, goBig: 161, kind: 'activity_food' },
      { comfortable: 25, goBig: 30, kind: 'shared' },
    ],
  },
  {
    id: 'xian-stay',
    kind: 'city_stay',
    theme: 'dark',
    navLabel: "Xi'an Stay",
    chapter: 'Stop 2 of 8 · Stay & Food',
    dayLabel: '3 Nights · South Gate',
    audio: 'food',
    cityKey: 'xian',
    cityIndex: 1,
    isCompanion: true,
    costs: [
      { comfortable: 165, goBig: 204, kind: 'lodging' },
      { comfortable: 105, goBig: 126, kind: 'activity_food' },
    ],
  },

  // 3. Chongqing (Dark)
  {
    id: 'chongqing-do',
    kind: 'city_do',
    theme: 'dark',
    navLabel: 'Chongqing',
    chapter: 'Stop 3 of 8 · Highlights',
    dayLabel: 'Days 8-9 · May 15-17',
    audio: 'tech',
    cityKey: 'chongqing',
    cityIndex: 2,
    costs: [
      { comfortable: 62, goBig: 100, kind: 'transit' },
      { comfortable: 15, goBig: 15, kind: 'activity_food' },
      { comfortable: 20, goBig: 25, kind: 'shared' },
    ],
  },
  {
    id: 'chongqing-stay',
    kind: 'city_stay',
    theme: 'dark',
    navLabel: 'Chongqing Stay',
    chapter: 'Stop 3 of 8 · Stay & Food',
    dayLabel: '2 Nights · Jiefangbei',
    audio: 'food',
    cityKey: 'chongqing',
    cityIndex: 2,
    isCompanion: true,
    costs: [
      { comfortable: 115, goBig: 176, kind: 'lodging' },
      { comfortable: 70, goBig: 84, kind: 'activity_food' },
    ],
  },

  // 4. Zhangjiajie
  {
    id: 'zhangjiajie-do',
    kind: 'city_do',
    theme: 'dark',
    navLabel: 'Zhangjiajie',
    chapter: 'Stop 4 of 8 · Highlights',
    dayLabel: 'Days 10-12 · May 17-20',
    audio: 'hike',
    cityKey: 'zhangjiajie',
    cityIndex: 3,
    costs: [
      { comfortable: 46, goBig: 46, kind: 'transit' },
      { comfortable: 143, goBig: 143, kind: 'activity_food' },
      { comfortable: 40, goBig: 45, kind: 'shared' },
    ],
  },
  {
    id: 'zhangjiajie-stay',
    kind: 'city_stay',
    theme: 'dark',
    navLabel: 'Zhangjiajie Stay',
    chapter: 'Stop 4 of 8 · Stay & Food',
    dayLabel: '3 Nights · East Gate',
    audio: 'food',
    cityKey: 'zhangjiajie',
    cityIndex: 3,
    isCompanion: true,
    costs: [
      { comfortable: 165, goBig: 234, kind: 'lodging' },
      { comfortable: 105, goBig: 126, kind: 'activity_food' },
    ],
  },

  // 5. Yangshuo
  {
    id: 'yangshuo-do',
    kind: 'city_do',
    theme: 'dark',
    navLabel: 'Yangshuo',
    chapter: 'Stop 5 of 8 · Highlights',
    dayLabel: 'Days 13-15 · May 20-23',
    audio: 'harbour',
    cityKey: 'yangshuo',
    cityIndex: 4,
    costs: [
      { comfortable: 80, goBig: 127, kind: 'transit' },
      { comfortable: 59, goBig: 159, kind: 'activity_food' },
      { comfortable: 25, goBig: 30, kind: 'shared' },
    ],
  },
  {
    id: 'yangshuo-stay',
    kind: 'city_stay',
    theme: 'dark',
    navLabel: 'Yangshuo Stay',
    chapter: 'Stop 5 of 8 · Stay & Food',
    dayLabel: '3 Nights · Yulong River',
    audio: 'food',
    cityKey: 'yangshuo',
    cityIndex: 4,
    isCompanion: true,
    costs: [
      { comfortable: 188, goBig: 270, kind: 'lodging' },
      { comfortable: 105, goBig: 126, kind: 'activity_food' },
    ],
  },

  // 6. Guangzhou
  {
    id: 'guangzhou-do',
    kind: 'city_do',
    theme: 'dark',
    navLabel: 'Guangzhou',
    chapter: 'Stop 6 of 8 · Highlights',
    dayLabel: 'Days 16-17 · May 23-25',
    audio: 'harbour',
    cityKey: 'guangzhou',
    cityIndex: 5,
    costs: [
      { comfortable: 34, goBig: 34, kind: 'transit' },
      { comfortable: 25, goBig: 25, kind: 'activity_food' },
      { comfortable: 20, goBig: 20, kind: 'shared' },
    ],
  },
  {
    id: 'guangzhou-stay',
    kind: 'city_stay',
    theme: 'dark',
    navLabel: 'Guangzhou Stay',
    chapter: 'Stop 6 of 8 · Stay & Food',
    dayLabel: '2 Nights · Shamian Island',
    audio: 'food',
    cityKey: 'guangzhou',
    cityIndex: 5,
    isCompanion: true,
    costs: [
      { comfortable: 106, goBig: 130, kind: 'lodging' },
      { comfortable: 70, goBig: 84, kind: 'activity_food' },
    ],
  },

  // 7. Shenzhen
  {
    id: 'shenzhen-do',
    kind: 'city_do',
    theme: 'dark',
    navLabel: 'Shenzhen',
    chapter: 'Stop 7 of 8 · Highlights',
    dayLabel: 'Days 18-19 · May 25-27',
    audio: 'tech',
    cityKey: 'shenzhen',
    cityIndex: 6,
    costs: [
      { comfortable: 16, goBig: 16, kind: 'transit' },
      { comfortable: 25, goBig: 30, kind: 'shared' },
      { comfortable: 150, goBig: 115, kind: 'activity_food' },
    ],
  },
  {
    id: 'shenzhen-stay',
    kind: 'city_stay',
    theme: 'dark',
    navLabel: 'Shenzhen Stay',
    chapter: 'Stop 7 of 8 · Stay & Food',
    dayLabel: '2 Nights · Huaqiangbei',
    audio: 'food',
    cityKey: 'shenzhen',
    cityIndex: 6,
    isCompanion: true,
    costs: [
      { comfortable: 140, goBig: 164, kind: 'lodging' },
      { comfortable: 70, goBig: 84, kind: 'activity_food' },
    ],
  },

  // 8. Hong Kong (Dark)
  {
    id: 'hongkong-do',
    kind: 'city_do',
    theme: 'dark',
    navLabel: 'Hong Kong',
    chapter: 'Stop 8 of 8 · Hong Kong',
    dayLabel: 'Day 20 · May 27-28',
    audio: 'harbour',
    cityKey: 'hongkong',
    cityIndex: 7,
    costs: [
      { comfortable: 25, goBig: 25, kind: 'transit' },
      { comfortable: 15, goBig: 15, kind: 'activity_food' },
      { comfortable: 10, goBig: 5, kind: 'shared' },
    ],
  },
  {
    id: 'hongkong-stay',
    kind: 'city_stay',
    theme: 'dark',
    navLabel: 'HK Stay & Home',
    chapter: 'Stop 8 of 8 · Stay & Flight Home',
    dayLabel: '1 Night · TST · CX 828 Home',
    audio: 'flight',
    cityKey: 'hongkong',
    cityIndex: 7,
    isCompanion: true,
    costs: [
      { comfortable: 115, goBig: 140, kind: 'lodging' },
      { comfortable: 35, goBig: 42, kind: 'activity_food' },
      { comfortable: 82, goBig: 50, kind: 'activity_food' },
    ],
  },

  // ACT III: CLEAN FOCUSED DECISION & LOGISTICS SLIDES (7 slides)
  {
    id: 'kosher',
    kind: 'kosher',
    theme: 'dark',
    navLabel: 'Food & Kosher',
    chapter: 'Food & Kosher',
    dayLabel: '5 Pitfalls & 4 Chabad Cities',
    audio: 'food',
    costs: [],
  },
  {
    id: 'budget',
    kind: 'budget',
    theme: 'dark',
    navLabel: 'Budget',
    chapter: 'Cost Breakdown',
    dayLabel: 'CA$5,620 vs CA$6,500',
    audio: 'map',
    costs: [],
  },
  {
    id: 'weather',
    kind: 'weather',
    theme: 'dark',
    navLabel: 'May Weather',
    chapter: 'Weather & Holidays',
    dayLabel: '8-City Forecast',
    audio: 'map',
    costs: [],
  },
  {
    id: 'clock',
    kind: 'clock',
    theme: 'dark',
    navLabel: 'Booking Clock',
    chapter: 'Booking & Closures',
    dayLabel: 'T-6m to T-7d Alarms',
    audio: 'map',
    costs: [],
  },
  {
    id: 'digital-kit',
    kind: 'digital_kit',
    theme: 'dark',
    navLabel: 'Pre-Trip Setup',
    chapter: 'Pre-Trip Setup',
    dayLabel: 'Visa-Free, eSIM & Alipay',
    audio: 'map',
    costs: [],
  },
  {
    id: 'safety',
    kind: 'safety',
    theme: 'dark',
    navLabel: 'Safety',
    chapter: 'Safety & Scams',
    dayLabel: 'Canada Guidance & 4 Scams',
    audio: 'map',
    costs: [],
  },
  {
    id: 'tradeoffs',
    kind: 'tradeoffs',
    theme: 'dark',
    navLabel: 'Wildcards',
    chapter: 'Trade-Offs & Vote',
    dayLabel: 'Trade-Offs & Upgrades',
    audio: 'map',
    costs: [],
  },
];

export function scaleRoomNight(basePerPerson4p: number, crew: CrewMode): number {
  if (crew === '5p_triple') return Math.round(basePerPerson4p * 0.92);
  if (crew === '5p_3rooms') return Math.round(basePerPerson4p * 1.2);
  return basePerPerson4p;
}

export function formatCAD(n: number): string {
  return `CA$${Math.round(n).toLocaleString('en-CA')}`;
}

export function computeRunningTotal(
  slideIdx: number,
  tier: Tier,
  crew: CrewMode,
  slidesList: SlideDefinition[] = SLIDES,
): number {
  let lodging = 0;
  let shared = 0;
  let other = 0;

  for (let i = 0; i <= slideIdx && i < slidesList.length; i++) {
    for (const c of slidesList[i].costs) {
      const val = tier === 'goBig' ? c.goBig : c.comfortable;
      if (c.kind === 'lodging') lodging += val;
      else if (c.kind === 'shared') shared += val;
      else other += val;
    }
  }

  let scaledLodging = lodging;
  if (crew === '5p_triple') scaledLodging = Math.round(lodging * 0.921);
  else if (crew === '5p_3rooms') scaledLodging = Math.round(lodging * 1.2);

  let scaledShared = shared;
  if (crew !== '4p' && shared > 0) {
    scaledShared = Math.round(shared * 0.86);
  }

  return Math.round(other + scaledLodging + scaledShared);
}

export const BUDGET_ROWS = [
  { label: 'International Open-Jaw Flights', comf: 2019, big: 2117, color: '#3B8EA5' },
  { label: 'Accommodation (20 Nights)', comf: 1304, big: 1738, color: '#E85A47', isLodging: true },
  { label: 'Food, Coffee & Nightlife (20 Days)', comf: 700, big: 840, color: '#E5B354' },
  { label: 'Hikes, Lifts, Workshops & Skywalks', comf: 605, big: 755, color: '#5ED4C6' },
  { label: '7 Bullet Trains + Airport Express', comf: 410, big: 495, color: '#F08A4B' },
  { label: 'Pre-Trip (CA$0 Visa, eSIM, Vaccines)', comf: 245, big: 275, color: '#7B92BA' },
  { label: 'Local Transit & Private Day Vans', comf: 220, big: 250, color: '#8CA3B0', isShared: true },
  { label: 'Huaqiangbei Build Kit & Buffer', comf: 117, big: 30, color: '#A8B6C0' },
];

export const CUT_LEVERS = [
  { id: 'flight', label: 'Jan-Mar 2027 flight promo', save: 275 },
  { id: 'hotels', label: 'Clean 3-star local hotels (~CA$48/n)', save: 320 },
  { id: 'trim18', label: 'Trim to 18 nights (2n ZJJ + 1n GZ)', save: 170 },
  { id: 'hike', label: 'Hike down Mt. Hua & Tianzi', save: 75 },
  { id: 'shows', label: 'Skip river cruise & evening show', save: 70 },
];

export const WEATHER_CITIES = [
  { city: 'Beijing', dates: 'May 8-12', low: 13, high: 26, rain: 30, days: 6, note: 'Dry spring weather · light jacket for the Great Wall ridge' },
  { city: "Xi'an", dates: 'May 12-15', low: 14, high: 26, rain: 68, days: 9, note: 'Warm & clear · Mt. Hua summit is ~10C cooler and windy' },
  { city: 'Chongqing', dates: 'May 15-17', low: 16, high: 27, rain: 145, days: 12, note: 'Skips the 40C summer heat · misty days, wear grippy shoes' },
  { city: 'Zhangjiajie', dates: 'May 17-20', low: 18, high: 27, rain: 205, days: 16, note: 'Foggy peaks · 3 nights gives buffer if clouds roll in' },
  { city: 'Yangshuo', dates: 'May 20-23', low: 19, high: 28, rain: 315, days: 15, note: 'Green karst valleys · passing showers mixed with sun' },
  { city: 'Guangzhou', dates: 'May 23-25', low: 23, high: 29, rain: 305, days: 18, note: 'Warm, humid afternoons · pack quick-dry shirts' },
  { city: 'Shenzhen', dates: 'May 25-27', low: 23, high: 29, rain: 295, days: 17, note: 'Coastal humidity · keep a small umbrella handy' },
  { city: 'Hong Kong', dates: 'May 27-28', low: 24, high: 29, rain: 295, days: 15, note: 'Hot and humid · pack 2L water for the Shing Mun hike' },
];

export const BOOKING_TIMELINE = [
  { window: '4-6 months out', what: 'Open-jaw flights + Salisbury YMCA (HK) + The Orchid' },
  { window: '2-3 months out', what: 'Remaining 6 hotels (Trip.com) + travel clinic vaccines' },
  { window: '15 days out', what: 'All 7 bullet trains via 12306 / Trip.com auto-lock' },
  { window: 'Sun May 2 · 7:55 AM', what: 'Forbidden City T-7d ticket drop (sells out fast) + Terracotta', critical: true },
  { window: '3-5 days out', what: 'Mount Hua, Great Wall van, Susu Fufu hotpot & Chabad' },
];

export const CLOSURE_AUDIT = [
  { site: 'Forbidden City', rule: 'Closed Mondays', date: 'Sun May 9' },
  { site: 'General Stilwell WWII HQ', rule: 'Closed Mondays', date: 'Sun May 16' },
  { site: 'Whampoa Military Academy', rule: 'Closed Mondays', date: 'Sun May 23' },
  { site: 'Guangzhou Wholesale Markets', rule: 'Full weekday', date: 'Mon May 24' },
  { site: 'Shenzhen Huaqiangbei SEG', rule: 'Full weekday', date: 'Tue May 25' },
];

export const KOSHER_PITFALLS = [
  { term: 'Beef Tallow', zh: '牛油', fix: 'Default Chongqing hotpot · go to Susu Fufu clear-oil vegan pot' },
  { term: 'Oyster Sauce', zh: '蚝油', fix: 'Shellfish glaze on greens · ask for soy only (不要蚝油)' },
  { term: 'Pork Lard', zh: '猪油', fix: 'Common in Hunan woks · request pure vegetable oil (植物油)' },
  { term: 'Bone Stocks', zh: '高汤', fix: 'Hidden in veggie soups · confirm veg broth or dry noodles' },
  { term: 'Scaleless Fish', zh: '剑骨鱼', fix: 'Order Grass Carp (草鱼) or Sea Bass (鲈鱼) · skip catfish' },
];

export const WILDCARDS = [
  {
    id: 'seoul',
    shortName: 'Seoul Stopover',
    title: '48-Hour Seoul Stopover',
    delta: '+CA$380 to $520',
    addValue: 450,
    desc: 'Turn the Korean Air HKG-ICN-YYZ return into 2 nights in Seoul (Hongdae + DMZ).',
  },
  {
    id: 'hkday',
    shortName: 'Extra HK Day',
    title: 'Full Extra Day in Hong Kong + Big Buddha',
    delta: '+CA$194 flight swap',
    addValue: 194,
    desc: 'Take the 7:10 p.m. Cathay nonstop & ride Ngong Ping 360 to Po Lin.',
  },
  {
    id: 'junk',
    shortName: 'HK Junk Boat',
    title: 'Private Hong Kong Junk Boat Charter',
    delta: '+CA$160 to $210/pp',
    addValue: 185,
    desc: 'Evening boat around Sai Kung sea arches or Victoria Harbour.',
  },
  {
    id: 'wall',
    shortName: "King's Joy / Wall",
    title: "3-Michelin King's Joy OR Great Wall Overnight",
    delta: '+CA$190 to $240/pp',
    addValue: 215,
    desc: 'Michelin Buddhist tasting menu in Beijing or camp near Jinshanling for sunrise.',
  },
];
