import React from 'react';
import { CelebrationThemeId } from '../types/invitation';

export const DiyaLamp: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 48,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <defs>
      <radialGradient id="flameGlow" cx="50%" cy="30%" r="45%">
        <stop offset="0%" stopColor="#FFF59D" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#FFA000" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#FF6F00" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="brassGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#BF953F" />
        <stop offset="35%" stopColor="#FCF6BA" />
        <stop offset="70%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#8A5A10" />
      </linearGradient>
    </defs>
    {/* Aura */}
    <circle cx="40" cy="24" r="22" fill="url(#flameGlow)" className="animate-pulse-glow" />
    {/* Animated Flame */}
    <g className="origin-[40px_38px] animate-diya-flame">
      <path
        d="M40 10C40 10 50 22 50 30C50 35.5 45.5 40 40 40C34.5 40 30 35.5 30 30C30 22 40 10 40 10Z"
        fill="#FF9800"
      />
      <path
        d="M40 16C40 16 46 25 46 31C46 34.5 43.3 37.5 40 37.5C36.7 37.5 34 34.5 34 31C34 25 40 16 40 16Z"
        fill="#FFEE58"
      />
      <ellipse cx="40" cy="34" rx="2.5" ry="4" fill="#FFFFFF" />
    </g>
    {/* Diya Bowl */}
    <path
      d="M14 42C14 42 26 46 40 46C54 46 66 42 66 42C63 56 52 63 40 63C28 63 17 56 14 42Z"
      fill="url(#brassGold)"
      stroke="#FFE599"
      strokeWidth="1.2"
    />
    {/* Decorative rim */}
    <path
      d="M14 42C26 40 54 40 66 42"
      stroke="#FFF6D6"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Carvings on diya */}
    <path
      d="M22 49C28 53 52 53 58 49"
      stroke="#5C3F06"
      strokeWidth="1.2"
      strokeDasharray="3 3"
    />
    {/* Pedestal base */}
    <path
      d="M32 63L26 70H54L48 63H32Z"
      fill="url(#brassGold)"
      stroke="#FFE599"
      strokeWidth="1"
    />
  </svg>
);

export const TempleBell: React.FC<{ className?: string; height?: number }> = ({
  className = '',
  height = 88,
}) => (
  <svg
    width={height * 0.5}
    height={height}
    viewBox="0 0 48 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`origin-top animate-bell-sway ${className}`}
  >
    <defs>
      <linearGradient id="bellGold" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#9A6F18" />
        <stop offset="50%" stopColor="#FCF6BA" />
        <stop offset="100%" stopColor="#B38728" />
      </linearGradient>
    </defs>
    {/* Chain */}
    <line x1="24" y1="0" x2="24" y2="44" stroke="url(#bellGold)" strokeWidth="2.2" strokeDasharray="4 2" />
    <circle cx="24" cy="14" r="3" fill="url(#bellGold)" />
    <circle cx="24" cy="28" r="3" fill="url(#bellGold)" />
    {/* Marigold puff above bell */}
    <circle cx="24" cy="42" r="7" fill="#FF8F00" stroke="#FFD54F" strokeWidth="1" />
    <circle cx="24" cy="42" r="4" fill="#D84315" />
    {/* Bell crown */}
    <path d="M18 50H30L32 56H16L18 50Z" fill="url(#bellGold)" />
    {/* Bell dome */}
    <path
      d="M14 56C14 56 12 72 6 78H42C36 72 34 56 34 56H14Z"
      fill="url(#bellGold)"
      stroke="#FFF6D6"
      strokeWidth="1"
    />
    {/* Bell clapper */}
    <circle cx="24" cy="81" r="4" fill="#FFE599" />
  </svg>
);

