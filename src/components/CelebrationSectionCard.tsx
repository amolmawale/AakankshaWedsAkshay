import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Calendar, Clock, MapPin, Download, ExternalLink, Sparkles } from 'lucide-react';
import { CelebrationEvent, CelebrationThemeId } from '../types/invitation';
import {
  CelebrationThemeArtwork,
  CornerFiligree,
  DiyaLamp,
  OrnamentalDivider,
  RoyalLotusEmblem,
  TempleBell,
} from './RoyalArtwork';
import { downloadIcsFile, getGoogleCalendarUrl } from '../utils/calendarAndShare';

interface CelebrationSectionCardProps {
  event: CelebrationEvent;
  index: number;
}

interface ThemeStyleConfig {
  outerBg: string;
  cardBorder: string;
  badgeBg: string;
  accentText: string;
  pillBg: string;
  glowColor: string;
  themeTag: string;
}

const THEME_STYLES: Record<CelebrationThemeId, ThemeStyleConfig> = {
  mehendi: {
    outerBg: 'from-[#062E22] via-[#0B3B2B] to-[#1E0816]',
    cardBorder: 'border-[#4CAF50]/60',
    badgeBg: 'from-[#00695C] via-[#AD1457] to-[#FF8F00]',
    accentText: 'text-[#A7FFEB]',
    pillBg: 'bg-[#042219]/85 border-[#FFD54F]/50',
    glowColor: 'rgba(0, 200, 83, 0.2)',
    themeTag: 'Traditional • Emerald • Pink • Marigold',
  },
  haldi: {
    outerBg: 'from-[#4A2502] via-[#663504] to-[#2B0C02]',
    cardBorder: 'border-[#FFD54F]/80',
    badgeBg: 'from-[#FF8F00] via-[#FBC02D] to-[#E65100]',
    accentText: 'text-[#FFF59D]',
    pillBg: 'bg-[#331900]/85 border-[#FFD54F]/60',
    glowColor: 'rgba(255, 193, 7, 0.28)',
    themeTag: 'Auspicious Haldi • Yellow • Orange • Pink • Green',
  },
  vivah: {
    outerBg: 'from-[#3D040D] via-[#590714] to-[#210207]',
    cardBorder: 'border-[#D4AF37]',
    badgeBg: 'from-[#880E4F] via-[#B71C1C] to-[#880E4F]',
    accentText: 'text-[#FFE599]',
    pillBg: 'bg-[#290207]/90 border-[#D4AF37]/70',
    glowColor: 'rgba(212, 175, 55, 0.38)',
    themeTag: 'Royal Mandap • Crimson • Sindoor & Gold',
  },
  reception: {
    outerBg: 'from-[#0F172A] via-[#1E1B4B] to-[#1F091D]',
    cardBorder: 'border-[#F5D061]/70',
    badgeBg: 'from-[#312E81] via-[#581C87] to-[#1E293B]',
    accentText: 'text-[#FDE68A]',
    pillBg: 'bg-[#0B0F19]/85 border-[#F5D061]/55',
    glowColor: 'rgba(167, 139, 250, 0.22)',
    themeTag: 'Starlit Royal Velvet & Champagne Gold',
  },
  sangeet: {
    outerBg: 'from-[#2A0944] via-[#3B185F] to-[#160424]',
    cardBorder: 'border-[#E040FB]/60',
    badgeBg: 'from-[#6A1B9A] to-[#AD1457]',
    accentText: 'text-[#F3E5F5]',
    pillBg: 'bg-[#1D0630]/85 border-[#FFE599]/50',
    glowColor: 'rgba(224, 64, 251, 0.25)',
    themeTag: 'Musical Royal Night • Plum & Gold',
  },
  lotus: {
    outerBg: 'from-[#4A0E2E] via-[#681340] to-[#240515]',
    cardBorder: 'border-[#FF80AB]/70',
    badgeBg: 'from-[#AD1457] to-[#D81B60]',
    accentText: 'text-[#FCE4EC]',
    pillBg: 'bg-[#2E061B]/85 border-[#FF80AB]/50',
    glowColor: 'rgba(255, 128, 171, 0.25)',
    themeTag: 'Royal Lotus • Rose Pink & Gold',
  },
};

