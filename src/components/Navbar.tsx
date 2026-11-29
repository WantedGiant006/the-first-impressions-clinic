import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Calendar, ArrowRight } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenBrochure: () => void;
}

export const Navbar = ({ onOpenBooking, onOpenBrochure }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about-clinic' },
    { label: 'Doctor', href: '#doctor-profile' },
    { label: 'Treatments', href: '#treatments' },
    { label: 'Why Choose Us', href: '#why-choose-us' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F8F6F0]/95 backdrop-blur-md shadow-sm border-b border-[#C5A15B]/20 py-2.5'
            : 'bg-transparent py-4 xl:py-5'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 xl:gap-6">
          
          {/* Brand Logo & Name */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus:outline-none shrink-0"
            aria-label="The First Impressions Home"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 xl:w-12 xl:h-12 rounded-full overflow-hidden border border-[#C5A15B] shadow-sm transition-transform duration-300 group-hover:scale-105 bg-white shrink-0">
              <img
                src="/assets/clinic-golden-logo.jpg"
                alt="The First Impressions Gold Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base sm:text-lg xl:text-xl font-medium tracking-tight text-[#102D52] group-hover:text-[#082B60] transition-colors leading-snug whitespace-nowrap">
                THE FIRST IMPRESSIONS
              </span>
              <span className="text-[8.5px] sm:text-[9.5px] xl:text-[10px] tracking-[0.18em] uppercase text-[#C5A15B] font-semibold whitespace-nowrap">
                Dental &bull; Aesthetics &bull; Implants
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-7 shrink min-w-0">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[11px] xl:text-xs uppercase tracking-wider font-semibold text-[#102D52]/80 hover:text-[#C5A15B] transition-colors relative py-1 group whitespace-nowrap"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C5A15B] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0 ml-1 xl:ml-3">
            <button
              onClick={onOpenBrochure}
              className="text-[11px] xl:text-xs uppercase tracking-wider font-semibold text-[#102D52] hover:text-[#C5A15B] px-3 py-2 border border-[#C5A15B]/30 hover:border-[#C5A15B] rounded-full transition-all duration-300 whitespace-nowrap hover:bg-white/60"
            >
              Brochure
            </button>

            <button
              onClick={onOpenBooking}
              className="relative inline-flex items-center gap-1.5 xl:gap-2 px-3.5 xl:px-5 py-2 xl:py-2.5 rounded-full text-[11px] xl:text-xs font-semibold tracking-wider uppercase text-white bg-gradient-to-r from-[#C5A15B] to-[#A6843A] hover:from-[#DFC285] hover:to-[#C5A15B] shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenBooking}
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#C5A15B] text-white hover:bg-[#A6843A] transition-colors"
            >
              Book
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#102D52] hover:text-[#C5A15B] transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[64px] z-30 bg-[#F8F6F0]/98 backdrop-blur-xl border-b border-[#C5A15B]/20 flex flex-col p-6 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-4 py-4 border-b border-[#C5A15B]/20">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-serif text-xl text-[#102D52] hover:text-[#C5A15B] transition-colors flex items-center justify-between py-1"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A15B]" />
                </a>
              ))}
            </div>

            <div className="pt-6 flex flex-col gap-3">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#C5A15B] to-[#A6843A] text-white text-xs font-semibold uppercase tracking-widest shadow-md flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
              </button>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBrochure();
                }}
                className="w-full py-3 rounded-full border border-[#C5A15B] text-[#102D52] text-xs font-semibold uppercase tracking-widest hover:bg-[#C5A15B]/10 transition-colors"
              >
                View Clinic Brochure &amp; Profile
              </button>

              <div className="mt-4 pt-4 border-t border-[#C5A15B]/15 text-center text-xs text-[#777777] flex flex-col gap-1.5">
                <p className="font-medium text-[#102D52]">Viman Nagar, Pune &bull; Open 10:30 AM – 8:30 PM</p>
                <div className="flex justify-center gap-4 text-[#082B60] font-semibold mt-1">
                  <a href={`tel:${CLINIC_INFO.phones[0].raw}`} className="flex items-center gap-1 hover:text-[#C5A15B]">
                    <Phone className="w-3.5 h-3.5 text-[#C5A15B]" />
                    <span>{CLINIC_INFO.phones[0].display}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