export const GaneshaRoyalMurti: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`relative flex flex-col items-center justify-center ${className}`}>
    {/* Rotating sacred chakra mandala behind Lord Ganesha */}
    <svg
      viewBox="0 0 260 260"
      className="w-56 h-56 sm:w-64 sm:h-64 animate-spin-slow opacity-40"
      fill="none"
    >
      <circle cx="130" cy="130" r="120" stroke="#D4AF37" strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="130" cy="130" r="104" stroke="#FFE599" strokeWidth="1.2" />
      <circle cx="130" cy="130" r="88" stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="2 5" />
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 360) / 16;
        return (
          <g key={i} transform={`rotate(${angle} 130 130)`}>
            <path
              d="M130 10 C138 26, 138 38, 130 46 C122 38, 122 26, 130 10 Z"
              fill="#D4AF37"
              fillOpacity="0.45"
              stroke="#FFE599"
              strokeWidth="0.8"
            />
          </g>
        );
      })}
    </svg>

    {/* Central Lord Ganesha Artwork */}
    <svg
      viewBox="0 0 220 220"
      className="w-44 h-44 sm:w-52 sm:h-52 absolute inset-0 m-auto drop-shadow-[0_0_20px_rgba(212,175,55,0.45)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="ganeshGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#BF953F" />
          <stop offset="30%" stopColor="#FCF6BA" />
          <stop offset="65%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A6F18" />
        </linearGradient>
        <linearGradient id="lotusPink" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FF80AB" />
          <stop offset="100%" stopColor="#AD1457" />
        </linearGradient>
      </defs>

      {/* Halo glow */}
      <circle cx="110" cy="95" r="56" fill="#D4AF37" fillOpacity="0.12" stroke="url(#ganeshGold)" strokeWidth="1.5" />

      {/* Royal Mukut (Crown) */}
      <path
        d="M110 22L126 54L138 68H82L94 54L110 22Z"
        fill="url(#ganeshGold)"
        stroke="#FFF8EB"
        strokeWidth="1.2"
      />
      <circle cx="110" cy="46" r="5" fill="#B71C1C" stroke="#FFE599" strokeWidth="1.2" />
      <circle cx="110" cy="20" r="3.5" fill="#FFE599" />

      {/* Ears */}
      <path
        d="M80 72C54 66 48 92 64 108C72 115 82 110 85 102"
        fill="url(#ganeshGold)"
        fillOpacity="0.25"
        stroke="url(#ganeshGold)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M140 72C166 66 172 92 156 108C148 115 138 110 135 102"
        fill="url(#ganeshGold)"
        fillOpacity="0.25"
        stroke="url(#ganeshGold)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Tilak on forehead */}
      <path d="M98 76 Q110 80 122 76" stroke="#FFE599" strokeWidth="2" strokeLinecap="round" />
      <path d="M101 81 Q110 84 119 81" stroke="#FFE599" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="110" cy="86" r="3.5" fill="#E53935" stroke="#FFE599" strokeWidth="1" />

      {/* Graceful Trunk (Valampuri/Idampuri calligraphic curve) */}
      <path
        d="M94 74 C90 95, 92 116, 106 130 C118 140, 134 134, 132 122 C130 114, 121 116, 123 123"
        stroke="url(#ganeshGold)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      {/* Left tusk */}
      <path d="M96 108 L87 114" stroke="#FFF8EB" strokeWidth="2.5" strokeLinecap="round" />

      {/* Blessing Hand & Modak Bowl */}
      <circle cx="148" cy="126" r="9" fill="url(#ganeshGold)" fillOpacity="0.2" stroke="url(#ganeshGold)" strokeWidth="1.8" />
      <circle cx="148" cy="126" r="2.5" fill="#E53935" />
      <circle cx="72" cy="128" r="7" fill="#FFD54F" stroke="url(#ganeshGold)" strokeWidth="1.5" />

      {/* Blooming Sacred Lotus Base */}
      <g transform="translate(0, 8)">
        <path
          d="M110 144 C122 158, 124 174, 110 184 C96 174, 98 158, 110 144 Z"
          fill="url(#lotusPink)"
          stroke="url(#ganeshGold)"
          strokeWidth="1.5"
        />
        <path
          d="M110 184 C128 176, 146 162, 142 148 C128 152, 118 164, 110 184 Z"
          fill="url(#lotusPink)"
          stroke="url(#ganeshGold)"
          strokeWidth="1.4"
        />
        <path
          d="M110 184 C92 176, 74 162, 78 148 C92 152, 102 164, 110 184 Z"
          fill="url(#lotusPink)"
          stroke="url(#ganeshGold)"
          strokeWidth="1.4"
        />
        <path
          d="M110 184 C138 184, 164 174, 164 160 C146 160, 128 170, 110 184 Z"
          fill="#880E4F"
          stroke="url(#ganeshGold)"
          strokeWidth="1.2"
        />
        <path
          d="M110 184 C82 184, 56 174, 56 160 C74 160, 92 170, 110 184 Z"
          fill="#880E4F"
          stroke="url(#ganeshGold)"
          strokeWidth="1.2"
        />
      </g>
    </svg>
  </div>
);

