import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Search,
  GraduationCap,
  CheckCircle2,
  MapPin,
  Clock,
  FileCheck,
} from 'lucide-react';
import { CountryPortal, InquirySubmission, Language } from '../types';
import { UI_COPY } from '../data/translations';
import { CountryEmblem } from './VisualArt';

interface InternationalPortalProps {
  lang: Language;
  countries: CountryPortal[];
  selectedCountryId: string | null;
  onSelectCountry: (id: string | null) => void;
  onBackHome: () => void;
  onSubmitInquiry: (submission: Omit<InquirySubmission, 'id' | 'createdAt' | 'status'>) => void;
}

export const InternationalPortal: React.FC<InternationalPortalProps> = ({
  lang,
  countries,
  selectedCountryId,
  onSelectCountry,
  onBackHome,
  onSubmitInquiry,
}) => {
  const t = UI_COPY[lang].international;
  const [searchQuery, setSearchQuery] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredUniversity, setPreferredUniversity] = useState('');
  const [academicBg, setAcademicBg] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLDivElement | null>(null);

  const activeCountry = countries.find((c) => c.id === selectedCountryId) || null;

  const handleSelectUniversityForForm = (uniName: string) => {
    setPreferredUniversity(uniName);
    setSubmitted(false);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCounselingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCountry || !fullName.trim() || !phone.trim()) return;

    onSubmitInquiry({
      type: 'counseling',
      targetId: activeCountry.id,
      targetTitle: activeCountry.name[lang],
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      detailPrimary: preferredUniversity.trim() || 'General Admission Counseling',
      detailSecondary: academicBg.trim() || 'Not specified',
      message: message.trim(),
    });

    setSubmitted(true);
    setFullName('');
    setPhone('');
    setEmail('');
    setPreferredUniversity('');
    setAcademicBg('');
    setMessage('');
  };

  if (!activeCountry) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B2358] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.backHome}</span>
        </button>

        <div className="mt-6 max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#C89B3C] uppercase">
            {t.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            {t.title}
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {countries.map((country, idx) => (
            <motion.button
              key={country.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.05 }}
              onClick={() => {
                setSearchQuery('');
                setSubmitted(false);
                onSelectCountry(country.id);
              }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#0B2358]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2358]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <CountryEmblem code={country.code} accentColor={country.accentColor} />
                  <span className="font-mono-num text-xs font-medium text-slate-500">
                    {country.universities.length} {t.universitiesCount}
                  </span>
                </div>

                <h2 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-[#0B2358] transition-colors">
                  {country.name[lang]}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {country.tagline[lang]}
                </p>

                <div className="mt-5 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <p>
                    <span className="font-semibold text-slate-700">{t.visaLabel}:</span>{' '}
                    {country.visaType[lang]}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700">{t.processingLabel}:</span>{' '}
                    {country.processingTime[lang]}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm font-semibold text-[#0B2358]">
                  {t.exploreCountry}
                </span>
                <ArrowRight className="h-4 w-4 text-[#C89B3C] transition-transform group-hover:translate-x-1" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>
    );
  }

  const filteredUniversities = activeCountry.universities.filter((uni) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      uni.name[lang].toLowerCase().includes(q) ||
      uni.city[lang].toLowerCase().includes(q) ||
      uni.programs[lang].toLowerCase().includes(q)
    );
  });

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => onSelectCountry(null)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B2358] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.backCountries}</span>
        </button>
        <span className="text-slate-300">/</span>
        <button
          type="button"
          onClick={onBackHome}
          className="text-sm font-medium text-slate-500 hover:text-[#0B2358] transition-colors"
        >
          {t.backHome}
        </button>
      </div>

      {/* Country Banner Card */}
      <div className="mt-6 rounded-2xl bg-[#0B2358] p-6 sm:p-10 text-white">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#E5C16C] uppercase">
              {t.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
              {activeCountry.name[lang]}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
              {activeCountry.overview[lang]}
            </p>
          </div>
          <CountryEmblem code={activeCountry.code} accentColor="#C89B3C" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3 text-sm">
          <div className="flex items-start gap-3">
            <FileCheck className="mt-0.5 h-4 w-4 text-[#E5C16C] shrink-0" />
            <div>
              <span className="block text-xs text-slate-300">{t.visaLabel}</span>
              <span className="font-semibold text-white">{activeCountry.visaType[lang]}</span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 text-[#E5C16C] shrink-0" />
            <div>
              <span className="block text-xs text-slate-300">{t.processingLabel}</span>
              <span className="font-semibold text-white">{activeCountry.processingTime[lang]}</span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <GraduationCap className="mt-0.5 h-4 w-4 text-[#E5C16C] shrink-0" />
            <div>
              <span className="block text-xs text-slate-300">{t.languageLabel}</span>
              <span className="font-semibold text-white">{activeCountry.languageRequirement[lang]}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Requirements Section */}
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">{t.requirementsHeading}</h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {activeCountry.requirements.map((req, i) => (
            <div key={i} className="flex items-start gap-3 text-sm text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B2358]" />
              <span>{req[lang]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Partnered Universities Section */}
      <div className="mt-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold text-slate-900">
            {t.universitiesHeading}
          </h2>
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B2358] focus:outline-none"
            />
          </div>
        </div>

        {filteredUniversities.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            {t.noUniversities}
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredUniversities.map((uni) => (
              <div
                key={uni.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-[#C89B3C]" />
                    <span>{uni.city[lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{uni.intake[lang]}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">
                    {uni.name[lang]}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {uni.programs[lang]}
                  </p>
                  <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                    {uni.highlights[lang]}
                  </p>

                  <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs">
                    <p className="text-slate-700">
                      <span className="font-semibold text-slate-900">{t.tuitionLabel}:</span>{' '}
                      <span className="tabular-nums">{uni.tuitionRange[lang]}</span>
                    </p>
                    <p className="text-slate-700">
                      <span className="font-semibold text-slate-900">{t.scholarshipLabel}:</span>{' '}
                      {uni.scholarship[lang]}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => handleSelectUniversityForForm(uni.name[lang])}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B2358] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#133378]"
                  >
                    <span>{t.selectForCounseling}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Counseling Inquiry Form */}
      <div
        ref={formRef}
        className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold text-slate-900">{t.formTitle}</h2>
          <p className="mt-1 text-sm text-slate-600">{t.formSubtitle}</p>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-700 shrink-0" />
              <div>
                <h3 className="text-base font-bold text-emerald-900">
                  {t.submittedTitle}
                </h3>
                <p className="mt-1 text-sm text-emerald-800">{t.submittedDesc}</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  {t.submitAnother}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleCounselingSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.fullName} *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B2358] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.phone} *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B2358] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.email}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B2358] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.preferredUniversity}
              </label>
              <input
                type="text"
                value={preferredUniversity}
                onChange={(e) => setPreferredUniversity(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B2358] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.academicBg}
              </label>
              <input
                type="text"
                value={academicBg}
                onChange={(e) => setAcademicBg(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B2358] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.message}
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B2358] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 pt-2">
              <button
                type="submit"
                className="rounded-xl bg-[#0B2358] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#133378]"
              >
                {t.submitBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
