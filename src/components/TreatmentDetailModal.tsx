import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Calendar, ShieldCheck } from 'lucide-react';
import type { Treatment } from '../types';

interface TreatmentDetailModalProps {
  treatment: Treatment | null;
  onClose: () => void;
  onSelectForBooking: (treatmentName: string) => void;
}

export const TreatmentDetailModal = ({
  treatment,
  onClose,
  onSelectForBooking,
}: TreatmentDetailModalProps) => {
  if (!treatment) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#102D52]/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#C5A15B]/30 overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Header Bar */}
          <div className="p-6 sm:p-8 bg-gradient-to-r from-[#102D52] to-[#082B60] text-white relative">
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close treatment details"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A15B] font-semibold block mb-2">
              {treatment.categoryLabel}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-medium pr-8 leading-snug">
              {treatment.name}
            </h3>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-[#102D52]">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-[#777777] font-semibold mb-2">
                Procedure Overview
              </h4>
              <p className="text-sm sm:text-base leading-relaxed text-[#102D52]/90 font-light">
                {treatment.fullDescription}
              </p>
            </div>

            {/* Key Clinical Benefits */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#F8F6F0] border border-[#C5A15B]/20">
              <h4 className="text-xs uppercase tracking-widest text-[#C5A15B] font-semibold mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Key Clinical Benefits</span>
              </h4>
              <ul className="space-y-2">
                {treatment.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#102D52]/80">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A15B] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Common Clinical Indications */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-[#777777] font-semibold mb-2">
                Common Signs &amp; Indications
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {treatment.indications.map((ind, i) => (
                  <li key={i} className="text-xs text-[#777777] bg-gray-50 p-2.5 rounded-xl border border-gray-100 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A15B] shrink-0" />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
            </div>

            {treatment.recoveryNote && (
              <div className="text-xs text-[#777777] bg-amber-50/60 p-3 rounded-xl border border-amber-200/50">
                <strong className="text-[#A6843A] font-semibold">Recovery &amp; Follow-up: </strong>
                {treatment.recoveryNote}
              </div>
            )}
          </div>

          {/* Footer CTA */}
          <div className="p-4 sm:p-6 bg-[#F8F6F0] border-t border-[#C5A15B]/20 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-xs text-[#777777] text-center sm:text-left">
              Performed by Specialist Dr. Anjali Raheja
            </span>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={onClose}
                className="w-1/2 sm:w-auto px-5 py-2.5 rounded-full text-xs font-semibold text-[#102D52] border border-[#102D52]/20 hover:bg-white transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onSelectForBooking(treatment.name);
                  onClose();
                }}
                className="w-1/2 sm:w-auto px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#C5A15B] to-[#A6843A] hover:from-[#DFC285] hover:to-[#C5A15B] shadow-md flex items-center justify-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Enquire Now</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
