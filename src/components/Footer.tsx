import React from 'react';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';
import { Language, RouteView } from '../types';
import { UI_COPY } from '../data/translations';

interface FooterProps {
  lang: Language;
  onNavigate: (route: RouteView) => void;
  onOpenLanguageModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onNavigate,
  onOpenLanguageModal,
}) => {
  const t = UI_COPY[lang];

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-5 w-1 rounded-full bg-[#C89B3C]" aria-hidden="true" />
              <span className="text-lg font-extrabold tracking-tight text-[#0B2358]">
                {t.brand}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              {t.footer.tagline}
            </p>
            <button
              type="button"
              onClick={onOpenLanguageModal}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2358] hover:underline"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Language: English (Switch)' : 'ভাষা: বাংলা (পরিবর্তন করুন)'}</span>
            </button>
          </div>

          {/* Address & Contact */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {t.footer.addressTitle}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B3C]" />
                <span>{t.footer.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C89B3C]" />
                <a href="tel:+8801700000000" className="hover:text-[#0B2358] tabular-nums">
                  +880 1700-000000
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C89B3C]" />
                <a href="mailto:info@edunexa.com.bd" className="hover:text-[#0B2358]">
                  info@edunexa.com.bd
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {t.footer.portalsTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('international')}
                  className="hover:text-[#0B2358] transition-colors"
                >
                  {t.gateway.international.title}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('store')}
                  className="hover:text-[#0B2358] transition-colors"
                >
                  {t.gateway.store.title}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('jobs')}
                  className="hover:text-[#0B2358] transition-colors"
                >
                  {t.gateway.jobs.title}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="hover:text-[#0B2358] transition-colors"
                >
                  {t.nav.admin}
                </button>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {t.footer.socialTitle}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#0B2358] transition-colors"
                >
                  Facebook · @edunexabd
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#0B2358] transition-colors"
                >
                  Instagram · @edunexa.official
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#0B2358] transition-colors"
                >
                  LinkedIn · Edunexa Global
                </a>
              </li>
              <li>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#0B2358] transition-colors"
                >
                  YouTube · Edunexa Live
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>{t.footer.copyright}</p>
          <p className="font-mono-num">edunexa.com.bd</p>
        </div>
      </div>
    </footer>
  );
};
