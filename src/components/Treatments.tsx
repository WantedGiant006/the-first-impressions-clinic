import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, Shield, Stethoscope, ChevronRight, Check } from 'lucide-react';
import { TREATMENTS } from '../data/clinicData';
import type { Treatment } from '../types';

interface TreatmentsProps {
  onSelectTreatment: (treatment: Treatment) => void;
  onBookTreatment: (treatmentName: string) => void;
}

export const Treatments = ({ onSelectTreatment, onBookTreatment }: TreatmentsProps) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'oral-surgery' | 'general' | 'aesthetics' | 'orthodontics'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Services (29)', icon: Sparkles },
    { id: 'oral-surgery', label: 'Oral & Maxillofacial Surgery (11)', icon: Shield },
    { id: 'general', label: 'General Dentistry (10)', icon: Stethoscope },
    { id: 'orthodontics', label: 'Orthodontic Solutions (4)', icon: Sparkles },
    { id: 'aesthetics', label: 'Aesthetic Procedures (4)', icon: Sparkles },
  ] as const;

  const filteredTreatments = useMemo(() => {
    return TREATMENTS.filter((t) => {
      const matchesCategory = activeCategory === 'all' || t.category === activeCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.benefits.some((b) => b.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="treatments" className="py-24 bg-[#F8F6F0] relative overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#C5A15B]/5 blur-3xl pointer-events-none" />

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
              CLINICAL SPECIALTIES &amp; TREATMENTS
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
            Comprehensive Care.<br />
            <span className="italic font-light text-[#082B60]">Specialist Precision.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base text-[#777777] font-light leading-relaxed max-w-2xl mx-auto"
          >
            Explore our 29 specialized procedures spanning Oral &amp; Maxillofacial Surgery, General Dentistry, Orthodontic Solutions, and Facial Aesthetic treatments.
          </motion.p>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="mb-12 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#102D52] text-white shadow-md'
                      : 'bg-white/80 text-[#102D52] hover:bg-white hover:text-[#C5A15B] border border-[#C5A15B]/20'
                  }`}
                >
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search treatments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/90 border border-[#C5A15B]/30 text-xs text-[#102D52] placeholder-[#777777]/70 focus:outline-none focus:ring-2 focus:ring-[#C5A15B]/50 transition-all shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#777777] hover:text-[#102D52]"
              >
                Clear
              </button>
            )}
          </div>

        </div>

        {/* Treatments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredTreatments.map((treatment, index) => (
              <motion.div
                key={treatment.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                className="group rounded-2xl bg-white border border-[#C5A15B]/20 hover:border-[#C5A15B]/60 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category Pill & ID */}
                  <div className="flex items-center justify-between mb-3.5">
                    <span className="text-[10px] uppercase tracking-widest text-[#C5A15B] font-semibold bg-[#C5A15B]/10 px-2.5 py-1 rounded-full whitespace-nowrap">
                      {treatment.categoryLabel}
                    </span>
                    <span className="text-[10px] font-mono text-[#777777]/40 tracking-wider">
                      #{String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Treatment Title */}
                  <h3 className="font-serif text-xl font-semibold text-[#102D52] group-hover:text-[#082B60] transition-colors mb-3 leading-snug">
                    {treatment.name}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-[#777777] leading-relaxed font-light mb-5">
                    {treatment.shortDescription}
                  </p>

                  {/* 2 Key Benefits */}
                  <div className="space-y-1.5 mb-6 pt-3 border-t border-[#C5A15B]/15">
                    {treatment.benefits.slice(0, 2).map((benefit, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#102D52]/80">
                        <Check className="w-3.5 h-3.5 text-[#C5A15B] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectTreatment(treatment)}
                    className="text-xs font-semibold text-[#102D52] hover:text-[#C5A15B] transition-colors flex items-center gap-1 py-1"
                  >
                    <span>Procedure Details</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#C5A15B]" />
                  </button>

                  <button
                    onClick={() => onBookTreatment(treatment.name)}
                    className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-[#102D52] group-hover:bg-[#C5A15B] transition-colors shadow-sm"
                  >
                    Enquire
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty Search State */}
        {filteredTreatments.length === 0 && (
          <div className="text-center py-16 bg-white/60 rounded-3xl border border-[#C5A15B]/20 max-w-md mx-auto">
            <p className="font-serif text-lg text-[#102D52] mb-2">No matching treatments found</p>
            <p className="text-xs text-[#777777] mb-4">
              Try searching with different keywords like &ldquo;implant&rdquo;, &ldquo;root canal&rdquo;, or &ldquo;surgery&rdquo;.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="text-xs font-semibold text-[#C5A15B] uppercase tracking-wider underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
