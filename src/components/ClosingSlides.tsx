import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import {
  CrewMode,
  Tier,
  computeRunningTotal,
  formatCAD,
} from '../data/slidesData';
import { PathDeckData } from '../data/pathDecks';

/* ==================== SLIDE 22: KOSHER & DINING PLAYBOOK ==================== */
export const KosherSlide: React.FC<{
  deck: PathDeckData;
  onOpenKosher: () => void;
}> = ({ deck, onOpenKosher }) => (
  <article className="slide-canvas editorial-pad centered-flow theme-dark">
    <header className="slide-header compact-head stagger-1">
      <h1 className="slide-h1">{deck.kosherH1}</h1>
      <p className="slide-subtitle">{deck.kosherSubtitle}</p>
    </header>

    <div className="two-col-airy">
      <section className="stagger-2">
        <h2 className="col-title">Five ingredients to watch</h2>
        <div className="airy-list">
          {deck.kosherPitfalls.map((p) => (
            <div key={p.term} className="airy-list-row">
              <div className="pitfall-inline-head">
                <strong>{p.term}</strong>
                <span className="zh-tag" lang="zh-Hans">
                  {p.zh}
                </span>
              </div>
              <span className="airy-list-sub">{p.fix}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="stagger-3">
        <div className="tint-panel spacious-panel">
          <h2>{deck.kosherChabadHeading}</h2>
          <div className="chabad-anchor-list">
            {deck.chabadAnchors.map((c) => (
              <div key={c.city} className="chabad-anchor-row">
                <div className="chabad-anchor-info">
                  <strong>{c.city}</strong>
                  <span>{c.spot}</span>
                </div>
                <span className="chabad-anchor-price tabular">{c.price}</span>
              </div>
            ))}
          </div>

          <p className="kosher-card-blurb">{deck.kosherBlurb}</p>

          <button type="button" className="primary-btn" onClick={onOpenKosher}>
            {deck.kosherCtaLabel} <ArrowUpRight size={16} />
          </button>
        </div>
      </section>
    </div>
  </article>
);

/* ==================== SLIDE 23: INTERACTIVE MASTER BUDGET ==================== */
export const BudgetSlide: React.FC<{
  deck: PathDeckData;
  tier: Tier;
  crew: CrewMode;
  onTierChange: (t: Tier) => void;
  onCrewChange: (c: CrewMode) => void;
  onOpenFlights: () => void;
}> = ({ deck, tier, crew, onTierChange, onCrewChange, onOpenFlights }) => {
  const [activeCuts, setActiveCuts] = useState<string[]>([]);

  useEffect(() => {
    setActiveCuts([]);
  }, [deck.path]);

  const toggleCut = (id: string) =>
    setActiveCuts((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const cutSavings = deck.cutLevers
    .filter((c) => activeCuts.includes(c.id))
    .reduce((sum, c) => sum + c.save, 0);

  const rows = deck.budgetRows.map((r) => {
    let val = tier === 'goBig' ? r.big : r.comf;
    if (r.isLodging) {
      if (crew === '5p_triple') val = Math.round(val * 0.921);
      else if (crew === '5p_3rooms') val = Math.round(val * 1.2);
    }
    if (r.isShared && crew !== '4p') {
      val = Math.round(val * 0.86);
    }
    return { ...r, val };
  });

  const grossTotal = rows.reduce((sum, r) => sum + r.val, 0);
  const netTotal = Math.max(3800, grossTotal - cutSavings);
  const flightSpend =
    deck.path === 'indo_china' ? rows[0].val + (rows[1]?.val ?? 0) : rows[0].val;
  const groundPerDay = Math.round((netTotal - flightSpend) / 20);
  const barScale = Math.min(100, (netTotal / 7000) * 100);

  return (
    <article className="slide-canvas editorial-pad centered-flow theme-dark">
      <header className="slide-header compact-head budget-slide-head stagger-1">
        <div>
          <h1 className="slide-h1">Comfortable vs. Smart Go Big</h1>
          <p className="slide-subtitle">{deck.budgetSubtitle}</p>
        </div>

        <div className="budget-toggles">
          <div className="seg-control" role="group" aria-label="Budget tier">
            <button
              type="button"
              className={`seg-opt ${tier === 'comfortable' ? 'active' : ''}`}
              onClick={() => onTierChange('comfortable')}
            >
              Comfortable
            </button>
            <button
              type="button"
              className={`seg-opt ${tier === 'goBig' ? 'active' : ''}`}
              onClick={() => onTierChange('goBig')}
            >
              Smart Go Big
            </button>
          </div>

          <div className="seg-control" role="group" aria-label="Crew size">
            <button
              type="button"
              className={`seg-opt ${crew === '4p' ? 'active' : ''}`}
              onClick={() => onCrewChange('4p')}
            >
              4 People
            </button>
            <button
              type="button"
              className={`seg-opt ${crew === '5p_triple' ? 'active' : ''}`}
              onClick={() => onCrewChange('5p_triple')}
            >
              5p (+Ben)
            </button>
            <button
              type="button"
              className={`seg-opt ${crew === '5p_3rooms' ? 'active' : ''}`}
              onClick={() => onCrewChange('5p_3rooms')}
            >
              5p (3 Rms)
            </button>
          </div>
        </div>
      </header>

      <div className="budget-airy-grid">
        <section className="stagger-2">
          <div className="budget-hero-row">
            <div>
              <div className="budget-big-num tabular">{formatCAD(netTotal)}</div>
              <div className="budget-big-sub tabular">
                ~{formatCAD(groundPerDay)}/day on the ground excl. airfare
                {cutSavings > 0 ? ` · includes -${formatCAD(cutSavings)} cuts` : ''}
              </div>
            </div>
            <div className="budget-cap-note tabular">
              {netTotal <= 7000
                ? `${formatCAD(7000 - netTotal)} under CA$7k cap`
                : `${formatCAD(netTotal - 7000)} over cap`}
            </div>
          </div>

          <div className="stacked-bar-shell" aria-hidden="true">
            <div className="stacked-bar-fill-wrap" style={{ width: `${barScale}%` }}>
              {rows.map((r) => (
                <div
                  key={r.label}
                  className="stacked-seg"
                  style={{ width: `${(r.val / grossTotal) * 100}%`, backgroundColor: r.color }}
                  title={`${r.label}: ${formatCAD(r.val)}`}
                />
              ))}
            </div>
          </div>

          <div className={`budget-clean-list ${rows.length > 8 ? 'dense-budget-list' : ''}`}>
            {rows.map((r) => (
              <div key={r.label} className="budget-clean-row">
                <span className="budget-clean-left">
                  <span className="swatch-dot" style={{ backgroundColor: r.color }} />
                  {r.label}
                </span>
                <strong className="tabular">{formatCAD(r.val)}</strong>
              </div>
            ))}
          </div>
        </section>

        <aside className="stagger-3">
          <div className="tint-panel spacious-panel">
            <h2>{deck.budgetTrimHeading}</h2>
            <div className="cuts-stack">
              {deck.cutLevers.map((c) => {
                const checked = activeCuts.includes(c.id);
                return (
                  <label key={c.id} className={`cut-row ${checked ? 'checked' : ''}`}>
                    <input type="checkbox" checked={checked} onChange={() => toggleCut(c.id)} />
                    <span className="cut-label">{c.label}</span>
                    <span className="cut-save tabular">-CA${c.save}</span>
                  </label>
                );
              })}
            </div>

            <button type="button" className="inline-text-action large-action" onClick={onOpenFlights}>
              See flight breakdown (F) <ArrowUpRight size={15} />
            </button>
          </div>
        </aside>
      </div>
    </article>
  );
};

/* ==================== SLIDE 24: MAY 2027 CLIMATE & HOLIDAY DODGE ==================== */
export const WeatherSlide: React.FC<{ deck: PathDeckData }> = ({ deck }) => {
  const [hoveredCity, setHoveredCity] = useState(1);

  useEffect(() => {
    setHoveredCity(deck.path === 'indo_china' ? 1 : 3);
  }, [deck.path]);

  const safeIdx = Math.min(hoveredCity, deck.weatherCities.length - 1);
  const activeW = deck.weatherCities[safeIdx];

  const getTempY = (high: number) => {
    const clamped = Math.max(20, Math.min(32, high));
    return 86 - ((clamped - 20) / 12) * 44;
  };

  return (
    <article className="slide-canvas editorial-pad centered-flow theme-dark">
      <header className="slide-header compact-head stagger-1">
        <h1 className="slide-h1">{deck.weatherH1}</h1>
        <p className="slide-subtitle">{deck.weatherSubtitle}</p>
      </header>

      <div className="holiday-band stagger-2">
        {deck.holidayBand.map((h) => (
          <div key={h.title} className={`holiday-cell ${h.active ? 'active' : ''}`}>
            <strong>{h.title}</strong>
            <span>{h.sub}</span>
          </div>
        ))}
      </div>

      <div className="weather-full-stage stagger-3">
        <div className="weather-svg-box">
          <svg
            viewBox="0 0 840 245"
            className="weather-chart-svg"
            role="img"
            aria-label="May average temperatures and rainfall across all 8 stops"
          >
            {[42, 92, 146, 202].map((y) => (
              <line
                key={y}
                x1="24"
                y1={y}
                x2="816"
                y2={y}
                stroke="rgba(245, 246, 243, 0.08)"
                strokeWidth="1"
              />
            ))}

            {deck.weatherCities.map((w, i) => {
              const cx = 64 + i * 102;
              const barH = (w.rain / 340) * 86;
              const isHover = i === safeIdx;
              return (
                <g
                  key={w.city}
                  className="weather-col-hit"
                  onMouseEnter={() => setHoveredCity(i)}
                  onClick={() => setHoveredCity(i)}
                >
                  <rect
                    x={cx - 42}
                    y="10"
                    width="84"
                    height="226"
                    fill={isHover ? 'rgba(245, 246, 243, 0.055)' : 'transparent'}
                    rx="8"
                  />
                  <rect
                    x={cx - 20}
                    y={202 - barH}
                    width="40"
                    height={barH}
                    rx="4"
                    fill={isHover ? 'rgba(94, 212, 198, 0.5)' : 'rgba(94, 212, 198, 0.22)'}
                  />
                  <text
                    x={cx}
                    y={194 - barH}
                    textAnchor="middle"
                    className="chart-rain-lbl tabular"
                  >
                    {w.rain}mm
                  </text>
                  <text
                    x={cx}
                    y="226"
                    textAnchor="middle"
                    className={`chart-city-lbl ${isHover ? 'active' : ''}`}
                  >
                    {w.city}
                  </text>
                </g>
              );
            })}

            <polyline
              fill="none"
              stroke="#E85A47"
              strokeWidth="2.8"
              points={deck.weatherCities
                .map((w, i) => `${64 + i * 102},${getTempY(w.high)}`)
                .join(' ')}
            />

            {deck.weatherCities.map((w, i) => {
              const cx = 64 + i * 102;
              const cy = getTempY(w.high);
              const isHover = i === safeIdx;
              return (
                <g key={`pt-${w.city}`} onMouseEnter={() => setHoveredCity(i)}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isHover ? 6 : 4.5}
                    fill="#E85A47"
                    stroke="#131C26"
                    strokeWidth="2"
                  />
                  <text
                    x={cx}
                    y={cy - 14}
                    textAnchor="middle"
                    className="chart-temp-lbl tabular"
                  >
                    {w.low}-{w.high}C
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="weather-active-note large-note">
          <strong className="tabular">
            {activeW.city} ({activeW.dates}) · {activeW.low}C to {activeW.high}C · ~{activeW.days}{' '}
            rain days/mo
          </strong>
          <span>{activeW.note}</span>
        </div>
      </div>
    </article>
  );
};

/* ==================== SLIDE 25: ADVANCE BOOKING CLOCK & CLOSURE AUDIT ==================== */
export const BookingClockSlide: React.FC<{ deck: PathDeckData }> = ({ deck }) => (
  <article className="slide-canvas editorial-pad centered-flow theme-dark">
    <header className="slide-header compact-head stagger-1">
      <h1 className="slide-h1">{deck.clockH1}</h1>
      <p className="slide-subtitle">{deck.clockSubtitle}</p>
    </header>

    <div className="two-col-airy">
      <section className="stagger-2">
        <h2 className="col-title">When to book what</h2>
        <div className="airy-list">
          {deck.bookingTimeline.map((b) => (
            <div key={b.window} className={`clock-row ${b.critical ? 'critical' : ''}`}>
              <strong className="clock-window tabular">{b.window}</strong>
              <span className="clock-what">{b.what}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="stagger-3">
        <div className="tint-panel spacious-panel">
          <h2>{deck.clockRightHeading}</h2>
          <div className="audit-airy-list">
            {deck.closureAudit.map((item) => (
              <div key={item.site} className="audit-airy-row">
                <div className="audit-airy-left">
                  <Check size={17} className="jade-icon" />
                  <div>
                    <strong>{item.site}</strong>
                    <span>{item.rule}</span>
                  </div>
                </div>
                <span className="audit-airy-date tabular">{item.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  </article>
);

/* ==================== SLIDE 26: SURVIVAL KIT ==================== */
export const DigitalKitSlide: React.FC<{ deck: PathDeckData }> = ({ deck }) => (
  <article className="slide-canvas editorial-pad centered-flow theme-dark">
    <header className="slide-header spacious-head stagger-1">
      <h1 className="slide-h1">{deck.kitH1}</h1>
      <p className="slide-subtitle">{deck.kitSubtitle}</p>
    </header>

    <div className="quad-grid kit-quad stagger-2">
      {deck.kitItems.map((item) => (
        <div key={item.title} className="quad-item kit-card">
          <div className="kit-figure tabular">{item.figure}</div>
          <h2>{item.title}</h2>
          <p>{item.cue}</p>
        </div>
      ))}
    </div>
  </article>
);

/* ==================== SLIDE 27: SAFETY & SCAMS ==================== */
export const SafetySlide: React.FC<{ deck: PathDeckData }> = ({ deck }) => (
  <article className="slide-canvas editorial-pad centered-flow theme-dark">
    <header className="slide-header compact-head stagger-1">
      <h1 className="slide-h1">{deck.safetyH1}</h1>
      <p className="slide-subtitle">{deck.safetySubtitle}</p>
    </header>

    <div className="two-col-airy">
      <section className="stagger-2">
        <div className="tint-panel spacious-panel">
          <div className="section-label-row">
            <ShieldAlert size={18} className="accent-icon" />
            <h2>{deck.safetyRulesTitle}</h2>
          </div>
          <ul className="airy-bullet-list safety-bullets">
            {deck.safetyRules.map((rule) => (
              <li key={rule.bold}>
                <strong>{rule.bold}</strong> {rule.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="stagger-3">
        <h2 className="col-title">{deck.scamsTitle}</h2>
        <div className="airy-list">
          {deck.scams.map((s) => (
            <div key={s.name} className="airy-list-row">
              <strong>{s.name}</strong>
              <span className="airy-list-sub">{s.cue}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  </article>
);

/* ==================== SLIDE 28: HONEST TRADE-OFFS & SWAPS / WILDCARD VOTE ==================== */
export const TradeoffsWildcardsSlide: React.FC<{
  deck: PathDeckData;
  tier: Tier;
  crew: CrewMode;
}> = ({ deck, tier, crew }) => {
  const [selectedWildcard, setSelectedWildcard] = useState<string>(deck.wildcards[0].id);

  useEffect(() => {
    setSelectedWildcard(deck.wildcards[0].id);
  }, [deck.path, deck.wildcards]);

  const activeWc = deck.wildcards.find((w) => w.id === selectedWildcard) ?? deck.wildcards[0];
  const baseTotal = computeRunningTotal(deck.slides.length - 1, tier, crew, deck.slides);
  const projectedTotal = baseTotal + activeWc.addValue;

  return (
    <article className="slide-canvas editorial-pad centered-flow theme-dark">
      <header className="slide-header compact-head stagger-1">
        <h1 className="slide-h1">{deck.tradeoffsH1}</h1>
        <p className="slide-subtitle">{deck.tradeoffsSubtitle}</p>
      </header>

      <div className="two-col-airy">
        <section className="stagger-2">
          <div className="section-label-row">
            <AlertTriangle size={18} className="accent-icon" />
            <h2>{deck.tradeoffsLeftHeading}</h2>
          </div>
          <div className="airy-list">
            {deck.tradeoffs.map((item) => (
              <div key={item.title} className="airy-list-row">
                <strong>{item.title}</strong>
                <span className="airy-list-sub">{item.cue}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="stagger-3">
          <div className="section-label-row">
            <CheckCircle2 size={18} className="jade-icon" />
            <h2>{deck.tradeoffsRightHeading}</h2>
          </div>

          <div className="wildcard-stack" role="radiogroup" aria-label="Wildcard trip upgrades">
            {deck.wildcards.map((w) => {
              const selected = w.id === selectedWildcard;
              return (
                <button
                  key={w.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`wc-option ${selected ? 'selected' : ''}`}
                  onClick={() => setSelectedWildcard(w.id)}
                >
                  <div className="wc-option-head">
                    <strong>{w.title}</strong>
                    <span className="tabular">{w.delta}</span>
                  </div>
                  <p>{w.desc}</p>
                </button>
              );
            })}
          </div>

          <div className="wildcard-projection tabular">
            <div>
              <span className="proj-label">
                Projected total ({tier === 'goBig' ? 'Smart Go Big' : 'Comfortable'}{' '}
                {activeWc.addValue < 0 ? 'w/' : '+'} {activeWc.shortName})
              </span>
              <strong>{formatCAD(projectedTotal)} / person</strong>
            </div>
            <span className="proj-status">
              {projectedTotal <= 7000
                ? `${formatCAD(7000 - projectedTotal)} below CA$7k cap`
                : `${formatCAD(projectedTotal - 7000)} over CA$7k cap`}
            </span>
          </div>
        </section>
      </div>
    </article>
  );
};
