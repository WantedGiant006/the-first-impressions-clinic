import React from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Navigation, 
  ExternalLink,
  Building
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      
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
              VISIT OUR CLINIC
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
            Contact &amp; Location
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base text-[#777777] font-light leading-relaxed max-w-2xl mx-auto"
          >
            Conveniently situated in Nyati Empress, directly opposite Phoenix Mall, Viman Nagar, Pune. Easy ground-floor accessibility for all patients.
          </motion.p>
        </div>

        {/* Content Grid: Contact Details Cards (Left) & Map Embed (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Detailed Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Address Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-6 sm:p-7 rounded-3xl bg-[#F8F6F0] border border-[#C5A15B]/30 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#102D52] text-[#C5A15B] flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A15B] font-semibold block mb-1">
                    CLINICAL ADDRESS
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-[#102D52] mb-1">
                    The First Impressions
                  </h3>
                  <p className="text-xs text-[#102D52]/80 leading-relaxed font-light mb-3">
                    {CLINIC_INFO.address.line1},<br />
                    {CLINIC_INFO.address.line2},<br />
                    {CLINIC_INFO.address.area}, {CLINIC_INFO.address.city} – {CLINIC_INFO.address.pincode},<br />
                    {CLINIC_INFO.address.state}, {CLINIC_INFO.address.country}
                  </p>
                  
                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#C5A15B] hover:text-[#A6843A] uppercase tracking-wider transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Get Directions on Google Maps</span>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Direct Calling & WhatsApp */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-6 sm:p-7 rounded-3xl bg-[#F8F6F0] border border-[#C5A15B]/30 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#102D52] text-[#C5A15B] flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="w-full">
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A15B] font-semibold block mb-1">
                    TELEPHONE &amp; WHATSAPP
                  </span>
                  <p className="text-xs text-[#777777] mb-3">
                    Click to call or chat directly with our front desk:
                  </p>

                  <div className="space-y-2">
                    {CLINIC_INFO.phones.map((phone) => (
                      <div key={phone.raw} className="flex items-center justify-between p-2 rounded-xl bg-white border border-gray-100">
                        <a
                          href={`tel:${phone.raw}`}
                          className="font-mono text-sm font-semibold text-[#102D52] hover:text-[#C5A15B] transition-colors flex items-center gap-2"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#C5A15B]" />
                          <span>{phone.display}</span>
                        </a>
                        <a
                          href={`https://wa.me/${phone.whatsapp}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-emerald-50 hover:bg-[#25D366] transition-all flex items-center justify-center group/wa"
                          title="Chat on WhatsApp"
                        >
                          <img 
                            src="/assets/whatsapp-green.png" 
                            alt="WhatsApp" 
                            className="w-4 h-4 object-contain group-hover/wa:hidden" 
                          />
                          <img 
                            src="/assets/whatsapp-white.png" 
                            alt="WhatsApp" 
                            className="w-4 h-4 object-contain hidden group-hover/wa:block" 
                          />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Email & Timings */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-6 sm:p-7 rounded-3xl bg-[#F8F6F0] border border-[#C5A15B]/30 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-2xl bg-[#102D52] text-[#C5A15B] flex items-center justify-center shrink-0 shadow-sm">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A15B] font-semibold block mb-1">
                    CLINIC TIMINGS &amp; EMAIL
                  </span>
                  <p className="text-sm font-semibold text-[#102D52] mb-1">
                    {CLINIC_INFO.timings}
                  </p>
                  <p className="text-xs text-[#777777] mb-3">
                    Open all 7 days for consultations and procedures.
                  </p>

                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#102D52] hover:text-[#C5A15B] transition-colors break-all"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#C5A15B] shrink-0" />
                    <span>{CLINIC_INFO.email}</span>
                  </a>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Google Maps Embed & Interactive Box */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#C5A15B]/30 shadow-xl bg-[#102D52] relative flex flex-col min-h-[420px]"
          >
            {/* Top Bar on Map */}
            <div className="p-4 bg-[#102D52] text-white flex items-center justify-between z-10 border-b border-[#C5A15B]/20">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-[#C5A15B]" />
                <span className="text-xs font-medium">Nyati Empress, Viman Nagar, Pune</span>
              </div>
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#DFC285] hover:text-white uppercase tracking-wider transition-colors"
              >
                <span>Open App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Google Maps iFrame */}
            <div className="relative w-full flex-1 min-h-[360px] bg-gray-100">
              <iframe
                title="The First Impressions Location Map"
                src={CLINIC_INFO.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '380px' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>

            {/* Bottom Info Ribbon */}
            <div className="p-4 bg-white border-t border-[#C5A15B]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#777777]">
              <span>Next to Giga Space IT Park &bull; Directly Opposite Phoenix Mall</span>
              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-[#102D52] text-white font-semibold uppercase tracking-wider text-[11px] hover:bg-[#082B60] transition-colors shrink-0"
              >
                Get Directions
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
