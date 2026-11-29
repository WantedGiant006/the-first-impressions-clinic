import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  FileCheck2, 
  Hospital, 
  BadgeCheck, 
  BookOpenCheck,
  FileText
} from 'lucide-react';
import { DOCTOR_INFO } from '../data/clinicData';

interface DoctorProfileProps {
  onOpenBooking: () => void;
  onOpenBrochure: () => void;
}

export const DoctorProfile = ({ onOpenBooking, onOpenBrochure }: DoctorProfileProps) => {
  return (
    <section id="doctor-profile" className="py-24 bg-[#102D52] text-[#F8F6F0] relative overflow-hidden">
      
      {/* Background Ambient Glow & Fine Grid */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#C5A15B]/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#082B60]/50 blur-3xl pointer-events-none" />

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
              SURGICAL LEADERSHIP &bull; PROFESSIONAL PROFILE
            </span>
            <span className="w-6 h-[1px] bg-[#C5A15B]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl tracking-tight text-white mb-4 uppercase"
          >
            {DOCTOR_INFO.name}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium"
          >
            <span className="text-[#C5A15B] uppercase tracking-wider font-semibold">
              {DOCTOR_INFO.degrees}
            </span>
            <span className="text-[#C5A15B]/50">&bull;</span>
            <span className="px-3 py-1 rounded-full bg-[#C5A15B]/20 text-[#DFC285] text-xs font-semibold tracking-wider uppercase border border-[#C5A15B]/40">
              {DOCTOR_INFO.experienceBadge}
            </span>
          </motion.div>
        </div>

        {/* Master Typographic Composition & Credentials Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">
          
          {/* Left Column: Prestigious Doctor Portrait & Surgical Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Framed Doctor Portrait */}
            <div className="relative rounded-3xl overflow-hidden border border-[#C5A15B]/40 shadow-2xl bg-[#082B60] aspect-[3/4] group">
              <img
                src="/assets/dr-anjali-raheja.jpg"
                alt="Dr. Anjali Raheja - Oral & Maxillofacial Surgeon"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Subtle luxury vignette overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#102D52] via-[#102D52]/25 to-transparent" />

              {/* Floating Registration Badge */}
              <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[#102D52]/90 backdrop-blur-md border border-[#C5A15B]/50 flex items-center gap-2 shadow-lg">
                <BadgeCheck className="w-4 h-4 text-[#C5A15B]" />
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#DFC285]">
                  MSDC Reg. A-30471
                </span>
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#102D52]/90 backdrop-blur-md border border-[#C5A15B]/30 shadow-xl">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A15B] font-semibold">
                    Lead Surgeon &amp; Founder
                  </span>
                  <span className="text-[10px] text-white/80 font-mono font-semibold">11+ Yrs Exp.</span>
                </div>
                <h3 className="font-serif text-xl font-medium text-white">
                  Dr. Anjali Raheja
                </h3>
                <p className="text-xs text-[#DFC285] font-light">
                  BDS, MDS – Oral &amp; Maxillofacial Surgery
                </p>
              </div>
            </div>

            {/* Surgical Philosophy & Credentials Verification Card */}
            <div className="p-6 rounded-2xl bg-[#082B60]/70 border border-[#C5A15B]/25 backdrop-blur-md">
              <blockquote className="border-l-2 border-[#C5A15B] pl-4 text-xs sm:text-sm text-[#F8F6F0]/85 font-light italic leading-relaxed mb-4">
                &ldquo;Every smile has a unique anatomy, personality, and signature. Our clinical duty as oral surgeons is to deliver precision, anatomical safety, and natural elegance without compromise.&rdquo;
              </blockquote>
              <div className="pt-3 border-t border-[#C5A15B]/15 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A15B] block font-semibold">
                    Specialist Focus
                  </span>
                  <span className="text-xs text-white/90">
                    Oral &amp; Maxillofacial Surgery
                  </span>
                </div>
                <button
                  onClick={onOpenBrochure}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFC285] hover:text-white uppercase tracking-wider transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-[#C5A15B]" />
                  <span>Verify Credentials</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Detailed 4-Pillar Credentials Showcase */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Pillar 1: Education */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-6 rounded-2xl bg-white/5 border border-[#C5A15B]/25 hover:border-[#C5A15B]/60 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-[#C5A15B]/15 text-[#C5A15B] flex items-center justify-center mb-4">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h4 className="text-xs uppercase tracking-widest text-[#C5A15B] font-semibold mb-3">
                Education
              </h4>
              <ul className="space-y-3">
                <li className="border-b border-white/5 pb-2">
                  <div className="flex items-baseline justify-between">
                    <span className="font-medium text-white text-sm">BDS</span>
                    <span className="text-xs text-[#C5A15B] font-mono">2012</span>
                  </div>
                </li>
                <li className="border-b border-white/5 pb-2">
                  <div className="flex items-baseline justify-between">
                    <span className="font-medium text-white text-sm">MDS – Oral &amp; Maxillofacial Surgery</span>
                    <span className="text-xs text-[#C5A15B] font-mono">2015</span>
                  </div>
                </li>
                <li>
                  <p className="text-xs text-[#F8F6F0]/70 font-light leading-relaxed">
                    Rama Dental College Hospital &amp; Research Centre, Kanpur
                  </p>
                </li>
              </ul>
            </motion.div>

            {/* Pillar 2: Registration & Legal Verification */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-6 rounded-2xl bg-white/5 border border-[#C5A15B]/25 hover:border-[#C5A15B]/60 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-[#C5A15B]/15 text-[#C5A15B] flex items-center justify-center mb-4">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <h4 className="text-xs uppercase tracking-widest text-[#C5A15B] font-semibold mb-3">
                Official Registration
              </h4>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-[#F8F6F0]/60 uppercase tracking-wider mb-1">
                    State Council
                  </p>
                  <p className="font-medium text-white text-sm">
                    Maharashtra State Dental Council
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#C5A15B]">Reg. Number</p>
                    <p className="font-mono text-sm font-semibold text-white">A-30471</p>
                  </div>
                  <BadgeCheck className="w-5 h-5 text-[#C5A15B]" />
                </div>
                <p className="text-[11px] text-[#F8F6F0]/60">
                  Registered in 2015 &bull; Active &amp; Verified Practitioner
                </p>
              </div>
            </motion.div>

            {/* Pillar 3: Affiliations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-6 rounded-2xl bg-white/5 border border-[#C5A15B]/25 hover:border-[#C5A15B]/60 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-[#C5A15B]/15 text-[#C5A15B] flex items-center justify-center mb-4">
                <Hospital className="w-5 h-5" />
              </div>
              <h4 className="text-xs uppercase tracking-widest text-[#C5A15B] font-semibold mb-3">
                Clinical Affiliations
              </h4>
              <ul className="space-y-2 text-xs text-[#F8F6F0]/80">
                {DOCTOR_INFO.affiliations.map((aff, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A15B] mt-1.5 shrink-0" />
                    <span>{aff}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Pillar 4: Memberships & Certified Courses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 rounded-2xl bg-white/5 border border-[#C5A15B]/25 hover:border-[#C5A15B]/60 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#C5A15B]/15 text-[#C5A15B] flex items-center justify-center mb-4">
                  <BookOpenCheck className="w-5 h-5" />
                </div>
                <h4 className="text-xs uppercase tracking-widest text-[#C5A15B] font-semibold mb-3">
                  Memberships &amp; Certifications
                </h4>
                
                <div className="mb-3">
                  <p className="text-[11px] text-[#C5A15B] uppercase tracking-wider font-semibold mb-1">
                    Professional Bodies:
                  </p>
                  <ul className="space-y-1 text-xs text-[#F8F6F0]/85">
                    <li>&bull; Indian Dental Association (IDA), Pune East Branch</li>
                    <li>&bull; Association of Oral &amp; Maxillofacial Surgeons of India (AOMSI)</li>
                  </ul>
                </div>

                <div>
                  <p className="text-[11px] text-[#C5A15B] uppercase tracking-wider font-semibold mb-1">
                    Certified Specialist Courses:
                  </p>
                  <ul className="space-y-1 text-xs text-[#F8F6F0]/85">
                    <li>&bull; Certificate of Oral Implantology</li>
                    <li>&bull; Certificate Course of Screening of Oral Cancer</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10">
                <button
                  onClick={onOpenBooking}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#C5A15B] to-[#A6843A] text-white text-xs font-semibold uppercase tracking-wider hover:from-[#DFC285] hover:to-[#C5A15B] transition-all shadow-md"
                >
                  Book with Dr. Anjali Raheja
                </button>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};
