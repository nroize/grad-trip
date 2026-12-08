import React, { useMemo } from 'react';
import { geoGraticule, geoNaturalEarth1, geoPath } from 'd3-geo';
import type { GeoPermissibleObjects } from 'd3-geo';
import { WORLD_LAND_GEO } from '../data/mapGeometries';
import { TripPath } from '../data/slidesData';

const YYZ: [number, number] = [-79.63, 43.68];
const PEK: [number, number] = [116.41, 39.9];
const HKG: [number, number] = [114.17, 22.32];
const DPS: [number, number] = [115.17, -8.75];

const CHINA_HIGHLIGHT_IDS = new Set(['156', '344', '446', '158']);
const INDO_HIGHLIGHT_IDS = new Set(['360']);
const CANADA_HIGHLIGHT_IDS = new Set(['124']);

/**
 * Clean Pacific-centered Natural Earth great-circle aviation corridor map (d3-geo + Natural Earth 50m).
 * Renders true spherical geodesic arcs over the Arctic/Pacific with zero horizon clipping artifacts.
 */
export const PolarFlightMap: React.FC<{ path: TripPath }> = ({ path }) => {
  const W = 540;
  const H = 268;
  const isIndo = path === 'indo_china';

  const {
    graticuleD,
    baseLandD,
    chinaD,
    indoD,
    canadaD,
    outboundD,
    bridgeD,
    returnD,
    pts,
  } = useMemo(() => {
    const bounds: GeoPermissibleObjects = isIndo
      ? {
          type: 'MultiPoint',
          coordinates: [
            [70, -18],
            [115, 77],
            [-64, 54],
            [-125, -16],
          ],
        }
      : {
          type: 'MultiPoint',
          coordinates: [
            [72, 12],
            [115, 78],
            [-64, 54],
            [-125, 16],
          ],
        };

    const projection = geoNaturalEarth1()
      .rotate([-165, 0])
      .fitExtent(
        [
          [14, 12],
          [W - 14, H - 12],
        ],
        bounds,
      );

    const pathGen = geoPath(projection);
    const grat = geoGraticule().step([30, 30])();

    const baseFeatures = WORLD_LAND_GEO.features.filter((f) => {
      const id = String(f.properties?.id ?? '');
      if (CHINA_HIGHLIGHT_IDS.has(id) || CANADA_HIGHLIGHT_IDS.has(id)) return false;
      if (isIndo && INDO_HIGHLIGHT_IDS.has(id)) return false;
      return true;
    });

    const chinaFeatures = WORLD_LAND_GEO.features.filter((f) =>
      CHINA_HIGHLIGHT_IDS.has(String(f.properties?.id ?? '')),
    );
    const indoFeatures = isIndo
      ? WORLD_LAND_GEO.features.filter((f) =>
          INDO_HIGHLIGHT_IDS.has(String(f.properties?.id ?? '')),
        )
      : [];
    const canadaFeatures = WORLD_LAND_GEO.features.filter((f) =>
      CANADA_HIGHLIGHT_IDS.has(String(f.properties?.id ?? '')),
    );

    const geodesic = (a: [number, number], b: [number, number]) =>
      pathGen({ type: 'LineString', coordinates: [a, b] }) ?? '';

    const projPt = (c: [number, number]) => {
      const p = projection(c);
      return { x: p ? p[0] : 0, y: p ? p[1] : 0 };
    };

    const pYyz = projPt(YYZ);
    const pPek = projPt(PEK);
    const pHkg = projPt(HKG);
    const pDps = projPt(DPS);

    // Gentle eastward curve for MU 890 (DPS -> PKX) so it separates cleanly from HKG -> DPS
    const bridgeCurve = isIndo
      ? `M ${pDps.x.toFixed(1)} ${pDps.y.toFixed(1)} Q ${((pDps.x + pPek.x) * 0.5 + 26).toFixed(1)} ${((pDps.y + pPek.y) * 0.5 + 4).toFixed(1)} ${pPek.x.toFixed(1)} ${pPek.y.toFixed(1)}`
      : '';

    return {
      graticuleD: pathGen(grat) ?? '',
      baseLandD: pathGen({ type: 'FeatureCollection', features: baseFeatures }) ?? '',
      chinaD: pathGen({ type: 'FeatureCollection', features: chinaFeatures }) ?? '',
      indoD: indoFeatures.length
        ? pathGen({ type: 'FeatureCollection', features: indoFeatures }) ?? ''
        : '',
      canadaD: pathGen({ type: 'FeatureCollection', features: canadaFeatures }) ?? '',
      outboundD: isIndo ? `${geodesic(YYZ, HKG)} ${geodesic(HKG, DPS)}` : geodesic(YYZ, PEK),
      bridgeD: bridgeCurve,
      returnD: geodesic(HKG, YYZ),
      pts: {
        yyz: pYyz,
        pek: pPek,
        hkg: pHkg,
        dps: pDps,
      },
    };
  }, [isIndo]);

  return (
    <div className="polar-flight-wrap">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="polar-flight-svg"
        role="img"
        aria-label={
          isIndo
            ? 'Transpacific open-jaw flight corridors connecting Toronto, Bali, Beijing, and Hong Kong'
            : 'Open-jaw transpolar flight paths between Toronto, Beijing, and Hong Kong'
        }
      >
        <defs>
          <clipPath id="polar-clip">
            <rect x="0" y="0" width={W} height={H} rx="10" />
          </clipPath>
          <linearGradient id="polar-ocean-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0A131D" />
            <stop offset="100%" stopColor="#0F1C2A" />
          </linearGradient>
        </defs>

        <g clipPath="url(#polar-clip)">
          <rect x="0" y="0" width={W} height={H} fill="url(#polar-ocean-grad)" />

          {/* Subtle spherical lat/lon graticule */}
          <path d={graticuleD} fill="none" stroke="rgba(245, 246, 243, 0.055)" strokeWidth="0.7" />

          {/* Base world landmasses (50m Natural Earth) */}
          <path d={baseLandD} fill="#14212E" stroke="rgba(245, 246, 243, 0.12)" strokeWidth="0.6" />

          {/* Highlighted Origin (Canada), Destination (China), & Week 1 (Indonesia) */}
          <path d={canadaD} fill="#1B2E40" stroke="rgba(245, 246, 243, 0.22)" strokeWidth="0.7" />
          <path d={chinaD} fill="#1E3448" stroke="rgba(245, 246, 243, 0.30)" strokeWidth="0.8" />
          {isIndo && indoD && (
            <path d={indoD} fill="#183A3B" stroke="rgba(94, 212, 198, 0.52)" strokeWidth="0.85" />
          )}

          {/* Subtle ocean label */}
          <text
            x={W * 0.52}
            y={isIndo ? H * 0.72 : H * 0.78}
            textAnchor="middle"
            className="map-sea-label"
          >
            Pacific Ocean
          </text>

          {/* Outbound great-circle corridor */}
          <path
            d={outboundD}
            fill="none"
            stroke="#5ED4C6"
            strokeWidth="2.1"
            strokeDasharray="5 4"
            strokeLinecap="round"
            pathLength={100}
            className="flight-arc-draw"
          />

          {/* Overnight MU 890 Bali -> Beijing nonstop bridge */}
          {isIndo && bridgeD && (
            <path
              d={bridgeD}
              fill="none"
              stroke="#E5B354"
              strokeWidth="2.3"
              strokeDasharray="4 3"
              strokeLinecap="round"
              pathLength={100}
              className="flight-arc-draw delay"
            />
          )}

          {/* Nonstop return corridor HKG -> YYZ */}
          <path
            d={returnD}
            fill="none"
            stroke="#E85A47"
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength={100}
            className="flight-arc-draw delay"
          />

          {/* Airport markers + haloed crisp labels */}
          <g>
            <circle cx={pts.yyz.x} cy={pts.yyz.y} r="4.8" fill="#F5F6F3" stroke="#0A131D" strokeWidth="1.8" />
            <text
              x={pts.yyz.x - 9}
              y={pts.yyz.y + 4}
              textAnchor="end"
              className="polar-city-label map-halo"
            >
              Toronto (YYZ)
            </text>

            <circle
              cx={pts.pek.x}
              cy={pts.pek.y}
              r="4.8"
              fill={isIndo ? '#E5B354' : '#5ED4C6'}
              stroke="#0A131D"
              strokeWidth="1.8"
            />
            <text
              x={pts.pek.x - 9}
              y={pts.pek.y + 2}
              textAnchor="end"
              className="polar-city-label map-halo"
            >
              {isIndo ? 'Beijing (PKX)' : 'Beijing (PEK)'}
            </text>

            <circle cx={pts.hkg.x} cy={pts.hkg.y} r="5.2" fill="#E85A47" stroke="#0A131D" strokeWidth="1.8" />
            <text
              x={pts.hkg.x - 9}
              y={pts.hkg.y + 4}
              textAnchor="end"
              className="polar-city-label accent map-halo"
            >
              Hong Kong (HKG)
            </text>

            {isIndo && (
              <>
                <circle cx={pts.dps.x} cy={pts.dps.y} r="5.2" fill="#5ED4C6" stroke="#0A131D" strokeWidth="1.8" />
                <text
                  x={pts.dps.x + 9}
                  y={pts.dps.y + 4}
                  textAnchor="start"
                  className="polar-city-label map-halo"
                >
                  Bali (DPS)
                </text>
              </>
            )}
          </g>
        </g>
      </svg>

      <div className="polar-legend">
        <span>
          <i className="leg-swatch out" />
          {isIndo ? 'Outbound Fri May 7: YYZ -> HKG -> Bali (DPS)' : 'Outbound Fri May 7: YYZ to PEK (1 stop)'}
        </span>
        {isIndo && (
          <span>
            <i className="leg-swatch bridge" />
            Sun May 16: MU 890 Overnight Nonstop DPS -&gt; PKX (7h 50m)
          </span>
        )}
        <span>
          <i className="leg-swatch ret" />
          Return Fri May 28: HKG to YYZ (15h nonstop on Cathay)
        </span>
      </div>
    </div>
  );
};
