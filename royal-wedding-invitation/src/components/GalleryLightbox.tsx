import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

interface GalleryProps {
  portraitImage: string;
  venueImage: string;
  isDarkMode: boolean;
}

interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  title: string;
  category: string;
}

export default function GalleryLightbox({ portraitImage, venueImage, isDarkMode }: GalleryProps) {
  const images: GalleryItem[] = [
    {
      id: 0,
      src: portraitImage,
      alt: "Harish & Navya Royal Portrait",
      title: "Together in Royal Grace",
      category: "The Couple"
    }
  ];

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrev = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? images.length - 1 : (prev ?? 0) - 1));
  };

  const showNext = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === images.length - 1 ? 0 : (prev ?? 0) + 1));
  };

  return (
    <section id="gallery" className="py-24 px-4 bg-transparent text-ivory relative overflow-hidden transition-colors duration-700">
      {/* Decorative stars / sparks on background */}
      <div className="absolute top-10 left-10 text-gold/10 pointer-events-none"><ZoomIn className="h-44 w-44 animate-pulse" /></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Gallery Grid */}

        {/* Masonry CSS Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              onClick={() => openLightbox(idx)}
              className={`break-inside-avoid relative overflow-hidden rounded-[24px] border cursor-pointer group hover:scale-[1.01] transition-all duration-300 p-1.5 ${
                isDarkMode 
                  ? 'bg-black/35 border-gold/15 hover:border-gold/35 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]' 
                  : 'bg-white/45 border-gold/25 hover:border-gold/45 shadow-[0_8px_32px_0_rgba(109,7,26,0.06)]'
              }`}
            >
              <div className="relative overflow-hidden rounded-lg w-full h-full font-sans">
                {/* Soft gradient curtain */}
                <div className="absolute inset-0 bg-gradient-to-t from-burgundy/80 via-burgundy/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col justify-end p-5" />

                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto object-cover rounded-lg transform transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Micro zoom indicators on bottom right */}
                <span className="absolute bottom-4 right-4 z-20 h-8 w-8 rounded-full glass-gold shadow border border-gold/30 flex items-center justify-center text-burgundy opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-75 group-hover:scale-100 duration-500">
                  <ZoomIn className="h-4 w-4" />
                </span>

                {/* Overlaid Captions */}
                <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
                  <span className="font-royal text-[9px] tracking-widest text-gold uppercase font-bold text-shadow">
                    {img.category}
                  </span>
                  <h4 className="font-serif text-lg text-white font-medium tracking-wide">
                    {img.title}
                  </h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* LIGHTBOX BACKDROP INTEGRATION */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 sm:p-10 cursor-zoom-out"
            >
              {/* Outer floating controls */}
              <div className="absolute top-6 right-6 flex items-center gap-4 z-50">
                <span className="font-sans text-xs tracking-widest text-rosegold bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                  {lightboxIndex + 1} / {images.length}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
                  className="p-3 bg-burgundy/90 border border-gold/40 text-gold rounded-full hover:bg-gold hover:text-burgundy transition-all cursor-pointer shadow-lg"
                  aria-label="Close Lightbox"
                  id="close_lightbox_btn"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Prev Button */}
              <button
                onClick={showPrev}
                className="absolute left-4 sm:left-8 p-3.5 bg-burgundy/80 border border-gold/30 text-gold rounded-full hover:bg-gold hover:text-burgundy transition-all cursor-pointer shadow-2xl z-40 hover:scale-110"
                aria-label="Previous Image"
                id="prev_lightbox_btn"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              {/* Next Button */}
              <button
                onClick={showNext}
                className="absolute right-4 sm:right-8 p-3.5 bg-burgundy/80 border border-gold/30 text-gold rounded-full hover:bg-gold hover:text-burgundy transition-all cursor-pointer shadow-2xl z-40 hover:scale-110"
                aria-label="Next Image"
                id="next_lightbox_btn"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Lightbox Content Container */}
              <div className="relative max-w-4xl w-full max-h-[75vh] flex flex-col items-center justify-center p-2 cursor-default">
                <motion.div
                  key={lightboxIndex}
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={(e) => e.stopPropagation()}
                  className="rounded-xl overflow-hidden glass-gold border border-gold/40 p-1 bg-white/5"
                >
                  <img
                    src={images[lightboxIndex].src}
                    alt={images[lightboxIndex].alt}
                    className="max-h-[70vh] w-auto max-w-full object-contain rounded-lg"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>

                {/* Caption below image */}
                <motion.div
                  key={`caption-${lightboxIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="mt-6 text-center text-ivory max-w-md"
                >
                  <span className="font-royal text-xs tracking-widest text-gold text-shadow uppercase font-bold">
                    {images[lightboxIndex].category}
                  </span>
                  <p className="font-serif text-xl font-semibold mt-1 tracking-wide text-ivory">
                    {images[lightboxIndex].title}
                  </p>
                  <p className="font-sans text-xs text-rosegold/70 mt-1 uppercase font-light">
                    {images[lightboxIndex].alt}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
