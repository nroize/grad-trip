import React, { useEffect, useState } from 'react';
import {
  Train,
  Utensils,
  BedDouble,
  Ticket,
  ArrowUpRight,
  ArrowRight,
  Plane,
  Mountain,
  Ship,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Droplets,
  Umbrella,
} from 'lucide-react';
import {
  CityProfile,
  CrewMode,
  RouteCityCoord,
  Tier,
  TripPath,
  assetUrl,
  formatCAD,
  resolveCrewImage,
  scaleRoomNight,
  thumbUrl,
} from '../data/slidesData';
import { MiniRouteTrace } from './CartographyMap';

interface Props {
  path: TripPath;
  routeCities: RouteCityCoord[];
  city: CityProfile;
  mode: 'do' | 'stay';
  prevMode?: 'do' | 'stay' | null;
  morphDirection?: 1 | -1;
  morphGen?: number;
  activeActivityIdx: number;
  onSelectActivity: (idx: number) => void;
  onExpandPhoto?: (cityKey: string, activityIdx: number) => void;
  tier: Tier;
  crew: CrewMode;
  onOpenKosher: () => void;
}

function renderLegIcon(legMode?: 'rail' | 'flight' | 'trek' | 'boat', size = 17) {
  if (legMode === 'flight') return <Plane size={size} className="accent-icon" />;
  if (legMode === 'trek') return <Mountain size={size} className="accent-icon" />;
  if (legMode === 'boat') return <Ship size={size} className="accent-icon" />;
  return <Train size={size} className="accent-icon" />;
}

function legModePhrase(legMode?: 'rail' | 'flight' | 'trek' | 'boat'): string {
  if (legMode === 'flight') return 'by flight';
  if (legMode === 'trek') return 'on foot';
  if (legMode === 'boat') return 'by fast boat';
  return 'by bullet train';
}

function rainRiskTier(pct: number): 'low' | 'mid' | 'high' {
  if (pct <= 25) return 'low';
  if (pct <= 42) return 'mid';
  return 'high';
}

