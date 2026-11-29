import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronUp 
} from 'lucide-react';
import { CLINIC_INFO, DOCTOR_INFO } from '../data/clinicData';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenBrochure: () => void;
}

export const Footer = ({ onOpenBooking, onOpenBrochure }: FooterProps) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#102D52] text-[#F8F6F0] relative overflow-hidden border-t border-[#C5A15B]/30 pt-20 pb-12">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#C5A15B]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Tier: Logo, Brand Statement & Quick Book Action */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between pb-16 border-b border-white/10 gap-8">
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#C5A15B] shadow-lg bg-white shrink-0">
              <img
                src="/assets/clinic-golden-logo.jpg"
                alt="The First Impressions Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-white leading-tight">
                THE FIRST IMPRESSIONS
              </h2>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C5A15B] font-semibold">
                Dental, Aesthetics &amp; Implant Centre
              </p>
              <p className="text-xs text-[#F8F6F0]/70 font-serif italic mt-0.5">
                Your Smile. Our Signature.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenBooking}
              className="px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest text-[#102D52] bg-gradient-to-r from-[#C5A15B] to-[#E6CB94] hover:from-[#DFC285] hover:to-[#C5A15B] shadow-md transition-all hover:scale-105 active:scale-95"
            >
              Book Consultation
            </button>
            <button
              onClick={onOpenBrochure}
              className="px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-widest text-white border border-[#C5A15B]/50 hover:border-[#C5A15B] hover:bg-white/5 transition-all"
            >
              Clinic Brochure
            </button>
          </div>

        </div>

        {/* Middle Tier: 4 Comprehensive Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-16 border-b border-white/10 text-xs">
          
          {/* Col 1: Lead Doctor Profile & Credentials */}
          <div>
            <h3 className="font-serif text-lg text-white font-medium mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C5A15B]" />
              <span>Specialist Surgeon</span>
            </h3>
            <p className="font-serif text-base text-[#DFC285] font-semibold mb-1">
              {DOCTOR_INFO.name}
            </p>
            <p className="text-[#F8F6F0]/80 font-medium mb-3">
              {DOCTOR_INFO.degrees}
            </p>
            <div className="space-y-1.5 text-[#F8F6F0]/70 leading-relaxed font-light">
              <p>&bull; {DOCTOR_INFO.experienceBadge}</p>
              <p>&bull; MSDC Reg. No. {DOCTOR_INFO.registration.regNumber}</p>
              <p>&bull; Member: IDA &amp; AOMSI</p>
              <p>&bull; Certified in Oral Implantology &amp; Oral Cancer Screening</p>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h3 className="font-serif text-lg text-white font-medium mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C5A15B]" />
              <span>Quick Navigation</span>
            </h3>
            <ul className="space-y-2 text-[#F8F6F0]/80">
              <li>
                <a href="#home" className="hover:text-[#C5A15B] transition-colors">Home</a>
              </li>
              <li>
                <a href="#about-clinic" className="hover:text-[#C5A15B] transition-colors">About Clinic</a>
              </li>
              <li>
                <a href="#doctor-profile" className="hover:text-[#C5A15B] transition-colors">Dr. Anjali Raheja</a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#C5A15B] transition-colors">Treatments &amp; Services</a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-[#C5A15B] transition-colors">Why Choose Us</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C5A15B] transition-colors">Clinic Gallery</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#C5A15B] transition-colors">Contact &amp; Location</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Treatment Categories */}
          <div>
            <h3 className="font-serif text-lg text-white font-medium mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C5A15B]" />
              <span>Key Clinical Services</span>
            </h3>
            <ul className="space-y-2 text-[#F8F6F0]/80">
              <li>
                <a href="#treatments" className="hover:text-[#C5A15B] transition-colors">Wisdom Tooth Removal</a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#C5A15B] transition-colors">Dental Implants &amp; Bone Grafts</a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#C5A15B] transition-colors">Facial Trauma &amp; Jaw Management</a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#C5A15B] transition-colors">Root Canal Therapy</a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#C5A15B] transition-colors">Crowns, Bridges &amp; Dentures</a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#C5A15B] transition-colors">Blepharoplasty &amp; Otoplasty</a>
              </li>
              <li>
                <a href="#treatments" className="hover:text-[#C5A15B] transition-colors">Smile Enhancement &amp; Aligners</a>
              </li>
            </ul>
          </div>

          {/* Col 4: Clinic Info, Timings & Socials */}
          <div>
            <h3 className="font-serif text-lg text-white font-medium mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#C5A15B]" />
              <span>Contact &amp; Hours</span>
            </h3>
            <div className="space-y-3 text-[#F8F6F0]/80">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                <span>Shop 7, Nyati Empress, Opp. Phoenix Mall, Viman Nagar, Pune – 411014</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C5A15B] shrink-0" />
                <span>{CLINIC_INFO.timings} (Daily)</span>
              </div>
              <div className="flex flex-col gap-1">
                {CLINIC_INFO.phones.map((phone) => (
                  <a
                    key={phone.raw}
                    href={`tel:${phone.raw}`}
                    className="flex items-center gap-2 hover:text-[#C5A15B] transition-colors font-mono"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C5A15B]" />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>
              <div>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="flex items-center gap-2 hover:text-[#C5A15B] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C5A15B] shrink-0" />
                  <span className="truncate">{CLINIC_INFO.email}</span>
                </a>
              </div>
            </div>

            {/* Social Links with SVG icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/thefirstimpressions.dental/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C5A15B] hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-105"
                aria-label="Instagram (@thefirstimpressions.dental)"
                title="Follow us on Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href={`https://wa.me/${CLINIC_INFO.phones[0].whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#25D366] flex items-center justify-center transition-all duration-300 hover:scale-105"
                aria-label="WhatsApp Direct"
                title="Chat on WhatsApp"
              >
                <img 
                  src="/assets/whatsapp-white.png" 
                  alt="WhatsApp" 
                  className="w-4 h-4 object-contain" 
                />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Tier: Copyright, Legal & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#F8F6F0]/60">
          <p>
            &copy; {new Date().getFullYear()} The First Impressions – Dental, Aesthetics &amp; Implant Centre. All rights reserved. Viman Nagar, Pune.
          </p>

          <div className="flex items-center gap-4">
            <span className="hover:text-white cursor-pointer">Privacy &amp; Patient Rights</span>
            <span>&bull;</span>
            <span className="hover:text-white cursor-pointer">Ethical Medical Standards</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-white/10 hover:bg-[#C5A15B] hover:text-white transition-colors ml-2"
              aria-label="Scroll to top"
            >
              <ChevronUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
