import React, { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { CrewMode, Tier, TripPath, assetUrl, formatCAD, resolveCrewImage } from '../data/slidesData';
import { CalDay } from '../data/indoChinaData';
import { PathDeckData } from '../data/pathDecks';
import { FullRouteMap } from './CartographyMap';
import { PolarFlightMap } from './PolarFlightMap';

/* ==================== SLIDE 1: FULL-BLEED COVER WITH TWO-PATH CHOOSER ==================== */
export const CoverSlide: React.FC<{
  deck: PathDeckData;
  path: TripPath;
  onSelectPath: (p: TripPath) => void;
  onBegin: () => void;
}> = ({ deck, path, onSelectPath, onBegin }) => (
  <article className="slide-canvas cover-slide theme-dark">
    <div className="cover-bg-wrap">
      <img
        key={deck.coverImage}
        src={assetUrl(deck.coverImage)}
        alt={deck.coverAlt}
        className="cover-bg-img cover-fade-in"
        fetchPriority="high"
        decoding="async"
      />
      <div className="cover-scrim" aria-hidden="true" />
    </div>

    <div className="cover-content">
      <div className="cover-path-picker stagger-1" role="tablist" aria-label="Choose trip route">
        <button
          type="button"
          role="tab"
          aria-selected={path === 'indo_china'}
          className={`cover-path-tab ${path === 'indo_china' ? 'active' : ''}`}
          onClick={() => onSelectPath('indo_china')}
        >
          <strong>Indonesia + China</strong>
          <span className="tabular">7n Java &amp; Bali + 12n China · CA$5,950-$6,950</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={path === 'china'}
          className={`cover-path-tab ${path === 'china' ? 'active' : ''}`}
          onClick={() => onSelectPath('china')}
        >
          <strong>China Only</strong>
          <span className="tabular">20n · 8 stops · Beijing to HK · CA$5,620-$6,500</span>
        </button>
      </div>

      <h1 className="cover-h1 stagger-2">{deck.coverH1}</h1>
      <p className="cover-lead stagger-3">{deck.coverLead}</p>
      <p className="cover-meta stagger-3">{deck.coverMeta}</p>
      <div className="cover-cta-row stagger-4">
        <button type="button" className="primary-btn" onClick={onBegin}>
          See the route <ArrowRight size={17} />
        </button>
      </div>
    </div>
  </article>
);

/* ==================== SLIDE 2: WHY THIS ROUTE? (8-TILE COLLAGE + 4 PILLARS) ==================== */
export const PitchSlide: React.FC<{
  deck: PathDeckData;
  crew: CrewMode;
  onOpenPhoto?: (cityKey: string, activityIdx: number) => void;
}> = ({ deck, crew, onOpenPhoto }) => {
  const collageCities = deck.routeCities.map((c) => deck.cityProfiles[c.key]);

  return (
    <article className="slide-canvas pitch-collage-slide theme-dark">
      <div className="pitch-collage-bg">
        {collageCities.map((city, idx) => {
          const hero = city.highlights[city.heroActivityIndex] ?? city.highlights[0];
          return (
            <button
              key={city.key}
              type="button"
              className="collage-tile"
              style={{ animationDelay: `${idx * 45}ms` }}
              onClick={() => onOpenPhoto?.(city.key, city.heroActivityIndex)}
              aria-label={`View full photo: ${city.collageLabel}`}
            >
              <img
                src={resolveCrewImage(hero.image, crew)}
                alt={hero.imageCaption}
                className="collage-tile-img"
                style={{ objectPosition: city.collagePosition }}
                decoding="async"
              />
              <span className="collage-tile-name">{city.collageLabel}</span>
            </button>
          );
        })}
        <div className="pitch-collage-scrim" aria-hidden="true" />
      </div>

      <div className="pitch-collage-card">
        <header className="slide-header compact-head stagger-1">
          <h1 className="slide-h1">{deck.pitchH1}</h1>
          <p className="slide-subtitle">{deck.pitchSubtitle}</p>
        </header>

        <div className="quad-grid pitch-quad stagger-2">
          {deck.pillars.map((p) => (
            <div key={p.title} className="quad-item">
              <h2>{p.title}</h2>
              <p>{p.cue}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
};

/* ==================== SLIDE 3: WHY MAY 7-28, 2027? (VISUAL CALENDAR NEEDLE) ==================== */
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const TimingSlide: React.FC<{ deck: PathDeckData }> = ({ deck }) => {
  const [activeDay, setActiveDay] = useState<CalDay>(deck.calendarDays[11]);

  useEffect(() => {
    setActiveDay(deck.calendarDays[11]);
  }, [deck.path, deck.calendarDays]);

  const isIndo = deck.path === 'indo_china';

  return (
    <article className="slide-canvas editorial-pad centered-flow theme-dark">
      <header className="slide-header compact-head stagger-1">
        <h1 className="slide-h1">{deck.timingH1}</h1>
        <p className="slide-subtitle">{deck.timingSubtitle}</p>
      </header>

      <div className="timing-visual-grid">
        <section className="calendar-stage stagger-2" aria-label="May and June 2027 trip calendar">
          <div className="calendar-legend-row">
            <span>
              <i className="cal-swatch holiday" /> Holidays skipped
            </span>
            {isIndo ? (
              <>
                <span>
                  <i className="cal-swatch indo" /> Week 1 Indo (7n)
                </span>
                <span>
                  <i className="cal-swatch trip" /> Weeks 2-3 China (12n)
                </span>
              </>
            ) : (
              <span>
                <i className="cal-swatch trip" /> 20 nights in China
              </span>
            )}
            <span>
              <i className="cal-swatch flight" /> Flights
            </span>
            <span>
              <i className="cal-swatch recovery" /> Sat-Sun rest
            </span>
          </div>

          <div className="cal-weekdays">
            {WEEKDAYS.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>

          <div className="cal-grid">
            {deck.calendarDays.map((cell) => {
              const isSelected = activeDay.key === cell.key;
              return (
                <button
                  key={cell.key}
                  type="button"
                  className={`cal-cell kind-${cell.kind} ${isSelected ? 'selected' : ''}`}
                  onMouseEnter={() => setActiveDay(cell)}
                  onFocus={() => setActiveDay(cell)}
                  onClick={() => setActiveDay(cell)}
                >
                  <span className="cal-num tabular">
                    {cell.monthTag ? `${cell.monthTag} ${cell.label}` : cell.label}
                  </span>
                  {cell.badge && <span className="cal-badge">{cell.badge}</span>}
                </button>
              );
            })}
          </div>

          <div className="cal-hover-readout tabular">{activeDay.tooltip}</div>
        </section>

        <aside className="timing-reasons-col stagger-3">
          {deck.timingReasons.map((r) => (
            <div key={r.title} className="timing-reason">
              <span className={`reason-figure ${r.figureTone === 'plain' ? '' : r.figureTone} tabular`}>
                {r.figure}
              </span>
              <h2>{r.title}</h2>
              <p>{r.cue}</p>
            </div>
          ))}

          <div className="timing-crew-box tabular">
            <div>
              <span>Crew</span>
              <strong>4-5 Waterloo grads</strong>
            </div>
            <div>
              <span>Comfortable</span>
              <strong>{deck.timingSummary.comf}</strong>
            </div>
            <div>
              <span>Smart Go Big</span>
              <strong>{deck.timingSummary.big}</strong>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
};

/* ==================== SLIDE 4: INTERACTIVE ROUTE ATLAS ==================== */
export const RouteSlide: React.FC<{
  deck: PathDeckData;
  onJumpToSlide: (slideId: string) => void;
}> = ({ deck, onJumpToSlide }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    setSelectedIdx(0);
  }, [deck.path]);

  const safeIdx = Math.min(selectedIdx, deck.routeCities.length - 1);
  const selected = deck.routeCities[safeIdx];

  const legLabel = (city: typeof selected) => {
    if (!city.legDuration) return deck.path === 'indo_china' ? 'YYZ -> DPS' : 'YYZ arrival';
    if (city.legMode === 'flight') return city.legDuration;
    if (city.legMode === 'trek' || city.legMode === 'boat') return city.legDuration;
    return `HSR ${city.legDuration}`;
  };

  return (
    <article className="slide-canvas editorial-pad theme-dark">
      <header className="slide-header compact-head stagger-1">
        <h1 className="slide-h1">{deck.routeH1}</h1>
        <p className="slide-subtitle">{deck.routeSubtitle}</p>
      </header>

      <div className="route-layout airy-route">
        <div className="route-map-col stagger-2">
          <FullRouteMap
            path={deck.path}
            cities={deck.routeCities}
            selectedCityIndex={safeIdx}
            onSelectCity={setSelectedIdx}
            onJumpToCity={onJumpToSlide}
          />
          <div className="selected-stop-bar">
            <div>
              <strong>
                Stop {selected.stopNumber}: {selected.name} ({selected.nights}n · {selected.dates})
              </strong>
              <span>{selected.headline}</span>
            </div>
            <button
              type="button"
              className="inline-text-action"
              onClick={() => onJumpToSlide(selected.slideId)}
            >
              Jump to stop <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="route-side-col stagger-3">
          <div className="stop-index-list">
            {deck.routeCities.map((city, idx) => (
              <button
                key={city.key}
                type="button"
                className={`stop-index-row ${idx === safeIdx ? 'active' : ''} ${city.country === 'indonesia' ? 'is-indo-stop' : ''}`}
                onClick={() => setSelectedIdx(idx)}
                onDoubleClick={() => onJumpToSlide(city.slideId)}
              >
                <span className="stop-num tabular">{city.stopNumber}</span>
                <span className="stop-name-col">
                  <strong>{city.name}</strong>
                  <span>{city.dates}</span>
                </span>
                <span className="stop-leg-col tabular">{legLabel(city)}</span>
                <span className="stop-nights tabular">{city.nights}n</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

/* ==================== SLIDE 5: FLIGHTS FROM TORONTO ==================== */
export const FlightsSlide: React.FC<{
  deck: PathDeckData;
  tier: Tier;
  onOpenFlights: () => void;
}> = ({ deck, tier, onOpenFlights }) => {
  const isGoBig = tier === 'goBig';

  return (
    <article className="slide-canvas editorial-pad centered-flow theme-dark">
      <header className="slide-header compact-head stagger-1">
        <h1 className="slide-h1">{deck.flightsH1}</h1>
        <p className="slide-subtitle">{deck.flightsSubtitle}</p>
      </header>

      <div className="flights-airy-grid">
        <div className="flights-left stagger-2">
          <PolarFlightMap path={deck.path} />
          <div className="flights-proof-row">
            <button type="button" className="primary-btn" onClick={onOpenFlights}>
              See flight breakdown (F) <ExternalLink size={16} />
            </button>
          </div>
        </div>

        <div className="flights-right stagger-3">
          {deck.flightCards.map((fc) => {
            const isHighlighted = fc.highlightWhenGoBig ? isGoBig : !isGoBig;
            return (
              <div key={fc.airline} className={`flight-hero-card ${isHighlighted ? 'highlighted' : ''}`}>
                <div className="flight-card-top">
                  <div>
                    <h2>{fc.airline}</h2>
                    <span className={`flight-role ${fc.highlightWhenGoBig ? 'accent' : ''}`}>
                      {fc.role}
                    </span>
                  </div>
                  <div className="flight-price tabular">{formatCAD(fc.price)}</div>
                </div>
                {fc.lines.map((ln) => (
                  <p key={ln.label} className="flight-leg-line">
                    <strong>{ln.label}</strong> {ln.text}
                  </p>
                ))}
              </div>
            );
          })}

          <p className="flights-footnote tabular">{deck.flightsFootnote(isGoBig)}</p>
        </div>
      </div>
    </article>
  );
};
