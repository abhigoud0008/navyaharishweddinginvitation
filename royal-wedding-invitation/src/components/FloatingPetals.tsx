import { useEffect, useState } from 'react';

interface Petal {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  rotation: number;
  tiltSpeed: number;
}

export default function FloatingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // Generate static physical parameters on mount to avoid hydration mismatch
    const count = 25;
    const items: Petal[] = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // percentage
      size: Math.random() * 18 + 10, // 10px to 28px
      duration: Math.random() * 12 + 10, // 10s to 22s fallback speed
      delay: Math.random() * -15, // standard starting scatter delay relative to start
      opacity: Math.random() * 0.4 + 0.35, // organic translucent opacity
      rotation: Math.random() * 360,
      tiltSpeed: Math.random() * 4 + 2,
    }));
    setPetals(items);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.left}%`,
            top: `-5%`,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            opacity: petal.opacity,
            animation: `fallAndDrift ${petal.duration}s linear infinite`,
            animationDelay: `${petal.delay}s`,
            transform: `rotate(${petal.rotation}deg)`,
          }}
        >
          {/* Petal design: beautiful curved soft blush pink/rose gold leaf */}
          <svg
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            style={{
              animation: `petalTilt ${petal.tiltSpeed}s ease-in-out infinite alternate`,
            }}
          >
            <path
              d="M15 0 C25 10, 30 20, 15 30 C0 20, 5 10, 15 0"
              fill="url(#petalGradient)"
            />
            <defs>
              <linearGradient id="petalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FADADD" /> {/* Soft Blush Pink */}
                <stop offset="50%" stopColor="#E8B4B8" /> {/* Rose Gold */}
                <stop offset="100%" stopColor="#6D071A" stopOpacity="0.8" /> {/* Deep Burgundy accent */}
              </linearGradient>
            </defs>
          </svg>
        </div>
      ))}
      
      {/* Inject animations dynamically */}
      <style>{`
        @keyframes fallAndDrift {
          0% {
            top: -10%;
            transform: translateX(0px) rotate(0deg);
          }
          50% {
            transform: translateX(80px) rotate(180deg);
          }
          100% {
            top: 110%;
            transform: translateX(20px) rotate(360deg);
          }
        }
        @keyframes petalTilt {
          0% {
            transform: rotate3d(1, 1, 0, 0deg);
          }
          100% {
            transform: rotate3d(1, 1, 0, 45deg);
          }
        }
      `}</style>
    </div>
  );
}
