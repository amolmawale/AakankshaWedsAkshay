import React, { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { QRCodeSVG } from 'qrcode.react';
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  MapPin,
  Copy,
  Check,
  Share2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Heart,
  ExternalLink,
  Maximize2,
} from 'lucide-react';
import { DEFAULT_INVITATION_CONFIG } from './types/invitation';
import {
  DiyaLamp,
  GaneshaRoyalMurti,
  JharokhaPortraitFrame,
  MemoryIllustrationCard,
  OrnamentalDivider,
  RoyalClosingCrest,
  RoyalLotusEmblem,
  RoyalMandapHeaderArch,
  SacredOmMedallion,
  TempleBell,
} from './components/RoyalArtwork';
import { FloatingPetalsCanvas } from './components/FloatingPetalsCanvas';
import { RoyalCurtainIntro } from './components/RoyalCurtainIntro';
import { CountdownTimer } from './components/CountdownTimer';
import { CelebrationSectionCard } from './components/CelebrationSectionCard';
import {
  ExecutiveLightbox,
  ExecutiveReveal,
  ExecutiveTiltCard,
} from './components/ExecutiveReveal';
import { royalAudio } from './utils/royalAudio';
import { generateWhatsAppShareUrl } from './utils/calendarAndShare';

export function App() {
  const config = DEFAULT_INVITATION_CONFIG;

  const [curtainOpen, setCurtainOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedHashtag, setCopiedHashtag] = useState(false);
  const [copiedMapLink, setCopiedMapLink] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // All curated visuals available for full-screen Executive Cinema Lightbox
  const allLightboxItems = useMemo(() => {
    const list: { url: string; title: string; subtitle?: string }[] = [];
    if (config.section03_bride.imageUrl) {
      list.push({
        url: config.section03_bride.imageUrl,
        title: 'THE BRIDE — AAKANKSHA',
        subtitle: 'Daughter of Mr. Sudhir Bijwe & Mrs. Arti Bijwe',
      });
    }
    if (config.section04_groom.imageUrl) {
      list.push({
        url: config.section04_groom.imageUrl,
        title: 'THE GROOM — AKSHAY',
        subtitle: 'Son of Vijay Sawalakhe & Archana Sawalakhe',
      });
    }
    if (config.section05_couple.imageUrl) {
      list.push({
        url: config.section05_couple.imageUrl,
        title: 'AAKANKSHA & AKSHAY',
        subtitle: config.section05_couple.quote,
      });
    }
    config.section13_memories.memories.forEach((m) => {
      if (m.imageUrl) {
        list.push({ url: m.imageUrl, title: m.label, subtitle: m.caption });
      }
    });
    return list;
  }, [config]);

  const openLightboxByUrl = (url: string) => {
    const idx = allLightboxItems.findIndex((item) => item.url === url);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  // Track scroll progress for Executive Gold Progress Bar
  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll > 0) {
      setScrollProgress(Math.min(100, Math.max(0, (el.scrollTop / maxScroll) * 100)));
    }
  };

  // Preload "Din Shagna Da" background song on mount
  useEffect(() => {
    royalAudio.preload();
  }, []);

  // Animated Memories Slideshow
  useEffect(() => {
    if (!config.section13_memories.enabled || !config.section13_memories.showSlideshow) return;
    const total = config.section13_memories.memories.length;
    if (total <= 1) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % total);
    }, 3800);
    return () => clearInterval(timer);
  }, [
    config.section13_memories.enabled,
    config.section13_memories.showSlideshow,
    config.section13_memories.memories.length,
  ]);

  // Video-Invitation style smooth auto-scroll
  useEffect(() => {
    if (!isAutoScrolling) return;
    let rafId: number;
    const step = () => {
      const el = scrollContainerRef.current;
      if (el) {
        if (el.scrollTop + el.clientHeight >= el.scrollHeight - 4) {
          setIsAutoScrolling(false);
          return;
        }
        el.scrollTop += 0.85;
      } else {
        window.scrollBy(0, 0.85);
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isAutoScrolling]);

  const handleOpenInvitation = (withMusic: boolean) => {
    setCurtainOpen(true);
    if (withMusic) {
      const ok = royalAudio.start();
      setIsMusicPlaying(ok);
    }
    triggerRoyalPetalBurst();
  };

  const toggleMusic = () => {
    const nextState = royalAudio.toggle();
    setIsMusicPlaying(nextState);
  };

  const triggerRoyalPetalBurst = () => {
    try {
      confetti({
        particleCount: 50,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#D4AF37', '#FFE599', '#FF8F00', '#D81B60', '#FFF8EB'],
      });
    } catch {
      // Ignore if canvas-confetti fails
    }
  };

  const copyHashtag = () => {
    navigator.clipboard?.writeText(config.section17_hashtag.hashtag);
    setCopiedHashtag(true);
    triggerRoyalPetalBurst();
    setTimeout(() => setCopiedHashtag(false), 2400);
  };

  const copyVenueLink = () => {
    navigator.clipboard?.writeText(config.section15_venue.mapUrl);
    setCopiedMapLink(true);
    setTimeout(() => setCopiedMapLink(false), 2400);
  };

  return (
    <div className="h-[100dvh] w-full bg-[#0E0103] text-[#FFF8EB] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Ambient Desktop Royal Palace Backdrop (Visible around the 9:16 vertical invitation on larger screens) */}
      <div className="fixed inset-0 pointer-events-none hidden md:block">
        <img
          src="/photos/couple-chhatri-petals.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-15 blur-2xl scale-110"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(122,12,28,0.45),rgba(14,1,3,0.96))]" />
        <div className="absolute top-8 left-8 text-left opacity-85">
          <p className="font-cinzel text-xs tracking-[0.3em] text-[#FFE599] uppercase">
            ✦ Royal Wedding Invitation From {config.section01_opening.hostFamily}
          </p>
          <p className="font-royal text-lg text-gold-foil mt-1">
            Aakanksha &amp; Akshay • 04 Dec 2026
          </p>
          <p className="font-serif italic text-sm text-[#FFF8EB]/75">
            Hosted by Bijwe Family • Vertical 9:16 Executive Edition
          </p>
        </div>
      </div>

      {/* Royal Curtain Opening Experience */}
      {!curtainOpen && config.showCurtainOpening && (
        <RoyalCurtainIntro
          hostFamily={config.section01_opening.hostFamily}
          brideName={config.section03_bride.firstName}
          groomName={config.section05_couple.groomShortName}
          dateText={config.section06_savethedate.dateText}
          onOpen={handleOpenInvitation}
        />
      )}

      {/* =====================================================================
          VERTICAL 9:16 ROYAL INVITATION VIEWPORT (Mobile Full-Bleed, Desktop 9:16 Frame)
         ===================================================================== */}
      <div className="relative w-full max-w-[440px] h-[100dvh] md:h-[94vh] md:max-h-[900px] md:my-auto md:rounded-[38px] md:p-[3px] md:bg-gold-foil md:shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_50px_rgba(212,175,55,0.32)] flex flex-col overflow-hidden">
        {/* Executive Liquid Gold Scroll Progress Line */}
        <div className="absolute top-0 inset-x-0 h-1 bg-black/50 z-50 pointer-events-none">
          <div
            className="h-full bg-gold-foil shadow-[0_0_12px_#FFE599] transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          onWheel={() => isAutoScrolling && setIsAutoScrolling(false)}
          onTouchMove={() => isAutoScrolling && setIsAutoScrolling(false)}
          className="relative w-full h-full md:rounded-[35px] bg-gradient-to-b from-[#2A0409] via-[#1C0206] to-[#140104] bg-royal-pattern overflow-y-auto overflow-x-hidden no-scrollbar scroll-smooth"
        >
          {/* Continuous Floating Gold Dust & Marigold/Rose Petals Layer */}
          <FloatingPetalsCanvas />

          {/* Sticky Floating Top Controls Bar (Music & Video Auto-Scroll) */}
          <div className="sticky top-2.5 sm:top-3 z-40 px-3 flex items-center justify-between gap-2 pointer-events-none">
            <button
              type="button"
              onClick={toggleMusic}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1A0206]/85 backdrop-blur-md border border-[#D4AF37]/70 text-[#FFE599] text-[10.5px] font-cinzel tracking-wider uppercase shadow-lg hover:bg-[#2E040A] transition-all"
              title={isMusicPlaying ? 'Mute Background Song (Yeh Prem Mol Liya)' : 'Play Background Song (Yeh Prem Mol Liya)'}
            >
              {isMusicPlaying ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#F5D061] animate-pulse shrink-0" />
                  <span>Sound On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-white/60 shrink-0" />
                  <span>Sound Off</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsAutoScrolling((prev) => !prev)}
              className={`pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md border text-[10.5px] font-cinzel tracking-wider uppercase shadow-lg transition-all ${
                isAutoScrolling
                  ? 'bg-gold-foil text-[#1E0206] border-[#FFE599] font-bold'
                  : 'bg-[#1A0206]/85 text-[#FFE599] border-[#D4AF37]/70 hover:bg-[#2E040A]'
              }`}
              title="Toggle Video-Style Auto Scroll"
            >
              {isAutoScrolling ? (
                <>
                  <Pause className="w-3 h-3 shrink-0" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 shrink-0" />
                  <span>Video Scroll</span>
                </>
              )}
            </button>
          </div>

          {/* ===============================================================
              SECTION 01 — OPENING [OPTIONAL — ON/OFF]
             =============================================================== */}
          {config.section01_opening.enabled && (
            <section
              id="section-01"
              className="relative min-h-[760px] sm:min-h-[820px] flex flex-col items-center justify-between pb-10 sm:pb-12 text-center overflow-hidden"
            >
              {/* Subtle Ken Burns Hero Backdrop Overlay */}
              {config.section01_opening.heroImageUrl && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <img
                    src={config.section01_opening.heroImageUrl}
                    alt=""
                    className="w-full h-full object-cover object-center animate-ken-burns opacity-20"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#2A0409]/90 via-[#1E0206]/75 to-[#160104]" />
                </div>
              )}

              {/* Grand Floral Mandap Entrance Arch & Swaying Temple Bells */}
              <div className="w-full relative z-10">
                <RoyalMandapHeaderArch />
                <div className="absolute top-2 left-3 sm:left-5 z-10">
                  <TempleBell height={78} />
                </div>
                <div className="absolute top-2 right-3 sm:right-5 z-10">
                  <TempleBell height={78} />
                </div>
              </div>

              {/* Opening Royal Content */}
              <div className="relative z-10 px-4 sm:px-6 flex-1 flex flex-col items-center justify-center w-full max-w-sm mx-auto mt-1">
                <ExecutiveReveal variant="fade-up" className="w-full flex flex-col items-center">
                  {/* Sacred Om Medallion & Invocation */}
                  <SacredOmMedallion size={42} className="mb-1" />
                  <p className="font-sanskrit text-base sm:text-xl text-[#FFE599] tracking-widest drop-shadow-[0_2px_10px_rgba(212,175,55,0.4)]">
                    {config.section01_opening.invocation}
                  </p>

                  <OrnamentalDivider variant="floral" className="my-2" />

                  {/* Host Family (Bride's Side Perspective) */}
                  <p className="font-cinzel text-[9.5px] sm:text-[10.5px] tracking-[0.28em] uppercase text-[#F5D061]/80 mb-1">
                    Royal Invitation From
                  </p>
                  <h2 className="font-royal text-2xl sm:text-3xl font-bold text-gold-foil tracking-wider">
                    {config.section01_opening.hostFamily}
                  </h2>

                  <p className="font-serif italic text-base sm:text-xl text-[#FFF6D6]/90 mt-2 leading-relaxed">
                    {config.section01_opening.inviteLine}
                  </p>
                  <p className="font-serif italic text-sm sm:text-lg text-[#FFE599]/80">
                    {config.section01_opening.subInviteLine}
                  </p>
                </ExecutiveReveal>

                {/* Hero Royal Arch Cameo Visual */}
                {config.section01_opening.heroImageUrl && (
                  <ExecutiveReveal variant="royal-zoom" delayMs={120} className="my-3.5">
                    <div
                      onClick={() => openLightboxByUrl(config.section01_opening.heroImageUrl)}
                      className="relative w-40 h-48 sm:w-44 sm:h-52 mx-auto rounded-t-full rounded-b-2xl p-[2.5px] bg-gold-foil shadow-[0_12px_35px_rgba(0,0,0,0.8),0_0_25px_rgba(212,175,55,0.4)] overflow-hidden cursor-pointer executive-sheen"
                    >
                      <div className="relative w-full h-full rounded-t-full rounded-b-[14px] overflow-hidden bg-[#1A0206]">
                        <img
                          src={config.section01_opening.heroImageUrl}
                          alt="Aakanksha & Akshay"
                          className="w-full h-full object-cover object-center animate-ken-burns"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1A0206]/85 to-transparent" />
                      </div>
                    </div>
                  </ExecutiveReveal>
                )}

                {/* BRIDE NAME (FIRST PRIORITY) -> GROOM NAME */}
                <ExecutiveReveal variant="tilt-in" delayMs={200} className="w-full">
                  <ExecutiveTiltCard className="my-3 py-4 px-3.5 sm:px-5 rounded-3xl bg-gradient-to-b from-[#3D050E]/90 via-[#250308]/95 to-[#3D050E]/90 border border-[#D4AF37]/80 shadow-[0_12px_38px_rgba(0,0,0,0.7),inset_0_0_22px_rgba(212,175,55,0.18)] w-full executive-sheen">
                    <span className="font-cinzel text-[9.5px] tracking-[0.32em] text-[#FF80AB] uppercase block mb-1">
                      ✦ Chi. Sow. Ka. ✦
                    </span>
                    <h1 className="font-royal text-xl sm:text-[26px] font-bold text-gold-foil tracking-wider leading-snug">
                      {config.section01_opening.brideFullName}
                    </h1>

                    <div className="my-2 flex items-center justify-center gap-3">
                      <span className="h-[1px] w-10 sm:w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
                      <span className="font-script text-2xl text-[#FFE599]">with</span>
                      <span className="h-[1px] w-10 sm:w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
                    </div>

                    {/* GROOM NAME */}
                    <span className="font-cinzel text-[9.5px] tracking-[0.32em] text-[#FFE599]/75 uppercase block mb-1">
                      ✦ Chi. ✦
                    </span>
                    <h2 className="font-royal text-xl sm:text-[26px] font-bold text-gold-foil tracking-wider leading-snug">
                      {config.section01_opening.groomFullName}
                    </h2>
                  </ExecutiveTiltCard>
                </ExecutiveReveal>

                {/* Optional Short Line */}
                {config.section01_opening.showShortLine && (
                  <ExecutiveReveal variant="fade-up" delayMs={280}>
                    <p className="font-serif italic text-base sm:text-xl text-[#FFE599] mt-2 tracking-wide">
                      {config.section01_opening.shortLine}
                    </p>
                  </ExecutiveReveal>
                )}

                {/* Twin Flickering Diyas */}
                <div className="mt-4 flex items-center justify-center gap-10 sm:gap-12">
                  <DiyaLamp size={40} />
                  <DiyaLamp size={40} />
                </div>
              </div>

              <OrnamentalDivider className="mt-3 relative z-10" />
            </section>
          )}

          {/* ===============================================================
              SECTION 02 — GANESH VANDANA [OPTIONAL — ON/OFF]
             =============================================================== */}
          {config.section02_ganesh.enabled && (
            <section
              id="section-02"
              className="relative py-10 sm:py-12 px-4 sm:px-6 text-center overflow-hidden border-t border-[#D4AF37]/20"
            >
              <ExecutiveReveal variant="royal-zoom" className="max-w-xs mx-auto flex flex-col items-center">
                <SacredOmMedallion size={52} className="mb-2" />
                <h2 className="font-sanskrit text-2xl sm:text-3xl text-gold-foil tracking-wider">
                  {config.section02_ganesh.mantraDevanagari}
                </h2>
                <p className="font-sanskrit text-xs text-[#FFE599]/75 mt-1.5 leading-relaxed max-w-[260px]">
                  {config.section02_ganesh.shlokaDevanagari}
                </p>

                {/* Lord Ganesha Royal Artwork with Lotus & Chakra */}
                <div className="my-4 relative">
                  <GaneshaRoyalMurti />
                  <div className="flex items-center justify-between w-52 sm:w-56 mx-auto -mt-6 relative z-10">
                    <DiyaLamp size={40} />
                    <DiyaLamp size={40} />
                  </div>
                </div>

                <h3 className="font-cinzel font-semibold text-sm sm:text-lg text-[#FFE599] tracking-[0.14em] uppercase mt-2">
                  {config.section02_ganesh.heading}
                </h3>

                <p className="font-serif italic text-base sm:text-xl text-[#FFF8EB]/90 mt-2 leading-relaxed whitespace-pre-line">
                  {config.section02_ganesh.message}
                </p>

                <OrnamentalDivider variant="floral" className="mt-6" />
              </ExecutiveReveal>
            </section>
          )}

          {/* ===============================================================
              SECTION 03 — BRIDE INTRODUCTION (SINGLE STATIC BEAUTIFUL IMAGE)
             =============================================================== */}
          {config.section03_bride.enabled && (
            <section
              id="section-03"
              className="relative py-10 sm:py-12 px-4 sm:px-6 text-center overflow-hidden border-t border-[#D4AF37]/20"
            >
              <div className="max-w-xs mx-auto flex flex-col items-center w-full">
                <ExecutiveReveal variant="fade-up">
                  <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#880E4F]/45 border border-[#FF80AB]/70 mb-2 shadow-[0_0_18px_rgba(233,30,99,0.3)]">
                    <span className="font-cinzel text-[11.5px] font-bold tracking-[0.28em] text-[#FFE599] uppercase">
                      {config.section03_bride.tag}
                    </span>
                  </div>
                </ExecutiveReveal>

                {/* Single Static Beautiful Portrait of The Bride */}
                <ExecutiveReveal variant="tilt-in" delayMs={100} className="w-full">
                  <ExecutiveTiltCard>
                    <JharokhaPortraitFrame
                      type="bride"
                      imageUrl={config.section03_bride.imageUrl}
                      staticImage={true}
                      onImageClick={(url) => openLightboxByUrl(url)}
                    />
                  </ExecutiveTiltCard>
                </ExecutiveReveal>

                <ExecutiveReveal variant="fade-up" delayMs={180} className="w-full">
                  <h2 className="font-royal text-2xl sm:text-4xl font-bold text-gold-foil tracking-wider mt-4">
                    {config.section03_bride.firstName}
                  </h2>
                  <p className="font-cinzel text-xs sm:text-base tracking-[0.22em] text-[#FFE599] uppercase mt-1">
                    {config.section03_bride.lastName}
                  </p>

                  <div className="mt-4 py-3.5 px-4 sm:px-5 rounded-2xl bg-black/35 border border-[#D4AF37]/45 w-full executive-sheen">
                    <p className="font-serif italic text-sm text-[#FFE599]/80">
                      {config.section03_bride.parentsLabel}
                    </p>
                    <p className="font-cinzel font-semibold text-sm sm:text-base text-[#FFF8EB] mt-0.5">
                      {config.section03_bride.parentsNames}
                    </p>

                    <div className="my-2.5 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

                    <p className="font-serif italic text-xs text-[#FFE599]/75">
                      {config.section03_bride.hostedByLabel}
                    </p>
                    <p className="font-royal text-base text-gold-foil tracking-wider mt-0.5">
                      {config.section03_bride.hostedByFamily}
                    </p>
                  </div>
                </ExecutiveReveal>

                <OrnamentalDivider className="mt-6" />
              </div>
            </section>
          )}

          {/* ===============================================================
              SECTION 04 — GROOM INTRODUCTION (SINGLE STATIC BEAUTIFUL IMAGE)
             =============================================================== */}
          {config.section04_groom.enabled && (
            <section
              id="section-04"
              className="relative py-10 sm:py-12 px-4 sm:px-6 text-center overflow-hidden border-t border-[#D4AF37]/20"
            >
              <div className="max-w-xs mx-auto flex flex-col items-center w-full">
                <ExecutiveReveal variant="fade-up">
                  <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#D4AF37]/20 border border-[#FFE599]/60 mb-2">
                    <span className="font-cinzel text-[11.5px] font-bold tracking-[0.28em] text-[#FFE599] uppercase">
                      {config.section04_groom.tag}
                    </span>
                  </div>
                </ExecutiveReveal>

                {/* Single Static Beautiful Portrait of The Groom */}
                <ExecutiveReveal variant="tilt-in" delayMs={100} className="w-full">
                  <ExecutiveTiltCard>
                    <JharokhaPortraitFrame
                      type="groom"
                      imageUrl={config.section04_groom.imageUrl}
                      staticImage={true}
                      onImageClick={(url) => openLightboxByUrl(url)}
                    />
                  </ExecutiveTiltCard>
                </ExecutiveReveal>

                <ExecutiveReveal variant="fade-up" delayMs={180} className="w-full">
                  <h2 className="font-royal text-2xl sm:text-4xl font-bold text-gold-foil tracking-wider mt-3">
                    {config.section04_groom.firstName}
                  </h2>
                  <p className="font-cinzel text-xs sm:text-base tracking-[0.22em] text-[#FFE599] uppercase mt-1">
                    {config.section04_groom.lastName}
                  </p>

                  <div className="mt-4 py-3.5 px-4 sm:px-5 rounded-2xl bg-black/35 border border-[#D4AF37]/45 w-full executive-sheen">
                    <p className="font-serif italic text-sm text-[#FFE599]/80">
                      {config.section04_groom.parentsLabel}
                    </p>
                    <p className="font-cinzel font-semibold text-sm sm:text-base text-[#FFF8EB] mt-0.5">
                      {config.section04_groom.parentsNames}
                    </p>
                  </div>
                </ExecutiveReveal>

                <OrnamentalDivider className="mt-6" />
              </div>
            </section>
          )}

          {/* ===============================================================
              SECTION 05 — COUPLE INTRODUCTION [OPTIONAL — ON/OFF]
             =============================================================== */}
          {config.section05_couple.enabled && (
            <section
              id="section-05"
              className="relative py-10 sm:py-12 px-4 sm:px-6 text-center overflow-hidden border-t border-[#D4AF37]/20"
            >
              <div className="max-w-xs mx-auto flex flex-col items-center w-full">
                <ExecutiveReveal variant="fade-up">
                  <p className="font-cinzel text-xs tracking-[0.32em] text-[#F5D061] uppercase">
                    {config.section05_couple.topTag}
                  </p>

                  <div className="mt-2 mb-1">
                    <h2 className="font-royal text-2xl sm:text-4xl font-bold text-gold-foil tracking-wider">
                      {config.section05_couple.brideShortName}
                    </h2>
                    <span className="font-script text-3xl text-[#FFE599] block my-0.5">&amp;</span>
                    <h2 className="font-royal text-2xl sm:text-4xl font-bold text-gold-foil tracking-wider">
                      {config.section05_couple.groomShortName}
                    </h2>
                  </div>
                </ExecutiveReveal>

                {/* Couple Royal Frame */}
                <ExecutiveReveal variant="royal-zoom" delayMs={120} className="w-full">
                  <ExecutiveTiltCard>
                    <JharokhaPortraitFrame
                      type="couple"
                      imageUrl={config.section05_couple.imageUrl}
                      onImageClick={(url) => openLightboxByUrl(url)}
                    />
                  </ExecutiveTiltCard>
                </ExecutiveReveal>

                <ExecutiveReveal variant="fade-up" delayMs={200}>
                  <p className="font-cinzel text-xs tracking-[0.28em] text-[#FFE599] uppercase mt-3">
                    {config.section05_couple.bottomTag}
                  </p>
                  <p className="font-serif italic text-lg sm:text-xl text-[#FFF8EB] mt-2">
                    {config.section05_couple.quote}
                  </p>
                </ExecutiveReveal>

                <OrnamentalDivider variant="floral" className="mt-6" />
              </div>
            </section>
          )}

          {/* ===============================================================
              SECTION 06 — SAVE THE DATE [OPTIONAL — ON/OFF]
             =============================================================== */}
          {config.section06_savethedate.enabled && (
            <section
              id="section-06"
              className="relative py-10 sm:py-12 px-3.5 sm:px-6 text-center overflow-hidden border-t border-[#D4AF37]/20"
            >
              <ExecutiveReveal variant="tilt-in">
                <ExecutiveTiltCard className="max-w-xs mx-auto rounded-[28px] sm:rounded-[32px] p-[2px] bg-gold-foil shadow-[0_15px_45px_rgba(0,0,0,0.75)] executive-sheen">
                  <div className="rounded-[26px] sm:rounded-[30px] bg-gradient-to-b from-[#38050D] via-[#220307] to-[#150104] px-4 sm:px-5 py-7 sm:py-8 overflow-hidden relative">
                    <p className="font-cinzel text-xs tracking-[0.32em] text-[#F5D061] uppercase">
                      {config.section06_savethedate.title}
                    </p>

                    {/* Featured Couple Save The Date Visual */}
                    {config.section06_savethedate.imageUrl && (
                      <div className="my-4 w-[70vw] max-w-[208px] aspect-[5/6] mx-auto rounded-t-[110px] rounded-b-2xl p-[2px] bg-gold-foil shadow-xl overflow-hidden">
                        <div className="w-full h-full rounded-t-[108px] rounded-b-[14px] overflow-hidden relative">
                          <img
                            src={config.section06_savethedate.imageUrl}
                            alt="Save the Date — Aakanksha & Akshay"
                            className="w-full h-full object-cover object-center animate-ken-burns"
                          />
                          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#220307] to-transparent" />
                        </div>
                      </div>
                    )}

                    <div className="my-3 py-3 px-4 rounded-2xl bg-black/40 border border-[#D4AF37]/55 inline-block">
                      <p className="font-royal text-xl sm:text-3xl font-bold text-gold-foil tracking-wider">
                        {config.section06_savethedate.dateText}
                      </p>
                      <p className="font-cinzel text-xs tracking-[0.3em] text-[#FFE599] uppercase mt-1">
                        {config.section06_savethedate.dayText}
                      </p>
                    </div>

                    <h3 className="font-royal text-lg sm:text-2xl text-[#FFF8EB] tracking-widest mt-1">
                      {config.section06_savethedate.coupleTitle}
                    </h3>

                    <p className="font-serif italic text-base sm:text-lg text-[#FFE599]/90 mt-2 whitespace-pre-line">
                      {config.section06_savethedate.message}
                    </p>

                    {/* December 2026 Royal Mini Week Strip (Highlighting Dec 2, 3, 4, 5) */}
                    <div className="mt-5 pt-4 border-t border-[#D4AF37]/25">
                      <p className="font-cinzel text-[10.5px] tracking-[0.25em] text-[#FFE599]/75 uppercase mb-2.5">
                        December 2026 • Wedding Week
                      </p>
                      <div className="grid grid-cols-4 gap-1.5 sm:gap-2 text-center">
                        {[
                          { d: '02', day: 'WED', tag: 'Mehendi' },
                          { d: '03', day: 'THU', tag: 'Haldi' },
                          { d: '04', day: 'FRI', tag: 'Vivah', highlight: true },
                          { d: '05', day: 'SAT', tag: 'Reception' },
                        ].map((item) => (
                          <div
                            key={item.d}
                            className={`rounded-xl py-2 px-1 border ${
                              item.highlight
                                ? 'bg-gold-foil text-[#1E0206] border-[#FFF8EB] font-bold shadow-[0_0_15px_rgba(212,175,55,0.6)] scale-105'
                                : 'bg-black/35 text-[#FFF8EB] border-[#D4AF37]/40'
                            }`}
                          >
                            <span className="block text-[9.5px] font-cinzel tracking-wider opacity-80">
                              {item.day}
                            </span>
                            <span className="block font-royal text-base sm:text-lg leading-tight my-0.5">
                              {item.d}
                            </span>
                            <span className="block text-[9.5px] font-sans truncate">
                              {item.tag}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Optional Countdown: DAYS | HOURS | MINUTES | SECONDS */}
                    {config.section06_savethedate.showCountdown && (
                      <CountdownTimer targetIsoDate={config.section06_savethedate.targetIsoDate} />
                    )}
                  </div>
                </ExecutiveTiltCard>
              </ExecutiveReveal>
            </section>
          )}

          {/* ===============================================================
              CELEBRATIONS HEADER + INDIVIDUAL OPTIONAL SECTIONS
             =============================================================== */}
          {config.celebrationsEnabled &&
            config.celebrations.some((c) => c.enabled) && (
              <div className="relative pt-8 border-t border-[#D4AF37]/20 overflow-hidden">
                <ExecutiveReveal variant="fade-up" className="text-center px-4 sm:px-6 mb-2">
                  <RoyalLotusEmblem size={46} className="mb-1" />
                  <h2 className="font-royal text-2xl sm:text-3xl font-bold text-gold-foil tracking-[0.18em] uppercase mt-1">
                    CELEBRATIONS
                  </h2>
                  <p className="font-serif italic text-base text-[#FFE599]/80 mt-0.5">
                    Auspicious moments of joy, rituals &amp; togetherness
                  </p>
                  <OrnamentalDivider variant="floral" className="mt-2" />
                </ExecutiveReveal>

                {config.celebrations
                  .filter((ev) => ev.enabled)
                  .map((ev, idx) => (
                    <ExecutiveReveal key={ev.id} variant="tilt-in" delayMs={60}>
                      <CelebrationSectionCard event={ev} index={idx} />
                    </ExecutiveReveal>
                  ))}
              </div>
            )}

          {/* ===============================================================
              SECTION 13 — OUR MEMORIES [OPTIONAL — ON/OFF]
             =============================================================== */}
          {config.section13_memories.enabled && (
            <section
              id="section-13"
              className="relative py-10 sm:py-12 px-3.5 sm:px-5 text-center overflow-hidden border-t border-[#D4AF37]/20"
            >
              <div className="max-w-xs mx-auto">
                <ExecutiveReveal variant="fade-up">
                  <p className="font-cinzel text-[10.5px] tracking-[0.3em] text-[#F5D061] uppercase">
                    OUR MEMORIES
                  </p>
                  <h2 className="font-royal text-2xl sm:text-3xl font-bold text-gold-foil tracking-wider mt-1">
                    {config.section13_memories.title}
                  </h2>
                  <p className="font-serif italic text-base sm:text-lg text-[#FFE599]/90 mt-2 whitespace-pre-line">
                    {config.section13_memories.quote}
                  </p>
                </ExecutiveReveal>

                {/* Animated Memories Slideshow Stage */}
                {config.section13_memories.showSlideshow && (
                  <ExecutiveReveal variant="royal-zoom" delayMs={100}>
                    <div className="relative mt-5 sm:mt-6 rounded-[26px] sm:rounded-[28px] p-[2.5px] bg-gold-foil shadow-[0_18px_48px_rgba(0,0,0,0.85),0_0_28px_rgba(212,175,55,0.3)] executive-sheen">
                      <div className="relative h-80 sm:h-96 w-full rounded-[24px] sm:rounded-[26px] bg-[#180206] overflow-hidden">
                        {config.section13_memories.memories.map((mem, idx) => (
                          <div
                            key={mem.id}
                            className={`absolute inset-0 transition-all duration-1000 ${
                              idx === activeSlide
                                ? 'opacity-100 scale-100 z-10'
                                : 'opacity-0 scale-105 pointer-events-none z-0'
                            }`}
                          >
                            {mem.imageUrl ? (
                              <img
                                src={mem.imageUrl}
                                alt={mem.label}
                                onClick={() => openLightboxByUrl(mem.imageUrl)}
                                className="w-full h-full object-cover object-center animate-ken-burns cursor-pointer"
                              />
                            ) : (
                              <MemoryIllustrationCard index={idx} label={mem.label} />
                            )}

                            {/* Top Right Fullscreen Lightbox Button */}
                            {mem.imageUrl && (
                              <button
                                type="button"
                                onClick={() => openLightboxByUrl(mem.imageUrl)}
                                className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm border border-[#FFE599]/50 text-[#FFE599] flex items-center justify-center hover:bg-black"
                                title="View Fullscreen"
                              >
                                <Maximize2 className="w-3.5 h-3.5" />
                              </button>
                            )}

                            {/* Bottom Caption Overlay */}
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-4 text-left">
                              <span className="font-cinzel text-[10.5px] tracking-[0.25em] text-[#F5D061] block">
                                {mem.label}
                              </span>
                              <p className="font-serif italic text-sm sm:text-base text-white leading-snug">
                                {mem.caption}
                              </p>
                            </div>
                          </div>
                        ))}

                        {/* Prev / Next Controls */}
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlide(
                              (prev) =>
                                (prev - 1 + config.section13_memories.memories.length) %
                                config.section13_memories.memories.length
                            )
                          }
                          className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/60 border border-[#FFE599]/50 text-[#FFE599] flex items-center justify-center hover:bg-black"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlide(
                              (prev) => (prev + 1) % config.section13_memories.memories.length
                            )
                          }
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/60 border border-[#FFE599]/50 text-[#FFE599] flex items-center justify-center hover:bg-black"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </ExecutiveReveal>
                )}

                {/* Thumbnail Strip for MOMENT 01 — MOMENT 08 */}
                <div className="grid grid-cols-4 gap-2 mt-3.5">
                  {config.section13_memories.memories.map((mem, idx) => (
                    <button
                      key={mem.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`rounded-xl p-[1.5px] transition-all duration-300 ${
                        activeSlide === idx
                          ? 'bg-gold-foil scale-105 shadow-[0_0_15px_rgba(212,175,55,0.65)]'
                          : 'bg-[#D4AF37]/30 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <div className="h-14 sm:h-16 rounded-[10px] bg-[#240308] overflow-hidden flex flex-col items-center justify-center relative">
                        {mem.imageUrl ? (
                          <img
                            src={mem.imageUrl}
                            alt={mem.label}
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <span className="text-[10.5px] font-cinzel text-[#FFE599] font-bold">
                            0{idx + 1}
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <OrnamentalDivider className="mt-7" />
              </div>
            </section>
          )}

          {/* ===============================================================
              SECTION 14 — FAMILY BLESSINGS [OPTIONAL — ON/OFF]
             =============================================================== */}
          {config.section14_blessings.enabled && (
            <section
              id="section-14"
              className="relative py-10 sm:py-12 px-4 sm:px-6 text-center overflow-hidden border-t border-[#D4AF37]/20"
            >
              <ExecutiveReveal variant="fade-up" className="max-w-xs mx-auto">
                <p className="font-cinzel text-xs tracking-[0.24em] text-[#F5D061] uppercase leading-relaxed">
                  {config.section14_blessings.title}
                </p>

                <OrnamentalDivider variant="floral" className="my-3" />

                <h2 className="font-royal text-2xl sm:text-3xl font-bold text-gold-foil tracking-wider">
                  {config.section14_blessings.familyName}
                </h2>

                <p className="font-serif italic text-base sm:text-xl text-[#FFF8EB]/90 mt-2 whitespace-pre-line">
                  {config.section14_blessings.message}
                </p>

                {config.section14_blessings.showFamilyMembers &&
                  config.section14_blessings.familyMembers.length > 0 && (
                    <div className="mt-5 p-4 rounded-2xl bg-black/35 border border-[#D4AF37]/45 space-y-2 executive-sheen">
                      <p className="font-cinzel text-[10.5px] tracking-[0.25em] text-[#FFE599]/75 uppercase">
                        Warm Compliments From
                      </p>
                      {config.section14_blessings.familyMembers
                        .filter((m) => m.trim().length > 0)
                        .map((member, i) => (
                          <p
                            key={i}
                            className="font-serif text-sm sm:text-lg text-[#FFE599] font-medium"
                          >
                            ✦ {member}
                          </p>
                        ))}
                    </div>
                  )}

                <OrnamentalDivider className="mt-6" />
              </ExecutiveReveal>
            </section>
          )}

          {/* ===============================================================
              SECTION 15 — VENUE / DIRECTIONS [OPTIONAL — ON/OFF]
             =============================================================== */}
          {config.section15_venue.enabled && (
            <section
              id="section-15"
              className="relative py-10 sm:py-12 px-3.5 sm:px-5 text-center overflow-hidden border-t border-[#D4AF37]/20"
            >
              <ExecutiveReveal variant="tilt-in">
                <ExecutiveTiltCard className="max-w-xs mx-auto rounded-[28px] sm:rounded-[32px] p-[2px] bg-gold-foil shadow-[0_15px_45px_rgba(0,0,0,0.75)] executive-sheen">
                  <div className="rounded-[26px] sm:rounded-[30px] bg-gradient-to-b from-[#2E040A] via-[#1E0206] to-[#130103] px-4 sm:px-5 py-7 sm:py-8">
                    <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-gold-foil text-[#1E0206] shadow-md mb-3">
                      <MapPin className="w-5 h-5" />
                    </div>

                    <p className="font-cinzel text-xs tracking-[0.3em] text-[#F5D061] uppercase">
                      {config.section15_venue.title}
                    </p>

                    <h2 className="font-royal text-xl sm:text-3xl font-bold text-gold-foil tracking-wide mt-2">
                      {config.section15_venue.venueName}
                    </h2>

                    <div className="mt-2 space-y-0.5 font-serif text-sm sm:text-lg text-[#FFF8EB]/90 leading-snug">
                      {config.section15_venue.venueAddress.map((line, idx) => (
                        <p key={idx}>{line}</p>
                      ))}
                    </div>

                    {/* Optional Google Maps Scannable QR Code */}
                    {config.section15_venue.showQrCode && (
                      <div className="my-5 flex flex-col items-center">
                        <div className="p-3 rounded-2xl bg-[#FFF8EB] border-4 border-[#D4AF37] shadow-[0_8px_25px_rgba(212,175,55,0.35)]">
                          <QRCodeSVG
                            value={config.section15_venue.mapUrl}
                            size={128}
                            bgColor="#FFF8EB"
                            fgColor="#2B040A"
                            level="M"
                          />
                        </div>
                        <span className="font-cinzel text-[10.5px] tracking-[0.22em] text-[#FFE599]/80 uppercase mt-2">
                          Scan QR for Google Maps Navigation
                        </span>
                      </div>
                    )}

                    <div className="mt-4 flex flex-col gap-2.5">
                      <a
                        href={config.section15_venue.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gold-foil text-[#1E0206] font-cinzel font-bold text-xs tracking-[0.18em] uppercase shadow-[0_6px_20px_rgba(212,175,55,0.45)] hover:scale-[1.02] transition-all"
                      >
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>GET DIRECTIONS</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>

                      <button
                        type="button"
                        onClick={copyVenueLink}
                        className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-black/40 hover:bg-black/60 border border-[#D4AF37]/50 text-[#FFE599] font-cinzel text-[10.5px] tracking-[0.18em] uppercase transition-all"
                      >
                        {copiedMapLink ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Google Maps Link Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Google Maps Link</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </ExecutiveTiltCard>
              </ExecutiveReveal>
            </section>
          )}

          {/* ===============================================================
              SECTION 17 — HASHTAG [OPTIONAL — ON/OFF]
             =============================================================== */}
          {config.section17_hashtag.enabled && (
            <section
              id="section-17"
              className="relative py-10 px-4 sm:px-6 text-center overflow-hidden border-t border-[#D4AF37]/20"
            >
              <ExecutiveReveal variant="royal-zoom">
                <div className="max-w-xs mx-auto rounded-3xl bg-gradient-to-b from-[#33040B] to-[#1A0206] border border-[#D4AF37]/60 p-5 sm:p-6 shadow-xl executive-sheen">
                  <p className="font-cinzel text-[11.5px] tracking-[0.28em] text-[#F5D061] uppercase">
                    {config.section17_hashtag.title}
                  </p>

                  <p className="font-royal text-lg sm:text-2xl font-bold text-gold-foil tracking-wider mt-3 break-all">
                    {config.section17_hashtag.hashtag}
                  </p>

                  <p className="font-serif italic text-sm text-[#FFF8EB]/80 mt-2">
                    {config.section17_hashtag.subtext}
                  </p>

                  <button
                    type="button"
                    onClick={copyHashtag}
                    className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#D4AF37]/20 hover:bg-[#D4AF37]/35 border border-[#FFE599]/60 text-[#FFE599] font-cinzel text-[10.5px] tracking-[0.2em] uppercase transition-all"
                  >
                    {copiedHashtag ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Hashtag Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Hashtag</span>
                      </>
                    )}
                  </button>
                </div>
              </ExecutiveReveal>
            </section>
          )}

          {/* ===============================================================
              SECTION 18 — CLOSING [OPTIONAL — ON/OFF]
             =============================================================== */}
          {config.section18_closing.enabled && (
            <section
              id="section-18"
              className="relative py-12 sm:py-14 px-4 sm:px-6 text-center overflow-hidden border-t border-[#D4AF37]/20"
            >
              <ExecutiveReveal variant="fade-up" className="max-w-xs mx-auto flex flex-col items-center">
                {/* Romantic Closing Couple Medallion */}
                {config.section18_closing.imageUrl && (
                  <div
                    onClick={() => openLightboxByUrl(config.section18_closing.imageUrl)}
                    className="mb-5 w-40 h-40 sm:w-48 sm:h-48 rounded-full p-[3px] bg-gold-foil shadow-[0_12px_35px_rgba(0,0,0,0.8),0_0_28px_rgba(212,175,55,0.4)] overflow-hidden cursor-pointer executive-sheen"
                  >
                    <img
                      src={config.section18_closing.imageUrl}
                      alt="Aakanksha & Akshay"
                      className="w-full h-full rounded-full object-cover object-center animate-ken-burns"
                    />
                  </div>
                )}

                <div className="flex items-center justify-center gap-6 mb-3">
                  <DiyaLamp size={38} />
                  <DiyaLamp size={38} />
                </div>

                <h2 className="font-royal text-2xl sm:text-3xl font-bold text-gold-foil tracking-[0.16em] uppercase">
                  {config.section18_closing.heading}
                </h2>

                <p className="font-serif italic text-lg sm:text-xl text-[#FFF8EB] mt-2 whitespace-pre-line leading-relaxed">
                  {config.section18_closing.line1}
                </p>

                <p className="font-serif text-base sm:text-lg text-[#FFE599]/85 mt-3 whitespace-pre-line leading-relaxed">
                  {config.section18_closing.line2}
                </p>

                <OrnamentalDivider variant="floral" className="my-5" />

                <p className="font-cinzel text-xs tracking-[0.3em] text-[#F5D061] uppercase">
                  {config.section18_closing.signoff}
                </p>

                {/* BRIDE -> GROOM NAME PRIORITY */}
                <h3 className="font-royal text-2xl sm:text-4xl font-bold text-gold-foil tracking-wider mt-3">
                  {config.section18_closing.brideName}
                </h3>
                <span className="font-script text-3xl text-[#FFE599] my-0.5">&amp;</span>
                <h3 className="font-royal text-2xl sm:text-4xl font-bold text-gold-foil tracking-wider">
                  {config.section18_closing.groomName}
                </h3>

                <p className="font-cinzel font-semibold text-base tracking-[0.22em] text-[#FFE599] uppercase mt-4">
                  {config.section18_closing.familyName}
                </p>

                {/* Bespoke Golden Royal Closing Crest & Sanskrit Blessing (Replaces Emojis) */}
                <RoyalClosingCrest className="mt-5" />
                <p className="font-sanskrit text-lg tracking-widest text-gold-foil mt-1">
                  {config.section18_closing.footerIcons}
                </p>

                {/* Interactive Blessings & WhatsApp Share */}
                <div className="mt-8 w-full flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={triggerRoyalPetalBurst}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gold-foil text-[#1E0206] font-cinzel font-bold text-xs tracking-[0.18em] uppercase shadow-[0_6px_25px_rgba(212,175,55,0.45)] hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    <Heart className="w-4 h-4 fill-[#880E4F] text-[#880E4F]" />
                    <span>Shower Blessings &amp; Flowers</span>
                    <Sparkles className="w-4 h-4" />
                  </button>

                  <a
                    href={generateWhatsAppShareUrl(config)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1B5E20]/80 hover:bg-[#1B5E20] border border-[#FFE599]/60 text-[#FFF8EB] font-cinzel font-semibold text-xs tracking-[0.16em] uppercase transition-all"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[#FFE599]" />
                    <span>Share Invitation on WhatsApp</span>
                  </a>
                </div>
              </ExecutiveReveal>
            </section>
          )}
        </div>
      </div>

      {/* Fullscreen Executive Cinema Lightbox */}
      <ExecutiveLightbox
        items={allLightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}

export default App;
