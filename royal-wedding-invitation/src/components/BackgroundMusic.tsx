import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicProps {
  autoPlayTriggered: boolean;
}

export default function BackgroundMusic({ autoPlayTriggered }: MusicProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // High-quality, romantic acoustic piano & orchestration theme
  const audioSrc = "https://assets.mixkit.co/music/preview/mixkit-delicate-flower-1100.mp3";

  useEffect(() => {
    // Create audio instance
    const audio = new Audio(audioSrc);
    audio.loop = true;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (autoPlayTriggered && audioRef.current) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Autoplay blocked by browser policy, awaiting interaction:", err));
    }
  }, [autoPlayTriggered]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Playback failed:", err));
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        onClick={togglePlay}
        className="relative group p-3.5 rounded-full glass-gold shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center text-burgundy cursor-pointer"
        id="btn_bg_music"
        aria-label="Toggle Background Music"
      >
        {/* Animated outer gold pulses */}
        {isPlaying && (
          <>
            <span className="absolute inset-0 rounded-full border-2 border-gold/40 animate-ping" />
            <span className="absolute -inset-2 rounded-full border border-gold/20 animate-pulse" />
          </>
        )}

        {/* Rotating ornamental pattern */}
        <div className={`absolute inset-0 rounded-full border border-dashed border-gold/50 ${isPlaying ? 'animate-spin-slow' : ''}`} />

        {/* Sound waves visualizer */}
        {isPlaying ? (
          <div className="flex gap-0.5 items-end justify-center h-5 w-5 overflow-hidden">
            <span className="w-0.5 bg-burgundy rounded-full animate-bar1" />
            <span className="w-0.5 bg-burgundy rounded-full animate-bar2" />
            <span className="w-0.5 bg-burgundy rounded-full animate-bar3" />
            <span className="w-0.5 bg-burgundy rounded-full animate-bar4" />
          </div>
        ) : (
          <VolumeX className="h-5 w-5 stroke-burgundy group-hover:scale-110 transition-transform" />
        )}
        
        {isPlaying && <Volume2 className="absolute top-1 right-1 h-3 w-3 text-gold" />}
      </button>

      {/* Styled inline keyframes for the soundbar movement */}
      <style>{`
        @keyframes barGrowth {
          0%, 100% { height: 25%; }
          50% { height: 100%; }
        }
        .animate-bar1 { animation: barGrowth 1.1s ease-in-out infinite; }
        .animate-bar2 { animation: barGrowth 0.8s ease-in-out infinite 0.2s; }
        .animate-bar3 { animation: barGrowth 1.3s ease-in-out infinite 0.4s; }
        .animate-bar4 { animation: barGrowth 0.9s ease-in-out infinite 0.1s; }
      `}</style>
    </div>
  );
}
