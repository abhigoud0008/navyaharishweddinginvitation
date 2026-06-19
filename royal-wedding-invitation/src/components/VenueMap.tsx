import { MapPin, Plane, Train, Compass } from 'lucide-react';
import { motion } from 'motion/react';

interface VenueProps {
  venueImage: string;
  isDarkMode: boolean;
}

export default function VenueMap({ venueImage, isDarkMode }: VenueProps) {
  // Coordinates for SLN Function Hall, Palakurthy, Telangana
  const mapEmbedUrl = "https://maps.google.com/maps?q=SLN%20Function%20Hall,%20Palakurthy,%20Telangana&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <section id="venue" className="py-24 px-4 bg-transparent text-burgundy relative overflow-hidden transition-colors duration-700 font-sans">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-royal text-xs sm:text-sm tracking-[0.3em] text-gold uppercase mb-2">THE WEDDING VENUE</p>
          <h2 className={`font-serif text-4xl sm:text-5xl font-semibold tracking-wide mb-4 transition-colors duration-700 ${
            isDarkMode ? 'text-ivory' : 'text-burgundy'
          }`}>SLN Function Hall</h2>
          <div className="w-24 h-[1px] bg-gold mx-auto" />
          <p className={`font-sans text-sm italic mt-4 max-w-xl mx-auto transition-colors duration-700 ${
            isDarkMode ? 'text-rosegold/80' : 'text-stone-600 font-light'
          }`}>
            "We await your auspicious presence to grace our holy matrimonial ceremony."
          </p>
        </div>

        {/* Main Venue Display Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mb-20 font-sans">
          
          {/* Postcard and travel info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <h3 className={`font-serif text-2xl font-semibold tracking-wide transition-colors ${
                isDarkMode ? 'text-ivory' : 'text-burgundy'
              }`}>SLN Function Hall</h3>
              <p className={`font-sans text-sm leading-relaxed transition-colors duration-500 ${
                isDarkMode ? 'text-stone-300' : 'text-stone-750'
              }`}>
                Located on Jangaon Road in Palakurthy, the SLN Function Hall stands as a beautiful and spacious venue with grand banquet facilities, customized wedding decors, and ample space to accommodate and serve guests on our special day.
              </p>

              {/* Transit Directions */}
              <div className="border-t border-gold/20 pt-6 space-y-4">
                <h4 className="font-royal text-xs font-bold tracking-widest text-gold uppercase">DIRECTIONS & TRANSIT</h4>
                
                <div className="flex items-start gap-4 text-sm font-sans">
                  <Train className={`h-5 w-5 shrink-0 mt-0.5 ${isDarkMode ? 'text-rosegold' : 'text-burgundy'}`} />
                  <div>
                    <span className={`font-semibold block transition-colors ${isDarkMode ? 'text-ivory font-medium' : 'text-burgundy font-bold'}`}>Jangaon Railway Station</span>
                    <span className={`font-light block transition-colors ${isDarkMode ? 'text-stone-300' : 'text-stone-650'}`}>25 kilometers (approx. 30 mins drive via Jangaon Road)</span>
                  </div>
                </div>

                <div className="flex items-start gap-4 text-sm font-sans">
                  <MapPin className={`h-5 w-5 shrink-0 mt-0.5 ${isDarkMode ? 'text-rosegold' : 'text-burgundy'}`} />
                  <div>
                    <span className={`font-semibold block transition-colors ${isDarkMode ? 'text-ivory font-medium' : 'text-burgundy font-bold'}`}>From Hanamkonda / Warangal</span>
                    <span className={`font-light block transition-colors ${isDarkMode ? 'text-stone-300' : 'text-stone-650'}`}>40 kilometers (approx. 45 mins scenic drive via State Highways)</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Map Block */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-stretch"
          >
            <div className={`relative group p-2 border rounded-2xl shadow-xl h-full flex flex-col ${
              isDarkMode 
                ? 'bg-black/35 border-gold/15 hover:border-gold/35 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]' 
                : 'bg-white/45 border-gold/25 hover:border-gold/45 shadow-[0_8px_32px_0_rgba(109,7,26,0.06)]'
            }`}>
              {/* Map Holder */}
              <div className="grow overflow-hidden rounded-xl border border-gold/10 relative min-h-[350px] lg:min-h-[420px]">
                <iframe
                  title="SLN Function Hall Map"
                  src={mapEmbedUrl}
                  width="100%"
                  height="105%"
                  className="border-0 absolute top-[-5%]"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Action buttons footer inside map container */}
              <div className={`p-4 flex flex-col sm:flex-row justify-between items-center gap-4 mt-2 rounded-xl transition-colors duration-500 ${
                isDarkMode ? 'bg-black/20 text-stone-300' : 'bg-ivory/50 text-gray-700'
              }`}>
                <div className="flex gap-2 items-center text-xs font-sans">
                  <MapPin className="h-4 w-4 text-gold shrink-0" />
                  <span>SLN Function Hall, Jangaon Road, Palakurthy, Telangana 506146</span>
                </div>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=SLN+Function+Hall+Palakurthy+Jangaon+Road+Telangana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-6 py-2.5 rounded-full text-xs font-royal tracking-widest uppercase transition-all duration-350 font-bold shadow-lg flex items-center gap-2 cursor-pointer ${
                    isDarkMode 
                      ? 'bg-gold text-burgundy hover:bg-gold/80 hover:shadow-gold/10' 
                      : 'bg-burgundy text-white hover:bg-burgundy/80'
                  }`}
                >
                  <span>Navigation Directions</span>
                  <Compass className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
