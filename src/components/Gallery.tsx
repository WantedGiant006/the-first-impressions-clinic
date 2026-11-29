import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/clinicData';
import type { GalleryItem } from '../types';

export const Gallery: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);

  const filterCategories = [
    { id: 'all', label: 'All Showcase', count: GALLERY_ITEMS.length },
    { id: 'clinical', label: 'Clinical Case Studies', count: GALLERY_ITEMS.filter((i) => i.category === 'clinical').length },
    { id: 'suites', label: 'Consultation & Suites', count: GALLERY_ITEMS.filter((i) => i.category === 'suites').length },
    { id: 'diagnostics', label: 'Digital Diagnostics', count: GALLERY_ITEMS.filter((i) => i.category === 'diagnostics').length },
    { id: 'sterilization', label: 'Sterilization & Safety', count: GALLERY_ITEMS.filter((i) => i.category === 'sterilization').length },
    { id: 'credentials', label: 'Accreditations', count: GALLERY_ITEMS.filter((i) => i.category === 'credentials').length },
  ];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  const handleOpenItem = (item: GalleryItem) => {
    setSelectedItem(item);
    setActiveSlideIndex(0);
  };

  const handleCaseSlideNext = () => {
    if (!selectedItem?.slides || selectedItem.slides.length <= 1) return;
    if (activeSlideIndex < selectedItem.slides.length - 1) {
      setActiveSlideIndex((prev) => prev + 1);
    }
  };

  const handleCaseSlidePrev = () => {
    if (!selectedItem?.slides || selectedItem.slides.length <= 1) return;
    if (activeSlideIndex > 0) {
      setActiveSlideIndex((prev) => prev - 1);
    }
  };

  const currentSlide = selectedItem?.slides ? selectedItem.slides[activeSlideIndex] : null;

  return (
    <section id="gallery" className="py-24 bg-[#F8F6F0] relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-3"
          >
            <span className="w-6 h-[1px] bg-[#C5A15B]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A15B] font-semibold">
              VISUAL CLINICAL SHOWCASE
            </span>
            <span className="w-6 h-[1px] bg-[#C5A15B]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl text-[#102D52] tracking-tight mb-4"
          >
            A Glimpse into<br />
            <span className="italic font-light text-[#082B60]">Our Clinical Sanctuary &amp; Case Studies</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base text-[#777777] font-light leading-relaxed max-w-2xl mx-auto"
          >
            Explore our clinical case transformations, surgical procedures, pediatric care, digital radiography, and hospital-grade sterilization bay at Nyati Empress, Viman Nagar.
          </motion.p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                activeCategory === cat.id
                  ? 'bg-[#102D52] text-white shadow-md'
                  : 'bg-white/80 text-[#102D52] hover:bg-white hover:text-[#C5A15B] border border-[#C5A15B]/20'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                  activeCategory === cat.id
                    ? 'bg-white/20 text-[#DFC285]'
                    : 'bg-[#102D52]/10 text-[#777777]'
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                onClick={() => handleOpenItem(item)}
                className="group relative rounded-2xl overflow-hidden aspect-[5/4] bg-[#0c203b] shadow-lg hover:shadow-2xl cursor-pointer border border-[#C5A15B]/25 hover:border-[#C5A15B]/60 transition-all duration-300"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-106"
                  loading="lazy"
                />

                {/* Soft Gradient Overlay - leaves the majority of the image bright and visible */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#082B60]/95 via-[#082B60]/25 to-black/20 opacity-70 group-hover:opacity-85 transition-opacity duration-300" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between text-white pointer-events-none">
                  {/* Top Bar on Card - Single elegant category badge */}
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[10px] uppercase tracking-widest font-semibold px-3 py-1 rounded-full bg-[#082B60]/85 backdrop-blur-md border border-[#C5A15B]/30 text-[#DFC285] shadow-sm">
                      {item.categoryLabel}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#082B60]/85 backdrop-blur-md border border-[#C5A15B]/30 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110 shadow-sm shrink-0">
                      <Maximize2 className="w-4 h-4 text-[#DFC285]" />
                    </div>
                  </div>

                  {/* Bottom Bar on Card - Clean title without cluttering paragraph */}
                  <div className="transform transition-transform duration-300 group-hover:-translate-y-1">
                    <h3 className="font-serif text-lg sm:text-xl font-medium leading-snug text-white group-hover:text-[#DFC285] transition-colors drop-shadow-md">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-[11px] font-sans font-medium text-[#DFC285] tracking-wide flex items-center gap-1">
                        <span>View Details</span>
                        <span className="text-sm font-serif">&rarr;</span>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Case Study & Image Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-[#082B60]/95 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-5xl bg-[#102D52] rounded-3xl overflow-hidden shadow-2xl border border-[#C5A15B]/40 z-10 flex flex-col max-h-[92vh]"
            >
              {/* Top Controls */}
              <div className="p-3.5 sm:p-5 flex items-center justify-between text-white border-b border-white/10 shrink-0">
                <div className="pr-3">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1 flex-wrap">
                    <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-[#C5A15B] font-semibold">
                      {selectedItem.categoryLabel}
                    </span>
                    {selectedItem.isCarousel && selectedItem.slides && (
                      <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {currentSlide ? currentSlide.title : `Slide ${activeSlideIndex + 1}`}
                      </span>
                    )}
                    {selectedItem.isBeforeAfter && (
                      <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-[#C5A15B]/20 text-[#DFC285] border border-[#C5A15B]/30">
                        Side-by-Side
                      </span>
                    )}
                  </div>
                  <h4 className="font-serif text-base sm:text-2xl text-white leading-snug">
                    {selectedItem.title}
                  </h4>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0"
                  aria-label="Close case study"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              {/* Viewport Area - Ambient navy background, responsive touch scrolling */}
              <div className="relative flex-1 min-h-[260px] sm:min-h-[420px] bg-gradient-to-b from-[#0c203a] via-[#09182d] to-[#071324] flex items-center justify-center overflow-y-auto p-2 sm:p-4 no-scrollbar">
                
                {/* Multi-Slide Carousel Content */}
                {selectedItem.isCarousel && currentSlide ? (
                  <div className="w-full h-full flex flex-col items-center justify-center relative">
                    
                    {/* Render sub-images with responsive mobile sizing and uniform height labels */}
                    <div className={`w-full grid ${
                      currentSlide.images.length === 1
                        ? 'grid-cols-1 max-w-2xl'
                        : currentSlide.images.length === 2
                        ? 'grid-cols-2 max-w-4xl gap-2 sm:gap-4'
                        : currentSlide.images.length === 3
                        ? 'grid-cols-3 max-w-5xl gap-1.5 sm:gap-3'
                        : 'grid-cols-2 max-w-3xl gap-1.5 sm:gap-3'
                    }`}>
                      {currentSlide.images.map((subImg, sIdx) => (
                        <div
                          key={sIdx}
                          className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-[#0c203b] border border-[#C5A15B]/30 shadow-lg group/img flex flex-col"
                        >
                          {/* Scaled height: compact on mobile so 2 or 3 images fit comfortably on phone screens */}
                          <div className={`relative w-full overflow-hidden flex items-center justify-center bg-[#071526] ${
                            currentSlide.images.length === 1
                              ? 'h-[220px] sm:h-[340px] lg:h-[400px]'
                              : currentSlide.images.length === 2
                              ? 'h-[135px] sm:h-[260px] lg:h-[320px]'
                              : 'h-[105px] sm:h-[220px] lg:h-[280px]'
                          }`}>
                            {/* Ambient blurred backdrop matching the image's colors */}
                            <img
                              src={subImg.url}
                              alt=""
                              aria-hidden="true"
                              className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-40 scale-125 pointer-events-none select-none"
                            />
                            <div className="absolute inset-0 bg-[#071526]/30 pointer-events-none" />
                            <img
                              src={subImg.url}
                              alt={subImg.label}
                              className="relative z-10 max-w-full max-h-full object-contain drop-shadow-md"
                              loading="lazy"
                            />
                          </div>

                          {/* Responsive uniform-height label strip */}
                          <div className={`flex items-center justify-center text-center bg-[#0c2340] border-t border-[#C5A15B]/30 ${
                            currentSlide.images.length === 3
                              ? 'min-h-[36px] sm:min-h-[50px] px-1 sm:px-2 py-1'
                              : 'min-h-[38px] sm:min-h-[52px] px-1.5 sm:px-3 py-1 sm:py-2'
                          }`}>
                            <span className={`font-semibold text-[#DFC285] tracking-wide block leading-snug ${
                              currentSlide.images.length === 3
                                ? 'text-[9px] sm:text-xs'
                                : 'text-[10px] sm:text-xs'
                            }`}>
                              {subImg.label}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* In-Case Navigation Arrows - sleek and compact on mobile so they never block teeth/images */}
                    {selectedItem.slides && selectedItem.slides.length > 1 && (
                      <>
                        {activeSlideIndex > 0 && (
                          <button
                            onClick={handleCaseSlidePrev}
                            className="absolute -left-1 sm:left-3 p-1.5 sm:p-3 rounded-full bg-[#082B60]/90 hover:bg-[#C5A15B] text-white hover:text-[#102D52] backdrop-blur-md border border-[#C5A15B]/40 transition-all shadow-xl z-20 group"
                            aria-label="Previous slide"
                          >
                            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-0.5 transition-transform" />
                          </button>
                        )}
                        {activeSlideIndex < selectedItem.slides.length - 1 && (
                          <button
                            onClick={handleCaseSlideNext}
                            className="absolute -right-1 sm:right-3 p-1.5 sm:p-3 rounded-full bg-[#082B60]/90 hover:bg-[#C5A15B] text-white hover:text-[#102D52] backdrop-blur-md border border-[#C5A15B]/40 transition-all shadow-xl z-20 group"
                            aria-label="Next slide"
                          >
                            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-0.5 transition-transform" />
                          </button>
                        )}
                      </>
                    )}
                  </div>
                ) : selectedItem.isBeforeAfter && currentSlide ? (
                  /* Side-by-Side Before and After Content - Responsive grid-cols-2 */
                  <div className="w-full max-w-5xl grid grid-cols-2 gap-2 sm:gap-4">
                    {currentSlide.images.map((subImg, sIdx) => (
                      <div
                        key={sIdx}
                        className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-[#0c203b] border border-[#C5A15B]/30 shadow-lg flex flex-col"
                      >
                        <div className="relative w-full h-[135px] sm:h-[280px] lg:h-[340px] overflow-hidden flex items-center justify-center bg-[#071526]">
                          <img
                            src={subImg.url}
                            alt=""
                            aria-hidden="true"
                            className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-40 scale-125 pointer-events-none select-none"
                          />
                          <div className="absolute inset-0 bg-[#071526]/30 pointer-events-none" />
                          <img
                            src={subImg.url}
                            alt={subImg.label}
                            className="relative z-10 max-w-full max-h-full object-contain drop-shadow-md"
                            loading="lazy"
                          />
                        </div>
                        <div className="min-h-[38px] sm:min-h-[52px] flex items-center justify-center text-center px-2 py-1.5 sm:px-3 sm:py-2 bg-[#0c2340] border-t border-[#C5A15B]/30">
                          <span className={`text-[10px] sm:text-xs font-semibold tracking-wide block leading-snug ${
                            sIdx === 0 ? 'text-amber-300' : 'text-emerald-300'
                          }`}>
                            {subImg.label}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Single Image Cases & Clinic Sanctuary Photos */
                  <div className="w-full max-w-4xl flex flex-col items-center justify-center p-2">
                    <div className="relative overflow-hidden rounded-2xl border border-[#C5A15B]/30 shadow-2xl flex items-center justify-center bg-[#071526] max-h-[52vh] sm:max-h-[58vh]">
                      <img
                        src={selectedItem.imageUrl}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-40 scale-125 pointer-events-none select-none"
                      />
                      <div className="absolute inset-0 bg-[#071526]/30 pointer-events-none" />
                      <img
                        src={selectedItem.imageUrl}
                        alt={selectedItem.title}
                        className="relative z-10 max-h-[50vh] sm:max-h-[56vh] w-auto max-w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    {selectedItem.slides?.[0]?.images?.[0]?.label && (
                      <div className="mt-3 px-4 py-1.5 rounded-full bg-[#0c2340]/90 border border-[#C5A15B]/40 text-center">
                        <span className="text-xs font-semibold text-[#DFC285]">
                          {selectedItem.slides[0].images[0].label}
                        </span>
                      </div>
                    )}
                  </div>
                )}

              </div>

              {/* Bottom Drawer & Slide Track */}
              <div className="p-3 sm:p-5 bg-[#082B60] border-t border-white/10 shrink-0">
                {/* Slide Pills if Case Study Carousel - Clean 'Pre', 'Surgery', 'Post' buttons, NO horizontal scrollbar */}
                {selectedItem.isCarousel && selectedItem.slides && selectedItem.slides.length > 1 && (
                  <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-2 sm:mb-3 flex-wrap no-scrollbar">
                    {selectedItem.slides.map((s, idx) => (
                      <button
                        key={s.id}
                        onClick={() => setActiveSlideIndex(idx)}
                        className={`px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-semibold tracking-wider transition-all whitespace-nowrap ${
                          activeSlideIndex === idx
                            ? 'bg-[#C5A15B] text-[#102D52] shadow-md scale-105'
                            : 'bg-white/10 text-white/80 hover:bg-white/20 border border-white/10'
                        }`}
                      >
                        {s.title}
                      </button>
                    ))}
                  </div>
                )}

                {/* Caption / Description */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#F8F6F0]/80 font-light">
                  <span className="line-clamp-2 sm:line-clamp-none">
                    {currentSlide?.description || selectedItem.description}
                  </span>
                  <span className="text-[10px] sm:text-xs text-[#C5A15B] font-mono shrink-0">
                    The First Impressions &bull; Dr. Anjali Raheja
                  </span>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
