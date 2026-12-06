import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, MapPin, BookOpen, ChevronRight, Star } from 'lucide-react';
import { getLibraryLogoUrl, getLibraryCoverUrl } from '../../utils/imageUrl';

export default function LibraryCardDeck({ libraries = [] }) {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-cycle deck every 4.8 seconds (pauses on hover)
  useEffect(() => {
    if (!libraries || libraries.length <= 1 || paused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % libraries.length);
    }, 4800);
    return () => clearInterval(interval);
  }, [libraries, paused]);

  if (!libraries || libraries.length === 0) {
    return (
      <div className="w-full max-w-xl sm:max-w-2xl h-80 sm:h-96 bg-white dark:bg-[#0B213D] border border-amber-400/40 rounded-[28px] flex flex-col items-center justify-center text-center p-8 shadow-2xl">
        <Building2 className="w-14 h-14 text-amber-500 mb-3" />
        <p className="text-slate-900 dark:text-white font-black text-lg mb-1">OpenShelf Network</p>
        <p className="text-slate-600 dark:text-slate-300 text-sm font-semibold">
          Connecting top rated community libraries across Cambodia
        </p>
      </div>
    );
  }

  // Display top 3 cards in stack
  const cardCount = Math.min(libraries.length, 3);
  const visibleCards = [];
  for (let i = 0; i < cardCount; i++) {
    const idx = (activeIndex + i) % libraries.length;
    visibleCards.push({ library: libraries[idx], rankIndex: idx, stackOffset: i });
  }

  return (
    <div
      className="relative w-full max-w-xl sm:max-w-2xl lg:max-w-2xl flex flex-col items-center select-none mx-auto overflow-visible"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative w-full h-[395px] sm:h-[430px] lg:h-[450px] overflow-visible">
        <AnimatePresence mode="sync">
          {visibleCards.reverse().map(({ library, rankIndex, stackOffset }) => {
            const isTop = stackOffset === 0;
            const coverUrl = getLibraryCoverUrl(library.cover_image_url || library.cover_image, 600);
            const logoUrl = getLibraryLogoUrl(library.image_url || library.image || library.logo, 160);
            const bookCount = library.books_count ?? (library.books ? library.books.length : 0);
            const ratingScore = (Number(library.rating || library.reviews_avg_rating) || 4.9).toFixed(1);
            const rankLabel = `#${rankIndex + 1} Top Rated Library`;

            return (
              <motion.div
                key={library.id}
                style={{ zIndex: 10 - stackOffset }}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{
                  opacity: isTop ? 1 : stackOffset === 1 ? 0.94 : 0.82,
                  scale: 1 - stackOffset * 0.045,
                  y: stackOffset * 16,
                  rotate: stackOffset === 0 ? 0 : stackOffset === 1 ? -2.2 : 2.2,
                }}
                exit={{ opacity: 0, scale: 0.88, y: -20, rotate: -4 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  if (isTop) {
                    navigate(`/libraries/${library.id}`);
                  } else {
                    setActiveIndex((prev) => (prev + stackOffset) % libraries.length);
                  }
                }}
                className={`absolute top-0 left-0 right-0 cursor-pointer border rounded-[28px] p-5 sm:p-6 overflow-hidden transition-shadow duration-300 group ${
                  isTop
                    ? 'bg-white dark:bg-[#0B213D] border-amber-400 shadow-[0_28px_60px_-14px_rgba(0,0,0,0.75)] ring-2 ring-amber-400/35'
                    : 'bg-slate-200 dark:bg-[#08192E] border-slate-300 dark:border-slate-700/80 shadow-xl'
                }`}
              >
                {/* Dim inner content on background stack cards to prevent muddy text bleed-through */}
                <div className={isTop ? '' : 'opacity-20 pointer-events-none'}>
                  {/* Top Cover Header Banner */}
                  <div className="relative h-36 sm:h-48 bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-700/80">
                    {coverUrl ? (
                      <img
                        src={coverUrl}
                        alt={library.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-tr from-slate-900 via-[#0B1F3A] to-slate-800 flex items-center justify-center text-amber-400">
                        <Building2 className="w-12 h-12" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent pointer-events-none" />

                    {/* Top Rated Rank Badge */}
                    <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 bg-slate-950/90 backdrop-blur-md border border-amber-400/80 text-amber-300 px-3.5 py-1.5 rounded-full text-xs font-black flex items-center gap-1.5 shadow-lg">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{rankLabel}</span>
                    </div>

                    {/* Rating Badge */}
                    <div className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 bg-amber-400 text-slate-950 px-3 py-1 rounded-full text-xs font-black flex items-center gap-1.5 shadow-lg">
                      <Star className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
                      <span>{ratingScore}</span>
                    </div>
                  </div>

                  {/* Overlapping Logo Avatar & Library Details */}
                  <div className="px-2 pt-0 relative space-y-3.5 mt-2.5">
                    <div className="flex items-end justify-between gap-3 -mt-9 sm:-mt-11 relative z-10">
                      {/* Overlapping Logo Avatar Badge */}
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white dark:bg-[#0F2D52] p-1 shadow-2xl border-2 border-amber-400 overflow-hidden shrink-0 flex items-center justify-center">
                        {logoUrl ? (
                          <img src={logoUrl} alt={library.name} className="w-full h-full object-cover rounded-xl" />
                        ) : (
                          <div className="w-full h-full bg-amber-400 rounded-xl flex items-center justify-center text-slate-950 font-black text-xl">
                            <Building2 className="w-8 h-8 text-slate-950" />
                          </div>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black px-3.5 py-1.5 rounded-xl border bg-amber-400 text-slate-950 border-amber-300 shadow-md">
                        <BookOpen className="w-4 h-4 text-slate-950" />
                        <span>
                          {bookCount} {bookCount === 1 ? 'Book' : 'Books'}
                        </span>
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-950 dark:text-white group-hover:text-amber-500 transition-colors truncate">
                        {library.name}
                      </h3>
                      {library.address && (
                        <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-bold truncate">
                          <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                          <span className="truncate">{library.address}</span>
                        </div>
                      )}
                    </div>

                    {/* Card Action Link */}
                    <div className="pt-3 flex items-center justify-between border-t border-slate-200/90 dark:border-slate-700/80">
                      <span className="text-xs sm:text-sm font-black text-amber-600 dark:text-amber-400 group-hover:underline inline-flex items-center gap-1.5">
                        <span>Visit Library</span>
                        <ChevronRight className="w-4 h-4" />
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-bold">
                        OpenShelf Network
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Interactive Deck Indicator Dots */}
      {libraries.length > 1 && (
        <div className="flex items-center justify-center gap-2 mt-5" role="tablist" aria-label="Featured libraries">
          {libraries.slice(0, 5).map((lib, idx) => (
            <button
              key={lib.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex % Math.min(libraries.length, 5)}
              aria-label={`Show ${lib.name}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? 'w-7 bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.75)]'
                  : 'w-2 bg-white/35 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
