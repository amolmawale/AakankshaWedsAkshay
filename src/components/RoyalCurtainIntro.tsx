import React, { useState } from 'react';
import { Sparkles, Volume2 } from 'lucide-react';
import { DiyaLamp, OrnamentalDivider, SacredOmMedallion } from './RoyalArtwork';

interface RoyalCurtainIntroProps {
  hostFamily: string;
  brideName: string;
  groomName: string;
  dateText: string;
  onOpen: (withMusic: boolean) => void;
}

export const RoyalCurtainIntro: React.FC<RoyalCurtainIntroProps> = ({
  hostFamily,
  brideName,
  groomName,
  dateText,
  onOpen,
}) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = (withMusic: boolean) => {
    setIsOpening(true);
    setTimeout(() => {
      onOpen(withMusic);
    }, 1050);
  };

  return (
    <div
      className={`fixed inset-0 w-screen h-[100dvh] z-[60] flex items-center justify-center overflow-hidden transition-opacity duration-700 ${
        isOpening ? 'pointer-events-none opacity-0 delay-500' : 'opacity-100'
      }`}
    >
      {/* Ambient Dark Backdrop */}
      <div className="absolute inset-0 bg-[#0F0103]/95 backdrop-blur-md" />

      {/* 9:16 Royal Curtain Stage */}
      <div className="relative w-full max-w-[440px] h-full md:h-[94vh] md:max-h-[900px] md:rounded-[38px] overflow-hidden flex items-center justify-center shadow-[0_0_90px_rgba(212,175,55,0.3)] border border-[#D4AF37]/50">
        {/* Left Velvet Curtain */}
        <div
          className={`absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#1E0206] via-[#3D050E] to-[#580816] border-r-2 border-[#D4AF37]/70 shadow-2xl transition-transform duration-1000 ease-in-out z-10 ${
            isOpening ? '-translate-x-full' : 'translate-x-0'
          }`}
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:18px_18px]" />
          <div className="absolute inset-y-0 right-2 w-1 border-r border-dashed border-[#FFE599]/40" />
        </div>

        {/* Right Velvet Curtain */}
        <div
          className={`absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#1E0206] via-[#3D050E] to-[#580816] border-l-2 border-[#D4AF37]/70 shadow-2xl transition-transform duration-1000 ease-in-out z-10 ${
            isOpening ? 'translate-x-full' : 'translate-x-0'
          }`}
        >
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:18px_18px]" />
          <div className="absolute inset-y-0 left-2 w-1 border-l border-dashed border-[#FFE599]/40" />
        </div>

        {/* Center Royal Seal & Invitation Plaque */}
        <div
          className={`relative z-20 flex flex-col items-center text-center px-5 sm:px-6 py-6 sm:py-7 mx-3.5 sm:mx-5 rounded-3xl bg-gradient-to-b from-[#2B040A]/95 via-[#1E0207]/95 to-[#140104]/95 border-2 border-[#D4AF37] shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_35px_rgba(212,175,55,0.35)] transition-all duration-700 ${
            isOpening ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
          }`}
        >
          <SacredOmMedallion size={42} className="mb-1" />
          <p className="font-sanskrit text-base sm:text-lg text-[#FFE599] tracking-wider mb-1">
            ॥ ॐ श्री गणेशाय नमः ॥
          </p>

          <OrnamentalDivider variant="floral" className="my-1" />

          <p className="font-cinzel text-[11.5px] tracking-[0.26em] uppercase text-[#F5D061] mt-1">
            Royal Invitation From
          </p>
          <p className="font-royal text-base sm:text-lg font-semibold text-gold-foil tracking-wider mt-1">
            {hostFamily}
          </p>

          {/* Royal Monogram Crest with Couple Cameo */}
          <div className="relative my-3.5 sm:my-4 w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[2.5px] bg-gold-foil shadow-[0_0_35px_rgba(212,175,55,0.55)] flex items-center justify-center executive-sheen">
            <div className="relative w-full h-full rounded-full bg-[#240308] border border-[#FFE599]/50 overflow-hidden flex flex-col items-center justify-end">
              <img
                src="/photos/couple-chhatri-petals.jpg"
                alt="Aakanksha & Akshay"
                className="absolute inset-0 w-full h-full object-cover object-center animate-ken-burns opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E0206]/90 via-[#1E0206]/25 to-transparent" />
              <div className="relative z-10 pb-2 flex flex-col items-center">
                <span className="font-royal text-lg font-bold text-gold-foil tracking-widest drop-shadow flex items-center gap-1.5">
                  <span>A</span>
                  <span className="text-[10px] text-[#FFE599]">✦</span>
                  <span>A</span>
                </span>
                <span className="text-[8.5px] font-cinzel tracking-[0.2em] text-[#FFE599] uppercase">
                  04 • 12 • 2026
                </span>
              </div>
            </div>
          </div>

          {/* Bride -> Groom Priority */}
          <h1 className="font-royal text-2xl sm:text-3xl text-gold-foil tracking-wider leading-tight">
            {brideName}
          </h1>
          <span className="font-script text-2xl text-[#FFE599] my-0.5">&amp;</span>
          <h2 className="font-royal text-2xl sm:text-3xl text-gold-foil tracking-wider leading-tight">
            {groomName}
          </h2>

          <p className="font-cinzel text-xs tracking-[0.22em] text-[#FFF6D6]/80 mt-2.5 sm:mt-3 uppercase">
            {dateText}
          </p>

          <div className="flex items-center justify-center gap-6 my-2.5 sm:my-3">
            <DiyaLamp size={36} />
            <DiyaLamp size={36} />
          </div>

          {/* Primary Open Button with Royal Sound (Pop-Up Animation on the same text/button) */}
          <button
            type="button"
            onClick={() => handleOpenClick(true)}
            className="mt-1.5 sm:mt-2 group relative inline-flex items-center justify-center gap-2 sm:gap-2.5 px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-gold-foil text-[#1E0206] font-cinzel font-bold text-xs sm:text-sm tracking-[0.16em] uppercase animate-royal-popup hover:scale-110 active:scale-95 transition-transform cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#3D050E] shrink-0" />
            <span>Open Royal Invitation</span>
            <Volume2 className="w-4 h-4 text-[#3D050E] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => handleOpenClick(true)}
            className="mt-3 text-xs sm:text-sm font-serif italic text-[#FFE599]/85 hover:text-[#FFE599] tracking-wide transition-colors cursor-pointer"
          >
            ✦ Kindly tap above to view the wedding invitation ✦
          </button>
        </div>
      </div>
    </div>
  );
};
