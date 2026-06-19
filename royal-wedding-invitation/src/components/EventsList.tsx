import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WeddingEvent } from '../types';
import { Crown, Sparkles, Flame, Music, Heart, Compass, Clock, MapPin, Calendar } from 'lucide-react';

interface EventsListProps {
  isDarkMode: boolean;
}

export default function EventsList({ isDarkMode }: EventsListProps) {
  const events: WeddingEvent[] = [
    {
      id: "1",
      name: "Bridal Haldi Ceremony",
      date: "Tuesday, June 23, 2026",
      time: "9:00 AM onwards",
      venue: "Mallampally, Palakurthy Mandal",
      description: "Traditional Haldi ceremony filled with sacred turmeric paste, laughter, and auspicious folk songs at the Bride's residence in Mallampally, Palakurthy Mandal.",
      attire: "Sunshine Yellows, Mustard, Traditional Kurta Pajama / Sarees",
      mapQuery: "Mallampally Palakurthy Mandal Telangana",
      icon: "Sparkles",
    },
    {
      id: "2",
      name: "Groom's Haldi Ceremony",
      date: "Tuesday, June 23, 2026",
      time: "10:00 AM onwards",
      venue: "Ramavaram, Kodakandla Mandal",
      description: "Auspicious Haldi splashes, festive dhol beats, and warm blessing rituals at the Groom's residence in Ramavaram, Kodakandla Mandal.",
      attire: "Sunshine Yellows, Mustard, Traditional Kurta Pajama / Jodhpuri",
      mapQuery: "Ramavaram Kodakandla Mandal Telangana",
      icon: "Sparkles",
    },
    {
      id: "3",
      name: "The Sacred Wedding (Muhurtham)",
      date: "Wednesday, June 24, 2026",
      time: "10:30 AM Mahurat",
      venue: "SLN Function Hall, Palakurthy (Jangaon Road)",
      description: "The main sacred matrimonial vows, Exchange of Garlands, and Jeelakarra Bellam ceremonies. Join us in wishing Harish & Navya a lifetime of beautiful union.",
      attire: "Royal Indian Traditional (Pattu Sarees, Sherwanis, Muted Gold)",
      mapQuery: "SLN function hall Palakurthy Jangaon Road",
      icon: "Heart",
    }
  ];

  const [activeTab, setActiveTab] = useState<'all' | 'june23' | 'june24'>('all');

  const filteredEvents = events.filter(e => {
    if (activeTab === 'all') return true;
    if (activeTab === 'june23') return e.date.includes("23");
    if (activeTab === 'june24') return e.date.includes("24");
    return true;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'Crown': return <Crown className="h-6 w-6 stroke-1.5 text-gold" />;
      case 'Sparkles': return <Sparkles className="h-6 w-6 stroke-1.5 text-gold" />;
      case 'Music': return <Music className="h-6 w-6 stroke-1.5 text-gold" />;
      case 'Heart': return <Heart className="h-6 w-6 stroke-1.5 text-gold fill-gold/10" />;
      default: return <Compass className="h-6 w-6 stroke-1.5 text-gold" />;
    }
  };

  const tabs = [
    { id: 'all', title: 'ALL EVENTS' },
    { id: 'june23', title: 'HALDI (JUN 23)' },
    { id: 'june24', title: 'THE WEDDING DAY' },
  ];

  return (
    <section id="events" className="py-24 px-4 bg-transparent relative overflow-hidden transition-colors duration-700">
      {/* Decorative Golden Mandala Vector BG */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03] border border-dashed border-gold rounded-full animate-spin-slow pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-royal text-xs sm:text-sm tracking-[0.3em] text-gold uppercase mb-2">THE ITINERARY</p>
          <h2 className={`font-serif text-4xl sm:text-5xl font-semibold tracking-wide mb-4 transition-colors duration-700 ${
            isDarkMode 
              ? 'text-transparent bg-gradient-to-r from-gold via-white/90 to-gold bg-clip-text' 
              : 'text-burgundy font-bold'
          }`}>Celebration Itinerary</h2>
          <p className={`font-sans text-sm tracking-widest max-w-xl mx-auto uppercase transition-colors duration-700 ${
            isDarkMode ? 'text-rosegold' : 'text-stone-600 font-semibold'
          }`}>
            Join us as we celebrate the sacred traditional wedding ceremonies of Harish & Navya.
          </p>
          <div className="w-24 h-[1px] bg-gold/50 mx-auto mt-6" />
        </div>

        {/* Filters and Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-16 font-sans">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-full font-royal text-xs tracking-widest transition-all duration-300 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-gold text-burgundy font-bold shadow-lg shadow-gold/25'
                  : isDarkMode
                    ? 'bg-white/5 border border-gold/20 hover:border-gold/50 hover:bg-white/10 text-ivory'
                    : 'bg-black/5 border border-gold/30 hover:border-gold/60 hover:bg-black/10 text-burgundy'
              }`}
              id={`tab_${tab.id}`}
            >
              {tab.title}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event) => (
              <motion.div
                layout
                key={event.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                className={`group relative flex flex-col justify-between p-8 rounded-[30px] border transition-all duration-300 hover:-translate-y-2 hover:scale-[1.01] shadow-xl overflow-hidden ${
                  isDarkMode 
                    ? 'bg-black/35 backdrop-blur-xl border-gold/15 text-ivory hover:border-gold/45' 
                    : 'bg-white/45 backdrop-blur-xl border-gold/25 text-[#1A1A1A] hover:border-gold/55'
                }`}
              >
                {/* Micro-sparkle decor on top */}
                <div className="absolute top-4 right-4 text-gold/30 group-hover:text-gold transition-colors duration-300">
                  <Sparkles className="h-4 w-4 animate-pulse" />
                </div>

                <div>
                  {/* Event Crest with Icon */}
                  <div className={`h-14 w-14 rounded-full border flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-gold transition-all duration-300 ${
                    isDarkMode ? 'bg-white/5 border-gold/30' : 'bg-black/5 border-gold/40'
                  }`}>
                    {getIcon(event.icon)}
                  </div>

                  {/* Header Title */}
                  <h3 className={`font-serif text-2xl font-semibold tracking-wide mb-3 transition-colors ${
                    isDarkMode ? 'text-ivory group-hover:text-gold' : 'text-burgundy group-hover:text-gold'
                  }`}>
                    {event.name}
                  </h3>

                  {/* Time / Date lines */}
                  <div className={`space-y-2.5 mb-6 text-xs tracking-wider font-royal ${
                    isDarkMode ? 'text-rosegold' : 'text-stone-600'
                  }`}>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-gold shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-gold shrink-0" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-gold shrink-0" />
                      <span>{event.venue}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className={`font-sans text-sm leading-relaxed mb-6 border-t pt-4 font-light ${
                    isDarkMode ? 'text-ivory/85 border-white/10' : 'text-stone-750 border-stone-200'
                  }`}>
                    {event.description}
                  </p>
                </div>

                {/* Attire/Dress-code and Directions */}
                <div className="mt-auto space-y-5 font-sans">
                  <div className={`p-3.5 rounded-lg border text-xs ${
                    isDarkMode 
                      ? 'bg-white/5 border-gold/10' 
                      : 'bg-burgundy/5 border-gold/15'
                  }`}>
                    <span className="font-royal font-bold text-gold tracking-widest block uppercase mb-1">DRESS CODE</span>
                    <span className={`font-sans leading-relaxed font-light ${
                      isDarkMode ? 'text-ivory/90' : 'text-stone-850'
                    }`}>{event.attire}</span>
                  </div>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.mapQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 w-full py-2.5 border border-dashed text-xs font-royal tracking-widest font-bold rounded-lg transition-all ${
                      isDarkMode 
                        ? 'border-gold/40 text-gold hover:bg-gold hover:text-burgundy' 
                        : 'border-burgundy/40 text-burgundy hover:bg-burgundy hover:text-white'
                    }`}
                  >
                    <span>View Venue on Maps</span>
                    <Compass className="h-3.5 w-3.5" />
                  </a>
                </div>

                {/* Luxury inner card borders */}
                <span className="absolute top-2 left-2 w-2 h-2 border-t border-l border-gold/30" />
                <span className="absolute top-2 right-2 w-2 h-2 border-t border-r border-gold/30" />
                <span className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-gold/30" />
                <span className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-gold/30" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
