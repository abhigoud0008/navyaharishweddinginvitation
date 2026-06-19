import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Crown } from 'lucide-react';

interface FamilyProps {
  isDarkMode: boolean;
}

export default function FamilySection({ isDarkMode }: FamilyProps) {
  const brideFamily = [
    { name: "Garuvandula Veeraswamy", role: "Elder / Core Family" },
    { name: "Garuvandula Majula", role: "Elder / Core Family" },
    { name: "Garuvandula Koushik", role: "Family Representative" },
    { name: "Giragani Ajay", role: "Honorary Host" },
    { name: "Giragani Divya", role: "Honorary Host" },
    { name: "Giragani Adwik Goud", role: "Compliments & Blessings" },
    { name: "Giragani Adhya Goud", role: "Compliments & Blessings" },
    { name: "Garuvandula Abhinay", role: "Family Representative" },
    { name: "Garuvandula Honey Varshith", role: "Compliments & Blessings" },
    { name: "Garuvandula Kumaraswamy", role: "Elder / Core Family" },
    { name: "Garuvandula Kavitha", role: "Elder / Core Family" }
  ];

  const groomFamily = [
    { name: "Giragani Yakaiah", role: "Elder / Core Family" },
    { name: "Giragani Shooba", role: "Elder / Core Family" },
    { name: "Giragani Anil", role: "Family Representative" },
    { name: "Giragani Nikhila", role: "Family Representative" },
    { name: "Giragani Riyansh", role: "Compliments & Blessings" },
    { name: "Giragani Dhruvanshi", role: "Compliments & Blessings" }
  ];

  const [activeSide, setActiveSide] = useState<'bride' | 'groom'>('bride');

  const currentMembers = activeSide === 'bride' ? brideFamily : groomFamily;

  return (
    <section id="family" className="py-24 px-4 bg-transparent text-burgundy relative overflow-hidden transition-colors duration-700">
      <div className="max-w-6xl mx-auto relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-royal text-xs sm:text-sm tracking-[0.3em] text-gold uppercase mb-2">OUR LINEAGE</p>
          <h2 className={`font-serif text-4xl sm:text-5xl font-semibold tracking-wide mb-4 transition-colors duration-700 ${
            isDarkMode ? 'text-ivory' : 'text-burgundy'
          }`}>The Royal Families</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto" />
          <p className={`font-sans text-sm italic mt-4 max-w-xl mx-auto transition-colors duration-500 ${
            isDarkMode ? 'text-rosegold/80' : 'text-stone-600 font-light'
          }`}>
            "A traditional union of families, bonded with mutual respects, love, and divine blessings."
          </p>
        </div>

        {/* Bride or Groom side toggle selectors */}
        <div className="flex justify-center mb-16">
          <div className={`p-1 px-2.5 rounded-full border inline-flex items-center gap-1.5 shadow transition-colors duration-500 ${
            isDarkMode ? 'bg-black/30 border-gold/15' : 'bg-stone-150/60 border-gold/25'
          }`}>
            <button
              onClick={() => setActiveSide('bride')}
              className={`px-8 py-3 rounded-full font-royal text-xs tracking-widest uppercase transition-all duration-300 font-bold cursor-pointer ${
                activeSide === 'bride'
                  ? 'bg-gold text-burgundy shadow-lg shadow-gold/20'
                  : isDarkMode
                    ? 'text-ivory/60 hover:text-ivory'
                    : 'text-burgundy/65 hover:text-burgundy'
              }`}
              id="btn_family_bride"
            >
              The Bride's Family
            </button>
            <button
              onClick={() => setActiveSide('groom')}
              className={`px-8 py-3 rounded-full font-royal text-xs tracking-widest uppercase transition-all duration-300 font-bold cursor-pointer ${
                activeSide === 'groom'
                  ? 'bg-gold text-burgundy shadow-lg shadow-gold/20'
                  : isDarkMode
                    ? 'text-ivory/60 hover:text-ivory'
                    : 'text-burgundy/65 hover:text-burgundy'
              }`}
              id="btn_family_groom"
            >
              The Groom's Family
            </button>
          </div>
        </div>

        {/* Elegant Family Name Seals Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {currentMembers.map((person, index) => (
              <motion.div
                layout
                key={person.name}
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`group p-6 rounded-[20px] border shadow-md hover:shadow-lg hover:border-gold/50 hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between relative overflow-hidden text-center min-h-[140px] ${
                  isDarkMode 
                    ? 'bg-black/35 border-gold/15 text-ivory' 
                    : 'bg-white/45 border-gold/20 text-[#1A1A1A]'
                }`}
              >
                {/* Decorative Crown/Sparkle element */}
                <div className="mx-auto mb-3 text-gold/65 group-hover:text-gold transition-colors duration-300">
                  {index % 3 === 0 ? (
                    <Crown className="h-5 w-5 stroke-[1.5]" />
                  ) : index % 3 === 1 ? (
                    <Sparkles className="h-5 w-5 stroke-[1.5]" />
                  ) : (
                    <Heart className="h-5 w-5 stroke-[1.5] fill-transparent" />
                  )}
                </div>

                {/* Name */}
                <div className="grow flex flex-col justify-center">
                  <h4 className={`font-serif text-lg font-bold tracking-wide transition-colors ${
                    isDarkMode ? 'text-ivory group-hover:text-gold' : 'text-burgundy group-hover:text-gold font-bold'
                  }`}>
                    {person.name}
                  </h4>
                  <span className="font-royal text-[9px] tracking-widest font-bold text-gold uppercase mt-1">
                    {person.role}
                  </span>
                </div>

                {/* Bottom decorative line with small gems */}
                <div className="flex items-center justify-center gap-1 mt-4">
                  <div className="h-1 w-1 rounded-full bg-gold/45" />
                  <div className="h-[1px] w-12 bg-gold/25" />
                  <div className="h-1 w-1 rounded-full bg-gold/45" />
                </div>

                {/* Classic elegant border corners */}
                <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 border-t border-l border-gold/20 group-hover:border-gold/40 transition-colors" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 border-t border-r border-gold/20 group-hover:border-gold/40 transition-colors" />
                <span className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 border-b border-l border-gold/20 group-hover:border-gold/40 transition-colors" />
                <span className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 border-b border-r border-gold/20 group-hover:border-gold/40 transition-colors" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