const CityDoBody: React.FC<{
  city: CityProfile;
  tier: Tier;
  crew: CrewMode;
  activeActivityIdx: number;
  onSelectActivity: (idx: number) => void;
  rainSwapped: Record<string, boolean>;
  onToggleRain: (idx: number) => void;
}> = ({ city, tier, crew, activeActivityIdx, onSelectActivity, rainSwapped, onToggleRain }) => {
  const railCost = city.arrivalRail
    ? tier === 'goBig'
      ? city.arrivalRail.costBig
      : city.arrivalRail.costComf
    : 0;
  const ticketCost = tier === 'goBig' ? city.ticketSummary.goBig : city.ticketSummary.comfortable;

  return (
    <div className="city-pane-inner">
      {city.arrivalRail && (
        <div className="rail-ribbon stagger-2">
          <div className="rail-ribbon-left">
            {renderLegIcon(city.arrivalRail.mode, 17)}
            <span className="rail-stations">{city.arrivalRail.stations}</span>
          </div>
          <div className="rail-ribbon-right tabular">
            <strong>{city.arrivalRail.duration}</strong>
            {railCost > 0 && (
              <>
                <span className="sep">·</span>
                <strong>{formatCAD(railCost)}</strong>
              </>
            )}
            {city.arrivalRail.note && (
              <>
                <span className="sep">·</span>
                <span className="rail-note">{city.arrivalRail.note}</span>
              </>
            )}
          </div>
        </div>
      )}

      <div className="airy-days-list stagger-3" role="listbox" aria-label={`${city.name} activities`}>
        {city.highlights.map((h, idx) => {
          const isSelected = idx === activeActivityIdx;
          const hasRainSwap = h.rainRisk !== undefined && Boolean(h.rainBackup);
          const isRainActive = hasRainSwap && Boolean(rainSwapped[`${city.key}-${idx}`]);
          const shownTitle = isRainActive && h.rainBackup ? h.rainBackup.title : h.title;
          const shownCue = isRainActive && h.rainBackup ? h.rainBackup.cue : h.cue;
          const shownThumb =
            isRainActive && h.rainBackup
              ? thumbUrl(h.rainBackup.image)
              : thumbUrl(h.image, crew);
          const rainIntensity =
            h.rainType ?? (h.rainRisk !== undefined && h.rainRisk >= 45 ? 'heavy' : 'light');
          const riskClass = h.rainRisk !== undefined ? `risk-${rainRiskTier(h.rainRisk)}` : '';

          return (
            <div
              key={h.day + h.title}
              role="option"
              tabIndex={0}
              aria-selected={isSelected}
              className={`airy-day-row interactive ${isSelected ? 'selected' : ''} ${isRainActive ? 'rain-active' : ''}`}
              onClick={() => onSelectActivity(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectActivity(idx);
                }
              }}
            >
              <span className="activity-thumb-wrap">
                <img src={shownThumb} alt={shownTitle} className="activity-thumb-img" decoding="async" />
              </span>
              <span className="airy-day-content">
                <span className="airy-day-top">
                  <span className="airy-day-label tabular">{h.day}</span>
                  {hasRainSwap && h.rainRisk !== undefined && (
                    <button
                      type="button"
                      className={`rain-pill-btn tabular ${riskClass} ${isRainActive ? 'active' : ''}`}
                      aria-pressed={isRainActive}
                      onMouseEnter={() => {
                        if (h.rainBackup) {
                          const preload = new Image();
                          preload.src = assetUrl(h.rainBackup.image);
                        }
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectActivity(idx);
                        onToggleRain(idx);
                      }}
                      title={
                        isRainActive
                          ? `Showing rain Plan B (${h.rainRisk}% risk of ${rainIntensity} rain). Click to switch back.`
                          : `${h.rainRisk}% risk of ${rainIntensity} rain in May. Click for indoor Plan B.`
                      }
                    >
                      {isRainActive ? (
                        <>
                          <Umbrella size={11} />
                          <span>Plan B · Back</span>
                        </>
                      ) : (
                        <>
                          <Droplets size={11} />
                          <span>
                            {h.rainRisk}% {rainIntensity} rain
                          </span>
                          <span className="rain-pill-hint">· Plan B</span>
                        </>
                      )}
                    </button>
                  )}
                </span>
                <strong className="airy-day-title">{shownTitle}</strong>
                <span className="airy-day-cue">{shownCue}</span>
              </span>
            </div>
          );
        })}
      </div>

      <div className="airy-ticket-bar stagger-4 tabular">
        <Ticket size={16} className="muted-icon" />
        <span>
          <strong>
            {city.ticketSummary.customLabel
              ? `${formatCAD(ticketCost)} ${city.ticketSummary.customLabel}`
              : ticketCost === 0
                ? 'Free entry'
                : `${formatCAD(ticketCost)} entries & lifts`}
          </strong>
          {' · '}
          {city.ticketSummary.note}
        </span>
      </div>
    </div>
  );
};

