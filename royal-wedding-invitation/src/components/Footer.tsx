import { Heart, Compass, Phone, Mail, ChevronUp } from 'lucide-react';

interface FooterProps {
  isDarkMode: boolean;
}

export default function Footer({ isDarkMode }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`border-t py-20 px-4 relative overflow-hidden font-sans transition-colors duration-700 ${
      isDarkMode 
        ? 'bg-black text-ivory border-gold/25' 
        : 'bg-stone-50 text-stone-900 border-gold/20'
    }`}>
      {/* Background vector dust */}
      <div className="absolute inset-0 bg-radial-gradient from-burgundy/10 to-transparent pointer-events-none" />

      {/* Rotating golden dash ring */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-48 w-48 border border-dashed border-gold/10 rounded-full animate-spin-slow" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Seal initials */}
        <div className="inline-flex h-12 w-12 rounded-full border border-gold/30 items-center justify-center mb-6">
          <span className="font-royal text-sm font-bold text-gold">HN</span>
        </div>

        {/* Cursive sign-off */}
        <p className="font-script text-4xl text-gold-gradient py-1 mb-4 leading-none">
          Thank You
        </p>

        {/* Emotional subheader */}
        <h3 className={`font-serif text-lg tracking-wide max-w-lg mx-auto font-light italic mb-8 ${isDarkMode ? 'text-rosegold' : 'text-stone-700'}`}>
          "Your love, steps, and blessings are the absolute golden thread that binds our eternal union together."
        </h3>

        {/* Wedding hashtags */}
        <div className="flex justify-center items-center gap-6 text-xs text-gold/80 font-royal tracking-[0.2em] mb-10 border-y border-gold/15 py-4 max-w-md mx-auto uppercase">
          <span>#HarishNavya2026</span>
          <div className="h-1.5 w-1.5 rounded-full bg-gold" />
          <span>#PalakurthyWedding2026</span>
        </div>

        {/* Jump back control button */}
        <div className="mb-10">
          <button
            onClick={handleScrollToTop}
            className={`p-3 border border-gold/30 text-gold hover:text-burgundy rounded-full shadow-lg transition-all hover:scale-110 active:scale-95 cursor-pointer inline-flex items-center justify-center ${
              isDarkMode ? 'bg-burgundy hover:bg-gold' : 'bg-zinc-800 hover:bg-gold hover:text-burgundy'
            }`}
            aria-label="Scroll to Top"
            id="back_to_top_btn"
          >
            <ChevronUp className="h-4 w-4" />
          </button>
        </div>

        {/* Copyright claims */}
        <p className="font-sans text-[10px] text-zinc-600 tracking-wider">
          © 2026 HARISH & NAVYA ROYAL INVITATION. ALL RIGHTS RESERVED. <br />
          <span className="inline-flex items-center gap-1 mt-1 font-royal text-[#6D071A] text-[9px] tracking-widest font-bold">
            DESIGNED WITH LOVE & HERITAGE <Heart className="h-2 w-2 fill-burgundy text-burgundy" /> SECURE WEB HOSTING
          </span>
        </p>

      </div>
    </footer>
  );
}
