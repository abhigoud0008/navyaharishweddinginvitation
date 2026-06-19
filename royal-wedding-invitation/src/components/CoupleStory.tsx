import { motion } from 'motion/react';
import { TimelineEvent } from '../types';

interface StoryProps {
  portraitImage: string;
  isDarkMode: boolean;
}

export default function CoupleStory({ portraitImage, isDarkMode }: StoryProps) {
  const timelineData: TimelineEvent[] = [
    {
      id: '1',
      year: 'DECEMBER 2021',
      title: 'The First Spark',
      description: 'We met as postgraduate students in London. A shared study table, some accidental book drops, and a spilled hot mocha at the cozy Russell Square Library started our endless late-night conversations.',
      image: 'https://www.image2url.com/r2/default/images/1781875916323-eaca5268-3b9f-499e-8cef-6f7a26c3c2f5.jpeg'
    },
    {
      id: '2',
      year: 'AUGUST 2023',
      title: 'Our Shared Footsteps',
      description: 'From wandering through the misty tea gardens of Munnar to witnessing the serene sunset over Lake Pichola in Udaipur, we realized that there was no corner of the earth we didn\'t want to explore side by side.',
      image: 'https://www.image2url.com/r2/default/images/1781876075421-bdd385fd-7d36-4f01-9394-58ea3c63699b.jpeg'
    },
    {
      id: '3',
      year: 'NOVEMBER 2024',
      title: 'The Royal Proposal',
      description: 'Under a twinkling canopy of lanterns during a private skyward hot-air balloon flight in Jaipur, Harish got down on one knee. With tears in her eyes and a racing heartbeat, Navya whispered "Yes!"',
      image: 'https://www.image2url.com/r2/default/images/1781876292394-1b64ceb7-16ab-43e1-9dac-a4c192301afc.jpeg'
    },
    {
      id: '4',
      year: 'JUNE 2026',
      title: 'Beginning of Forever',
      description: 'And now, the journey enters its golden final chapter before eternity. We cannot wait to exchange sacred vows and encircle the holy fire in the presence of our beloved family & friends.',
      image: portraitImage
    }
  ];

  return (
    <section id="story" className="py-24 px-4 bg-transparent relative overflow-hidden transition-colors duration-700">
      {/* Decorative Ornaments */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-5 bg-contain pointer-events-none" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=800")' }} />
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-5 bg-contain pointer-events-none" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=800")' }} />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="font-royal text-xs sm:text-sm tracking-[0.3em] text-gold uppercase mb-2"
          >
            OUR OVERTURE
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className={`font-serif text-4xl sm:text-5xl font-semibold tracking-wide mb-4 transition-colors duration-700 ${
              isDarkMode ? 'text-ivory' : 'text-burgundy'
            }`}
          >
            The Tale of Harish & Navya
          </motion.h2>
          <div className="w-24 h-[1px] bg-gold mx-auto relative">
            <div className="absolute -top-1 left-12 -translate-x-1/2 h-2 w-2 rounded-full bg-gold rotate-45" />
          </div>
        </div>

        {/* Story Intro / Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 font-sans">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-center space-y-6"
          >
            <h3 className="font-royal text-xl tracking-[0.1em] text-gold uppercase">Two Hearts, One Symphony</h3>
            <p className={`font-serif text-lg leading-relaxed font-light transition-colors duration-700 ${
              isDarkMode ? 'text-rosegold' : 'text-burgundy/80'
            }`}>
              "Love does not consist in gazing at each other, but in looking outward together in the same direction."
            </p>
            <p className={`font-sans text-sm leading-relaxed transition-colors duration-700 ${
              isDarkMode ? 'text-stone-300' : 'text-stone-700'
            }`}>
              We belong to two different worlds that fused together beautifully in the academic halls of London. Harish, born with a creative, mathematical soul, and Navya, a classical dancer with a passion for literature. From friends to confidantes, we found a sanctuary in each other's smiles.
            </p>
            <div className="pt-2">
              <span className="font-script text-4xl text-gold">Harish & Navya</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 relative flex justify-center"
          >
            {/* Elegant double-matted gold picture frame on frosted glass */}
            <div className="relative group p-[1.5px] rounded-[30px] bg-gradient-to-br from-gold via-white/50 to-gold max-w-md w-full shadow-2xl hover:scale-[1.01] transition-all duration-500 overflow-hidden">
              <div className={`w-full h-full rounded-[28.5px] p-3 backdrop-blur-xl transition-colors duration-700 ${
                isDarkMode ? 'bg-[#42030F]/45' : 'bg-white/45'
              }`}>
                <div className="overflow-hidden rounded-xl bg-ivory aspect-[4/5] relative">
                  <img
                    src={portraitImage}
                    alt="Harish and Navya Wedding Portrait"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 h-16 w-16 border-r border-b border-gold pointer-events-none" />
              <div className="absolute -top-4 -left-4 h-16 w-16 border-l border-t border-gold pointer-events-none" />
            </div>
          </motion.div>
        </div>

        {/* Vertical Interactive Timeline */}
        <div className="relative mt-24">
          {/* Centered Golden Line */}
          <div className="absolute left-6 md:left-1/2 -translate-x-[1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-gold/5 via-gold/50 to-gold/5" />

          {/* Timeline Cards */}
          <div className="space-y-16">
            {timelineData.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={item.id}
                  className={`flex flex-col md:flex-row items-stretch relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline point marker with crest styling */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-[13px] top-4 z-20 flex items-center justify-center">
                    <motion.div
                      whileInView={{ scale: [0.8, 1.2, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="h-6 w-6 rounded-full border-2 border-gold bg-burgundy flex items-center justify-center shadow-lg cursor-pointer"
                    >
                      <div className="h-2 w-2 rounded-full bg-gold" />
                    </motion.div>
                  </div>

                  {/* Empty space for grid on large screens */}
                  <div className="hidden md:block w-1/2" />

                  {/* Timeline Content Block */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="w-full md:w-1/2 pl-14 md:pl-0 md:px-12 flex flex-col items-stretch"
                  >
                    <div className={`flex flex-col group p-6 sm:p-8 rounded-[24px] border transition-all duration-500 hover:scale-[1.01] ${
                      isDarkMode 
                        ? 'bg-black/35 backdrop-blur-xl border-gold/15 text-ivory hover:border-gold/35 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]' 
                        : 'bg-white/45 backdrop-blur-xl border-gold/25 text-[#1A1A1A] hover:border-gold/45 shadow-[0_8px_32px_0_rgba(109,7,26,0.06)]'
                    }`}>
                      {/* Visual Thumbnail */}
                      <div className={`overflow-hidden rounded-lg mb-5 relative border border-gold/10 flex items-center justify-center bg-black/10 min-h-[220px] sm:min-h-[300px] max-h-[380px]`}>
                        <img
                          src={item.image}
                          alt={item.title}
                          className="max-h-[380px] w-auto max-w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-burgundy/5 opacity-20 pointer-events-none mix-blend-multiply" />
                      </div>

                      {/* Year badge */}
                      <span className="font-royal text-xs font-bold tracking-widest text-gold mb-1">
                        {item.year}
                      </span>

                      {/* Title */}
                      <h4 className={`font-serif text-xl sm:text-2xl font-semibold tracking-wide mb-3 group-hover:text-gold transition-colors ${
                        isDarkMode ? 'text-ivory' : 'text-burgundy'
                      }`}>
                        {item.title}
                      </h4>

                      {/* Description */}
                      <p className={`font-sans text-sm leading-relaxed transition-colors duration-500 ${
                        isDarkMode ? 'text-stone-300' : 'text-stone-700'
                      }`}>
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