export const OrnamentalDivider: React.FC<{ className?: string; variant?: 'gold' | 'floral' }> = ({
  className = '',
  variant = 'gold',
}) => (
  <div className={`flex items-center justify-center w-full my-3 select-none ${className}`}>
    <svg viewBox="0 0 320 32" className="w-64 sm:w-72 h-7" fill="none">
      <defs>
        <linearGradient id="divGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
          <stop offset="25%" stopColor="#D4AF37" />
          <stop offset="50%" stopColor="#FFF6D6" />
          <stop offset="75%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1="8" y1="16" x2="128" y2="16" stroke="url(#divGold)" strokeWidth="1.2" />
      <line x1="192" y1="16" x2="312" y2="16" stroke="url(#divGold)" strokeWidth="1.2" />
      <circle cx="118" cy="16" r="2.2" fill="#FFE599" />
      <circle cx="202" cy="16" r="2.2" fill="#FFE599" />
      {variant === 'floral' ? (
        <g transform="translate(160, 16)">
          <path d="M0 -11 C4 -4, 4 4, 0 11 C-4 4, -4 -4, 0 -11Z" fill="#D4AF37" />
          <path d="M-11 0 C-4 -4, 4 -4, 11 0 C4 4, -4 4, -11 0Z" fill="#D4AF37" />
          <path d="M-8 -8 C-2 -4, 2 4, 8 8 C2 4, -4 -2, -8 -8Z" stroke="#FFE599" strokeWidth="1.2" />
          <path d="M8 -8 C2 -4, -2 4, -8 8" stroke="#FFE599" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="3.5" fill="#FFF6D6" />
        </g>
      ) : (
        <g transform="translate(160, 16)">
          <polygon points="0,-10 10,0 0,10 -10,0" fill="none" stroke="#FFE599" strokeWidth="1.3" />
          <polygon points="0,-5 5,0 0,5 -5,0" fill="#D4AF37" />
          <path d="M-22 0 Q-16 -7 -10 0 Q-16 7 -22 0 Z" fill="none" stroke="#D4AF37" strokeWidth="1.1" />
          <path d="M22 0 Q16 -7 10 0 Q16 7 22 0 Z" fill="none" stroke="#D4AF37" strokeWidth="1.1" />
        </g>
      )}
    </svg>
  </div>
);

export const RoyalMandapHeaderArch: React.FC = () => (
  <div className="relative w-full pointer-events-none select-none overflow-hidden">
    {/* Top Marigold & Mango Leaf Toran Garland */}
    <svg viewBox="0 0 400 95" className="w-full h-auto drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)]" preserveAspectRatio="none">
      <defs>
        <linearGradient id="archGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8A6311" />
          <stop offset="25%" stopColor="#FCF6BA" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="75%" stopColor="#FCF6BA" />
          <stop offset="100%" stopColor="#8A6311" />
        </linearGradient>
      </defs>
      {/* Carved Palace Arch */}
      <path
        d="M0 0 H400 V75 C365 55, 340 35, 310 28 C275 20, 240 16, 200 6 C160 16, 125 20, 90 28 C60 35, 35 55, 0 75 Z"
        fill="#220308"
        stroke="url(#archGold)"
        strokeWidth="2.5"
      />
      <path
        d="M0 10 C50 10, 120 18, 200 2 C280 18, 350 10, 400 10"
        stroke="#FFE599"
        strokeWidth="1"
        strokeDasharray="3 3"
        fill="none"
      />
      {/* Scalloped floral toran swags */}
      {[40, 120, 200, 280, 360].map((cx, i) => (
        <g key={i}>
          <path
            d={`M${cx - 40} 8 Q${cx} 46 ${cx + 40} 8`}
            fill="none"
            stroke="#FF9800"
            strokeWidth="5"
            strokeDasharray="6 4"
            strokeLinecap="round"
          />
          <path
            d={`M${cx - 40} 12 Q${cx} 52 ${cx + 40} 12`}
            fill="none"
            stroke="#FDD835"
            strokeWidth="3"
            strokeDasharray="4 5"
            strokeLinecap="round"
          />
          {/* Jasmine tassel drop */}
          <line x1={cx} y1="28" x2={cx} y2="54" stroke="#FFF8EB" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx={cx} cy="57" r="4" fill="#E91E63" stroke="#FFE599" strokeWidth="1" />
        </g>
      ))}
    </svg>
  </div>
);

interface JharokhaFrameProps {
  type: 'bride' | 'groom' | 'couple';
  imageUrl?: string;
  staticImage?: boolean;
  onImageClick?: (url: string) => void;
}

export const JharokhaPortraitFrame: React.FC<JharokhaFrameProps> = ({
  type,
  imageUrl,
  staticImage = false,
  onImageClick,
}) => {
  return (
    <div className="flex flex-col items-center w-full px-2">
      <div className="relative mx-auto w-[80vw] max-w-[268px] sm:max-w-[292px] aspect-[4/5] flex items-center justify-center my-3 group">
        {/* Rotating concentric royal sunburst mandalas behind frame */}
        <svg
          viewBox="0 0 260 260"
          className="absolute -inset-4 sm:-inset-5 w-[calc(100%+2rem)] sm:w-[calc(100%+2.5rem)] h-[calc(100%+2rem)] sm:h-[calc(100%+2.5rem)] animate-spin-reverse-slow opacity-35 pointer-events-none"
          fill="none"
        >
          <circle cx="130" cy="130" r="122" stroke="#D4AF37" strokeWidth="1.2" strokeDasharray="5 5" />
          <circle cx="130" cy="130" r="110" stroke="#FFE599" strokeWidth="0.9" />
          <circle cx="130" cy="130" r="98" stroke="#D4AF37" strokeWidth="0.6" strokeDasharray="2 6" />
        </svg>

        {/* Ambient Golden Aura Glow */}
        <div className="absolute -inset-2 rounded-t-[150px] rounded-b-3xl bg-gradient-to-b from-[#D4AF37]/30 via-[#FF80AB]/15 to-transparent blur-xl animate-pulse-glow pointer-events-none" />

        {/* Main Royal Jharokha Arch Container with Executive Light Sheen */}
        <div className="relative w-full h-full rounded-t-[140px] rounded-b-2xl p-[3.5px] bg-gold-foil shadow-[0_18px_50px_rgba(0,0,0,0.85),0_0_32px_rgba(212,175,55,0.4)] overflow-hidden executive-sheen">
          <div className="relative w-full h-full rounded-t-[136px] rounded-b-[13px] bg-gradient-to-b from-[#3A060E] via-[#240308] to-[#140104] overflow-hidden flex flex-col items-center justify-end">
            {/* Inner decorative scalloped arch SVG overlay */}
            <svg
              viewBox="0 0 240 300"
              className="absolute inset-0 w-full h-full pointer-events-none z-20"
              fill="none"
            >
              <path
                d="M8 292 V125 C8 55, 65 12, 120 6 C175 12, 232 55, 232 125 V292 H8 Z"
                stroke="#FFE599"
                strokeOpacity="0.65"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              {/* Top Jharokha Kalash Finial */}
              <circle cx="120" cy="14" r="4.5" fill="#FFE599" />
              <path d="M104 20 Q120 30 136 20" stroke="#D4AF37" strokeWidth="1.5" />
              {/* Corner floral motifs */}
              <circle cx="22" cy="278" r="5" fill="#D4AF37" fillOpacity="0.5" stroke="#FFE599" strokeWidth="1" />
              <circle cx="218" cy="278" r="5" fill="#D4AF37" fillOpacity="0.5" stroke="#FFE599" strokeWidth="1" />
            </svg>

            {imageUrl ? (
              <div
                onClick={() => onImageClick && onImageClick(imageUrl)}
                className="relative w-full h-full cursor-pointer overflow-hidden"
              >
                <img
                  src={imageUrl}
                  alt={type}
                  className={`w-full h-full object-cover object-top ${
                    staticImage ? '' : 'animate-ken-burns'
                  }`}
                />
              </div>
            ) : (
              /* Heirloom Royal Indian Wedding Artwork Illustration */
              <div className="w-full h-full flex items-center justify-center relative">
                {type === 'bride' && <BrideRoyalIllustration />}
                {type === 'groom' && <GroomRoyalIllustration />}
                {type === 'couple' && <CoupleRoyalIllustration />}
              </div>
            )}

            {/* Subtle bottom royal vignette */}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#160205]/80 via-[#160205]/25 to-transparent z-10 pointer-events-none" />
          </div>
        </div>

        {/* Decorative Golden Lotus Medallion Corner Clusters */}
        <div className="absolute -bottom-3 -left-2.5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#3D050E] to-[#1A0206] border-2 border-[#FFE599] shadow-md flex items-center justify-center z-30 animate-float-slow">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <path d="M12 3C14 7 15 10 12 14C9 10 10 7 12 3Z" fill="#D4AF37" />
            <path d="M12 14C15 11 19 10 20 13C17 15 15 15 12 14Z" fill="#FFE599" />
            <path d="M12 14C9 11 5 10 4 13C7 15 9 15 12 14Z" fill="#FFE599" />
            <circle cx="12" cy="15" r="2" fill="#FFF8EB" />
          </svg>
        </div>
        <div className="absolute -bottom-3 -right-2.5 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#3D050E] to-[#1A0206] border-2 border-[#FFE599] shadow-md flex items-center justify-center z-30 animate-float-slow">
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <path d="M12 3C14 7 15 10 12 14C9 10 10 7 12 3Z" fill="#D4AF37" />
            <path d="M12 14C15 11 19 10 20 13C17 15 15 15 12 14Z" fill="#FFE599" />
            <path d="M12 14C9 11 5 10 4 13C7 15 9 15 12 14Z" fill="#FFE599" />
            <circle cx="12" cy="15" r="2" fill="#FFF8EB" />
          </svg>
        </div>
      </div>
    </div>
  );
};

const BrideRoyalIllustration: React.FC = () => (
  <svg viewBox="0 0 240 300" className="w-full h-full" fill="none">
    <defs>
      <radialGradient id="brideGlow" cx="50%" cy="40%" r="55%">
        <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.35" />
        <stop offset="60%" stopColor="#880E4F" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#1A0206" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="lehengaCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#B71C1C" />
        <stop offset="50%" stopColor="#880E4F" />
        <stop offset="100%" stopColor="#4A0418" />
      </linearGradient>
    </defs>
    <circle cx="120" cy="125" r="95" fill="url(#brideGlow)" />
    {/* Ornate Halo */}
    <circle cx="120" cy="115" r="58" stroke="#D4AF37" strokeWidth="1" strokeDasharray="3 3" />
    {/* Royal Bridal Dupatta / Veil */}
    <path
      d="M120 48 C76 48, 52 96, 44 190 C38 240, 32 295, 32 295 H208 C208 295, 202 240, 196 190 C188 96, 164 48, 120 48 Z"
      fill="url(#lehengaCrimson)"
      stroke="#FFE599"
      strokeWidth="2"
    />
    {/* Zari Border on Dupatta */}
    <path
      d="M48 285 C54 175, 76 56, 120 56 C164 56, 186 175, 192 285"
      stroke="#D4AF37"
      strokeWidth="3.5"
      strokeDasharray="6 3"
    />
    {/* Hair & Bun with Gajra (Jasmine garland) */}
    <circle cx="120" cy="102" r="30" fill="#1F0808" />
    <path d="M90 95 Q120 75 150 95" stroke="#FFF8EB" strokeWidth="5" strokeDasharray="4 3" strokeLinecap="round" />
    {/* Face Silhouette */}
    <path
      d="M94 102 C94 126, 105 142, 120 144 C135 142, 146 126, 146 102 C146 84, 134 74, 120 74 C106 74, 94 84, 94 102 Z"
      fill="#F3C6A5"
    />
    {/* Maang Tikka & Matha Patti */}
    <path d="M94 90 Q120 100 146 90" stroke="#FFE599" strokeWidth="2.5" />
    <line x1="120" y1="74" x2="120" y2="96" stroke="#FFE599" strokeWidth="2" />
    <circle cx="120" cy="97" r="4" fill="#D32F2F" stroke="#FFE599" strokeWidth="1.2" />
    {/* Closed Graceful Bridal Eyes & Nath (Maharashtrian/Royal Nose Ring) */}
    <path d="M104 109 Q110 113 115 109" stroke="#3E1E14" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M125 109 Q130 113 136 109" stroke="#3E1E14" strokeWidth="1.8" strokeLinecap="round" />
    {/* Traditional Brahmini/Marathi & Royal Nath */}
    <circle cx="114" cy="122" r="5.5" stroke="#FFE599" strokeWidth="1.5" fill="none" />
    <circle cx="109" cy="122" r="1.5" fill="#FFF8EB" />
    <circle cx="111" cy="126" r="1.5" fill="#E53935" />
    {/* Smile */}
    <path d="M114 131 Q120 135 126 131" stroke="#B71C1C" strokeWidth="2" strokeLinecap="round" />
    {/* Jhumka Earrings */}
    <circle cx="91" cy="118" r="5" fill="#D4AF37" />
    <path d="M86 124 H96 L94 132 H88 Z" fill="#FFE599" />
    <circle cx="149" cy="118" r="5" fill="#D4AF37" />
    <path d="M144 124 H154 L152 132 H146 Z" fill="#FFE599" />
    {/* Royal Choker & Rani Haar Necklace */}
    <path d="M102 152 Q120 162 138 152" stroke="#FFE599" strokeWidth="6" strokeLinecap="round" />
    <path d="M96 162 Q120 182 144 162" stroke="#D4AF37" strokeWidth="3" strokeDasharray="3 3" />
    <path d="M88 172 Q120 204 152 172" stroke="#FFE599" strokeWidth="2.5" />
    <circle cx="120" cy="188" r="5" fill="#2E7D32" stroke="#FFE599" strokeWidth="1.5" />
    {/* Folded Namaste / Mehendi Hands with Chooda Bangles */}
    <path d="M72 245 L108 205 L120 192 L132 205 L168 245" stroke="#D4AF37" strokeWidth="3" fill="#880E4F" />
    <rect x="88" y="218" width="18" height="10" rx="4" transform="rotate(-35 88 218)" fill="#B71C1C" stroke="#FFE599" strokeWidth="1.5" />
    <rect x="136" y="210" width="18" height="10" rx="4" transform="rotate(35 136 210)" fill="#B71C1C" stroke="#FFE599" strokeWidth="1.5" />
    {/* Label */}
    <text x="120" y="276" textAnchor="middle" fill="#FFE599" fontSize="10" fontFamily="Cinzel" letterSpacing="3">
      ROYAL BRIDE PORTRAIT
    </text>
  </svg>
);

const GroomRoyalIllustration: React.FC = () => (
  <svg viewBox="0 0 240 300" className="w-full h-full" fill="none">
    <defs>
      <radialGradient id="groomGlow" cx="50%" cy="40%" r="55%">
        <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.35" />
        <stop offset="60%" stopColor="#5C3F06" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#1A0206" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="sherwaniGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF3E0" />
        <stop offset="50%" stopColor="#E6C387" />
        <stop offset="100%" stopColor="#B38728" />
      </linearGradient>
    </defs>
    <circle cx="120" cy="125" r="95" fill="url(#groomGlow)" />
    <circle cx="120" cy="112" r="58" stroke="#D4AF37" strokeWidth="1" strokeDasharray="3 3" />

    {/* Royal Sherwani Shoulders & Torso */}
    <path
      d="M44 295 L56 188 C60 168, 86 156, 120 156 C154 156, 180 168, 184 188 L196 295 H44 Z"
      fill="url(#sherwaniGold)"
      stroke="#8A6311"
      strokeWidth="2"
    />
    {/* Crimson Velvet Royal Shawl / Dupatta */}
    <path
      d="M64 166 C74 210, 96 250, 148 295 H182 C178 240, 168 190, 166 164"
      fill="#880E4F"
      stroke="#FFE599"
      strokeWidth="2"
    />
    {/* Emerald & Pearl Satlada / Kanthi Haar */}
    <path d="M92 162 Q120 202 148 162" stroke="#1B5E20" strokeWidth="3.5" strokeDasharray="4 3" />
    <path d="M86 166 Q120 218 154 166" stroke="#1B5E20" strokeWidth="3.5" strokeDasharray="4 3" />
    {/* Sherwani Collar & Buttons */}
    <path d="M104 148 L120 168 L136 148" fill="#5C3F06" stroke="#FFE599" strokeWidth="1.5" />
    <circle cx="120" cy="182" r="3" fill="#D4AF37" />
    <circle cx="120" cy="198" r="3" fill="#D4AF37" />
    <circle cx="120" cy="214" r="3" fill="#D4AF37" />

    {/* Groom Face */}
    <path
      d="M94 104 C94 128, 105 144, 120 146 C135 144, 146 128, 146 104 C146 86, 134 76, 120 76 C106 76, 94 86, 94 104 Z"
      fill="#EBB892"
    />
    {/* Royal Tilak */}
    <line x1="120" y1="86" x2="120" y2="98" stroke="#D32F2F" strokeWidth="2.5" strokeLinecap="round" />
    {/* Eyes, Eyebrows & Royal Beard/Mustache */}
    <path d="M102 103 Q109 100 115 103" stroke="#2D160E" strokeWidth="2" strokeLinecap="round" />
    <path d="M125 103 Q131 100 138 103" stroke="#2D160E" strokeWidth="2" strokeLinecap="round" />
    <circle cx="109" cy="109" r="2" fill="#2D160E" />
    <circle cx="131" cy="109" r="2" fill="#2D160E" />
    <path d="M108 126 Q120 122 132 126" stroke="#2D160E" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M114 131 Q120 135 126 131" stroke="#8D493A" strokeWidth="1.8" strokeLinecap="round" />

    {/* Royal Safa / Pheta (Turban) with Kalgi Plume */}
    <path
      d="M84 96 C78 68, 98 48, 124 48 C150 48, 164 68, 156 96 C142 82, 98 82, 84 96 Z"
      fill="#AD1457"
      stroke="#FFE599"
      strokeWidth="2"
    />
    <path d="M86 86 Q120 64 154 84" stroke="#D4AF37" strokeWidth="3" />
    {/* Kalgi Jewel & Feather Plume */}
    <circle cx="134" cy="66" r="5" fill="#FFE599" stroke="#B71C1C" strokeWidth="1.5" />
    <path d="M134 62 C142 42, 156 32, 164 28 C152 44, 146 56, 136 64 Z" fill="#FFF8EB" stroke="#D4AF37" strokeWidth="1" />

    <text x="120" y="276" textAnchor="middle" fill="#FFE599" fontSize="10" fontFamily="Cinzel" letterSpacing="3">
      ROYAL GROOM PORTRAIT
    </text>
  </svg>
);

const CoupleRoyalIllustration: React.FC = () => (
  <svg viewBox="0 0 240 300" className="w-full h-full" fill="none">
    <defs>
      <radialGradient id="coupleAura" cx="50%" cy="42%" r="55%">
        <stop offset="0%" stopColor="#FFE599" stopOpacity="0.35" />
        <stop offset="60%" stopColor="#AD1457" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#1A0206" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="120" cy="128" r="105" fill="url(#coupleAura)" />
    {/* Sacred Floral Mandala Ring */}
    <circle cx="120" cy="115" r="68" stroke="#FFE599" strokeWidth="1.2" strokeDasharray="4 4" />

    {/* Groom (Right Side) */}
    <g transform="translate(26, 6)">
      <path d="M88 285 L96 175 C100 158, 114 150, 132 150 C150 150, 166 158, 170 175 L178 285 Z" fill="#E6C387" stroke="#8A6311" strokeWidth="1.5" />
      <circle cx="132" cy="108" r="22" fill="#EBB892" />
      <path d="M106 98 C102 76, 116 60, 134 60 C152 60, 164 76, 158 98 Q132 86 106 98 Z" fill="#880E4F" stroke="#FFE599" strokeWidth="1.5" />
      <circle cx="142" cy="74" r="4" fill="#FFE599" />
    </g>

    {/* Bride (Left Side — Priority) */}
    <g transform="translate(-24, 14)">
      <path d="M62 280 C68 180, 84 74, 114 74 C144 74, 160 180, 166 280 Z" fill="#9A0D2E" stroke="#FFE599" strokeWidth="1.8" />
      <circle cx="114" cy="112" r="20" fill="#F3C6A5" />
      <path d="M94 102 Q114 110 134 102" stroke="#FFE599" strokeWidth="2" />
      <circle cx="114" cy="106" r="3" fill="#D32F2F" stroke="#FFE599" strokeWidth="1" />
      <circle cx="110" cy="122" r="4" stroke="#FFE599" strokeWidth="1.2" fill="none" />
      <path d="M98 144 Q114 156 130 144" stroke="#FFE599" strokeWidth="4" strokeLinecap="round" />
    </g>

    {/* Varmala / Rose & Jasmine Garland uniting both */}
    <path
      d="M90 156 Q120 198 156 148"
      stroke="#FF8F00"
      strokeWidth="6"
      strokeDasharray="6 4"
      strokeLinecap="round"
    />
    <path
      d="M90 156 Q120 198 156 148"
      stroke="#FFF8EB"
      strokeWidth="2.5"
      strokeDasharray="2 8"
      strokeLinecap="round"
    />

    {/* Royal Crest Star */}
    <polygon points="120,38 124,46 132,48 124,50 120,58 116,50 108,48 116,46" fill="#FFE599" />
    <text x="120" y="276" textAnchor="middle" fill="#FFE599" fontSize="10" fontFamily="Cinzel" letterSpacing="2.5">
      AAKANKSHA & AKSHAY
    </text>
  </svg>
);

export const CelebrationThemeArtwork: React.FC<{ theme: CelebrationThemeId }> = ({ theme }) => {
  switch (theme) {
    case 'mehendi':
      return (
        <svg viewBox="0 0 180 110" className="w-40 h-24 mx-auto" fill="none">
          {/* Colorful Mehendi Mandala & Henna Paisleys */}
          <circle cx="90" cy="55" r="44" fill="#004D40" fillOpacity="0.6" stroke="#FFD54F" strokeWidth="1.5" />
          <circle cx="90" cy="55" r="34" fill="#AD1457" fillOpacity="0.5" stroke="#FF8F00" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="90" cy="55" r="22" fill="#FF6F00" fillOpacity="0.5" stroke="#FFE599" strokeWidth="1.2" />
          {/* Paisley petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 90 55)`}>
              <path d="M90 8 C95 16, 95 22, 90 26 C85 22, 85 16, 90 8 Z" fill="#FFCA28" />
            </g>
          ))}
          {/* Decorative lotus center */}
          <circle cx="90" cy="55" r="9" fill="#00E676" stroke="#FFF8EB" strokeWidth="1.5" />
          {/* Left & Right Marigold Blooms */}
          <circle cx="26" cy="55" r="12" fill="#FF8F00" stroke="#FFE599" strokeWidth="1.2" />
          <circle cx="26" cy="55" r="6" fill="#E91E63" />
          <circle cx="154" cy="55" r="12" fill="#FF8F00" stroke="#FFE599" strokeWidth="1.2" />
          <circle cx="154" cy="55" r="6" fill="#E91E63" />
        </svg>
      );

    case 'haldi':
      return (
        <svg viewBox="0 0 180 110" className="w-40 h-24 mx-auto" fill="none">
          {/* Haldi Bowl / Golden Urli with Marigold Flowers & Mango Leaves */}
          <circle cx="90" cy="52" r="42" fill="#F57F17" fillOpacity="0.25" stroke="#FFD54F" strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Mango leaves */}
          <path d="M62 48 L48 28 L72 40 Z" fill="#2E7D32" stroke="#FFE599" strokeWidth="1" />
          <path d="M118 48 L132 28 L108 40 Z" fill="#2E7D32" stroke="#FFE599" strokeWidth="1" />
          <path d="M90 42 L90 16 L100 38 Z" fill="#43A047" stroke="#FFE599" strokeWidth="1" />
          {/* Golden Haldi Bowl / Kalash */}
          <ellipse cx="90" cy="54" rx="34" ry="10" fill="#FFF176" stroke="#F57F17" strokeWidth="1.5" />
          <path d="M56 54 C58 80, 74 90, 90 90 C106 90, 122 80, 124 54 Z" fill="#FFB300" stroke="#FFF8EB" strokeWidth="1.5" />
          {/* Mound of Sacred Turmeric (Haldi) */}
          <path d="M64 54 Q90 30 116 54 Z" fill="#FFD600" stroke="#FF6F00" strokeWidth="1.2" />
          {/* Pink Rose Petals on Haldi */}
          <circle cx="78" cy="48" r="3.5" fill="#E91E63" />
          <circle cx="102" cy="49" r="3.5" fill="#E91E63" />
          <circle cx="90" cy="42" r="4" fill="#D81B60" />
        </svg>
      );

    case 'vivah':
      return (
        <svg viewBox="0 0 180 115" className="w-44 h-28 mx-auto" fill="none">
          {/* Grand Royal Mandap, Sacred Agni & Varmala */}
          <path
            d="M30 98 V42 C30 22, 65 10, 90 6 C115 10, 150 22, 150 42 V98"
            stroke="#FFE599"
            strokeWidth="2.2"
            fill="#4A0410"
            fillOpacity="0.6"
          />
          {/* Mandap Pillars */}
          <line x1="38" y1="38" x2="38" y2="98" stroke="#D4AF37" strokeWidth="3" />
          <line x1="142" y1="38" x2="142" y2="98" stroke="#D4AF37" strokeWidth="3" />
          {/* Hanging Toran */}
          <path d="M38 38 Q64 54 90 38 Q116 54 142 38" stroke="#FF8F00" strokeWidth="4" strokeDasharray="4 3" />
          {/* Sacred Agni Kund (Wedding Fire) */}
          <path d="M72 86 H108 L114 98 H66 L72 86 Z" fill="#D4AF37" stroke="#FFF8EB" strokeWidth="1.2" />
          <path d="M90 54 C90 54, 102 68, 98 84 H82 C78 68, 90 54, 90 54 Z" fill="#FF6F00" />
          <path d="M90 62 C90 62, 97 72, 95 84 H85 C83 72, 90 62, 90 62 Z" fill="#FFEE58" />
        </svg>
      );

    case 'reception':
      return (
        <svg viewBox="0 0 180 110" className="w-40 h-24 mx-auto" fill="none">
          {/* Starlit Royal Chandelier & Floral Arch */}
          <circle cx="90" cy="55" r="44" stroke="#FFE599" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="90" y1="8" x2="90" y2="34" stroke="#FFE599" strokeWidth="2" />
          <path d="M60 44 Q90 30 120 44" stroke="#D4AF37" strokeWidth="2.5" />
          <path d="M50 56 Q90 40 130 56" stroke="#FFE599" strokeWidth="2" />
          <path d="M66 56 Q90 82 114 56" stroke="#FFE599" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Crystal drops */}
          {[54, 72, 90, 108, 126].map((x, idx) => (
            <circle key={idx} cx={x} cy={idx === 2 ? 78 : 66} r="3.5" fill="#FFF8EB" />
          ))}
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 180 100" className="w-36 h-20 mx-auto" fill="none">
          <circle cx="90" cy="50" r="36" stroke="#D4AF37" strokeWidth="1.5" />
          <circle cx="90" cy="50" r="24" stroke="#FFE599" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="90" cy="50" r="8" fill="#D4AF37" />
        </svg>
      );
  }
};

