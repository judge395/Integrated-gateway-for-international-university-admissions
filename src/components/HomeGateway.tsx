import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  CountryPortal,
  Language,
  RouteView,
  StoreCategory,
  WorkPermitJob,
} from '../types';
import { UI_COPY } from '../data/translations';
import { GatewayIllustration } from './VisualArt';

interface HomeGatewayProps {
  lang: Language;
  countries: CountryPortal[];
  categories: StoreCategory[];
  jobs: WorkPermitJob[];
  onNavigate: (route: RouteView) => void;
}

export const HomeGateway: React.FC<HomeGatewayProps> = ({
  lang,
  countries,
  categories,
  jobs,
  onNavigate,
}) => {
  const t = UI_COPY[lang];

  const countryNames = countries.map((c) => c.name[lang]).join(' · ');
  const categoryNames = categories.map((c) => c.name[lang]).join(' · ');
  const jobNames = jobs.map((j) => j.countryName[lang]).join(' · ');

  const gatewayCards: {
    id: RouteView;
    title: string;
    desc: string;
    meta: string;
    cta: string;
    type: 'international' | 'store' | 'jobs';
  }[] = [
    {
      id: 'international',
      title: t.gateway.international.title,
      desc: t.gateway.international.desc,
      meta: countryNames,
      cta: t.gateway.international.cta,
      type: 'international',
    },
    {
      id: 'store',
      title: t.gateway.store.title,
      desc: t.gateway.store.desc,
      meta: categoryNames,
      cta: t.gateway.store.cta,
      type: 'store',
    },
    {
      id: 'jobs',
      title: t.gateway.jobs.title,
      desc: t.gateway.jobs.desc,
      meta: jobNames,
      cta: t.gateway.jobs.cta,
      type: 'jobs',
    },
  ];

  return (
    <div>
      {/* Navy Hero Section */}
      <section className="relative bg-[#0B2358] pt-12 pb-32 sm:pt-16 sm:pb-36 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E5C16C]">
              {t.hero.eyebrow}
            </p>
            <h1
              className="mt-3 font-extrabold tracking-tight text-white leading-[1.18]"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              {t.hero.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
              {t.hero.subtitle}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span>{t.hero.trust1}</span>
              <span aria-hidden="true" className="text-[#E5C16C]">·</span>
              <span>{t.hero.trust2}</span>
              <span aria-hidden="true" className="text-[#E5C16C]">·</span>
              <span>{t.hero.trust3}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3 Overlapping Interactive Gateway Cards */}
      <section className="relative z-10 -mt-20 sm:-mt-24 pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {gatewayCards.map((card, index) => (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onNavigate(card.id)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:border-[#0B2358]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2358]"
              >
                <GatewayIllustration type={card.type} />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-slate-900 group-hover:text-[#0B2358] transition-colors">
                      {card.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {card.desc}
                    </p>
                    <p className="mt-4 text-xs font-medium text-slate-500 leading-relaxed">
                      {card.meta}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-sm font-semibold text-[#0B2358] whitespace-nowrap">
                      {card.cta}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#C89B3C] transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics & Direct Portal Access Strip */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="grid grid-cols-2 gap-6 border-b border-slate-100 pb-6 sm:grid-cols-4">
            {t.homeSections.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#0B2358]">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-500">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h3 className="text-lg font-bold text-slate-900">
                {t.homeSections.consultTitle}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {t.homeSections.consultDesc}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('international')}
                className="rounded-lg bg-[#0B2358] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#133378] whitespace-nowrap shrink-0"
              >
                {t.nav.international}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('store')}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0B2358] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                {t.nav.store}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('jobs')}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0B2358] transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                {t.nav.jobs}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
