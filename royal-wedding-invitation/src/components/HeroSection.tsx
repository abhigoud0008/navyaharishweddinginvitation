import { motion, AnimatePresence } from 'motion/react';
import CountdownTimer from './CountdownTimer';
import { Calendar, MapPin, Heart } from 'lucide-react';

interface HeroProps {
  isOpened: boolean;
  onOpen: () => void;
  heroImage: string;
  isDarkMode: boolean;
}

export default function HeroSection({ isOpened, onOpen, heroImage, isDarkMode }: HeroProps) {
  // Let's create an elegant gating page and a gorgeous hero display
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          // STAGE 1: THE SEALED ROYAL INVITATION CARD
          <motion.div
            key="gated"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -40, scale: 1.05 }}
            transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy p-4 sm:p-8"
          >
            {/* Background elements */}
            <div className="absolute inset-0 opacity-40 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${heroImage})` }} />
            <div className="absolute inset-0 bg-black/65" />

            {/* Rotating gold mandalas */}
            <div className="absolute -top-32 -left-32 w-96 h-96 border border-dashed border-gold/25 rounded-full animate-spin-slow pointer-events-none" />
            <div className="absolute -bottom-32 -right-32 w-96 h-96 border border-dashed border-gold/25 rounded-full animate-spin-slow pointer-events-none" />

            {/* Main Luxury Gate Box: Authentic Frosted Glass */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
              className="relative max-w-2xl w-full rounded-[40px] p-[1.5px] bg-gradient-to-br from-gold via-white/50 to-gold shadow-2xl overflow-hidden"
            >
              <div className="w-full h-full rounded-[38.5px] bg-[#FFF8F0]/30 backdrop-blur-2xl p-8 sm:p-12 text-center flex flex-col items-center relative overflow-hidden">
                
                {/* Golden Filigree Corners from Design Theme */}
                <div className="absolute top-0 left-0 p-4 opacity-40 pointer-events-none">
                  <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="#D4AF37" strokeWidth="0.5">
                    <path d="M0 0 C 50 0, 100 50, 100 100 M0 0 C 0 50, 50 100, 100 100" />
                    <circle cx="10" cy="10" r="2" fill="#D4AF37" />
                  </svg>
                </div>
                <div className="absolute bottom-0 right-0 p-4 opacity-40 rotate-180 pointer-events-none">
                  <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="#D4AF37" strokeWidth="0.5">
                    <path d="M0 0 C 50 0, 100 50, 100 100 M0 0 C 0 50, 50 100, 100 100" />
                    <circle cx="10" cy="10" r="2" fill="#D4AF37" />
                  </svg>
                </div>

              {/* Subheading ornament */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="w-12 h-[1px] bg-gold" />
                <span className="font-royal text-xs tracking-[0.25em] text-gold uppercase">THE UNION OF</span>
                <div className="w-12 h-[1px] bg-gold" />
              </motion.div>

              {/* Royal Names */}
              <motion.h1 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="font-script text-7xl sm:text-8xl text-gold-gradient py-1 mb-2 leading-none"
              >
                Harish & Navya
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="font-royal text-sm sm:text-base text-ivory tracking-[0.2em] mb-10"
              >
                REQUEST THE HONOUR OF YOUR PRESENCE
              </motion.p>

              {/* Wax Seal Inspired CTA Button */}
              <motion.button
                onClick={onOpen}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="relative group px-10 py-5 rounded-full bg-burgundy border border-gold hover:border-ivory cursor-pointer shadow-xl text-gold hover:text-ivory font-royal text-sm tracking-[0.2em] uppercase transition-all duration-300 pointer-events-auto"
                id="open_invitation_btn"
              >
                <span className="absolute inset-0 rounded-full bg-gradient-to-r from-gold/10 via-transparent to-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 fill-gold animate-pulse mr-1 group-hover:fill-ivory group-hover:text-ivory" />
                  <span>Open Invitation</span>
                </div>
              </motion.button>

              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 1.4 }}
                className="mt-6 font-sans text-xs tracking-wider text-rosegold"
              >
                Please turn on sound for the best experience
              </motion.span>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          // STAGE 2: THE MAIN HERO LANDING SECTION
          <motion.div
            key="opened-hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className={`absolute inset-0 w-full h-full flex flex-col justify-center items-center text-center p-4 transition-all duration-700 ${
              isDarkMode ? 'bg-frosted-dark text-ivory' : 'bg-frosted-light text-burgundy'
            }`}
          >
            {/* Immersive cinematic background with subtle zoom */}
            <motion.div
              initial={{ scale: 1.05, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.55 }}
              transition={{ duration: 3, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full bg-cover bg-center brightness-75 bg-scroll bg-no-repeat"
              style={{ backgroundImage: `url(${heroImage})` }}
            />
            <div className={`absolute inset-0 bg-gradient-to-t transition-all duration-700 ${
              isDarkMode 
                ? 'from-[#42030F] via-burgundy/40 to-black/30' 
                : 'from-[#FFF8F0] via-white/40 to-transparent'
            }`} />

            {/* Glowing/Decorative floating dusts */}
            <div className="absolute inset-0 pointer-events-none mix-blend-color-dodge opacity-30 bg-repeat bg-center" style={{ backgroundImage: "radial-gradient(#D4AF37 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

            {/* Royal Crest / Floating Ornament */}
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="relative mb-6 z-30 flex items-center justify-center flex-col"
            >
              <div className="absolute h-24 w-24 border border-dashed border-gold/40 rounded-full animate-spin-slow" />
              <div className="relative h-16 w-16 glass-gold border border-gold/30 rounded-full flex items-center justify-center">
                <span className="font-royal text-xl font-bold text-gold">HN</span>
              </div>
            </motion.div>

            {/* Main Titles Container */}
            <div className="relative z-30 max-w-4xl mx-auto px-4 flex flex-col items-center">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="font-royal text-xs sm:text-sm tracking-[0.4em] text-gold uppercase mb-4"
              >
                THE CELEBRATION OF LOVE
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
                className="font-script text-8xl sm:text-9xl text-gold-gradient py-1 leading-[0.8] mb-4"
              >
                Harish & Navya
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="font-serif text-lg sm:text-2xl text-ivory tracking-[0.05em] mb-8 font-light italic"
              >
                "With grace, tradition & modern hearts, we invite you to our union"
              </motion.p>

              {/* Countdown panel */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.8 }}
                className="mb-10 w-full"
              >
                <CountdownTimer />
              </motion.div>

              {/* Key Event Highlights Panel (Date & Location) */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-rosegold tracking-[0.1em] font-royal z-30"
              >
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gold" />
                  <span>JUNE 24, 2026</span>
                </div>
                <div className="hidden sm:block h-4 w-[1px] bg-gold/40" />
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gold" />
                  <span>PALAKURTHY SLN FUNCTION HALL, JANGAON ROAD</span>
                </div>
              </motion.div>
            </div>

            {/* Scroll Down Hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 2.2, duration: 1 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 opacity-50 text-gold hover:opacity-100 transition-opacity"
            >
              <span className="font-royal text-[9px] tracking-[0.3em] uppercase">Scroll to Discover</span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className="w-1.5 h-6 rounded-full border border-gold flex justify-center pt-1"
              >
                <div className="w-1 h-1.5 bg-gold rounded-full" />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
