import React, { useEffect, useState } from 'react';

interface CountdownTimerProps {
  targetIsoDate: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetIsoDate }) => {
  const calculateTimeLeft = (): TimeLeft => {
    const target = new Date(targetIsoDate).getTime();
    const now = Date.now();
    const diff = Math.max(0, target - now);

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetIsoDate]);

  const blocks = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds },
  ];

  return (
    <div className="w-full max-w-xs mx-auto mt-6">
      <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
        {blocks.map((item) => (
          <div
            key={item.label}
            className="relative rounded-2xl p-[1.5px] bg-gold-foil shadow-[0_8px_20px_rgba(0,0,0,0.6)]"
          >
            <div className="rounded-[14px] bg-gradient-to-b from-[#2E040A] to-[#170205] py-3 px-1 flex flex-col items-center justify-center">
              <span className="font-royal text-2xl sm:text-3xl font-bold text-gold-foil tabular-nums leading-none">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="font-cinzel text-[9.5px] tracking-[0.16em] text-[#FFE599]/85 mt-1.5 uppercase">
                {item.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
