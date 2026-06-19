import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import HeroSection from './components/HeroSection';
import CoupleStory from './components/CoupleStory';
import EventsList from './components/EventsList';
import VenueMap from './components/VenueMap';
import GalleryLightbox from './components/GalleryLightbox';
import FamilySection from './components/FamilySection';
import Footer from './components/Footer';
import FloatingPetals from './components/FloatingPetals';
import FireworksCanvas from './components/FireworksCanvas';
import BackgroundMusic from './components/BackgroundMusic';
import { Sun, Moon, Sparkles, Heart } from 'lucide-react';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to gorgeous dark mode
  const [autoPlayMusic, setAutoPlayMusic] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);

  // Curated generated paths
  const heroImage = "https://www.image2url.com/r2/default/images/1781875057771-d876a65d-cf32-4e4b-a02b-efe5412c5f16.jpeg";
  const portraitImage = "https://www.image2url.com/r2/default/images/1781875615582-77b8b2cb-e74b-47eb-8d45-ed43b4a9af5d.jpeg";
  const venueImage = "/src/assets/images/venue_palace_1781870039321.jpg";

  const handleOpenInvitation = () => {
    setIsOpened(true);
    setAutoPlayMusic(true);
    setShowFireworks(true);

    // Stop fireworks after some duration to preserve performance
    setTimeout(() => {
      setShowFireworks(false);
    }, 8000);
  };

  const navLinks = [
    { name: 'Story', id: '#story' },
    { name: 'Itinerary', id: '#events' },
    { name: 'Venue', id: '#venue' },
    { name: 'Gallery', id: '#gallery' },
    { name: 'Family', id: '#family' },
  ];

  const handleScroll = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-700 selection:bg-gold selection:text-burgundy ${
      isDarkMode 
        ? 'bg-frosted-dark text-ivory' 
        : 'bg-frosted-light text-[#1A1A1A]'
    }`}>
      {/* 1. Celestial background ambient floats */}
      <FloatingPetals />

      {/* 2. Celebration particles (on gating) */}
      <FireworksCanvas active={showFireworks} />

      {/* 3. Audio Stream integration */}
      <BackgroundMusic autoPlayTriggered={autoPlayMusic} />

      {/* 4. Luxury Gated Intro and Hero Grid */}
      <div className="relative">
        <HeroSection
          isOpened={isOpened}
          onOpen={handleOpenInvitation}
          heroImage={heroImage}
          isDarkMode={isDarkMode}
        />
      </div>

      {isOpened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
        >
          {/* 5. STICKY CELESTIAL NAV BAR AND CONTROL FLIGHT PANEL */}
          <nav className="sticky top-0 z-40 w-full bg-black/60 backdrop-blur-md border-b border-gold/20">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
              
              {/* Couple Emblem script logo */}
              <div 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="font-serif font-bold text-gold tracking-widest cursor-pointer text-sm sm:text-base hover:text-white transition-colors flex items-center gap-1.5"
              >
                <span>HARISH</span>
                <Heart className="h-3 w-3 fill-gold text-gold" />
                <span>NAVYA</span>
              </div>

              {/* Horizontal Scroll Links */}
              <div className="hidden lg:flex items-center gap-6">
                {navLinks.map(link => (
                  <button
                    key={link.id}
                    onClick={() => handleScroll(link.id)}
                    className="font-royal text-[10px] tracking-widest uppercase hover:text-gold transition-colors text-stone-300 font-semibold cursor-pointer"
                  >
                    {link.name}
                  </button>
                ))}
              </div>

              {/* Theme (Daylight/Moonlight) Sky Switcher */}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="p-2 sm:p-2.5 rounded-full border border-gold/25 glass-gold text-gold hover:bg-gold hover:text-burgundy hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center shadow"
                aria-label="Toggle Theme Mode"
                id="toggle_theme_mode"
              >
                {isDarkMode ? (
                  <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] uppercase font-royal font-bold tracking-widest">
                    <Sun className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Gardens (Light)</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-[9px] sm:text-[10px] uppercase font-royal font-bold tracking-widest">
                    <Moon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Palace (Dark)</span>
                  </div>
                )}
              </button>

            </div>

            {/* Mobile Horizontal Scroll Helper */}
            <div className="flex lg:hidden items-center justify-start gap-4 overflow-x-auto py-2.5 px-4 border-t border-gold/10 bg-black/40 scrollbar-none">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => handleScroll(link.id)}
                  className="font-royal text-[9px] sm:text-[10px] tracking-wider uppercase text-stone-300 active:text-gold shrink-0 cursor-pointer"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </nav>

          {/* 6. IMMERSIVE CONTENT MODULE STACKS */}
          <div className="relative">
            {/* Ambient visual overlay aligning with theme properties */}
            <CoupleStory portraitImage={portraitImage} isDarkMode={isDarkMode} />

            <EventsList isDarkMode={isDarkMode} />

            <VenueMap venueImage={venueImage} isDarkMode={isDarkMode} />

            <GalleryLightbox portraitImage={portraitImage} venueImage={venueImage} isDarkMode={isDarkMode} />

            <FamilySection isDarkMode={isDarkMode} />

            <Footer isDarkMode={isDarkMode} />
          </div>
        </motion.div>
      )}
    </div>
  );
}
