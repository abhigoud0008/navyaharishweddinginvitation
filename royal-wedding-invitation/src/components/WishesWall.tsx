import { useEffect, useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wish } from '../types';
import { MessageCircle, Heart, Star, Send, Loader2, Sparkles, Filter, Award, BookOpen, Quote } from 'lucide-react';

interface WishesProps {
  isDarkMode: boolean;
}

export default function WishesWall({ isDarkMode }: WishesProps) {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [filter, setFilter] = useState<string>('all');

  // New wish form states
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState('Wedding Blessing');

  const categories = [
    { id: 'all', title: 'ALL BLESSINGS', icon: Sparkles },
    { id: 'Wedding Blessing', title: 'BLESSINGS', icon: Heart },
    { id: 'Wisdom', title: 'MARITAL WISDOM', icon: Award },
    { id: 'Cheers', title: 'CHEERS & FUN', icon: Star },
    { id: 'Poem', title: 'POEMS/QUOTES', icon: BookOpen }
  ];

  const fetchWishes = async () => {
    try {
      const res = await fetch('/api/wishes');
      if (res.ok) {
        const data = await res.json();
        setWishes(data);
      }
    } catch (err) {
      console.error("Error fetching wishes:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishes();
  }, []);

  const handleSubmitWish = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message, category })
      });

      if (res.ok) {
        const newWish = await res.json();
        // Insert at first
        setWishes(prev => [newWish, ...prev]);
        setName('');
        setMessage('');
        setCategory('Wedding Blessing');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredWishes = wishes.filter(w => {
    if (filter === 'all') return true;
    return w.category === filter;
  });

  return (
    <section id="wishes" className="py-24 px-4 bg-transparent text-burgundy relative overflow-hidden transition-colors duration-700">
      {/* Decorative Rotating Mandala */}
      <div className="absolute -bottom-48 -left-48 w-96 h-96 border border-dashed border-gold/15 rounded-full animate-spin-slow pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 font-sans">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-royal text-xs sm:text-sm tracking-[0.3em] text-gold uppercase mb-2">SHAGUN & BLESSINGS</p>
          <h2 className={`font-serif text-4xl sm:text-5xl font-semibold tracking-wide mb-4 transition-colors duration-700 ${
            isDarkMode 
              ? 'text-transparent bg-gradient-to-r from-gold via-white/90 to-gold bg-clip-text' 
              : 'text-burgundy'
          }`}>Wishes & Gift Blessings</h2>
          <div className="w-24 h-[1px] bg-gold/50 mx-auto" />
          <p className={`font-sans text-sm tracking-wider mt-4 transition-colors duration-700 ${
            isDarkMode ? 'text-rosegold' : 'text-stone-600 font-normal'
          }`}>
            DUMP YOUR LOVE INTO OUR HEARTS OR SHARE SACRED TRADITIONAL BLESSINGS
          </p>
        </div>

        {/* Outer Split Layout: Gifting Details Left, Wishes feed Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start font-sans">
          
          {/* LEFT PANEL: traditional shagun & QR payments */}
          <div className="lg:col-span-5 space-y-8">
            <div className={`border p-8 rounded-2xl relative shadow-xl transition-all duration-500 ${
              isDarkMode 
                ? 'bg-black/35 border-gold/15' 
                : 'bg-white/45 border-gold/25 text-stone-900 shadow-teal-900/5'
            }`}>
              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-gold/45" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-gold/45" />

              <div className="text-center">
                <Heart className="h-8 w-8 text-gold fill-gold/10 mx-auto mb-4 animate-pulse" />
                <h3 className={`font-serif text-2xl font-medium mb-3 ${isDarkMode ? 'text-transparent bg-gradient-to-r from-gold via-rosegold to-gold bg-clip-text' : 'text-burgundy'}`}>Traditional Shagun</h3>
                <p className={`font-sans text-xs leading-relaxed mb-6 transition-colors duration-500 ${
                  isDarkMode ? 'text-ivory/80' : 'text-stone-700'
                }`}>
                  Your warm presence is the absolute finest gift we could ever ask for. However, should you wish to follow traditional Indian customs to bless the couple with a physical Shagun (gift blessings), we have prepared beautiful digital pathways.
                </p>

                {/* Simulated Premium Gold QR Code */}
                <div className="mx-auto max-w-[200px] bg-white p-4 rounded-xl border-2 border-gold/30 shadow-lg relative mb-6 group hover:border-gold transition-colors">
                  <div className="absolute inset-0 bg-gold/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Styled SVG representing high class luxury golden QR code frame */}
                  <svg viewBox="0 0 100 100" className="w-full h-auto text-burgundy">
                    <rect x="5" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="4" />
                    <rect x="11" y="11" width="13" height="13" fill="currentColor" />
                    <rect x="70" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="4" />
                    <rect x="76" y="11" width="13" height="13" fill="currentColor" />
                    <rect x="5" y="70" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="4" />
                    <rect x="11" y="76" width="13" height="13" fill="currentColor" />
                    
                    {/* Golden QR lines pattern vectors */}
                    <path d="M40 10 h10 v5 h-10 z M55 10 h10 v5 h-10 z M15 40 h15 v5 h-15 z M45 40 h10 v15 h-10 z M65 40 h20 v5 h-20 z M40 60 h10 v20 h-10 z M60 65 h15 v5 h-15 z M75 75 h15 v15 h-15 z" fill="currentColor" />
                    <rect x="42" y="42" width="16" height="16" fill="#D4AF37" rx="3" />
                    <circle cx="50" cy="50" r="4" fill="#6D071A" />
                  </svg>
                  
                  <span className="text-[9px] font-royal font-bold tracking-widest text-[#6D071A] block mt-2 uppercase">Scan to send blessings</span>
                </div>

                {/* Bank / Wire routing particulars */}
                <div className={`border rounded-xl p-4 text-left text-xs space-y-2.5 transition-colors duration-500 ${
                  isDarkMode ? 'bg-white/5 border-white/10 text-ivory' : 'bg-stone-50 border-gold/15 text-stone-900'
                }`}>
                  <span className="font-royal text-gold font-bold tracking-wider block uppercase border-b border-gold/20 pb-1.5 mb-2">Direct Wire Transfer</span>
                  
                  <div className="flex justify-between">
                    <span className={isDarkMode ? "text-ivory/60" : "text-stone-500"}>Beneficiary:</span>
                    <span className="font-semibold">Navya Sen & Harish Goud</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={isDarkMode ? "text-ivory/60" : "text-stone-500"}>Banker:</span>
                    <span className="font-semibold">State Bank of India (SBI)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={isDarkMode ? "text-ivory/60" : "text-stone-500"}>Account Number:</span>
                    <span className="font-mono font-semibold tracking-wide">3984 0223 3810</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={isDarkMode ? "text-ivory/60" : "text-stone-500"}>IFS Code:</span>
                    <span className="font-mono text-gold font-bold">SBIN0004121</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={isDarkMode ? "text-ivory/60" : "text-stone-500"}>SWIFT BIC:</span>
                    <span className="font-mono text-stone-450">SBININBBA89</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick form to submit a wish */}
            <div className={`rounded-2xl p-6 sm:p-8 border shadow-xl relative transition-all duration-300 ${
              isDarkMode 
                ? 'bg-black/35 border-gold/15 text-ivory' 
                : 'bg-white/45 border-gold/25 text-stone-900'
            }`}>
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-gold via-rosegold to-gold rounded-t-2xl" />
              
              <h3 className={`font-serif text-xl font-semibold mb-2 ${isDarkMode ? 'text-gold' : 'text-burgundy'}`}>Leave a Blessing</h3>
              <p className={`font-sans text-xs leading-relaxed mb-6 ${isDarkMode ? 'text-stone-400' : 'text-stone-500'}`}>
                Your words will be bound forever into our digital guest chronicle of wedding days.
              </p>

              <form onSubmit={handleSubmitWish} className="space-y-4">
                <div>
                  <label htmlFor="wish_name" className="block text-[10px] font-royal tracking-widest font-bold text-gold uppercase mb-1.5">Your Name</label>
                  <input
                    type="text"
                    id="wish_name"
                    required
                    placeholder="e.g. Maya & Vikram sen"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={`w-full px-3 py-2.5 text-xs rounded-lg border outline-none font-sans transition-all ${
                      isDarkMode 
                        ? 'bg-black/25 border-gold/15 text-ivory focus:border-gold placeholder-stone-500' 
                        : 'bg-ivory/25 border-gold/20 text-stone-950 focus:border-gold placeholder-stone-450'
                    }`}
                  />
                </div>

                <div>
                  <label htmlFor="wish_category" className="block text-[10px] font-royal tracking-widest font-bold text-gold uppercase mb-1.5">Note Category</label>
                  <select
                    id="wish_category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={`w-full px-3 py-2.5 text-xs rounded-lg border outline-none font-sans cursor-pointer transition-all ${
                      isDarkMode 
                        ? 'bg-[#121212] border-gold/15 text-stone-300 focus:border-gold' 
                        : 'bg-ivory/25 border-gold/20 text-stone-950 focus:border-gold bg-white'
                    }`}
                  >
                    <option value="Wedding Blessing" className={isDarkMode ? "bg-stone-900 text-ivory" : ""}>Wedding Blessing</option>
                    <option value="Wisdom" className={isDarkMode ? "bg-stone-900 text-ivory" : ""}>Marital Wisdom</option>
                    <option value="Cheers" className={isDarkMode ? "bg-stone-900 text-ivory" : ""}>Loving Cheers & Fun</option>
                    <option value="Poem" className={isDarkMode ? "bg-stone-900 text-ivory" : ""}>Romantic Poem/Quote</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="wish_msg" className="block text-[10px] font-royal tracking-widest font-bold text-gold uppercase mb-1.5 font-sans">Your Message</label>
                  <textarea
                    id="wish_msg"
                    required
                    rows={4}
                    placeholder="Pour out your blessings, funny married advice, or loving thoughts of forever..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`w-full px-3 py-2.5 text-xs rounded-lg border outline-none font-sans transition-all ${
                      isDarkMode 
                        ? 'bg-black/25 border-gold/15 text-ivory focus:border-gold placeholder-stone-500' 
                        : 'bg-ivory/25 border-gold/20 text-stone-950 focus:border-gold placeholder-stone-450'
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full py-3 font-royal tracking-widest uppercase font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    isDarkMode 
                      ? 'bg-gold text-burgundy hover:bg-gold/80 hover:shadow-gold/15' 
                      : 'bg-burgundy text-white hover:bg-burgundy/80 hover:shadow-burgundy/15'
                  }`}
                  id="submit_wish_btn"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Sealing Note...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Blessing</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT PANEL: Wishes Display Chronicle */}
          <div className="lg:col-span-7 flex flex-col items-stretch">
            
            {/* Category selection tab row */}
            <div className={`flex flex-wrap gap-2 mb-8 p-2 rounded-xl border transition-all duration-300 ${
              isDarkMode ? 'bg-black/25 border-white/5' : 'bg-stone-100 border-gold/15'
            }`}>
              {categories.map(cat => {
                const Icon = cat.icon;
                const isSelected = filter === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setFilter(cat.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-royal text-[10px] tracking-widest transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-gold text-burgundy font-bold shadow shadow-gold/20'
                        : isDarkMode
                          ? 'text-ivory/60 hover:text-ivory hover:bg-white/5'
                          : 'text-burgundy hover:text-gold hover:bg-gold/10'
                    }`}
                    id={`filter_wish_${cat.id}`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="hidden sm:inline">{cat.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Wishes Scroll Feed Container */}
            <div className="relative max-h-[700px] overflow-y-auto pr-2 space-y-6">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-20 text-rosegold">
                  <Loader2 className="h-8 w-8 animate-spin mb-3 text-gold" />
                  <span className="font-royal text-xs tracking-widest uppercase">Opening wishes scroll...</span>
                </div>
              ) : filteredWishes.length === 0 ? (
                <div className={`text-center py-20 border border-dashed rounded-2xl ${isDarkMode ? 'text-rosegold border-white/10' : 'text-stone-500 border-gold/20'}`}>
                  <MessageCircle className="h-10 w-10 mx-auto mb-3 opacity-35" />
                  <p className="font-sans text-sm">No blessings in this scroll yet. Be the first to grace us left!</p>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  {filteredWishes.map((wish, index) => (
                    <motion.div
                      layout
                      key={wish.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4 }}
                      className={`group relative p-6 rounded-2xl border transition-all duration-300 ${
                        isDarkMode 
                          ? 'bg-black/35 border-gold/10 hover:border-gold/30 hover:bg-black/45' 
                          : 'bg-white/45 border-gold/20 hover:border-gold/45 shadow-sm'
                      }`}
                    >
                      {/* Quote watermarks background */}
                      <Quote className="absolute right-6 top-6 h-12 w-12 text-gold/5 pointer-events-none group-hover:text-gold/10 transition-colors" />

                      <div className="flex justify-between items-start gap-4 mb-3">
                        <div>
                          <span className="font-royal text-[9px] tracking-widest text-gold uppercase font-bold border border-gold/30 px-2 py-0.5 rounded-full mr-2">
                            {wish.category}
                          </span>
                          <span className={`text-[10px] font-sans ${isDarkMode ? 'text-rosegold/60' : 'text-stone-500'}`}>
                            {new Date(wish.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <Heart className="h-4 w-4 text-gold/35 group-hover:text-gold group-hover:fill-gold transition-all duration-300 transform group-hover:scale-125" />
                      </div>

                      <blockquote className={`font-serif text-base leading-relaxed mb-4 italic font-light transition-colors ${
                        isDarkMode ? 'text-ivory/90' : 'text-stone-850'
                      }`}>
                        "{wish.message}"
                      </blockquote>

                      <div className="flex items-center gap-2">
                        <div className="h-1 w-6 bg-gold/50" />
                        <span className="font-royal text-xs font-bold text-gold tracking-widest uppercase">
                          {wish.name}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
