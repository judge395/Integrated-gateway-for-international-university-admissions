import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  FileCheck,
  Home,
  Wallet,
} from 'lucide-react';
import { InquirySubmission, Language, WorkPermitJob } from '../types';
import { UI_COPY } from '../data/translations';
import { CountryEmblem } from './VisualArt';

interface JobsPortalProps {
  lang: Language;
  jobs: WorkPermitJob[];
  selectedJobId: string | null;
  onSelectJob: (id: string | null) => void;
  onBackHome: () => void;
  onSubmitApplication: (
    submission: Omit<InquirySubmission, 'id' | 'createdAt' | 'status'>
  ) => void;
}

export const JobsPortal: React.FC<JobsPortalProps> = ({
  lang,
  jobs,
  selectedJobId,
  onSelectJob,
  onBackHome,
  onSubmitApplication,
}) => {
  const t = UI_COPY[lang].jobs;
  const activeJob = jobs.find((j) => j.id === selectedJobId) || null;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [passportStatus, setPassportStatus] = useState('ready');
  const [preferredSector, setPreferredSector] = useState('');
  const [experience, setExperience] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJob || !fullName.trim() || !phone.trim()) return;

    onSubmitApplication({
      type: 'job',
      targetId: activeJob.id,
      targetTitle: activeJob.title[lang],
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      detailPrimary:
        preferredSector ||
        (activeJob.sectors[0] ? activeJob.sectors[0][lang] : 'General'),
      detailSecondary:
        passportStatus === 'ready' ? t.passportReady : t.passportProcessing,
      message: experience.trim(),
    });

    setSubmitted(true);
    setFullName('');
    setPhone('');
    setEmail('');
    setExperience('');
  };

  if (!activeJob) {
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
          {jobs.map((job, idx) => (
            <motion.button
              key={job.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.05 }}
              onClick={() => {
                setSubmitted(false);
                setPreferredSector(job.sectors[0]?.[lang] || '');
                onSelectJob(job.id);
              }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:border-[#0B2358]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2358]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <CountryEmblem code={job.countryCode} />
                  <span className="font-mono-num text-xs font-medium text-slate-500">
                    {job.processingTime[lang]}
                  </span>
                </div>

                <h2 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-[#0B2358] transition-colors">
                  {job.title[lang]}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {job.summary[lang]}
                </p>

                <div className="mt-5 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-800">{t.salaryLabel}:</span>{' '}
                    <span className="tabular-nums">{job.salaryRange[lang]}</span>
                  </p>
                  <p>
                    <span className="font-semibold text-slate-800">{t.contractLabel}:</span>{' '}
                    {job.contractPeriod[lang]}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-sm font-semibold text-[#0B2358]">
                  {t.viewPermit}
                </span>
                <ArrowRight className="h-4 w-4 text-[#C89B3C] transition-transform group-hover:translate-x-1" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => onSelectJob(null)}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B2358] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.backJobs}</span>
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

      {/* Work Permit Header Banner */}
      <div className="mt-6 rounded-2xl bg-[#0B2358] p-6 sm:p-10 text-white">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#E5C16C] uppercase">
              {t.eyebrow}
            </p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
              {activeJob.title[lang]}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
              {activeJob.summary[lang]}
            </p>
          </div>
          <CountryEmblem code={activeJob.countryCode} accentColor="#C89B3C" />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          <div className="flex items-start gap-3">
            <Wallet className="mt-0.5 h-4 w-4 text-[#E5C16C] shrink-0" />
            <div>
              <span className="block text-xs text-slate-300">{t.salaryLabel}</span>
              <span className="font-semibold text-white tabular-nums">
                {activeJob.salaryRange[lang]}
              </span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 text-[#E5C16C] shrink-0" />
            <div>
              <span className="block text-xs text-slate-300">{t.processingLabel}</span>
              <span className="font-semibold text-white">
                {activeJob.processingTime[lang]}
              </span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <FileCheck className="mt-0.5 h-4 w-4 text-[#E5C16C] shrink-0" />
            <div>
              <span className="block text-xs text-slate-300">{t.visaLabel}</span>
              <span className="font-semibold text-white">
                {activeJob.visaCategory[lang]}
              </span>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Home className="mt-0.5 h-4 w-4 text-[#E5C16C] shrink-0" />
            <div>
              <span className="block text-xs text-slate-300">{t.accommodationLabel}</span>
              <span className="font-semibold text-white">
                {activeJob.accommodation[lang]}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Sectors, Requirements & Benefits */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-[#0B2358]">
            <Briefcase className="h-5 w-5" />
            <h2 className="text-lg font-bold text-slate-900">{t.sectorsHeading}</h2>
          </div>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            {activeJob.sectors.map((sec, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C89B3C] shrink-0" />
                <span>{sec[lang]}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">{t.requirementsHeading}</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            {activeJob.requirements.map((req, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#0B2358] shrink-0" />
                <span>{req[lang]}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">{t.benefitsHeading}</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            {activeJob.benefits.map((ben, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#C89B3C] shrink-0" />
                <span>{ben[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Work Permit Application Form */}
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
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
          <form onSubmit={handleApplySubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                {t.passportStatus}
              </label>
              <select
                value={passportStatus}
                onChange={(e) => setPassportStatus(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B2358] focus:outline-none"
              >
                <option value="ready">{t.passportReady}</option>
                <option value="processing">{t.passportProcessing}</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.preferredSector}
              </label>
              <select
                value={preferredSector}
                onChange={(e) => setPreferredSector(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B2358] focus:outline-none"
              >
                {activeJob.sectors.map((sec, idx) => (
                  <option key={idx} value={sec[lang]}>
                    {sec[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.experience}
              </label>
              <textarea
                rows={3}
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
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
