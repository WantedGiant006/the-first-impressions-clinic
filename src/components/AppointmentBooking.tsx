import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { TREATMENTS, CLINIC_INFO } from '../data/clinicData';
import type { AppointmentEnquiry } from '../types';

interface AppointmentBookingProps {
  initialTreatment?: string;
}

export const AppointmentBooking: React.FC<AppointmentBookingProps> = ({ initialTreatment = '' }) => {
  const [formData, setFormData] = useState<AppointmentEnquiry>({
    name: '',
    phone: '',
    email: '',
    preferredDate: '',
    preferredTime: 'Morning (10:30 AM – 1:00 PM)',
    treatment: initialTreatment || TREATMENTS[0].name,
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<AppointmentEnquiry | null>(null);

  // Time slot options matching clinic timings 10:30 AM - 8:30 PM
  const timeSlots = [
    'Morning (10:30 AM – 1:00 PM)',
    'Afternoon (1:00 PM – 5:00 PM)',
    'Evening (5:00 PM – 8:30 PM)',
  ];

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your full name.';
    }

    const cleanPhone = formData.phone.replace(/[^0-9]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      newErrors.phone = 'Please provide a valid 10-digit phone number.';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = 'Please select a preferred date.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const targetUrl = generateWhatsAppUrl(CLINIC_INFO.phones[0].whatsapp, formData);

    // Trigger celebratory gold/green confetti
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#25D366', '#C5A15B', '#102D52'],
      });
    } catch {
      // Fallback gracefully
    }

    // Attempt to open WhatsApp in a new tab immediately with all pre-filled details
    try {
      window.open(targetUrl, '_blank');
    } catch {
      // Popup might be blocked, modal below provides instant click
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData({ ...formData });
    }, 400);
  };

  const generateWhatsAppUrl = (phoneRaw: string, enquiry: AppointmentEnquiry) => {
    const text = encodeURIComponent(
      `Hello The First Impressions Clinic,\n\nI would like to enquire about an appointment:\n\n*Name:* ${enquiry.name}\n*Phone:* ${enquiry.phone}\n*Treatment:* ${enquiry.treatment}\n*Preferred Date:* ${enquiry.preferredDate}\n*Preferred Time:* ${enquiry.preferredTime}\n${enquiry.message ? `*Notes:* ${enquiry.message}\n` : ''}\nPlease let me know availability. Thank you.`
    );
    return `https://wa.me/${phoneRaw}?text=${text}`;
  };

  // Minimum date for booking is today
  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="booking-section" className="py-24 bg-gradient-to-b from-[#F8F6F0] via-white to-[#F8F6F0] relative overflow-hidden">
      
      {/* Ambient Gold Glow */}
      <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-[#C5A15B]/10 blur-3xl pointer-events-none" />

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
              APPOINTMENT ENQUIRY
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
            LET&rsquo;S BEGIN YOUR<br />
            <span className="italic font-light text-[#082B60]">SMILE JOURNEY.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base text-[#777777] font-light leading-relaxed max-w-2xl mx-auto"
          >
            Enter your details below to generate a pre-filled WhatsApp booking request directly to Dr. Anjali Raheja&rsquo;s clinic desk.
          </motion.p>
        </div>

        {/* Main Grid: Form (Left) & WhatsApp Instant Options (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-[#C5A15B]/30 relative">
            
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#102D52] mb-1.5">
                  Patient Full Name <span className="text-[#C5A15B]">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priya Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-[#102D52] placeholder-[#777777]/60 focus:outline-none focus:ring-2 transition-all ${
                      errors.name ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:ring-[#C5A15B]/30 focus:border-[#C5A15B]'
                    }`}
                  />
                </div>
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>

              {/* Phone & Email Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#102D52] mb-1.5">
                    Phone Number <span className="text-[#C5A15B]">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-[#102D52] placeholder-[#777777]/60 focus:outline-none focus:ring-2 transition-all ${
                        errors.phone ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:ring-[#C5A15B]/30 focus:border-[#C5A15B]'
                      }`}
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#102D52] mb-1.5">
                    Email Address <span className="text-gray-400 font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="priya@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-[#102D52] placeholder-[#777777]/60 focus:outline-none focus:ring-2 focus:ring-[#C5A15B]/30 focus:border-[#C5A15B] transition-all"
                    />
                  </div>
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* Preferred Date & Time Slot Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#102D52] mb-1.5">
                    Preferred Date <span className="text-[#C5A15B]">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      required
                      min={today}
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-[#102D52] focus:outline-none focus:ring-2 transition-all ${
                        errors.preferredDate ? 'border-red-400 focus:ring-red-200' : 'border-gray-200 focus:ring-[#C5A15B]/30 focus:border-[#C5A15B]'
                      }`}
                    />
                  </div>
                  {errors.preferredDate && <p className="text-xs text-red-500 mt-1">{errors.preferredDate}</p>}
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#102D52] mb-1.5">
                    Preferred Time Slot
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-[#102D52] focus:outline-none focus:ring-2 focus:ring-[#C5A15B]/30 focus:border-[#C5A15B] bg-white transition-all"
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Treatment Required (Dropdown with all 24 services) */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#102D52] mb-1.5">
                  Treatment / Service Required <span className="text-[#C5A15B]">*</span>
                </label>
                <select
                  value={formData.treatment}
                  onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-[#102D52] focus:outline-none focus:ring-2 focus:ring-[#C5A15B]/30 focus:border-[#C5A15B] bg-white transition-all"
                >
                  <optgroup label="Oral & Maxillofacial Surgery">
                    {TREATMENTS.filter((t) => t.category === 'oral-surgery').map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="General Dentistry">
                    {TREATMENTS.filter((t) => t.category === 'general').map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Orthodontic Solutions">
                    {TREATMENTS.filter((t) => t.category === 'orthodontics').map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Aesthetic Procedures">
                    {TREATMENTS.filter((t) => t.category === 'aesthetics').map((t) => (
                      <option key={t.id} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              {/* Additional Message */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#102D52] mb-1.5">
                  Additional Notes or Symptoms <span className="text-gray-400 font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-[#777777] absolute left-3.5 top-3.5" />
                  <textarea
                    rows={3}
                    placeholder="Briefly describe your symptoms or specific questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-[#102D52] placeholder-[#777777]/60 focus:outline-none focus:ring-2 focus:ring-[#C5A15B]/30 focus:border-[#C5A15B] transition-all"
                  />
                </div>
              </div>

              {/* Transparency Notice */}
              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-[11px] text-emerald-950 leading-relaxed flex items-start gap-2.5">
                <img 
                  src="/assets/whatsapp-green.png" 
                  alt="WhatsApp" 
                  className="w-4 h-4 shrink-0 mt-0.5 object-contain" 
                />
                <span>
                  <strong>Instant WhatsApp Booking:</strong> Submitting will open WhatsApp with your appointment request pre-filled to our clinic desk (<strong>+91 9765469988</strong>). All you need to do is hit <em>Send</em>!
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-full text-xs sm:text-sm font-semibold tracking-widest uppercase text-white bg-gradient-to-r from-[#25D366] via-[#20ba59] to-[#128C7E] hover:from-[#2bd86b] hover:to-[#25D366] shadow-[0_10px_25px_rgba(37,211,102,0.3)] hover:shadow-[0_14px_30px_rgba(37,211,102,0.45)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2.5 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Preparing WhatsApp Message...</span>
                  </>
                ) : (
                  <>
                    <img 
                      src="/assets/whatsapp-white.png" 
                      alt="WhatsApp" 
                      className="w-5 h-5 object-contain" 
                    />
                    <span>Continue to WhatsApp Booking</span>
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Right Column: Direct WhatsApp Booking & Clinic Timings */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* WhatsApp Booking Card */}
            <div className="p-8 rounded-3xl bg-[#102D52] text-white border border-[#C5A15B]/40 shadow-xl relative overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-5 border border-white/10 p-2.5">
                <img 
                  src="/assets/whatsapp-green.png" 
                  alt="WhatsApp" 
                  className="w-full h-full object-contain" 
                />
              </div>

              <span className="text-[10px] uppercase tracking-widest text-[#C5A15B] font-semibold block mb-1">
                INSTANT MESSAGING
              </span>
              <h3 className="font-serif text-2xl text-white mb-2 leading-snug">
                Book Directly via WhatsApp
              </h3>
              <p className="text-xs text-[#F8F6F0]/80 font-light leading-relaxed mb-6">
                Prefer WhatsApp? Connect instantly with our clinic desk to ask questions, share x-rays, or check immediate same-day slot availability.
              </p>

              <div className="space-y-3">
                {CLINIC_INFO.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={generateWhatsAppUrl(phone.whatsapp, formData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full p-3.5 rounded-2xl bg-white/10 hover:bg-[#25D366] hover:text-white transition-all duration-300 flex items-center justify-between group border border-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center p-1.5 shrink-0">
                        <img 
                          src="/assets/whatsapp-white.png" 
                          alt="WhatsApp" 
                          className="w-full h-full object-contain" 
                        />
                      </div>
                      <div className="text-left">
                        <p className="text-[10px] text-[#DFC285] group-hover:text-white uppercase tracking-wider font-semibold">
                          Official Clinic Desk
                        </p>
                        <p className="font-mono text-xs font-semibold text-white">
                          {phone.display}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C5A15B] group-hover:text-white transition-transform group-hover:translate-x-1" />
                  </a>
                ))}
              </div>
            </div>

            {/* Clinic Operational Hours Card */}
            <div className="p-6 rounded-3xl bg-white border border-[#C5A15B]/30 shadow-md">
              <h4 className="font-serif text-lg font-semibold text-[#102D52] mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C5A15B]" />
                <span>Clinic Timings</span>
              </h4>
              <div className="space-y-2 text-xs text-[#777777]">
                <div className="flex justify-between py-1 border-b border-gray-100">
                  <span className="font-medium text-[#102D52]">Monday – Sunday (Daily):</span>
                  <span className="font-semibold text-[#102D52]">{CLINIC_INFO.timings}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Ground Floor Nyati Empress</span>
                  <span className="text-emerald-600 font-semibold">&bull; Accessible &amp; Open Daily</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Confirmation Modal when form is submitted */}
      <AnimatePresence>
        {submittedData && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSubmittedData(null)}
              className="fixed inset-0 bg-[#102D52]/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-8 shadow-2xl border border-[#C5A15B]/40 z-10 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-4 border border-emerald-200 shadow-sm p-3">
                <img 
                  src="/assets/whatsapp-green.png" 
                  alt="WhatsApp" 
                  className="w-10 h-10 object-contain" 
                />
              </div>

              <span className="text-[10px] uppercase tracking-widest text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full inline-block mb-3">
                FINAL STEP &bull; TAP TO SEND ON WHATSAPP
              </span>

              <h3 className="font-serif text-2xl sm:text-3xl text-[#102D52] font-semibold mb-2">
                Almost Done, {submittedData.name}!
              </h3>
              
              <p className="text-xs sm:text-sm text-[#777777] leading-relaxed mb-6 font-light">
                Your appointment request for <strong>{submittedData.treatment}</strong> on <strong>{submittedData.preferredDate}</strong> ({submittedData.preferredTime}) has been prepared with your details.
              </p>

              {/* Message Summary Card */}
              <div className="p-4 rounded-2xl bg-[#F8F6F0] border border-[#C5A15B]/25 text-left text-xs text-[#102D52] mb-6 space-y-2">
                <div className="flex items-center justify-between pb-1.5 border-b border-[#C5A15B]/15">
                  <span className="font-semibold text-[#102D52]">Pre-filled Message Ready</span>
                  <span className="text-[10px] text-emerald-700 font-mono font-semibold">1-Click Dispatch</span>
                </div>
                <div className="space-y-1 text-xs text-[#102D52]/90">
                  <p><strong>Patient:</strong> {submittedData.name}</p>
                  <p><strong>Contact:</strong> {submittedData.phone}</p>
                  <p><strong>Treatment:</strong> {submittedData.treatment}</p>
                  <p><strong>Preferred Slot:</strong> {submittedData.preferredDate} &bull; {submittedData.preferredTime}</p>
                  <p><strong>Clinic Line:</strong> {CLINIC_INFO.phones[0].display}</p>
                </div>
                <p className="text-[11px] text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-200 mt-2">
                  <strong>Please Note:</strong> Tap the green button below to open WhatsApp and press <strong>Send</strong> so our clinic team receives your booking request.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={generateWhatsAppUrl(CLINIC_INFO.phones[0].whatsapp, submittedData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#25D366] via-[#20ba59] to-[#128C7E] hover:from-[#2bd86b] hover:to-[#25D366] transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <img 
                    src="/assets/whatsapp-white.png" 
                    alt="WhatsApp" 
                    className="w-4 h-4 object-contain" 
                  />
                  <span>Open WhatsApp &amp; Send Message</span>
                </a>
                <button
                  onClick={() => setSubmittedData(null)}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full text-xs font-semibold text-[#102D52] border border-[#102D52]/20 hover:bg-gray-50 transition-colors whitespace-nowrap"
                >
                  Edit Details
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
