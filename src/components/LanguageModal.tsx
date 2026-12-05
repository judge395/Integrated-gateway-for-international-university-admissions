import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Check } from 'lucide-react';
import { Language } from '../types';
import { UI_COPY } from '../data/translations';

interface LanguageModalProps {
  isOpen: boolean;
  currentLang: Language;
  onSelectLanguage: (lang: Language) => void;
}

export const LanguageModal: React.FC<LanguageModalProps> = ({
  isOpen,
  currentLang,
  onSelectLanguage,
}) => {
  const t = UI_COPY[currentLang].langModal;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061332]/75 px-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lang-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B2358] text-[#E5C16C]">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-xs font-semibold tracking-wider text-[#0B2358] uppercase">
                  EDUNEXA
                </span>
                <span className="block text-xs text-slate-500">
                  English &amp; বাংলা
                </span>
              </div>
            </div>

            <h2
              id="lang-modal-title"
              className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900"
            >
              {t.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {t.subtitle}
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => onSelectLanguage('en')}
                className="group relative flex flex-col items-start justify-between rounded-xl border-2 border-slate-200 bg-slate-50/70 p-5 text-left transition-all duration-150 hover:border-[#0B2358] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2358]"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-lg font-bold text-slate-900 group-hover:text-[#0B2358]">
                    English
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-300 text-transparent group-hover:border-[#0B2358] group-hover:bg-[#0B2358] group-hover:text-white transition-colors">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                </div>
                <span className="mt-2 text-xs text-slate-500">
                  Continue the full platform in English
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectLanguage('bn')}
                className="group relative flex flex-col items-start justify-between rounded-xl border-2 border-slate-200 bg-slate-50/70 p-5 text-left transition-all duration-150 hover:border-[#0B2358] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2358]"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="text-lg font-bold text-slate-900 group-hover:text-[#0B2358]">
                    বাংলা
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-300 text-transparent group-hover:border-[#0B2358] group-hover:bg-[#0B2358] group-hover:text-white transition-colors">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                </div>
                <span className="mt-2 text-xs text-slate-500">
                  সম্পূর্ণ ওয়েবসাইট বাংলায় দেখুন
                </span>
              </button>
            </div>

            <p className="mt-5 text-xs text-slate-400 text-center">
              {t.hint}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
