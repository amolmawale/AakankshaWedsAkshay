import React, { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export type ExecutiveVariant = 'fade-up' | 'royal-zoom' | 'curtain-unveil' | 'tilt-in';

interface ExecutiveRevealProps {
  children: React.ReactNode;
  variant?: ExecutiveVariant;
  delayMs?: number;
  className?: string;
}

export const ExecutiveReveal: React.FC<ExecutiveRevealProps> = ({
  children,
  variant = 'fade-up',
  delayMs = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getHiddenStyle = (): React.CSSProperties => {
    switch (variant) {
      case 'royal-zoom':
        return {
          opacity: 0,
          transform: 'scale(0.88) translateY(24px)',
          filter: 'blur(6px)',
        };
      case 'curtain-unveil':
        return {
          opacity: 0,
          transform: 'scaleY(0.92) translateY(28px)',
          filter: 'blur(4px)',
        };
      case 'tilt-in':
        return {
          opacity: 0,
          transform: 'perspective(900px) rotateX(14deg) translateY(32px) scale(0.94)',
          filter: 'blur(4px)',
        };
      case 'fade-up':
      default:
        return {
          opacity: 0,
          transform: 'translateY(32px)',
          filter: 'blur(3px)',
        };
    }
  };

  const visibleStyle: React.CSSProperties = {
    opacity: 1,
    transform: 'perspective(900px) rotateX(0deg) translateY(0px) scale(1)',
    filter: 'blur(0px)',
    transitionProperty: 'opacity, transform, filter',
    transitionDuration: '950ms',
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    transitionDelay: `${delayMs}ms`,
  };

  return (
    <div
      ref={ref}
      style={visible ? visibleStyle : { ...getHiddenStyle(), transitionDuration: '600ms' }}
      className={className}
    >
      {children}
    </div>
  );
};

interface ExecutiveTiltCardProps {
  children: React.ReactNode;
  className?: string;
}

export const ExecutiveTiltCard: React.FC<ExecutiveTiltCardProps> = ({
  children,
  className = '',
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -5.5;
    const rotateY = ((x - centerX) / centerX) * 5.5;

    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`);
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.22,
    });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`relative ${className}`}
    >
      {children}
      {/* Dynamic Gold Specular Glare */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-30 transition-opacity duration-300"
        style={{
          opacity: glarePos.opacity,
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 229, 153, 0.55), transparent 60%)`,
        }}
      />
    </div>
  );
};

interface LightboxMediaItem {
  url: string;
  title: string;
  subtitle?: string;
}

interface ExecutiveLightboxProps {
  items: LightboxMediaItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (idx: number) => void;
}

export const ExecutiveLightbox: React.FC<ExecutiveLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}) => {
  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  return (
    <div className="fixed inset-0 z-[80] bg-black/92 backdrop-blur-xl flex flex-col items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 w-10 h-10 rounded-full bg-[#2B040A] border border-[#D4AF37] text-[#FFE599] flex items-center justify-center hover:scale-105 transition-transform"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="relative max-w-md w-full rounded-3xl p-[2px] bg-gold-foil shadow-[0_0_70px_rgba(212,175,55,0.4)] overflow-hidden">
        <div className="relative rounded-[22px] bg-[#140104] overflow-hidden">
          <img
            src={current.url}
            alt={current.title}
            className="w-full max-h-[70vh] object-contain mx-auto"
          />
          <div className="p-3.5 sm:p-4 bg-gradient-to-t from-[#140104] via-[#1E0206]/95 to-transparent text-center border-t border-[#D4AF37]/30">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-cinzel tracking-[0.25em] text-[#F5D061] uppercase">
              <Sparkles className="w-3 h-3" />
              <span>{current.title}</span>
            </div>
            {current.subtitle && (
              <p className="font-serif italic text-base sm:text-lg text-[#FFF8EB] mt-0.5">{current.subtitle}</p>
            )}
          </div>
        </div>

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex - 1 + items.length) % items.length)}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/70 border border-[#FFE599]/60 text-[#FFE599] flex items-center justify-center hover:bg-black"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/70 border border-[#FFE599]/60 text-[#FFE599] flex items-center justify-center hover:bg-black"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};
