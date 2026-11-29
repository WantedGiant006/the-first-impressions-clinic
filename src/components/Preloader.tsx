import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader = ({ onComplete }: PreloaderProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check if user already saw the intro in this session to keep UX brisk
    const hasSeenIntro = sessionStorage.getItem('first_impressions_intro_seen');
    if (hasSeenIntro) {
      setIsVisible(false);
      onComplete();
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem('first_impressions_intro_seen', 'true');
      setTimeout(onComplete, 600); // Allow fade out to finish
    }, 1800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#102D52] text-[#F8F6F0] px-4"
        >
          {/* Subtle Ambient Gold Glow in Center */}
          <div className="absolute w-72 h-72 rounded-full bg-[#C5A15B]/10 blur-3xl pointer-events-none" />

          {/* Golden Medallion Logo */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-6"
          >
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-full p-1 border border-[#C5A15B]/50 shadow-[0_0_30px_rgba(197,161,91,0.25)] flex items-center justify-center bg-[#082B60]">
              <img
                src="/assets/clinic-golden-logo.jpg"
                alt="The First Impressions Logo"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            {/* Spinning hairline outer gold ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-2 rounded-full border border-dashed border-[#C5A15B]/30 pointer-events-none"
            />
          </motion.div>

          {/* Typography */}
          <motion.div
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="text-center"
          >
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-[#C5A15B] font-medium block mb-1">
              Dental, Aesthetics &amp; Implant Centre
            </span>
            <h1 className="font-serif text-2xl md:text-3xl tracking-wider text-[#F8F6F0] font-light">
              THE FIRST IMPRESSIONS
            </h1>
          </motion.div>

          {/* Elegant Expanding Gold Line */}
          <div className="w-48 h-[1px] bg-gradient-to-r from-transparent via-[#C5A15B] to-transparent my-4 overflow-hidden relative">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full bg-[#E6CB94]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-xs text-[#F8F6F0]/70 tracking-widest uppercase font-light"
          >
            Your Smile. Our Signature.
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