export const MemoryIllustrationCard: React.FC<{ index: number; label: string }> = ({ index, label }) => {
  const palettes = [
    { bg: 'from-[#5A0818] via-[#34040E] to-[#1A0206]' },
    { bg: 'from-[#5C3A06] via-[#331F03] to-[#1A0F01]' },
    { bg: 'from-[#064635] via-[#04291F] to-[#02140F]' },
    { bg: 'from-[#4A148C] via-[#2A0952] to-[#140328]' },
    { bg: 'from-[#7B1FA2] via-[#4A0E2E] to-[#1F0412]' },
  ];
  const p = palettes[index % palettes.length];

  return (
    <div className={`w-full h-full bg-gradient-to-b ${p.bg} relative flex flex-col items-center justify-center p-4 overflow-hidden select-none`}>
      <svg viewBox="0 0 200 240" className="absolute inset-0 w-full h-full opacity-35" fill="none">
        <circle cx="100" cy="105" r="72" stroke="#FFE599" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="100" cy="105" r="54" stroke="#D4AF37" strokeWidth="1.2" />
        <path d="M20 220 Q100 170 180 220" stroke="#FFE599" strokeWidth="1" />
      </svg>
      <div className="relative z-10 w-16 h-16 rounded-full border border-[#FFE599]/60 bg-black/30 flex items-center justify-center mb-3 shadow-inner">
        <RoyalLotusEmblem size={32} />
      </div>
      <span className="relative z-10 font-cinzel text-xs tracking-[0.28em] text-[#FFE599] uppercase">
        {label}
      </span>
      <span className="relative z-10 font-script text-2xl text-white/90 mt-1">
        Aakanksha & Akshay
      </span>
    </div>
  );
};

