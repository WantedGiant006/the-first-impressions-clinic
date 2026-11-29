import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Star, Quote, ChevronDown, ChevronUp } from 'lucide-react';
import { PATIENT_REVIEWS } from '../data/clinicData';

export const Testimonials = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const filterCategories = [
    { id: 'all', label: 'All Stories', count: '100+' },
    { id: 'implants', label: 'Dental Implants', count: PATIENT_REVIEWS.filter((r) => r.category === 'implants').length },
    { id: 'surgery', label: 'Oral Surgery & Wisdom Teeth', count: PATIENT_REVIEWS.filter((r) => r.category === 'surgery').length },
    { id: 'restorative', label: 'Restorations & Crowns', count: PATIENT_REVIEWS.filter((r) => r.category === 'restorative').length },
    { id: 'gentle-care', label: 'Gentle & Anxious Care', count: PATIENT_REVIEWS.filter((r) => r.category === 'gentle-care').length },
  ];

  const filteredReviews = PATIENT_REVIEWS.filter(
    (review) => activeCategory === 'all' || review.category === activeCategory
  );

  // If viewing all and not expanded, show top 6, else show all filtered
  const visibleReviews = activeCategory === 'all' && !isExpanded 
    ? filteredReviews.slice(0, 6) 
    : filteredReviews;

  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      
      {/* Decorative hairline line */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C5A15B]/40 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-3"
          >
            <span className="w-6 h-[1px] bg-[#C5A15B]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A15B] font-semibold">
              PATIENT EXPERIENCES &amp; REVIEWS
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
            Voices of Trust &amp;<br />
            <span className="italic font-light text-[#082B60]">Comfortable Care</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base text-[#777777] font-light leading-relaxed max-w-2xl mx-auto mb-6"
          >
            A curated showcase from over 100+ five-star patient reviews for Dr. Anjali Raheja, highlighting surgical expertise, accurate diagnosis, gentle pain management, and compassionate clinical care.
          </motion.p>

          {/* Social Proof Aggregate Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-[#F8F6F0] border border-[#C5A15B]/30 shadow-sm"
          >
            <div className="flex items-center gap-0.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-xs font-semibold text-[#102D52] tracking-wide">
              5.0 Rating &bull; 100+ Verified Patient Stories
            </span>
          </motion.div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                if (cat.id !== 'all') {
                  setIsExpanded(true);
                }
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                activeCategory === cat.id
                  ? 'bg-[#102D52] text-white shadow-md'
                  : 'bg-[#F8F6F0]/80 text-[#102D52] hover:bg-[#F8F6F0] hover:text-[#C5A15B] border border-[#C5A15B]/20'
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

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {visibleReviews.map((review, index) => (
              <motion.div
                key={review.id}
                layout
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="p-7 sm:p-8 rounded-3xl bg-[#F8F6F0]/70 hover:bg-[#F8F6F0] border border-[#C5A15B]/25 hover:border-[#C5A15B]/60 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between relative group"
              >
                {/* Decorative Quote Mark */}
                <Quote className="w-12 h-12 text-[#C5A15B]/10 absolute right-6 top-6 pointer-events-none group-hover:text-[#C5A15B]/20 transition-colors" />

                <div>
                  {/* Category & 5 Stars */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C5A15B] bg-[#C5A15B]/10 px-2.5 py-1 rounded-full border border-[#C5A15B]/20 line-clamp-1">
                      {review.categoryLabel}
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-500 shrink-0">
                      {[...Array(review.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  {/* Highlight Heading if present */}
                  {review.highlight && (
                    <h4 className="font-serif text-sm sm:text-base font-semibold text-[#102D52] mb-2.5 line-clamp-2">
                      &ldquo;{review.highlight}&rdquo;
                    </h4>
                  )}

                  {/* Review Text */}
                  <p className="text-xs sm:text-sm text-[#102D52]/80 leading-relaxed font-light mb-6">
                    {review.quote}
                  </p>
                </div>

                {/* Author Info & Verification */}
                <div className="pt-4 border-t border-[#C5A15B]/20 flex items-center justify-between mt-auto">
                  <div>
                    <h5 className="font-serif text-sm sm:text-base font-semibold text-[#102D52]">
                      {review.name}
                    </h5>
                    <p className="text-[11px] text-[#777777]">
                      {review.role}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-[9px] uppercase font-semibold tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 shrink-0 ml-2">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    <span>Verified</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Expand / Collapse Button & "And Many More" Indicator */}
        <div className="mt-10 text-center flex flex-col items-center gap-4">
          {activeCategory === 'all' && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#102D52] text-white hover:bg-[#153b6b] transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95 duration-300"
            >
              <span>{isExpanded ? 'Show Less Stories' : 'Show More Patient Stories'}</span>
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          )}

          <p className="text-xs sm:text-sm text-[#C5A15B] font-medium tracking-wide flex items-center gap-2">
            <span className="w-6 h-[1px] bg-[#C5A15B]/40" />
            <span>&hellip;and many more satisfied smiles treated across Pune</span>
            <span className="w-6 h-[1px] bg-[#C5A15B]/40" />
          </p>
        </div>

        {/* Commitment to Medical Ethics Note */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-[#F8F6F0]/60 border border-[#C5A15B]/20 max-w-xl mx-auto flex items-center justify-center gap-3 text-xs text-[#777777]">
          <ShieldCheck className="w-5 h-5 text-[#C5A15B] shrink-0" />
          <span>
            Curated selection from over <strong>100+ authentic patient testimonials</strong> and counting, reflecting clinical excellence with Dr. Anjali Raheja.
          </span>
        </div>

      </div>
    </section>
  );
};
