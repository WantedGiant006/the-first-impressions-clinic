import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  CalendarCheck, 
  Sparkles, 
  Layers, 
  Armchair, 
  HeartHandshake, 
  ScanFace 
} from 'lucide-react';
import { WHY_CHOOSE_US_ITEMS } from '../data/clinicData';

interface WhyChooseUsProps {
  onOpenBooking: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenBooking }) => {
  const iconMap = [
    ShieldCheck,
    CalendarCheck,
    Layers,
    Sparkles,
    Armchair,
    HeartHandshake,
    ScanFace,
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-white relative overflow-hidden">
      
      {/* Decorative hairline line */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C5A15B]/40 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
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
              THE SIGNATURE DIFFERENCE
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
            Why Choose<br />
            <span className="italic font-light text-[#082B60]">The First Impressions?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base text-[#777777] font-light leading-relaxed max-w-2xl mx-auto"
          >
            A patient-focused clinic combining surgical mastery, unhurried consultations, and comfortable treatment suites in Viman Nagar, Pune.
          </motion.p>
        </div>

        {/* 7 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US_ITEMS.map((item, index) => {
            const Icon = iconMap[index % iconMap.length];
            const isFeatured = index === 0; // Highlight the first specialist card slightly

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className={`p-8 rounded-3xl transition-all duration-300 relative overflow-hidden group ${
                  isFeatured
                    ? 'bg-[#102D52] text-white shadow-xl md:col-span-2 lg:col-span-1'
                    : 'bg-[#F8F6F0]/80 hover:bg-[#F8F6F0] text-[#102D52] border border-[#C5A15B]/25 hover:border-[#C5A15B]/60 hover:shadow-lg'
                }`}
              >
                {/* Number Watermark */}
                <span
                  className={`absolute top-4 right-6 font-serif text-4xl font-light pointer-events-none select-none ${
                    isFeatured ? 'text-white/10' : 'text-[#C5A15B]/20'
                  }`}
                >
                  {item.number}
                </span>

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-sm transition-transform duration-300 group-hover:scale-105 ${
                    isFeatured
                      ? 'bg-[#082B60] text-[#C5A15B] border border-[#C5A15B]/30'
                      : 'bg-white text-[#C5A15B] border border-[#C5A15B]/30'
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>

                {/* Title */}
                <h3
                  className={`font-serif text-xl font-semibold mb-3 leading-snug ${
                    isFeatured ? 'text-white' : 'text-[#102D52]'
                  }`}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  className={`text-xs sm:text-sm leading-relaxed font-light ${
                    isFeatured ? 'text-[#F8F6F0]/80' : 'text-[#777777]'
                  }`}
                >
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#102D52] to-[#082B60] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-[#C5A15B]/30"
        >
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#C5A15B] font-semibold block mb-1">
              PATIENT COMFORT &bull; SPECIALIST INTEGRITY
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium">
              Ready to experience modern dental care?
            </h3>
            <p className="text-xs sm:text-sm text-[#F8F6F0]/75 font-light mt-1">
              Visit us opposite Phoenix Mall, Viman Nagar, Pune. Open 10:30 AM to 8:30 PM.
            </p>
          </div>

          <button
            onClick={onOpenBooking}
            className="shrink-0 px-8 py-3.5 rounded-full text-xs font-semibold uppercase tracking-widest text-[#102D52] bg-gradient-to-r from-[#C5A15B] to-[#E6CB94] hover:from-[#DFC285] hover:to-[#C5A15B] shadow-lg transition-all hover:scale-105 active:scale-95"
          >
            Enquire for Appointment
          </button>
        </motion.div>

      </div>
    </section>
  );
};