export const SacredOmMedallion: React.FC<{ size?: number; className?: string }> = ({
  size = 48,
  className = '',
}) => (
  <div
    className={`relative inline-flex items-center justify-center select-none ${className}`}
    style={{ width: size, height: size }}
  >
    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_14px_rgba(212,175,55,0.5)]" fill="none">
      <defs>
        <linearGradient id="omGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#BF953F" />
          <stop offset="35%" stopColor="#FCF6BA" />
          <stop offset="70%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9A6F18" />
        </linearGradient>
      </defs>
      {/* Outer sacred scalloped ring */}
      <circle cx="50" cy="50" r="46" stroke="url(#omGoldGrad)" strokeWidth="1.4" strokeDasharray="3 3" />
      <circle cx="50" cy="50" r="39" fill="#2A0409" fillOpacity="0.85" stroke="url(#omGoldGrad)" strokeWidth="1.8" />
      {/* 8 Lotus Petals around the medallion */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 50 50)`}>
          <path d="M50 4 C53 9, 53 12, 50 15 C47 12, 47 9, 50 4 Z" fill="url(#omGoldGrad)" />
        </g>
      ))}
      <circle cx="50" cy="50" r="32" stroke="#FFE599" strokeOpacity="0.45" strokeWidth="0.9" />
      {/* Calligraphic Devanagari Om */}
      <text
        x="50"
        y="62"
        textAnchor="middle"
        fill="url(#omGoldGrad)"
        fontSize="36"
        fontFamily='"Rozha One", "Tiro Devanagari Sanskrit", serif'
      >
        ॐ
      </text>
    </svg>
  </div>
);

export const RoyalLotusEmblem: React.FC<{ size?: number; className?: string }> = ({
  size = 44,
  className = '',
}) => (
  <svg
    width={size}
    height={size * 0.75}
    viewBox="0 0 80 60"
    fill="none"
    className={`mx-auto select-none drop-shadow-[0_0_10px_rgba(212,175,55,0.4)] ${className}`}
  >
    <defs>
      <linearGradient id="lotusGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#BF953F" />
        <stop offset="50%" stopColor="#FCF6BA" />
        <stop offset="100%" stopColor="#B38728" />
      </linearGradient>
    </defs>
    {/* Center petal */}
    <path
      d="M40 6 C47 18, 48 32, 40 44 C32 32, 33 18, 40 6 Z"
      fill="url(#lotusGold)"
      stroke="#FFF8EB"
      strokeWidth="1"
    />
    {/* Side petals */}
    <path
      d="M40 44 C49 34, 60 22, 56 12 C48 16, 44 26, 40 44 Z"
      fill="url(#lotusGold)"
      fillOpacity="0.85"
      stroke="#FFE599"
      strokeWidth="1"
    />
    <path
      d="M40 44 C31 34, 20 22, 24 12 C32 16, 36 26, 40 44 Z"
      fill="url(#lotusGold)"
      fillOpacity="0.85"
      stroke="#FFE599"
      strokeWidth="1"
    />
    {/* Outer petals */}
    <path
      d="M40 44 C54 42, 70 34, 70 22 C58 24, 48 32, 40 44 Z"
      fill="url(#lotusGold)"
      fillOpacity="0.65"
      stroke="#FFE599"
      strokeWidth="0.9"
    />
    <path
      d="M40 44 C26 42, 10 34, 10 22 C22 24, 32 32, 40 44 Z"
      fill="url(#lotusGold)"
      fillOpacity="0.65"
      stroke="#FFE599"
      strokeWidth="0.9"
    />
    {/* Base flourish */}
    <path d="M22 48 Q40 55 58 48" stroke="url(#lotusGold)" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="40" cy="52" r="2.2" fill="#FFF8EB" />
  </svg>
);

export const CornerFiligree: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br' }> = ({ position }) => {
  const rotateMap = {
    tl: 'rotate(0deg)',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1, -1)',
  };
  return (
    <svg
      viewBox="0 0 36 36"
      className="w-7 h-7 sm:w-8 sm:h-8 opacity-75 pointer-events-none select-none"
      style={{ transform: rotateMap[position] }}
      fill="none"
    >
      <path
        d="M2 26 V8 C2 4.5 4.5 2 8 2 H26"
        stroke="#FFE599"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M6 18 V9 C6 7.3 7.3 6 9 6 H18" stroke="#D4AF37" strokeWidth="1" strokeLinecap="round" />
      <circle cx="5" cy="5" r="2" fill="#FFE599" />
      <circle cx="12" cy="12" r="1.5" fill="#D4AF37" />
    </svg>
  );
};

export const RoyalClosingCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex flex-col items-center justify-center select-none ${className}`}>
    <svg viewBox="0 0 260 64" className="w-60 h-14 drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]" fill="none">
      <defs>
        <linearGradient id="crestGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8A6311" />
          <stop offset="30%" stopColor="#FCF6BA" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="70%" stopColor="#FCF6BA" />
          <stop offset="100%" stopColor="#8A6311" />
        </linearGradient>
      </defs>
      {/* Left & Right Ornamental Wings */}
      <path d="M12 32 H78" stroke="url(#crestGold)" strokeWidth="1.2" />
      <path d="M182 32 H248" stroke="url(#crestGold)" strokeWidth="1.2" />
      <path d="M32 26 Q55 18 78 32 Q55 46 32 38" stroke="url(#crestGold)" strokeWidth="1" fill="none" />
      <path d="M228 26 Q205 18 182 32 Q205 46 228 38" stroke="url(#crestGold)" strokeWidth="1" fill="none" />

      {/* Left Emblem: Four-Pointed Royal Star */}
      <g transform="translate(92, 32)">
        <polygon points="0,-12 3.5,-3.5 12,0 3.5,3.5 0,12 -3.5,3.5 -12,0 -3.5,-3.5" fill="url(#crestGold)" />
        <circle cx="0" cy="0" r="2" fill="#FFF8EB" />
      </g>

      {/* Center Emblem: Royal Filigree Heart & Lotus */}
      <g transform="translate(130, 32)">
        <circle cx="0" cy="0" r="20" fill="#2A0409" stroke="url(#crestGold)" strokeWidth="1.6" />
        <circle cx="0" cy="0" r="16" stroke="#FFE599" strokeOpacity="0.5" strokeWidth="0.8" strokeDasharray="2 2" />
        <path
          d="M0 10 C-2 8 -10 2 -10 -4 C-10 -8 -6.5 -10.5 -3 -10.5 C-1 -10.5 0 -9 0 -7 C0 -9 1 -10.5 3 -10.5 C6.5 -10.5 10 -8 10 -4 C10 2 2 8 0 10 Z"
          fill="url(#crestGold)"
          stroke="#FFF8EB"
          strokeWidth="0.8"
        />
      </g>

      {/* Right Emblem: Four-Pointed Royal Star */}
      <g transform="translate(168, 32)">
        <polygon points="0,-12 3.5,-3.5 12,0 3.5,3.5 0,12 -3.5,3.5 -12,0 -3.5,-3.5" fill="url(#crestGold)" />
        <circle cx="0" cy="0" r="2" fill="#FFF8EB" />
      </g>
    </svg>
  </div>
);
