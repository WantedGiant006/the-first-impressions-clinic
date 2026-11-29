import { motion } from 'framer-motion';
import { ArrowUpRight, Award, ShieldCheck, MapPin, Sparkles } from 'lucide-react';
import { DOCTOR_INFO } from '../data/clinicData';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center overflow-hidden bg-gradient-to-b from-[#F8F6F0] via-[#FDFCF9] to-[#F8F6F0]"
    >
      {/* Decorative ambient subtle luxury shapes */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 rounded-full bg-[#C5A15B]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] rounded-full bg-[#102D52]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Editorial Typography & Information */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Small Introductory Label */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <div className="w-6 h-[1px] bg-[#C5A15B]" />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#C5A15B] font-semibold">
                THE FIRST IMPRESSIONS &bull; DENTAL, AESTHETICS &amp; IMPLANT CENTRE
              </span>
            </motion.div>

            {/* Main Headline - Line by Line reveal */}
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-[#102D52] tracking-tight leading-[1.08] mb-4">
              <motion.span
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                YOUR SMILE.
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="block italic font-light text-[#082B60] selection:text-[#C5A15B]"
              >
                OUR SIGNATURE<span className="text-[#C5A15B] not-italic">.</span>
              </motion.span>
            </h1>

            {/* Supporting Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="font-serif text-xl sm:text-2xl text-[#102D52]/90 font-medium mb-4 flex flex-wrap items-center gap-x-2"
            >
              <span>Advanced Dental Care.</span>
              <span className="text-[#C5A15B]">&bull;</span>
              <span>Beautiful Smiles.</span>
              <span className="text-[#C5A15B]">&bull;</span>
              <span className="text-[#C5A15B] font-serif italic">Confident You.</span>
            </motion.h2>

            {/* Introduction Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-[#777777] text-base sm:text-lg max-w-xl leading-relaxed mb-6 font-light"
            >
              Experience comprehensive dental care, advanced oral surgery and aesthetic treatments with a patient-focused approach in Viman Nagar, Pune.
            </motion.p>

            {/* Doctor Credentials & Highlight Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="p-4 sm:p-5 rounded-2xl bg-white/80 border border-[#C5A15B]/30 shadow-sm backdrop-blur-md mb-8 max-w-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#C5A15B] shadow-sm shrink-0 bg-[#082B60]">
                  <img
                    src="/assets/dr-anjali-raheja.jpg"
                    alt={DOCTOR_INFO.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-base sm:text-lg font-semibold text-[#102D52] leading-tight">
                    {DOCTOR_INFO.name}
                  </h3>
                  <p className="text-xs text-[#777777] font-medium tracking-wide">
                    {DOCTOR_INFO.degrees}
                  </p>
                  <p className="text-[11px] text-[#C5A15B] font-medium">
                    Maharashtra Dental Council Reg. {DOCTOR_INFO.registration.regNumber}
                  </p>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-[#C5A15B]/20">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A15B]/15 text-[#A6843A] text-xs font-semibold tracking-wider uppercase">
                  <Award className="w-3.5 h-3.5" />
                  <span>11 Years Experience</span>
                </span>
                <span className="text-[10px] text-[#777777] mt-1 hidden sm:block">
                  Specialist Surgeon
                </span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7 }}
              className="flex flex-wrap items-center gap-4"
            >
              <button
                onClick={onOpenBooking}
                className="group relative inline-flex items-center justify-center px-8 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-widest uppercase text-white bg-gradient-to-r from-[#C5A15B] via-[#D4B678] to-[#A6843A] shadow-[0_10px_25px_rgba(197,161,91,0.3)] hover:shadow-[0_14px_30px_rgba(197,161,91,0.45)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="#treatments"
                className="inline-flex items-center justify-center px-7 py-4 rounded-full text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#102D52] border border-[#102D52]/30 hover:border-[#C5A15B] hover:text-[#C5A15B] hover:bg-white/50 transition-all duration-300"
              >
                Explore Treatments
              </a>
            </motion.div>

            {/* Local Context Pill */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-8 flex items-center gap-2 text-xs text-[#777777]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#C5A15B] shrink-0" />
              <span>Nyati Empress, Opposite Phoenix Mall, Viman Nagar, Pune</span>
            </motion.div>

          </div>

          {/* RIGHT COLUMN: Luxury Visual Composition */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Outer Decorative Gold Frame */}
              <div className="absolute -inset-3 sm:-inset-4 rounded-3xl border border-[#C5A15B]/30 pointer-events-none" />
              
              {/* Main Image Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-[#f9f7f2] aspect-[4/5] sm:aspect-[4/5]">
                <img
                  src="../assets/hero-image.png"
                  alt="Aesthetic Dentistry & Confident Smile"
                  className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-105"
                  loading="eager"
                />
                
                {/* Subtle gradient vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#102D52]/80 via-transparent" />

                {/* Floating Bottom Overlay Card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/90 backdrop-blur-md border border-[#C5A15B]/30 shadow-lg text-[#102D52]">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-semibold tracking-widest uppercase text-[#C5A15B]">
                      Precision &bull; Aesthetics &bull; Care
                    </span>
                    <span className="flex items-center text-[10px] text-emerald-700 font-semibold gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Open Today: 10:30 AM – 8:30 PM
                    </span>
                  </div>
                  <p className="font-serif text-sm font-medium text-[#102D52]">
                    Oral &amp; Maxillofacial Surgery and Comprehensive Dental Care
                  </p>
                </div>
              </div>

              {/* Floating Top Badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -top-5 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-full border border-[#C5A15B]/40 shadow-xl flex items-center gap-2.5 text-[#102D52]"
              >
                <div className="w-7 h-7 rounded-full bg-[#082B60] text-[#C5A15B] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-wider text-[#777777] font-medium leading-none">
                    MDS Specialist
                  </p>
                  <p className="font-serif text-xs font-semibold text-[#102D52] leading-tight">
                    Oral &amp; Maxillofacial
                  </p>
                </div>
              </motion.div>

              {/* Floating Bottom Right Badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute -bottom-4 -right-4 sm:-right-6 bg-[#102D52] text-white px-4 py-2.5 rounded-full border border-[#C5A15B]/50 shadow-xl flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C5A15B]" />
                <span className="text-xs font-medium tracking-wide">
                  Signature Smile Artistry
                </span>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
