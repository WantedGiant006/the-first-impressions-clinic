import { motion } from 'framer-motion';
import { HeartHandshake, Sparkles, Building2, Stethoscope, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutClinicProps {
  onOpenBooking: () => void;
  onOpenBrochure: () => void;
}

export const AboutClinic: React.FC<AboutClinicProps> = ({ onOpenBooking, onOpenBrochure }) => {
  const highlights = [
    {
      icon: Stethoscope,
      title: 'Specialist Surgical Expertise',
      description:
        'Led by an MDS Oral & Maxillofacial Surgeon, addressing both complex surgical conditions and delicate restorative treatments.',
    },
    {
      icon: Sparkles,
      title: 'Comprehensive Dental Care',
      description:
        'From routine scaling, pain-free root canals to full-mouth dental implants and aesthetic smile enhancements under one roof.',
    },
    {
      icon: HeartHandshake,
      title: 'Personalised Treatment Planning',
      description:
        'Every smile is uniquely crafted with clear diagnostic insights, transparent discussions, and customized patient timelines.',
    },
    {
      icon: Building2,
      title: 'Modern & Comfortable Environment',
      description:
        'Situated on the ground floor of Nyati Empress, Viman Nagar, featuring ergonomic treatment suites and hospital-grade sterility.',
    },
  ];

  return (
    <section id="about-clinic" className="py-24 bg-white relative overflow-hidden">
      {/* Hairline top separator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C5A15B]/40 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-3"
          >
            <span className="w-6 h-[1px] bg-[#C5A15B]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A15B] font-semibold">
              ABOUT THE CLINIC
            </span>
            <span className="w-6 h-[1px] bg-[#C5A15B]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl text-[#102D52] tracking-tight mb-5"
          >
            A HEALTHY SMILE.<br />
            <span className="font-light italic text-[#082B60]">A HAPPIER YOU.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-[#777777] leading-relaxed font-light"
          >
            The First Impressions – Dental, Aesthetics &amp; Implant Centre is established with a clear mission: to bring surgical mastery, advanced technology, and genuine warmth into every patient encounter in Pune.
          </motion.p>
        </div>

        {/* Narrative & Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Visual Showcase: Multi-layer Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] bg-[#102D52]">
              <img
                src="/assets/gallery/executive-operatory-suite.jpg"
                alt="The First Impressions Dental Operatory Suite"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102D52]/60 via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-white/90 backdrop-blur-md border border-[#C5A15B]/30 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#102D52]">Boutique Dental Care</p>
                  <p className="text-[11px] text-[#777777]">Ground Floor, Nyati Empress, Viman Nagar</p>
                </div>
                <button
                  onClick={onOpenBrochure}
                  className="text-xs font-semibold text-[#C5A15B] hover:text-[#A6843A] uppercase tracking-wider flex items-center gap-1"
                >
                  View Brochure <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Overlapping Gold Accent Seal */}
            <div className="absolute -top-4 -right-4 sm:-right-6 w-20 h-20 rounded-full bg-gradient-to-tr from-[#C5A15B] to-[#E6CB94] p-[2px] shadow-lg hidden sm:block">
              <div className="w-full h-full rounded-full bg-[#102D52] flex flex-col items-center justify-center text-center p-2">
                <span className="text-[9px] text-[#C5A15B] uppercase tracking-widest font-semibold leading-tight">
                  Official
                </span>
                <span className="text-xs font-serif text-white font-medium">Centre</span>
              </div>
            </div>
          </div>

          {/* Narrative Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#102D52] mb-5 leading-snug">
              Elevating Modern Dentistry into an Art of Health &amp; Harmony
            </h3>
            
            <p className="text-[#777777] leading-relaxed mb-5 font-light">
              At The First Impressions, we integrate specialist oral and maxillofacial surgery, dental implantology, routine preventative care, and facial aesthetic procedures. Our clinic is purposely engineered to provide an atmosphere of serenity and reassurance, ensuring that every visit is calm, efficient, and thoroughly transformative.
            </p>

            <p className="text-[#777777] leading-relaxed mb-6 font-light">
              Whether you are addressing an impacted tooth, replacing missing dentition with life-like dental implants, or enhancing your smile with aesthetic veneers, you receive dedicated surgical precision supported by 11 years of clinical excellence.
            </p>

            <div className="space-y-3 mb-8">
              {[
                'Specialist surgical management with atraumatic protocols',
                'Comprehensive restorative and aesthetic treatments in one place',
                'Clear, pressure-free patient consultations with complete diagnostic transparency',
                'Convenient location directly opposite Phoenix Mall, Viman Nagar',
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A15B] shrink-0 mt-1" />
                  <span className="text-sm text-[#102D52] font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3 rounded-full text-xs uppercase font-semibold tracking-widest text-white bg-[#102D52] hover:bg-[#082B60] transition-colors shadow-md"
              >
                Schedule Consultation
              </button>
              <button
                onClick={onOpenBrochure}
                className="px-6 py-3 rounded-full text-xs uppercase font-semibold tracking-widest text-[#102D52] border border-[#C5A15B] hover:bg-[#C5A15B]/10 transition-colors"
              >
                View Clinic Brochure
              </button>
            </div>
          </div>

        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-[#F8F6F0]/70 border border-[#C5A15B]/20 hover:border-[#C5A15B]/50 transition-all duration-300 hover:shadow-md group"
              >
                <div className="w-12 h-12 rounded-xl bg-white border border-[#C5A15B]/30 flex items-center justify-center text-[#C5A15B] mb-5 shadow-sm group-hover:bg-[#102D52] group-hover:text-white transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-lg font-semibold text-[#102D52] mb-2 leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-[#777777] leading-relaxed font-light">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
