import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface QuickContactFloatingProps {
  onOpenBooking: () => void;
}

export const QuickContactFloating: React.FC<QuickContactFloatingProps> = ({ onOpenBooking }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5"
        >
          {/* Quick WhatsApp Button */}
          <a
            href={`https://wa.me/${CLINIC_INFO.phones[0].whatsapp}?text=${encodeURIComponent(
              'Hello The First Impressions Clinic, I would like to enquire about a dental consultation.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-[#25D366] text-white shadow-xl hover:shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 p-2.5"
            aria-label="Chat on WhatsApp"
            title="Chat on WhatsApp"
          >
            <img 
              src="/assets/whatsapp-white.png" 
              alt="WhatsApp" 
              className="w-full h-full object-contain" 
            />
          </a>

          {/* Quick Call Button */}
          <a
            href={`tel:${CLINIC_INFO.phones[0].raw}`}
            className="w-12 h-12 rounded-full bg-[#102D52] text-[#C5A15B] border border-[#C5A15B]/40 shadow-xl hover:shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300"
            aria-label="Call Clinic"
            title="Call Clinic"
          >
            <Phone className="w-5 h-5" />
          </a>

          {/* Quick Book Appointment Button */}
          <button
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#C5A15B] to-[#A6843A] text-white text-xs font-semibold uppercase tracking-wider shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Visit</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
