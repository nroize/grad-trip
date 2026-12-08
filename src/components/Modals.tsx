import React, { useEffect, useRef, useState } from 'react';
import { X, ExternalLink, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { CrewMode, CrewPhotoItem, TripPath, assetUrl, resolveCrewImage, thumbUrl } from '../data/slidesData';

const GOOGLE_FLIGHTS_URL =
  'https://www.google.com/travel/flights/search?tfs=CBwQAhojEgoyMDI3LTA1LTA3agcIARIDWVlacgwIAxIIL20vMDE5MTQaHhIKMjAyNy0wNS0yOGoHCAESA0hLR3IHCAESA1lZWkABSAFwAYIBCwj___________8BmAED&tfu=EgIIACIA&hl=en-CA&curr=CAD';

export const FlightsProofModal: React.FC<{
  path: TripPath;
  onClose: () => void;
}> = ({ path, onClose }) => {
  const isIndo = path === 'indo_china';
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel flights-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Verified Toronto Open-Jaw Flights"
      >
        <div className="modal-head">
          <div>
            <h2>
              {isIndo
                ? 'Indonesia + China Flights'
                : 'Toronto (YYZ) Open-Jaw Flights'}
            </h2>
            <p className="modal-sub">
              {isIndo
                ? 'May 7-28, 2027 · Open-jaw YYZ->DPS / HKG->YYZ + overnight MU 890'
                : 'Google Flights pricing (Dec 7, 2026) · May 7-28, 2027 (CAD)'}
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="flights-modal-body">
          <img
            src={assetUrl('/assets/flights_google_may2027.png')}
            alt="Live Google Flights CAD pricing reference for May 2027"
            className="flights-proof-img"
          />

          {isIndo ? (
            <div className="flights-compare-list">
              <div className="fc-row highlight">
                <strong>Long-Haul Open-Jaw · CA$1,820 to CA$1,980</strong>
                <span>Out (Fri May 7): Cathay CX 829 + CX 785 YYZ -&gt; HKG -&gt; Bali DPS (lands Sat 3:20 p.m.)</span>
                <span>Home (Fri May 28): Cathay CX 828 15h nonstop HKG -&gt; YYZ (lands 2:00 p.m. EDT)</span>
              </div>
              <div className="fc-row highlight">
                <strong>Bali -&gt; Beijing Nonstop · China Eastern MU 890 · CA$290 to CA$340</strong>
                <span>Sun May 16 · 01:30 a.m. DPS -&gt; 09:20 a.m. PKX (7h 50m A330 red-eye, 23 kg bag incl.)</span>
                <span>Flies Wed / Fri / Sun · sleep through the transfer</span>
              </div>
              <div className="fc-row">
                <strong>Surabaya -&gt; Bali Domestic Hop · ~CA$85 (in East Java bundle)</strong>
                <span>Tue May 11 afternoon 1h flight SUB -&gt; DPS right after Mount Bromo sunrise walk</span>
              </div>
              <div className="fc-row">
                <strong>Inside China · No domestic flights</strong>
                <span>4 bullet trains incl. direct G6079 Zhangjiajie West -&gt; HK West Kowloon (6h 41m)</span>
              </div>
              <a href={GOOGLE_FLIGHTS_URL} target="_blank" rel="noreferrer" className="primary-btn modal-link">
                Open Google Flights search <ExternalLink size={15} />
              </a>
            </div>
          ) : (
            <div className="flights-compare-list">
              <div className="fc-row highlight">
                <strong>Cathay Pacific · CA$2,117 (Smart Go Big)</strong>
                <span>Out: 10:25 a.m. YYZ to 6:25 p.m.+1 PEK (20h, 1 stop HKG)</span>
                <span>Home: 11:00 a.m. HKG to 2:00 p.m. YYZ (15h nonstop A350 · Fri afternoon)</span>
              </div>
              <div className="fc-row">
                <strong>Korean Air · CA$2,019 (Comfortable / Seoul Option)</strong>
                <span>Out: 12:30 p.m. YYZ to 9:30 p.m.+1 PEK (21h, 1 stop Seoul ICN)</span>
                <span>Home: 1:40 a.m. HKG to 9:55 a.m. YYZ (20h 15m, 1 stop ICN)</span>
              </div>
              <div className="fc-row">
                <strong>Air Canada · CA$2,123 (Aeroplan)</strong>
                <span>1 stop in Vancouver (YVR) each way · 21h 55m out / 17h 46m home</span>
              </div>
              <div className="fc-row">
                <strong>Turkish Airlines · CA$1,964 (Lowest fare)</strong>
                <span>1 stop in Istanbul · 33h 25m return with 11h 20m layover</span>
              </div>
              <a href={GOOGLE_FLIGHTS_URL} target="_blank" rel="noreferrer" className="primary-btn modal-link">
                Open Google Flights search <ExternalLink size={15} />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const KosherCardModal: React.FC<{
  path: TripPath;
  defaultLang?: 'zh' | 'id';
  onClose: () => void;
}> = ({ path, defaultLang, onClose }) => {
  const showTabs = path === 'indo_china';
  const [lang, setLang] = useState<'zh' | 'id'>(
    showTabs ? (defaultLang ?? 'id') : 'zh',
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel kosher-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Phone-Ready Dietary Card"
      >
        <div className="modal-head">
          <div>
            <h2>
              {lang === 'id'
                ? 'Bahasa Indonesia dietary card'
                : 'Mandarin dietary card'}
            </h2>
            <p className="modal-sub">
              Kosher-adjacent: Vegetarian / Vegan or scaled fish only · No shellfish, shrimp paste,
              lard, or beef tallow
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {showTabs && (
          <div className="modal-tab-row">
            <div className="seg-control" role="tablist" aria-label="Dietary card language">
              <button
                type="button"
                role="tab"
                aria-selected={lang === 'id'}
                className={`seg-opt ${lang === 'id' ? 'active' : ''}`}
                onClick={() => setLang('id')}
              >
                Bahasa Indonesia (Week 1)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={lang === 'zh'}
                className={`seg-opt ${lang === 'zh' ? 'active' : ''}`}
                onClick={() => setLang('zh')}
              >
                Mandarin Chinese (Weeks 2-3)
              </button>
            </div>
          </div>
        )}

        {lang === 'id' ? (
          <>
            <div className="mandarin-card-box" lang="id">
              <p className="zh-lead">
                Halo! Karena alasan agama, saya makan vegetarian atau hanya ikan bersisik (tanpa
                daging &amp; kerang):
              </p>
              <p className="zh-line no">
                <strong>TIDAK BISA MAKAN:</strong> Semua daging (sapi, ayam, babi, bebek),{' '}
                <strong>terasi / belacan</strong>, udang, kepiting, cumi-cumi, kerang, saus tiram,
                kecap ikan, kaldu daging/ayam.
              </p>
              <p className="zh-line yes">
                <strong>BISA MAKAN:</strong> Sayuran, tahu, tempe, telur, nasi, mie (tanpa kaldu
                daging), dan <strong>ikan bersisik</strong> (kakap, tuna, mahi-mahi) dengan minyak
                nabati.
              </p>
              <p className="zh-foot">
                Tolong masak <strong>tanpa terasi, tanpa daging, dan tanpa udang/kerang</strong>.
                Terima kasih banyak!
              </p>
            </div>
            <div className="kosher-quick-grid">
              <div>
                <strong>Main thing to watch: terasi</strong>
                <span>
                  Fermented shrimp paste (<strong>terasi</strong>) often goes into sambal,
                  gado-gado, and stir-fried greens. Show the card up front at warungs or on guided
                  treks.
                </span>
              </div>
              <div>
                <strong>Easy Java &amp; Bali staples</strong>
                <span>
                  East Java is Muslim-majority (no pork). Ubud has tons of vegan spots, Jimbaran
                  grills scaled snapper (ikan bakar), and <strong>Chabad Bali</strong> hosts Fri May
                  14 Shabbat.
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="mandarin-card-box" lang="zh-Hans">
              <p className="zh-lead">您好！因为宗教和饮食习惯，我吃素食（或只吃有鳞片的鱼）：</p>
              <p className="zh-line no">
                <strong>完全不能吃：</strong>
                任何肉类（猪肉、牛肉、羊肉、鸡肉、鸭肉）、<strong>猪油、牛油（包括牛油火锅底料）</strong>
                、肉汤/鸡汤
              </p>
              <p className="zh-line no">
                <strong>完全不能吃海鲜贝类：</strong>
                虾、蟹、贝壳、牡蛎、<strong>蚝油</strong>、虾酱、虾皮，以及无鳞鱼（鲶鱼、鳗鱼、剑骨鱼）
              </p>
              <p className="zh-line yes">
                <strong>可以吃：</strong>
                所有蔬菜、豆腐、菌菇、鸡蛋、米饭、面条，以及<strong>纯植物油/清油</strong>
                炒菜或火锅；如点鱼，只能吃有鳞片的鱼（<strong>草鱼、鲤鱼、鲈鱼</strong>）
              </p>
              <p className="zh-foot">
                请使用<strong>纯植物油（清油）</strong>烹饪，不要放牛油、猪油、蚝油、肉末或肉汤。非常感谢！
              </p>
            </div>
            <div className="kosher-quick-grid">
              <div>
                <strong>Chongqing hotpot rule</strong>
                <span>
                  Traditional Chongqing red broth uses beef tallow (牛油). Go straight to{' '}
                  <strong>Susu Fufu</strong> (clear-oil vegan hotpot) &amp;{' '}
                  <strong>Su Su Su</strong> (CA$5 veg buffet).
                </span>
              </div>
              <div>
                <strong>Cantonese &amp; Hunan rule</strong>
                <span>
                  Safe scaled fish: Grass Carp (草鱼), Carp (鲤鱼), Sea Bass (鲈鱼). Avoid catfish /
                  swordbone fish (剑骨鱼), pork lard (猪油), and oyster sauce (蚝油).
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export const CrewPhotoLightbox: React.FC<{
  photos: CrewPhotoItem[];
  crew: CrewMode;
  photoIdx: number;
  onChangeIdx: (idx: number) => void;
  onJumpToActivity: (slideId: string, activityIdx: number) => void;
  onClose: () => void;
}> = ({ photos, crew, photoIdx, onChangeIdx, onJumpToActivity, onClose }) => {
  const total = photos.length;
  const safeIdx = ((photoIdx % total) + total) % total;
  const photo = photos[safeIdx];
  const photoSrc = resolveCrewImage(photo.image, crew);
  const activeThumbRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    activeThumbRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
    // Preload immediate neighbor full-size photos so arrowing through lightbox is instant
    const nextPhoto = photos[(safeIdx + 1) % total];
    const prevPhoto = photos[(safeIdx - 1 + total) % total];
    if (nextPhoto) {
      const n = new Image();
      n.src = resolveCrewImage(nextPhoto.image, crew);
    }
    if (prevPhoto) {
      const p = new Image();
      p.src = resolveCrewImage(prevPhoto.image, crew);
    }
  }, [safeIdx, photos, total, crew]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        onChangeIdx((safeIdx + 1) % total);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIdx((safeIdx - 1 + total) % total);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [safeIdx, total, onChangeIdx]);

  return (
    <div className="modal-backdrop lightbox-backdrop" onClick={onClose}>
      <div
        className="lightbox-shell"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Trip photo gallery"
      >
        <div className="lightbox-top">
          <div className="lightbox-meta-head">
            <span className="lightbox-count tabular">
              {String(safeIdx + 1).padStart(2, '0')} / {total}
            </span>
            <span className="lightbox-sep" aria-hidden="true">
              ·
            </span>
            <strong className="lightbox-city">{photo.cityName}</strong>
            <span className="lightbox-day tabular">{photo.day}</span>
          </div>
          <div className="lightbox-top-actions">
            <button
              type="button"
              className="nav-action-btn"
              onClick={() => onJumpToActivity(photo.slideId, photo.activityIdx)}
            >
              <span>Go to slide</span>
              <ArrowUpRight size={15} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close photo viewer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="lightbox-stage">
          <button
            type="button"
            className="lightbox-nav-btn"
            onClick={() => onChangeIdx((safeIdx - 1 + total) % total)}
            aria-label="Previous photo"
          >
            <ChevronLeft size={24} />
          </button>

          <figure className="lightbox-figure">
            <img
              key={photoSrc}
              src={photoSrc}
              alt={`${photo.cityName}: ${photo.imageCaption}`}
              className="lightbox-main-img"
            />
            <figcaption className="lightbox-caption">
              <strong>{photo.title}</strong>
              <span>{photo.imageCaption}</span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="lightbox-nav-btn"
            onClick={() => onChangeIdx((safeIdx + 1) % total)}
            aria-label="Next photo"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="lightbox-strip" role="listbox" aria-label={`All ${total} trip photos`}>
          {photos.map((item, idx) => {
            const selected = idx === safeIdx;
            return (
              <button
                key={item.id}
                ref={selected ? activeThumbRef : null}
                type="button"
                role="option"
                aria-selected={selected}
                className={`lightbox-thumb ${selected ? 'selected' : ''}`}
                onClick={() => onChangeIdx(idx)}
                title={`${item.cityName} · ${item.title}`}
              >
                <img src={thumbUrl(item.image, crew)} alt={item.title} loading="lazy" decoding="async" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