const VIVAH_CELEBRATION_PETALS = [
  { left: '8%', delay: '0s', duration: '5.6s', color: '#E91E63', size: 11 },
  { left: '18%', delay: '1.1s', duration: '6.4s', color: '#FFA000', size: 10 },
  { left: '29%', delay: '2.3s', duration: '5.9s', color: '#FFE599', size: 8 },
  { left: '42%', delay: '0.6s', duration: '6.8s', color: '#D81B60', size: 12 },
  { left: '56%', delay: '1.7s', duration: '5.5s', color: '#FFD54F', size: 9 },
  { left: '68%', delay: '2.8s', duration: '6.2s', color: '#FF8F00', size: 11 },
  { left: '79%', delay: '0.4s', duration: '6.0s', color: '#E91E63', size: 10 },
  { left: '90%', delay: '1.9s', duration: '5.7s', color: '#FFE599', size: 9 },
];

const VIVAH_SPARKLES = [
  { top: '12%', left: '14%', delay: '0.2s' },
  { top: '18%', left: '84%', delay: '0.9s' },
  { top: '34%', left: '10%', delay: '1.5s' },
  { top: '38%', left: '88%', delay: '0.5s' },
  { top: '56%', left: '12%', delay: '1.8s' },
  { top: '58%', left: '86%', delay: '1.1s' },
];

