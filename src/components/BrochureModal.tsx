import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, FileText, CheckCircle2, Award } from 'lucide-react';

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'brochure' | 'doctor'>('brochure');

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#102D52]/85 backdrop-blur-md"
        />

        {/* Modal Body */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-[#C5A15B]/40 overflow-hidden z-10 flex flex-col max-h-[92vh]"
        >
          {/* Header */}
          <div className="p-4 sm:p-6 bg-[#102D52] text-white flex items-center justify-between border-b border-[#C5A15B]/20">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#C5A15B] font-semibold block">
                OFFICIAL CLINIC DOCUMENTATION
              </span>
              <h3 className="font-serif text-lg sm:text-2xl text-white font-medium">
                The First Impressions &bull; Brochure &amp; Doctor Profile
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Selector */}
          <div className="flex border-b border-gray-200 bg-[#F8F6F0] p-2 gap-2">
            <button
              onClick={() => setActiveTab('brochure')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                activeTab === 'brochure'
                  ? 'bg-[#102D52] text-white shadow-sm'
                  : 'bg-white text-[#102D52] hover:bg-gray-100'
              }`}
            >
              <FileText className="w-4 h-4 text-[#C5A15B]" />
              <span>Original Clinic Brochure</span>
            </button>

            <button
              onClick={() => setActiveTab('doctor')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                activeTab === 'doctor'
                  ? 'bg-[#102D52] text-white shadow-sm'
                  : 'bg-white text-[#102D52] hover:bg-gray-100'
              }`}
            >
              <Award className="w-4 h-4 text-[#C5A15B]" />
              <span>Doctor Profile &amp; Credentials</span>
            </button>
          </div>

          {/* Document Display Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50 flex flex-col items-center justify-center">
            {activeTab === 'brochure' ? (
              <div className="max-w-2xl w-full rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white">
                <img
                  src="/assets/clinic-brochure.jpg"
                  alt="The First Impressions Original Promotional Brochure"
                  className="w-full h-auto object-contain"
                />
              </div>
            ) : (
              <div className="max-w-2xl w-full rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white">
                <img
                  src="/assets/doctor-profile-sheet.jpg"
                  alt="Dr. Anjali Raheja Professional Credentials and Services Sheet"
                  className="w-full h-auto object-contain"
                />
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="p-4 bg-white border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#777777]">
            <span className="flex items-center gap-1.5 text-[#102D52] font-medium">
              <CheckCircle2 className="w-4 h-4 text-[#C5A15B]" />
              Official verified promotional material &bull; The First Impressions Pune
            </span>

            <div className="flex items-center gap-2">
              <a
                href={activeTab === 'brochure' ? '/assets/The_First_Impressions_Brochure_A4.pdf' : '/assets/doctor-profile-sheet.jpg'}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full border border-[#C5A15B] text-[#102D52] font-semibold text-xs uppercase tracking-wider hover:bg-[#F8F6F0] flex items-center gap-1.5 transition-colors"
              >
                <span>Open Full Size</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-full bg-[#102D52] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#082B60] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
