import { useEffect, useState } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer() {
  const targetDate = new Date('2026-06-24T10:00:00'); // Wedding is on 24 June 2026
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isLapsed, setIsLapsed] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate.getTime() - now.getTime();

      if (difference <= 0) {
        setIsLapsed(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    setTimeLeft(calculateTimeLeft());
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (isLapsed) {
    return (
      <div className="flex justify-center items-center py-6">
        <span className="font-royal text-2xl tracking-widest text-gold animate-pulse sm:text-3xl">
          Celebrating the Divine Union Since June 24, 2026
        </span>
      </div>
    );
  }

  const items = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINS', value: timeLeft.minutes },
    { label: 'SECS', value: timeLeft.seconds },
  ];

  return (
    <div className="flex gap-3 sm:gap-6 justify-center items-center">
      {items.map((item, index) => (
        <div
          key={item.label}
          className="relative flex flex-col items-center justify-center w-16 h-20 sm:w-24 sm:h-28 rounded-lg glass-gold shadow-lg group hover:border-gold transition-all duration-300"
        >
          {/* Subtle gold line on top */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-70 group-hover:via-white transition-all" />

          {/* Value with beautiful numbers */}
          <span className="font-serif text-2xl sm:text-4xl font-bold text-burgundy tracking-tight transition-transform duration-300 group-hover:scale-110">
            {String(item.value).padStart(2, '0')}
          </span>

          {/* Divider */}
          <div className="w-8 h-[1px] bg-rosegold/30 my-1 group-hover:w-12 transition-all duration-300" />

          {/* Label */}
          <span className="font-sans text-[9px] sm:text-[11px] font-semibold tracking-widest text-gold group-hover:text-burgundy transition-colors duration-300">
            {item.label}
          </span>

          {/* Gold subtle corner accents */}
          <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-gold/40" />
          <div className="absolute top-1 right-1 w-1.5 h-1.5 border-t border-r border-gold/40" />
          <div className="absolute bottom-1 left-1 w-1.5 h-1.5 border-b border-l border-gold/40" />
          <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-gold/40" />
        </div>
      ))}
    </div>
  );
}
