import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { StoreSettings } from '../types';

interface SpecialCountdownProps {
  settings: StoreSettings;
}

export default function SpecialCountdown({ settings }: SpecialCountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false
  });

  useEffect(() => {
    if (!settings.showCountdown || !settings.countdownTarget) return;

    const timer = setInterval(() => {
      const target = new Date(settings.countdownTarget).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true });
        clearInterval(timer);
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds, isExpired: false });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [settings.countdownTarget, settings.showCountdown]);

  if (!settings.showCountdown || timeLeft.isExpired) {
    return null;
  }

  const timeUnits = [
    { label: 'أيام', value: timeLeft.days },
    { label: 'ساعات', value: timeLeft.hours },
    { label: 'دقائق', value: timeLeft.minutes },
    { label: 'ثواني', value: timeLeft.seconds }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6" style={{ direction: 'rtl' }}>
      <div className="bg-gradient-to-r from-[#1A1A1A]/90 via-[#262626]/90 to-[#1A1A1A]/90 border border-[#D4AF37]/35 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden backdrop-blur-md shadow-[0_4px_30px_rgba(212,175,55,0.05)]">
        
        {/* Subtle glowing radial background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none"></div>

        {/* Info */}
        <div className="flex items-center gap-4 text-right md:text-right flex-col md:flex-row text-center z-10 w-full md:w-auto">
          <div className="w-12 h-12 bg-[#D4AF37]/10 border border-[#D4AF37]/45 rounded-full flex items-center justify-center text-[#D4AF37] animate-pulse">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-[#D4AF37] font-serif font-extrabold text-lg md:text-xl tracking-tight">
              {settings.countdownTitle || 'ينتهي العرض الاستثنائي خلال:'}
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              فرصة ممتازة لاقتناء أروع السلع الفاخرة والاستفادة من الشحن الفوري المجاني لباب منزلك.
            </p>
          </div>
        </div>

        {/* Counter Blocks */}
        <div className="flex items-center gap-3 md:gap-4 font-mono z-10 select-none">
          {timeUnits.map((unit, idx) => (
            <React.Fragment key={unit.label}>
              <div className="flex flex-col items-center">
                <div className="min-w-[60px] md:min-w-[75px] h-14 md:h-16 bg-black/60 border border-[#D4AF37]/25 rounded-xl flex items-center justify-center shadow-[0_4px_15px_rgba(0,0,0,0.4)]">
                  <span className="text-2xl md:text-3.5xl font-black text-white bg-clip-text">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                </div>
                <span className="text-[10px] md:text-xs text-[#D4AF37] font-bold mt-2 font-sans tracking-wide">
                  {unit.label}
                </span>
              </div>
              {idx < timeUnits.length - 1 && (
                <div className="text-[#D4AF37] font-black text-xl md:text-2xl mb-6 animate-pulse">:</div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