const CityStayBody: React.FC<{
  city: CityProfile;
  tier: Tier;
  crew: CrewMode;
  onOpenKosher: () => void;
}> = ({ city, tier, crew, onOpenKosher }) => {
  const activeStay = tier === 'goBig' ? city.stay.goBig : city.stay.comfortable;
  const altStay = tier === 'goBig' ? city.stay.comfortable : city.stay.goBig;
  const activeRate = scaleRoomNight(activeStay.rate4p, crew);
  const altRate = scaleRoomNight(altStay.rate4p, crew);
  const nextCost = city.nextLeg
    ? tier === 'goBig'
      ? city.nextLeg.costBig
      : city.nextLeg.costComf
    : 0;

  return (
    <div className="city-pane-inner stay-pane">
      {/* Stay Spotlight */}
      <section className="stay-spotlight stagger-2">
        <div className="section-label-row">
          <BedDouble size={18} className="accent-icon" />
          <h2>Stay · {city.stay.area}</h2>
        </div>

        <div className="stay-hero-line">
          <strong className="stay-hero-name">{activeStay.name}</strong>
          <span className="stay-hero-rate tabular">
            {activeStay.rateSuffix === 'included' || activeStay.rate4p === 0
              ? 'Included in trek'
              : `${formatCAD(activeRate)} / night`}
          </span>
        </div>
        <p className="stay-hero-cue">{activeStay.cue}</p>
        <p className="stay-alt-line tabular">
          {tier === 'goBig' ? 'Comfortable' : 'Smart Go Big'} tier: {altStay.name}
          {altStay.rateSuffix === 'included' || altStay.rate4p === 0
            ? ' (included)'
            : ` (${formatCAD(altRate)}/pp/n)`}
        </p>
      </section>

      {/* Dining & Nightlife Spotlight */}
      <section className="dining-spotlight stagger-3">
        <div className="section-label-row">
          <Utensils size={18} className="accent-icon" />
          <h2>Food & evenings</h2>
        </div>

        <ul className="airy-bullet-list">
          {city.dining.spots.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        {city.dining.chabad && (
          <p className="airy-chabad">
            <strong>Strictly kosher:</strong> {city.dining.chabad}
          </p>
        )}

        <p className="airy-nightlife">
          <strong>After dark:</strong> {city.dining.nightlife}
        </p>

        {city.dining.showKosherCard && (
          <button type="button" className="inline-text-action large-action" onClick={onOpenKosher}>
            {city.dining.kosherCardLabel ?? 'Open Mandarin dietary card (K)'} <ArrowUpRight size={16} />
          </button>
        )}
      </section>

      {/* Next Leg / Departure Footer */}
      {city.nextLeg ? (
        <div className="next-leg-strip stagger-4 tabular">
          <span className="next-leg-left">
            {city.nextLeg.mode && city.nextLeg.mode !== 'rail' ? (
              renderLegIcon(city.nextLeg.mode, 16)
            ) : (
              <ArrowRight size={16} className="accent-icon" />
            )}
            <span>
              Next stop: <strong>{city.nextLeg.to}</strong> {legModePhrase(city.nextLeg.mode)}
            </span>
          </span>
          <span className="next-leg-right">
            <strong>{city.nextLeg.duration}</strong>
            {nextCost > 0 ? (
              <>
                {' · '}
                <strong>{formatCAD(nextCost)}</strong>
              </>
            ) : null}
            {city.nextLeg.note ? ` · ${city.nextLeg.note}` : ''}
          </span>
        </div>
      ) : city.departureCallout ? (
        <div className="next-leg-strip stagger-4">
          <span className="next-leg-left">
            <Plane size={16} className="accent-icon" />
            <span>{city.departureCallout}</span>
          </span>
        </div>
      ) : null}
    </div>
  );
};

export const CitySlide: React.FC<Props> = ({
  path,
  routeCities,
  city,
  mode,
  prevMode = null,
  morphDirection = 1,
  morphGen = 0,
  activeActivityIdx,
  onSelectActivity,
  onExpandPhoto,
  tier,
  crew,
  onOpenKosher,
}) => {
  const safeIdx = Math.max(0, Math.min(city.highlights.length - 1, activeActivityIdx));
  const activeHighlight = city.highlights[safeIdx];

  const [rainSwapped, setRainSwapped] = useState<Record<string, boolean>>({});
  const toggleRain = (idx: number) => {
    const key = `${city.key}-${idx}`;
    setRainSwapped((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeIsRain =
    mode === 'do' &&
    Boolean(activeHighlight.rainBackup) &&
    Boolean(rainSwapped[`${city.key}-${safeIdx}`]);

  const activeRainIntensity =
    activeHighlight.rainType ??
    (activeHighlight.rainRisk !== undefined && activeHighlight.rainRisk >= 45 ? 'heavy' : 'light');

  const targetSrc =
    activeIsRain && activeHighlight.rainBackup
      ? assetUrl(activeHighlight.rainBackup.image)
      : mode === 'do'
        ? resolveCrewImage(activeHighlight.image, crew)
        : assetUrl(city.image);
  const targetCaption =
    activeIsRain && activeHighlight.rainBackup
      ? `Rain Plan B (${activeHighlight.rainRisk}% risk of ${activeRainIntensity} rain): ${activeHighlight.rainBackup.title}`
      : mode === 'do'
        ? activeHighlight.imageCaption
        : city.imageCaption;

  const [displayedSrc, setDisplayedSrc] = useState(targetSrc);
  const [previousSrc, setPreviousSrc] = useState<string | null>(null);

  useEffect(() => {
    if (targetSrc === displayedSrc) return;
    setPreviousSrc(displayedSrc);
    setDisplayedSrc(targetSrc);
    const t = window.setTimeout(() => setPreviousSrc(null), 460);
    return () => window.clearTimeout(t);
  }, [targetSrc, displayedSrc]);

  const stepActivity = (delta: number) => {
    const count = city.highlights.length;
    onSelectActivity((safeIdx + delta + count) % count);
  };

  return (
    <article className={`slide-canvas city-layout theme-${city.theme}`}>
      <figure className="city-photo-column stagger-photo">
        <div className="city-photo-frame">
          {previousSrc && (
            <img
              src={previousSrc}
              alt=""
              aria-hidden="true"
              className="city-photo-img photo-underlay"
            />
          )}
          <img
            key={displayedSrc}
            src={displayedSrc}
            alt={`${city.name}: ${targetCaption}`}
            className={`city-photo-img photo-active ${previousSrc ? 'crossfade-in' : ''} ${mode === 'stay' ? 'is-stay-zoom' : ''} ${mode === 'do' ? 'is-clickable' : ''}`}
            onClick={mode === 'do' ? () => onExpandPhoto?.(city.key, safeIdx) : undefined}
            fetchPriority="high"
            decoding="async"
          />
          <div className="city-photo-scrim" aria-hidden="true" />

          {activeIsRain && activeHighlight.rainBackup && (
            <button
              type="button"
              className="photo-rain-badge"
              onClick={() => toggleRain(safeIdx)}
              title="Click to switch back to main plan"
            >
              <Umbrella size={13} />
              <span>Rain Plan B · back to main plan</span>
            </button>
          )}

          {mode === 'do' && onExpandPhoto && (
            <button
              type="button"
              className="photo-expand-btn"
              onClick={() => onExpandPhoto(city.key, safeIdx)}
              aria-label={`Expand photo: ${activeHighlight.title}`}
              title="Expand full-screen photo (P)"
            >
              <Maximize2 size={15} />
            </button>
          )}

          <div className="city-photo-footer">
            <figcaption className="city-photo-caption">{targetCaption}</figcaption>
            {mode === 'do' && (
              <div className="photo-pager" title="Press Right Arrow or Up/Down to browse activities">
                <button
                  type="button"
                  className="photo-pager-btn"
                  onClick={() => stepActivity(-1)}
                  aria-label="Previous activity photo"
                >
                  <ChevronLeft size={15} />
                </button>
                <span className="photo-pager-count tabular">
                  {safeIdx + 1} / {city.highlights.length} · ←→
                </span>
                <button
                  type="button"
                  className="photo-pager-btn"
                  onClick={() => stepActivity(1)}
                  aria-label="Next activity photo"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
      </figure>

      <div className="city-editorial-column">
        <header className="city-header stagger-1">
          <div className="city-heading-block">
            <h1 className="slide-h1 city-h1">
              {city.name}
              <span className="city-zh-inline" lang={city.country === 'indonesia' ? 'id' : 'zh-Hans'}>
                {city.zh}
              </span>
            </h1>
            <p className="city-subline">
              Stop {city.cityIndex + 1} of {routeCities.length} · {city.dates} · {city.nights}{' '}
              {city.nights === 1 ? 'night' : 'nights'} ·{' '}
              {mode === 'do' ? 'What we do' : 'Stay & food'}
            </p>
            <p className="city-lead">{city.tagline}</p>
          </div>
          <MiniRouteTrace path={path} cities={routeCities} cityIndex={city.cityIndex} theme={city.theme} />
        </header>

        <div className="city-morph-stage">
          {prevMode && (
            <div
              key={`city-exit-${prevMode}-${morphGen}`}
              className={`city-morph-pane exiting ${morphDirection === 1 ? 'dir-forward' : 'dir-backward'}`}
              aria-hidden="true"
            >
              {prevMode === 'do' ? (
                <CityDoBody
                  city={city}
                  tier={tier}
                  crew={crew}
                  activeActivityIdx={safeIdx}
                  onSelectActivity={onSelectActivity}
                  rainSwapped={rainSwapped}
                  onToggleRain={toggleRain}
                />
              ) : (
                <CityStayBody city={city} tier={tier} crew={crew} onOpenKosher={onOpenKosher} />
              )}
            </div>
          )}

          <div
            key={`city-enter-${mode}-${morphGen}`}
            className={`city-morph-pane ${prevMode ? 'entering' : 'settled'} ${morphDirection === 1 ? 'dir-forward' : 'dir-backward'}`}
          >
            {mode === 'do' ? (
              <CityDoBody
                city={city}
                tier={tier}
                crew={crew}
                activeActivityIdx={safeIdx}
                onSelectActivity={onSelectActivity}
                rainSwapped={rainSwapped}
                onToggleRain={toggleRain}
              />
            ) : (
              <CityStayBody city={city} tier={tier} crew={crew} onOpenKosher={onOpenKosher} />
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