export const CelebrationSectionCard: React.FC<CelebrationSectionCardProps> = ({
  event,
}) => {
  const [showCalendarMenu, setShowCalendarMenu] = useState(false);
  const [vivahBurstActive, setVivahBurstActive] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasAutoCelebratedRef = useRef(false);

  const style = THEME_STYLES[event.theme] || THEME_STYLES.vivah;
  const isMarriage = event.theme === 'vivah' || event.id === 'section-10-vivah';

  const triggerMarriageCelebrationBurst = () => {
    setVivahBurstActive(true);
    setTimeout(() => setVivahBurstActive(false), 1400);

    try {
      confetti({
        particleCount: 45,
        angle: 60,
        spread: 60,
        origin: { x: 0.2, y: 0.65 },
        colors: ['#D4AF37', '#FFE599', '#FF8F00', '#D81B60', '#FFF8EB'],
      });
      confetti({
        particleCount: 45,
        angle: 120,
        spread: 60,
        origin: { x: 0.8, y: 0.65 },
        colors: ['#D4AF37', '#FFE599', '#FF8F00', '#D81B60', '#FFF8EB'],
      });
    } catch {
      // Ignore if canvas-confetti fails
    }
  };

  // Automatically trigger the Royal Vivah Celebration burst when the Marriage section scrolls into view
  useEffect(() => {
    if (!isMarriage) return;
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAutoCelebratedRef.current) {
          hasAutoCelebratedRef.current = true;
          triggerMarriageCelebrationBurst();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isMarriage]);

  return (
    <section
      id={event.id}
      ref={sectionRef}
      className="relative w-full py-7 sm:py-10 px-3.5 sm:px-5 overflow-hidden"
    >
      {/* Royal Event Card Frame */}
      <div
        className={`relative rounded-[28px] sm:rounded-[32px] p-[2.5px] bg-gold-foil shadow-[0_18px_50px_rgba(0,0,0,0.75)] executive-sheen transition-transform duration-700 ${
          vivahBurstActive ? 'scale-[1.01]' : 'scale-100'
        }`}
        style={{ boxShadow: `0 16px 48px ${style.glowColor}` }}
      >
        <div
          className={`relative rounded-[26px] sm:rounded-[30px] bg-gradient-to-b ${style.outerBg} px-4 sm:px-5 py-7 sm:py-8 text-center overflow-hidden`}
        >
          {/* =================================================================
              MARRIAGE SECTION EXCLUSIVE CELEBRATION ANIMATION LAYER
             ================================================================= */}
          {isMarriage && (
            <>
              {/* Top Swaying Temple Bells & Sacred Toran */}
              <div className="absolute top-0 left-6 sm:left-8 z-20 pointer-events-none">
                <TempleBell height={64} />
              </div>
              <div className="absolute top-0 right-6 sm:right-8 z-20 pointer-events-none">
                <TempleBell height={64} />
              </div>

              {/* Continuous Cascading Rose/Marigold Petals & Golden Akshata Shower */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
                {VIVAH_CELEBRATION_PETALS.map((p, idx) => (
                  <span
                    key={idx}
                    className="absolute top-0 animate-vivah-petal"
                    style={{
                      left: p.left,
                      animationDelay: p.delay,
                      animationDuration: p.duration,
                    }}
                  >
                    <svg
                      width={p.size}
                      height={p.size * 1.3}
                      viewBox="0 0 16 20"
                      fill="none"
                    >
                      <path
                        d="M8 1C12 5 15 10 8 19C1 10 4 5 8 1Z"
                        fill={p.color}
                        fillOpacity="0.88"
                      />
                    </svg>
                  </span>
                ))}

                {/* Twinkling Golden Deepotsav Sparkles */}
                {VIVAH_SPARKLES.map((s, idx) => (
                  <span
                    key={idx}
                    className="absolute animate-vivah-sparkle"
                    style={{
                      top: s.top,
                      left: s.left,
                      animationDelay: s.delay,
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
                        fill="#FFE599"
                      />
                    </svg>
                  </span>
                ))}
              </div>

              {/* Pulsing Sacred Vivah Golden Aura */}
              <div className="absolute top-28 inset-x-6 h-72 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.26)_0%,rgba(216,27,96,0.14)_45%,transparent_72%)] animate-vivah-aura pointer-events-none" />
            </>
          )}

          {/* Decorative Golden Filigree Corner Scrollwork */}
          <div className="absolute top-3 left-3">
            <CornerFiligree position="tl" />
          </div>
          <div className="absolute top-3 right-3">
            <CornerFiligree position="tr" />
          </div>
          <div className="absolute bottom-3 left-3">
            <CornerFiligree position="bl" />
          </div>
          <div className="absolute bottom-3 right-3">
            <CornerFiligree position="br" />
          </div>

          {/* Event Badge (EVENT 01 / THE WEDDING CEREMONY / etc.) */}
          <div className="relative z-20 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#D4AF37]/25 via-[#FFE599]/30 to-[#D4AF37]/25 border border-[#FFE599]/60 mb-2">
            <span className="font-cinzel text-[10.5px] sm:text-[11.5px] font-semibold tracking-[0.22em] text-[#FFE599] uppercase">
              {event.badge}
            </span>
          </div>

          {/* Optional Subtitle like [WEDDING / VIVAH] or [RECEPTION] */}
          {event.subtitle && (
            <p className="relative z-20 font-cinzel text-[10.5px] sm:text-[11.5px] tracking-[0.22em] text-[#F5D061]/90 uppercase mt-1">
              [{event.subtitle}]
            </p>
          )}

          {/* Main Event Title */}
          <h3 className="relative z-20 font-royal text-2xl sm:text-4xl font-bold text-gold-foil tracking-wider mt-2 leading-tight">
            {event.title}
          </h3>

          {/* Couple Names (specifically featured in Section 10 Wedding Ceremony: AAKANKSHA & AKSHAY) */}
          {event.coupleNames && (
            <div className="relative z-20 my-3 py-2.5 px-5 rounded-2xl bg-gradient-to-r from-[#2A0207]/90 via-[#4A0510]/90 to-[#2A0207]/90 border border-[#D4AF37]/80 shadow-[0_0_24px_rgba(212,175,55,0.3)] inline-flex items-center gap-3">
              <DiyaLamp size={26} />
              <div>
                <p className="font-royal text-lg sm:text-2xl text-[#FFF8EB] tracking-widest">
                  AAKANKSHA
                </p>
                <p className="font-script text-xl text-[#FFE599] leading-none my-0.5">&amp;</p>
                <p className="font-royal text-lg sm:text-2xl text-[#FFF8EB] tracking-widest">
                  AKSHAY
                </p>
              </div>
              <DiyaLamp size={26} />
            </div>
          )}

          {/* Theme Artwork or Curated Event Visual */}
          <div className="relative my-4 z-20 flex items-center justify-center">
            {/* Rotating Sacred Vivah Mandala Ring Behind the Marriage Portrait */}
            {isMarriage && (
              <svg
                viewBox="0 0 280 280"
                className="absolute inset-0 m-auto w-64 h-64 sm:w-72 sm:h-72 animate-spin-slow opacity-45 pointer-events-none"
                fill="none"
              >
                <circle
                  cx="140"
                  cy="140"
                  r="132"
                  stroke="#FFE599"
                  strokeWidth="1.3"
                  strokeDasharray="6 4"
                />
                <circle
                  cx="140"
                  cy="140"
                  r="118"
                  stroke="#D4AF37"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />
              </svg>
            )}

            {event.imageUrl ? (
              <div className="relative w-[72vw] max-w-[236px] sm:max-w-[248px] aspect-[5/6] mx-auto rounded-t-[124px] rounded-b-2xl p-[2.5px] bg-gold-foil shadow-[0_14px_35px_rgba(0,0,0,0.75),0_0_24px_rgba(212,175,55,0.3)] overflow-hidden executive-sheen">
                <div className="relative w-full h-full rounded-t-[121px] rounded-b-[14px] overflow-hidden bg-[#180205]">
                  <img
                    src={event.imageUrl}
                    alt={event.title}
                    className="w-full h-full object-cover object-top animate-ken-burns"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />
                </div>
              </div>
            ) : (
              <CelebrationThemeArtwork theme={event.theme} />
            )}
          </div>

          {/* Interactive Marriage Celebration Blessing Trigger */}
          {isMarriage && (
            <div className="relative z-20 mb-3">
              <button
                type="button"
                onClick={triggerMarriageCelebrationBurst}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#880E4F] via-[#B71C1C] to-[#880E4F] border border-[#FFE599] text-[#FFE599] font-cinzel text-[10.5px] tracking-[0.18em] uppercase shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:scale-105 active:scale-95 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FFE599] animate-pulse" />
                <span>Celebrate Shubh Vivah</span>
                <Sparkles className="w-3.5 h-3.5 text-[#FFE599] animate-pulse" />
              </button>
            </div>
          )}

          {/* Event Custom Message */}
          <p className={`relative z-20 font-serif text-base sm:text-xl italic ${style.accentText} leading-relaxed whitespace-pre-line max-w-xs mx-auto px-1`}>
            {event.message}
          </p>

          {/* Optional Wedding Message Quote */}
          {event.quote && (
            <div className="relative z-20 mt-3 px-4 py-2.5 rounded-xl bg-black/25 border border-[#D4AF37]/40 max-w-xs mx-auto">
              <p className="font-cinzel text-[10.5px] tracking-[0.2em] text-[#F5D061] uppercase mb-1">
                Wedding Message
              </p>
              <p className="font-serif italic text-sm sm:text-base text-[#FFF8EB] whitespace-pre-line">
                {event.quote}
              </p>
            </div>
          )}

          <OrnamentalDivider variant="floral" className="my-3.5 relative z-20" />

          {/* Date, Day & Time Box */}
          <div className={`relative z-20 rounded-2xl p-3.5 sm:p-4 border ${style.pillBg} backdrop-blur-sm max-w-xs mx-auto shadow-inner`}>
            <div className="flex items-center justify-center gap-2 text-[#FFE599] font-cinzel font-bold text-sm sm:text-lg tracking-[0.12em] uppercase">
              <Calendar className="w-4 h-4 text-[#F5D061] shrink-0" />
              <span>{event.date}</span>
            </div>
            <p className="font-cinzel text-[11.5px] sm:text-xs tracking-[0.26em] text-[#FFF8EB]/90 uppercase mt-1">
              {event.day}
            </p>
            <div className="mt-2.5 pt-2.5 border-t border-[#FFE599]/20 flex items-center justify-center gap-2 text-[#FFE599] font-sans text-xs sm:text-sm font-medium tracking-wider">
              <Clock className="w-4 h-4 text-[#F5D061] shrink-0" />
              <span>{event.time}</span>
            </div>
          </div>

          {/* Venue Details */}
          <div className="relative z-20 mt-4 sm:mt-5 max-w-xs mx-auto px-1">
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#D4AF37]/20 border border-[#FFE599]/50 mb-2">
              <MapPin className="w-4 h-4 text-[#FFE599]" />
            </div>
            <h4 className="font-cinzel font-bold text-sm sm:text-lg text-[#FFE599] tracking-wide">
              {event.venueName}
            </h4>
            <div className="mt-1 space-y-0.5 text-sm sm:text-base font-serif text-[#FFF8EB]/90 leading-snug">
              {event.venueAddress.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>

          {/* Hosted By */}
          {event.hostedBy && (
            <div className="relative z-20 mt-4 pt-3 border-t border-[#FFE599]/15 max-w-[220px] mx-auto">
              <p className="font-serif italic text-xs text-[#FFE599]/75">Hosted by</p>
              <p className="font-cinzel text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#FFE599] uppercase mt-0.5">
                {event.hostedBy}
              </p>
            </div>
          )}

          {/* Action Buttons: GET DIRECTIONS & ADD TO CALENDAR */}
          {(event.showDirections || event.showCalendar) && (
            <div className="relative z-20 mt-5 sm:mt-6 flex flex-col gap-2.5 max-w-xs mx-auto">
              {event.showDirections && (
                <a
                  href={event.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gold-foil text-[#1E0206] font-cinzel font-bold text-[11.5px] tracking-[0.15em] uppercase shadow-[0_4px_15px_rgba(212,175,55,0.4)] hover:scale-[1.02] active:scale-95 transition-all"
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>GET DIRECTIONS</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              )}

              {event.showCalendar && (
                <div className="relative w-full">
                  <button
                    type="button"
                    onClick={() => setShowCalendarMenu((prev) => !prev)}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-black/45 hover:bg-black/65 text-[#FFE599] border border-[#D4AF37]/80 font-cinzel font-semibold text-[11.5px] tracking-[0.15em] uppercase transition-all"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#F5D061] shrink-0" />
                    <span>ADD TO CALENDAR</span>
                  </button>

                  {showCalendarMenu && (
                    <div className="mt-2 p-2 rounded-xl bg-[#1A0307] border border-[#D4AF37] shadow-2xl flex flex-col gap-1.5 text-left z-30">
                      <a
                        href={getGoogleCalendarUrl(event)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setShowCalendarMenu(false)}
                        className="flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-[#D4AF37]/20 text-xs font-sans text-[#FFF8EB]"
                      >
                        <Calendar className="w-3.5 h-3.5 text-[#FFE599]" />
                        <span>Google Calendar</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          downloadIcsFile(event);
                          setShowCalendarMenu(false);
                        }}
                        className="flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-[#D4AF37]/20 text-xs font-sans text-[#FFF8EB] text-left"
                      >
                        <Download className="w-3.5 h-3.5 text-[#FFE599]" />
                        <span>Apple / Outlook (.ics)</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Bottom Diya & Lotus Accents for Haldi & Vivah */}
          {(event.theme === 'haldi' || event.theme === 'vivah') && (
            <div className="relative z-20 mt-4 flex items-center justify-center gap-6 opacity-95">
              <DiyaLamp size={32} />
              {isMarriage && <RoyalLotusEmblem size={36} />}
              <DiyaLamp size={32} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
