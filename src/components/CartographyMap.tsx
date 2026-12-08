import React, { useMemo } from 'react';
import { geoGraticule, geoMercator, geoPath } from 'd3-geo';
import type { GeoPermissibleObjects } from 'd3-geo';
import {
  ASIA_CHINA_GEO,
  ASIA_INDO_GEO,
  ASIA_NEIGHBORS_GEO,
  GBA_INSET_GEO,
  JAVA_BALI_INSET_GEO,
  MINI_CHINA_GEO,
  MINI_INDO_GEO,
} from '../data/mapGeometries';
import { RouteCityCoord, TripPath } from '../data/slidesData';

interface FullMapProps {
  path: TripPath;
  cities: RouteCityCoord[];
  selectedCityIndex: number;
  onSelectCity: (idx: number) => void;
  onJumpToCity: (slideId: string) => void;
}

interface MiniMapProps {
  path: TripPath;
  cities: RouteCityCoord[];
  cityIndex: number;
  theme: 'light' | 'dark';
}

function curvedLegPath(x1: number, y1: number, x2: number, y2: number, bend = 0.1): string {
  const mx = (x1 + x2) * 0.5 + (y1 - y2) * bend;
  const my = (y1 + y2) * 0.5 + (x2 - x1) * bend;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

/**
 * Interactive 2D Editorial Cartographic Atlas for Route Overview (d3-geo + Natural Earth 50m & 10m).
 * Adapts cleanly between China-Only (with 10m Pearl River Delta / GBA inset) and Indonesia + China
 * (East & Southeast Asia Mercator with 10m East Java, Bali & Nusa Penida inset + MU 890 flight bridge).
 */
export const FullRouteMap: React.FC<FullMapProps> = ({
  path,
  cities,
  selectedCityIndex,
  onSelectCity,
  onJumpToCity,
}) => {
  const W = 740;
  const H = 540;
  const isIndo = path === 'indo_china';

  const {
    graticuleD,
    chinaD,
    neighborD,
    indoD,
    cityPts,
    legs,
    focusBox,
    insetPos,
    insetData,
  } = useMemo(() => {
    if (!isIndo) {
      const bounds: GeoPermissibleObjects = {
        type: 'MultiPoint',
        coordinates: [
          [94.5, 18.2],
          [125.5, 42.8],
        ],
      };
      const proj = geoMercator().fitExtent(
        [
          [32, 24],
          [W - 32, H - 24],
        ],
        bounds,
      );
      const pathGen = geoPath(proj);
      const grat = geoGraticule().step([5, 5])();

      const pts = cities.map((c) => {
        const p = proj([c.lon, c.lat]) ?? [0, 0];
        return { ...c, x: p[0], y: p[1] };
      });

      const segs = pts.slice(0, -1).map((from, i) => {
        const to = pts[i + 1];
        const bend = i === 2 ? -0.14 : 0.11;
        return {
          key: `${from.key}-${to.key}`,
          d: curvedLegPath(from.x, from.y, to.x, to.y, bend),
          midX: (from.x + to.x) * 0.5 + (from.y - to.y) * (bend * 0.5),
          midY: (from.y + to.y) * 0.5 + (to.x - from.x) * (bend * 0.5),
          duration: to.legDuration ?? '',
          mode: to.legMode ?? 'rail',
          toIdx: i + 1,
        };
      });

      // 1:10m Pearl River Delta / Greater Bay Area Zoom Inset (Guangzhou, Shenzhen, Hong Kong)
      const gW = 246;
      const gH = 156;
      const gBounds: GeoPermissibleObjects = {
        type: 'MultiPoint',
        coordinates: [
          [112.15, 21.82],
          [115.25, 23.58],
        ],
      };
      const gProj = geoMercator().fitExtent(
        [
          [14, 24],
          [gW - 14, gH - 12],
        ],
        gBounds,
      );
      const gPathGen = geoPath(gProj);
      const gStops = cities.slice(5).map((c) => {
        const p = gProj([c.lon, c.lat]) ?? [0, 0];
        return { ...c, x: p[0], y: p[1] };
      });

      // Exact projected GBA box on main map
      const tl = proj([112.2, 23.6]) ?? [pts[5].x - 24, pts[5].y - 18];
      const br = proj([115.2, 21.8]) ?? [pts[5].x + 36, pts[5].y + 32];

      return {
        graticuleD: pathGen(grat) ?? '',
        chinaD: pathGen(ASIA_CHINA_GEO) ?? '',
        neighborD: pathGen(ASIA_NEIGHBORS_GEO) ?? '',
        indoD: '',
        cityPts: pts,
        legs: segs,
        focusBox: {
          x: tl[0] - 8,
          y: tl[1] - 8,
          w: Math.max(46, br[0] - tl[0] + 16),
          h: Math.max(38, br[1] - tl[1] + 16),
        },
        insetPos: { x: W - gW - 14, y: H - gH - 14 },
        insetData: {
          width: gW,
          height: gH,
          landD: gPathGen(GBA_INSET_GEO) ?? '',
          stops: gStops,
          startGlobalIdx: 5,
        },
      };
    }

    // Dual-country East & Southeast Asia Atlas (Indonesia -> China)
    const bounds: GeoPermissibleObjects = {
      type: 'MultiPoint',
      coordinates: [
        [91.0, -11.8],
        [130.5, 43.2],
      ],
    };
    const proj = geoMercator().fitExtent(
      [
        [24, 20],
        [W - 24, H - 20],
      ],
      bounds,
    );
    const pathGen = geoPath(proj);
    const grat = geoGraticule().step([10, 10])();

    const pts = cities.map((c) => {
      const p = proj([c.lon, c.lat]) ?? [0, 0];
      return { ...c, x: p[0], y: p[1] };
    });

    const segs = pts.slice(0, -1).map((from, i) => {
      const to = pts[i + 1];
      const mode = to.legMode ?? 'rail';
      const bend = mode === 'flight' ? 0.22 : i === 5 ? -0.15 : 0.12;
      return {
        key: `${from.key}-${to.key}`,
        d: curvedLegPath(from.x, from.y, to.x, to.y, bend),
        midX: (from.x + to.x) * 0.5 + (from.y - to.y) * (bend * 0.5),
        midY: (from.y + to.y) * 0.5 + (to.x - from.x) * (bend * 0.5),
        duration: to.legDuration ?? '',
        mode,
        toIdx: i + 1,
      };
    });

    // 1:10m East Java (Ijen & Bromo), Madura, Bali & Nusa Penida Zoom Inset (Stops 1, 2, 3)
    const iW = 264;
    const iH = 152;
    const iBounds: GeoPermissibleObjects = {
      type: 'MultiPoint',
      coordinates: [
        [112.15, -9.15],
        [116.25, -6.85],
      ],
    };
    const iProj = geoMercator().fitExtent(
      [
        [14, 24],
        [iW - 14, iH - 12],
      ],
      iBounds,
    );
    const iPathGen = geoPath(iProj);
    const iStops = cities.slice(0, 3).map((c) => {
      const p = iProj([c.lon, c.lat]) ?? [0, 0];
      return { ...c, x: p[0], y: p[1] };
    });

    const tl = proj([112.1, -6.8]) ?? [pts[0].x - 16, pts[0].y - 16];
    const br = proj([116.3, -9.2]) ?? [pts[0].x + 40, pts[0].y + 18];

    return {
      graticuleD: pathGen(grat) ?? '',
      chinaD: pathGen(ASIA_CHINA_GEO) ?? '',
      neighborD: pathGen(ASIA_NEIGHBORS_GEO) ?? '',
      indoD: pathGen(ASIA_INDO_GEO) ?? '',
      cityPts: pts,
      legs: segs,
      focusBox: {
        x: tl[0] - 8,
        y: tl[1] - 8,
        w: Math.max(46, br[0] - tl[0] + 16),
        h: Math.max(30, br[1] - tl[1] + 16),
      },
      insetPos: { x: W - iW - 14, y: H - iH - 14 },
      insetData: {
        width: iW,
        height: iH,
        landD: iPathGen(JAVA_BALI_INSET_GEO) ?? '',
        stops: iStops,
        startGlobalIdx: 0,
      },
    };
  }, [isIndo, cities]);

  const chinaLabelOffsets: Record<string, [number, number, 'start' | 'end']> = {
    beijing: [14, -4, 'start'],
    xian: [-14, -4, 'end'],
    chongqing: [-14, 5, 'end'],
    zhangjiajie: [14, 4, 'start'],
    yangshuo: [-14, 6, 'end'],
    guangzhou: [-14, -6, 'end'],
    shenzhen: [14, -2, 'start'],
    hongkong: [14, 15, 'start'],
    indo_beijing: [14, -4, 'start'],
    indo_xian: [-14, -4, 'end'],
    indo_chongqing: [-14, 5, 'end'],
    indo_zhangjiajie: [15, -2, 'start'],
    indo_hongkong: [-14, 10, 'end'],
  };

  return (
    <div className="atlas-map-frame">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="atlas-svg"
        role="img"
        aria-label={
          isIndo
            ? 'Interactive Indonesia plus China expedition route map from East Java, Bali, and Nusa Penida to Beijing and Hong Kong'
            : 'Interactive 8-stop all-rail route map from Beijing to Hong Kong'
        }
      >
        <defs>
          <clipPath id="atlas-main-clip">
            <rect x="0" y="0" width={W} height={H} rx="12" />
          </clipPath>
          <clipPath id="atlas-inset-clip">
            <rect x="0" y="0" width={insetData.width} height={insetData.height} rx="8" />
          </clipPath>
          <linearGradient id="atlas-ocean-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B141E" />
            <stop offset="100%" stopColor="#0E1926" />
          </linearGradient>
        </defs>

        <g clipPath="url(#atlas-main-clip)">
          <rect x="0" y="0" width={W} height={H} fill="url(#atlas-ocean-grad)" />

          {/* Crisp spherical lat/lon graticule */}
          <path d={graticuleD} fill="none" stroke="rgba(245, 246, 243, 0.05)" strokeWidth="0.75" />

          {/* Clean 50m Natural Earth Neighbor Countries (zero China/Indo duplication) */}
          <path
            d={neighborD}
            fill="#121E2B"
            stroke="rgba(245, 246, 243, 0.11)"
            strokeWidth="0.65"
          />

          {/* Clean 50m Natural Earth Indonesia Archipelago (Indo + China Path) */}
          {isIndo && indoD && (
            <path
              d={indoD}
              fill="#193A3B"
              stroke="rgba(94, 212, 198, 0.46)"
              strokeWidth="0.95"
            />
          )}

          {/* Clean 50m Natural Earth China */}
          <path
            d={chinaD}
            fill="#1B2C3E"
            stroke="rgba(245, 246, 243, 0.28)"
            strokeWidth="1.05"
          />

          {/* Ocean watermarks placed well clear of route pills */}
          {isIndo ? (
            <>
              <text x="595" y="330" textAnchor="middle" className="map-sea-label">
                South China Sea
              </text>
              <text x="276" y="454" textAnchor="middle" className="map-sea-label">
                Java Sea
              </text>
            </>
          ) : (
            <>
              <text x="615" y="295" textAnchor="middle" className="map-sea-label">
                East China Sea
              </text>
              <text x="390" y="512" textAnchor="middle" className="map-sea-label">
                South China Sea
              </text>
            </>
          )}

          {/* Inbound arrival vector */}
          {!isIndo ? (
            <>
              <path
                d={`M ${cityPts[0].x + 74} ${cityPts[0].y - 46} Q ${cityPts[0].x + 36} ${cityPts[0].y - 30} ${cityPts[0].x + 11} ${cityPts[0].y - 7}`}
                fill="none"
                stroke="#5ED4C6"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />
              <text x={cityPts[0].x + 78} y={cityPts[0].y - 48} className="map-flight-note map-halo">
                YYZ arrival (May 8)
              </text>
            </>
          ) : (
            <>
              <path
                d={`M ${cityPts[0].x - 72} ${cityPts[0].y + 22} Q ${cityPts[0].x - 36} ${cityPts[0].y + 18} ${cityPts[0].x - 10} ${cityPts[0].y + 4}`}
                fill="none"
                stroke="#5ED4C6"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />
              <text
                x={cityPts[0].x - 76}
                y={cityPts[0].y + 32}
                textAnchor="end"
                className="map-flight-note map-halo"
              >
                YYZ -&gt; Bali (May 8)
              </text>
            </>
          )}

          {/* Route legs (bullet rail / overnight MU 890 flight / Indo transfers) */}
          {legs.map((leg, i) => {
            const isHighlighted = selectedCityIndex === leg.toIdx || selectedCityIndex === i;
            const isFlight = leg.mode === 'flight';
            const isIndoLeg = isIndo && i < 2;
            const strokeCol = isFlight
              ? isHighlighted
                ? '#F0C05A'
                : 'rgba(229, 179, 84, 0.82)'
              : isIndoLeg
                ? '#5ED4C6'
                : isHighlighted
                  ? '#E85A47'
                  : 'rgba(232, 90, 71, 0.68)';
            const showPill = isIndo ? i >= 2 : i < 5;
            return (
              <g key={leg.key}>
                <path
                  d={leg.d}
                  fill="none"
                  stroke={strokeCol}
                  strokeWidth={isHighlighted ? 3.2 : isFlight ? 2.4 : 2.1}
                  strokeDasharray={isFlight ? '6 4' : undefined}
                  strokeLinecap="round"
                  className="atlas-rail-leg"
                />
                {showPill && leg.duration && (
                  <g
                    transform={`translate(${
                      leg.midX +
                      (isFlight
                        ? 22
                        : isIndo && i === 5
                          ? -6
                          : isIndo && i === 6
                            ? -8
                            : i === 4 && !isIndo
                              ? 18
                              : 0)
                    }, ${
                      leg.midY +
                      (isIndo && i === 5
                        ? 14
                        : isIndo && i === 6
                          ? 12
                          : i === 4 && !isIndo
                            ? -12
                            : 0)
                    })`}
                  >
                    <rect
                      x={isFlight ? '-46' : '-32'}
                      y="-10"
                      width={isFlight ? '92' : '64'}
                      height="18"
                      rx="4"
                      fill="#0C1520"
                      stroke={isFlight ? 'rgba(229, 179, 84, 0.65)' : 'rgba(232, 90, 71, 0.48)'}
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y="3"
                      textAnchor="middle"
                      className="map-leg-pill-text"
                      style={isFlight ? { fill: '#F0C05A' } : undefined}
                    >
                      {leg.duration}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Focus dashed box + subtle connector to zoomed inset */}
          <rect
            x={focusBox.x}
            y={focusBox.y}
            width={focusBox.w}
            height={focusBox.h}
            rx="4"
            fill="none"
            stroke={isIndo ? '#5ED4C6' : '#E85A47'}
            strokeWidth="1.2"
            strokeDasharray="3 3"
            opacity="0.82"
          />
          <line
            x1={focusBox.x + focusBox.w}
            y1={focusBox.y + focusBox.h * 0.5}
            x2={insetPos.x}
            y2={insetPos.y + insetData.height * 0.5}
            stroke={isIndo ? 'rgba(94, 212, 198, 0.36)' : 'rgba(232, 90, 71, 0.36)'}
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Interactive city nodes */}
          {cityPts.map((city, idx) => {
            const isSelected = idx === selectedCityIndex;
            const offset = chinaLabelOffsets[city.key] ?? [14, -4, 'start'];
            const [ox, oy, anchor] = offset;
            const showLabelOnMain = isIndo ? idx >= 3 : idx < 5;
            const isIndoStop = city.country === 'indonesia';
            const fillCol = isSelected
              ? isIndoStop
                ? '#5ED4C6'
                : '#E85A47'
              : isIndoStop
                ? '#1E4C4B'
                : '#26384B';
            return (
              <g
                key={city.key}
                className="atlas-city-node"
                onClick={() => onSelectCity(idx)}
                onDoubleClick={() => onJumpToCity(city.slideId)}
                role="button"
                tabIndex={0}
                aria-label={`Stop ${city.stopNumber}: ${city.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCity(idx);
                  }
                }}
              >
                {isSelected && (
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r="14"
                    fill={isIndoStop ? 'rgba(94, 212, 198, 0.25)' : 'rgba(232, 90, 71, 0.24)'}
                    className="atlas-pulse"
                  />
                )}
                <circle
                  cx={city.x}
                  cy={city.y}
                  r={isSelected ? 7.5 : 5.5}
                  fill={fillCol}
                  stroke="#F5F6F3"
                  strokeWidth="1.6"
                />
                <text
                  x={city.x}
                  y={city.y + 3.2}
                  textAnchor="middle"
                  fill={isSelected && isIndoStop ? '#0B131C' : '#FFFFFF'}
                  fontSize={isSelected ? '9.5' : '8.5'}
                  fontWeight="700"
                >
                  {city.stopNumber}
                </text>
                {showLabelOnMain && (
                  <g>
                    <text
                      x={city.x + ox}
                      y={city.y + oy}
                      textAnchor={anchor}
                      className={`map-city-label map-halo ${isSelected ? 'selected' : ''}`}
                    >
                      {city.name}
                    </text>
                    <text
                      x={city.x + ox}
                      y={city.y + oy + 14}
                      textAnchor={anchor}
                      className="map-city-sub map-halo"
                    >
                      {city.nights}n · {city.dates}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>

        {/* Bottom-Right High-Res 1:10m Zoom Inset */}
        <g transform={`translate(${insetPos.x}, ${insetPos.y})`}>
          <rect
            x="0"
            y="0"
            width={insetData.width}
            height={insetData.height}
            rx="8"
            fill="#0B141E"
            stroke={isIndo ? 'rgba(94, 212, 198, 0.40)' : 'rgba(245, 246, 243, 0.24)'}
            strokeWidth="1"
          />
          <g clipPath="url(#atlas-inset-clip)">
            <path
              d={insetData.landD}
              fill={isIndo ? '#193C3D' : '#1B2D40'}
              stroke={isIndo ? 'rgba(94, 212, 198, 0.52)' : 'rgba(245, 246, 243, 0.30)'}
              strokeWidth="0.9"
            />
            {insetData.stops.length >= 3 && (
              <>
                <path
                  d={curvedLegPath(
                    insetData.stops[0].x,
                    insetData.stops[0].y,
                    insetData.stops[1].x,
                    insetData.stops[1].y,
                    isIndo ? -0.18 : 0.14,
                  )}
                  fill="none"
                  stroke={isIndo ? '#5ED4C6' : '#E85A47'}
                  strokeWidth="2.1"
                  strokeDasharray={isIndo ? '4 3' : undefined}
                  strokeLinecap="round"
                />
                <path
                  d={curvedLegPath(
                    insetData.stops[1].x,
                    insetData.stops[1].y,
                    insetData.stops[2].x,
                    insetData.stops[2].y,
                    isIndo ? -0.22 : 0.12,
                  )}
                  fill="none"
                  stroke={isIndo ? '#5ED4C6' : '#E85A47'}
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </>
            )}
            {insetData.stops.map((s, k) => {
              const globalIdx = insetData.startGlobalIdx + k;
              const isSelected = selectedCityIndex === globalIdx;
              const labelX = isIndo
                ? k === 0
                  ? s.x - 4
                  : k === 1
                    ? s.x + 14
                    : s.x - 10
                : k === 0
                  ? s.x + 10
                  : k === 1
                    ? s.x + 10
                    : s.x - 10;
              const labelY = isIndo
                ? k === 0
                  ? s.y + 20
                  : k === 1
                    ? s.y - 16
                    : s.y + 20
                : k === 0
                  ? s.y - 6
                  : k === 1
                    ? s.y - 4
                    : s.y + 16;
              const anchor = isIndo
                ? k === 0
                  ? 'middle'
                  : 'end'
                : k === 2
                  ? 'end'
                  : 'start';
              return (
                <g
                  key={s.key}
                  className="atlas-city-node"
                  onClick={() => onSelectCity(globalIdx)}
                  onDoubleClick={() => onJumpToCity(s.slideId)}
                >
                  <circle
                    cx={s.x}
                    cy={s.y}
                    r={isSelected ? 6.5 : 5}
                    fill={
                      isSelected
                        ? isIndo
                          ? '#5ED4C6'
                          : '#E85A47'
                        : isIndo
                          ? '#1E4C4B'
                          : '#26384B'
                    }
                    stroke="#F5F6F3"
                    strokeWidth="1.4"
                  />
                  <text
                    x={s.x}
                    y={s.y + 2.8}
                    textAnchor="middle"
                    fill={isSelected && isIndo ? '#0B131C' : '#FFFFFF'}
                    fontSize="8"
                    fontWeight="700"
                  >
                    {s.stopNumber}
                  </text>
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor={anchor}
                    className={`map-inset-label map-halo ${isSelected ? 'selected' : ''}`}
                  >
                    {isIndo
                      ? k === 0
                        ? 'Ijen & Bromo'
                        : k === 1
                          ? 'Ubud & Batur'
                          : 'Nusa Penida'
                      : `${s.name} (${s.nights}n)`}
                  </text>
                </g>
              );
            })}
          </g>
          <text x="10" y="16" className="map-inset-title map-halo">
            {isIndo ? 'Week 1: East Java & Bali (7n)' : 'Greater Bay Area · 30m + 14m rail'}
          </text>
        </g>
      </svg>
    </div>
  );
};

/**
 * Compact Live Animated Mini-Cartography embedded on every City Slide (Stops 1-8).
 * Powered by d3-geo Mercator + Natural Earth 50m coastlines.
 */
export const MiniRouteTrace: React.FC<MiniMapProps> = ({ path, cities, cityIndex, theme }) => {
  const W = 176;
  const H = 122;
  const isIndo = path === 'indo_china';

  const { chinaD, indoD, pts, completedLegs, activeLeg, activeIsFlight } = useMemo(() => {
    const bounds: GeoPermissibleObjects = isIndo
      ? {
          type: 'MultiPoint',
          coordinates: [
            [93, -11.5],
            [128, 43.5],
          ],
        }
      : {
          type: 'MultiPoint',
          coordinates: [
            [92, 18.0],
            [126, 44.0],
          ],
        };

    const proj = geoMercator().fitExtent(
      [
        [10, 8],
        [W - 10, H - 8],
      ],
      bounds,
    );
    const pathGen = geoPath(proj);

    const mapped = cities.map((c) => {
      const p = proj([c.lon, c.lat]) ?? [0, 0];
      return { ...c, x: p[0], y: p[1] };
    });

    const past: { d: string; isFlight: boolean }[] = [];
    for (let i = 0; i < cityIndex - 1; i++) {
      const mode = mapped[i + 1].legMode ?? 'rail';
      const bend = mode === 'flight' ? 0.22 : i === 2 && !isIndo ? -0.14 : 0.11;
      past.push({
        d: curvedLegPath(mapped[i].x, mapped[i].y, mapped[i + 1].x, mapped[i + 1].y, bend),
        isFlight: mode === 'flight',
      });
    }

    const currMode = cityIndex > 0 ? mapped[cityIndex]?.legMode ?? 'rail' : 'rail';
    const curr =
      cityIndex > 0
        ? curvedLegPath(
            mapped[cityIndex - 1].x,
            mapped[cityIndex - 1].y,
            mapped[cityIndex].x,
            mapped[cityIndex].y,
            currMode === 'flight' ? 0.22 : cityIndex - 1 === 2 && !isIndo ? -0.14 : 0.11,
          )
        : null;

    return {
      chinaD: pathGen(MINI_CHINA_GEO) ?? '',
      indoD: isIndo ? pathGen(MINI_INDO_GEO) ?? '' : '',
      pts: mapped,
      completedLegs: past,
      activeLeg: curr,
      activeIsFlight: currMode === 'flight',
    };
  }, [isIndo, cities, cityIndex]);

  const isDark = theme === 'dark';

  return (
    <div className="mini-route-wrap" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} className="mini-route-svg">
        {isIndo && indoD && (
          <path
            d={indoD}
            fill="rgba(94, 212, 198, 0.14)"
            stroke="rgba(94, 212, 198, 0.42)"
            strokeWidth="0.7"
          />
        )}
        <path
          d={chinaD}
          fill={isDark ? 'rgba(245, 246, 243, 0.08)' : 'rgba(17, 22, 26, 0.065)'}
          stroke={isDark ? 'rgba(245, 246, 243, 0.24)' : 'rgba(17, 22, 26, 0.18)'}
          strokeWidth="0.85"
        />

        <polyline
          fill="none"
          stroke={isDark ? 'rgba(245, 246, 243, 0.16)' : 'rgba(17, 22, 26, 0.14)'}
          strokeWidth="1"
          strokeDasharray="2 3"
          points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
        />

        {completedLegs.map((leg, i) => (
          <path
            key={i}
            d={leg.d}
            fill="none"
            stroke={leg.isFlight ? '#E5B354' : isDark ? '#5ED4C6' : '#176B62'}
            strokeWidth="1.8"
            strokeDasharray={leg.isFlight ? '3 3' : undefined}
            strokeLinecap="round"
            opacity="0.85"
          />
        ))}

        {activeLeg && (
          <path
            key={`active-${path}-${cityIndex}`}
            d={activeLeg}
            fill="none"
            stroke={activeIsFlight ? '#F0C05A' : isDark ? '#E85A47' : '#C43125'}
            strokeWidth="2.5"
            strokeDasharray={activeIsFlight ? '4 3' : undefined}
            strokeLinecap="round"
            pathLength={100}
            className="mini-route-draw"
          />
        )}

        {pts.map((p, idx) => {
          const isCurr = idx === cityIndex;
          const isVisited = idx < cityIndex;
          return (
            <g key={p.key}>
              {isCurr && (
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="8"
                  fill={isDark ? 'rgba(232, 90, 71, 0.28)' : 'rgba(196, 49, 37, 0.2)'}
                  className="atlas-pulse"
                />
              )}
              <circle
                cx={p.x}
                cy={p.y}
                r={isCurr ? 3.8 : isVisited ? 2.4 : 1.9}
                fill={
                  isCurr
                    ? isDark
                      ? '#E85A47'
                      : '#C43125'
                    : isVisited
                      ? isDark
                        ? '#5ED4C6'
                        : '#176B62'
                      : isDark
                        ? 'rgba(245,246,243,0.3)'
                        : 'rgba(17,22,26,0.28)'
                }
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
