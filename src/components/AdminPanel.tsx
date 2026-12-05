import React, { useState } from 'react';
import {
  ArrowLeft,
  Download,
  Lock,
  Plus,
  RotateCcw,
  Trash2,
  Edit3,
  Check,
  X,
} from 'lucide-react';
import {
  CountryPortal,
  EdunexaStoreState,
  Language,
  Product,
  StoreCategory,
  University,
  WorkPermitJob,
} from '../types';
import { UI_COPY } from '../data/translations';

interface AdminPanelProps {
  lang: Language;
  data: EdunexaStoreState;
  onUpdateData: (updater: (prev: EdunexaStoreState) => EdunexaStoreState) => void;
  onResetDefaults: () => void;
  onBackHome: () => void;
}

type AdminTab = 'countries' | 'store' | 'jobs' | 'submissions';

export const AdminPanel: React.FC<AdminPanelProps> = ({
  lang,
  data,
  onUpdateData,
  onResetDefaults,
  onBackHome,
}) => {
  const t = UI_COPY[lang].admin;
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('countries');

  // Countries & Universities states
  const [selectedCountryId, setSelectedCountryId] = useState<string>(
    data.countries[0]?.id || ''
  );
  const [showAddCountry, setShowAddCountry] = useState(false);
  const [countryForm, setCountryForm] = useState({
    code: '',
    nameEn: '',
    nameBn: '',
    taglineEn: '',
    taglineBn: '',
    visaEn: '',
    visaBn: '',
    timeEn: '',
    timeBn: '',
    langEn: '',
    langBn: '',
  });

  const [showAddUni, setShowAddUni] = useState(false);
  const [editingUniId, setEditingUniId] = useState<string | null>(null);
  const [uniForm, setUniForm] = useState({
    nameEn: '',
    nameBn: '',
    cityEn: '',
    cityBn: '',
    programsEn: '',
    programsBn: '',
    tuitionEn: '',
    tuitionBn: '',
    intakeEn: '',
    intakeBn: '',
    scholarshipEn: '',
    scholarshipBn: '',
  });

  // Store states
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [catForm, setCatForm] = useState({
    nameEn: '',
    nameBn: '',
    descEn: '',
    descBn: '',
    visualType: 'electronics' as StoreCategory['visualType'],
  });

  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [prodForm, setProdForm] = useState({
    categoryId: data.categories[0]?.id || '',
    nameEn: '',
    nameBn: '',
    descEn: '',
    descBn: '',
    specsEn: '',
    specsBn: '',
    priceBdt: 1500,
    stock: 15,
    variants: 'Standard',
    isLiveShopping: false,
  });

  // Jobs states
  const [showAddJob, setShowAddJob] = useState(false);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [jobForm, setJobForm] = useState({
    countryCode: '',
    titleEn: '',
    titleBn: '',
    countryEn: '',
    countryBn: '',
    summaryEn: '',
    summaryBn: '',
    salaryEn: '',
    salaryBn: '',
    contractEn: '',
    contractBn: '',
    processingEn: '',
    processingBn: '',
    visaEn: '',
    visaBn: '',
    accommodationEn: '',
    accommodationBn: '',
    sectorsComma: 'Construction, Warehouse Logistics',
    requirementsComma: 'Valid Passport, Police Clearance, Medical Fitness',
  });

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === '1234') {
      setUnlocked(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'edunexa-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Country CRUD
  const handleCreateCountry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!countryForm.nameEn.trim()) return;
    const newId = `${countryForm.nameEn.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    const newCountry: CountryPortal = {
      id: newId,
      code: (countryForm.code || countryForm.nameEn.slice(0, 2)).toUpperCase(),
      name: {
        en: countryForm.nameEn.trim(),
        bn: countryForm.nameBn.trim() || countryForm.nameEn.trim(),
      },
      tagline: {
        en: countryForm.taglineEn.trim() || 'International degree & scholarship pathways',
        bn: countryForm.taglineBn.trim() || 'আন্তর্জাতিক উচ্চশিক্ষা ও স্কলারশিপ সুযোগ',
      },
      overview: {
        en: countryForm.taglineEn.trim() || 'Partnered universities and visa support.',
        bn: countryForm.taglineBn.trim() || 'পার্টনার ইউনিভার্সিটি ও সম্পূর্ণ ভিসা প্রসেসিং সহায়তা।',
      },
      visaType: {
        en: countryForm.visaEn.trim() || 'Student Visa',
        bn: countryForm.visaBn.trim() || 'স্টুডেন্ট ভিসা',
      },
      processingTime: {
        en: countryForm.timeEn.trim() || '6–10 Weeks',
        bn: countryForm.timeBn.trim() || '৬–১০ সপ্তাহ',
      },
      languageRequirement: {
        en: countryForm.langEn.trim() || 'IELTS / MOI',
        bn: countryForm.langBn.trim() || 'IELTS / MOI',
      },
      accentColor: '#0B2358',
      requirements: [
        { en: 'Valid Passport & Academic Transcripts', bn: 'বৈধ পাসপোর্ট ও একাডেমিক সার্টিফিকেট' },
      ],
      universities: [],
    };
    onUpdateData((prev) => ({
      ...prev,
      countries: [...prev.countries, newCountry],
    }));
    setSelectedCountryId(newId);
    setShowAddCountry(false);
    setCountryForm({
      code: '',
      nameEn: '',
      nameBn: '',
      taglineEn: '',
      taglineBn: '',
      visaEn: '',
      visaBn: '',
      timeEn: '',
      timeBn: '',
      langEn: '',
      langBn: '',
    });
  };

  const handleDeleteCountry = (id: string) => {
    onUpdateData((prev) => {
      const next = prev.countries.filter((c) => c.id !== id);
      if (selectedCountryId === id) {
        setSelectedCountryId(next[0]?.id || '');
      }
      return { ...prev, countries: next };
    });
  };

  // University CRUD
  const openEditUni = (uni: University) => {
    setEditingUniId(uni.id);
    setUniForm({
      nameEn: uni.name.en,
      nameBn: uni.name.bn,
      cityEn: uni.city.en,
      cityBn: uni.city.bn,
      programsEn: uni.programs.en,
      programsBn: uni.programs.bn,
      tuitionEn: uni.tuitionRange.en,
      tuitionBn: uni.tuitionRange.bn,
      intakeEn: uni.intake.en,
      intakeBn: uni.intake.bn,
      scholarshipEn: uni.scholarship.en,
      scholarshipBn: uni.scholarship.bn,
    });
    setShowAddUni(true);
  };

  const handleSaveUniversity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCountryId || !uniForm.nameEn.trim()) return;

    const uniPayload: University = {
      id: editingUniId || `uni-${Date.now()}`,
      name: {
        en: uniForm.nameEn.trim(),
        bn: uniForm.nameBn.trim() || uniForm.nameEn.trim(),
      },
      city: {
        en: uniForm.cityEn.trim() || 'Main Campus',
        bn: uniForm.cityBn.trim() || uniForm.cityEn.trim() || 'মূল ক্যাম্পাস',
      },
      programs: {
        en: uniForm.programsEn.trim() || 'Bachelor & Master Programs',
        bn: uniForm.programsBn.trim() || uniForm.programsEn.trim() || 'ব্যাচেলর ও মাস্টার্স প্রোগ্রাম',
      },
      tuitionRange: {
        en: uniForm.tuitionEn.trim() || '$4,000 – $6,500 / Year',
        bn: uniForm.tuitionBn.trim() || uniForm.tuitionEn.trim() || '$৪,০০০ – $৬,৫০০ / বছর',
      },
      intake: {
        en: uniForm.intakeEn.trim() || 'Spring & Fall',
        bn: uniForm.intakeBn.trim() || 'স্প্রিং ও ফল',
      },
      scholarship: {
        en: uniForm.scholarshipEn.trim() || 'Merit Scholarships Available',
        bn: uniForm.scholarshipBn.trim() || 'মেধাভিত্তিক স্কলারশিপ সুবিধা',
      },
      highlights: {
        en: 'Direct application support through Edunexa International.',
        bn: 'Edunexa International-এর মাধ্যমে সরাসরি আবেদন সুবিধা।',
      },
    };

    onUpdateData((prev) => ({
      ...prev,
      countries: prev.countries.map((c) => {
        if (c.id !== selectedCountryId) return c;
        const nextUnis = editingUniId
          ? c.universities.map((u) => (u.id === editingUniId ? uniPayload : u))
          : [...c.universities, uniPayload];
        return { ...c, universities: nextUnis };
      }),
    }));

    setShowAddUni(false);
    setEditingUniId(null);
    setUniForm({
      nameEn: '',
      nameBn: '',
      cityEn: '',
      cityBn: '',
      programsEn: '',
      programsBn: '',
      tuitionEn: '',
      tuitionBn: '',
      intakeEn: '',
      intakeBn: '',
      scholarshipEn: '',
      scholarshipBn: '',
    });
  };

  const handleDeleteUni = (countryId: string, uniId: string) => {
    onUpdateData((prev) => ({
      ...prev,
      countries: prev.countries.map((c) =>
        c.id === countryId
          ? { ...c, universities: c.universities.filter((u) => u.id !== uniId) }
          : c
      ),
    }));
  };

  // Store Category & Product CRUD
  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catForm.nameEn.trim()) return;
    const newCat: StoreCategory = {
      id: `cat-${Date.now()}`,
      slug: catForm.nameEn.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: {
        en: catForm.nameEn.trim(),
        bn: catForm.nameBn.trim() || catForm.nameEn.trim(),
      },
      description: {
        en: catForm.descEn.trim() || 'Curated collection',
        bn: catForm.descBn.trim() || 'বিশেষ কালেকশন',
      },
      visualType: catForm.visualType,
    };
    onUpdateData((prev) => ({
      ...prev,
      categories: [...prev.categories, newCat],
    }));
    setShowAddCategory(false);
    setCatForm({
      nameEn: '',
      nameBn: '',
      descEn: '',
      descBn: '',
      visualType: 'electronics',
    });
  };

  const handleDeleteCategory = (catId: string) => {
    onUpdateData((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== catId),
    }));
  };

  const openEditProduct = (prod: Product) => {
    setEditingProductId(prod.id);
    setProdForm({
      categoryId: prod.categoryId,
      nameEn: prod.name.en,
      nameBn: prod.name.bn,
      descEn: prod.description.en,
      descBn: prod.description.bn,
      specsEn: prod.specs.en,
      specsBn: prod.specs.bn,
      priceBdt: prod.priceBdt,
      stock: prod.stock,
      variants: prod.variants.join(', '),
      isLiveShopping: prod.isLiveShopping,
    });
    setShowAddProduct(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodForm.nameEn.trim()) return;
    const targetCat =
      data.categories.find((c) => c.id === prodForm.categoryId) ||
      data.categories[0];

    const payload: Product = {
      id: editingProductId || `prod-${Date.now()}`,
      categoryId: targetCat?.id || 'cat-electronics',
      name: {
        en: prodForm.nameEn.trim(),
        bn: prodForm.nameBn.trim() || prodForm.nameEn.trim(),
      },
      description: {
        en: prodForm.descEn.trim() || 'Verified Edunexa Store product.',
        bn: prodForm.descBn.trim() || prodForm.descEn.trim() || 'Edunexa Store-এর মানসম্মত পণ্য।',
      },
      specs: {
        en: prodForm.specsEn.trim() || 'Authentic · Warranty Included',
        bn: prodForm.specsBn.trim() || prodForm.specsEn.trim() || 'অরিজিনাল পণ্য · ওয়ারেন্টি সহ',
      },
      priceBdt: Number(prodForm.priceBdt) || 1000,
      stock: Number(prodForm.stock) || 0,
      variants: prodForm.variants
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      visualType: targetCat?.visualType || 'electronics',
      isLiveShopping: prodForm.isLiveShopping,
      liveSchedule: prodForm.isLiveShopping
        ? { en: 'Featured in Live Shopping', bn: 'লাইভ শপিংয়ে ফিচার্ড' }
        : undefined,
    };

    onUpdateData((prev) => ({
      ...prev,
      products: editingProductId
        ? prev.products.map((p) => (p.id === editingProductId ? payload : p))
        : [payload, ...prev.products],
    }));
    setShowAddProduct(false);
    setEditingProductId(null);
    setProdForm({
      categoryId: data.categories[0]?.id || '',
      nameEn: '',
      nameBn: '',
      descEn: '',
      descBn: '',
      specsEn: '',
      specsBn: '',
      priceBdt: 1500,
      stock: 15,
      variants: 'Standard',
      isLiveShopping: false,
    });
  };

  const handleDeleteProduct = (prodId: string) => {
    onUpdateData((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== prodId),
    }));
  };

  // Work Permit CRUD
  const openEditJob = (job: WorkPermitJob) => {
    setEditingJobId(job.id);
    setJobForm({
      countryCode: job.countryCode,
      titleEn: job.title.en,
      titleBn: job.title.bn,
      countryEn: job.countryName.en,
      countryBn: job.countryName.bn,
      summaryEn: job.summary.en,
      summaryBn: job.summary.bn,
      salaryEn: job.salaryRange.en,
      salaryBn: job.salaryRange.bn,
      contractEn: job.contractPeriod.en,
      contractBn: job.contractPeriod.bn,
      processingEn: job.processingTime.en,
      processingBn: job.processingTime.bn,
      visaEn: job.visaCategory.en,
      visaBn: job.visaCategory.bn,
      accommodationEn: job.accommodation.en,
      accommodationBn: job.accommodation.bn,
      sectorsComma: job.sectors.map((s) => s.en).join(', '),
      requirementsComma: job.requirements.map((r) => r.en).join(', '),
    });
    setShowAddJob(true);
  };

  const handleSaveJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobForm.titleEn.trim()) return;
    const sectorsList = jobForm.sectorsComma
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => ({ en: s, bn: s }));

    const reqList = jobForm.requirementsComma
      .split(',')
      .map((r) => r.trim())
      .filter(Boolean)
      .map((r) => ({ en: r, bn: r }));

    const payload: WorkPermitJob = {
      id: editingJobId || `job-${Date.now()}`,
      countryCode: (jobForm.countryCode || jobForm.countryEn.slice(0, 2) || 'GL').toUpperCase(),
      title: {
        en: jobForm.titleEn.trim(),
        bn: jobForm.titleBn.trim() || jobForm.titleEn.trim(),
      },
      countryName: {
        en: jobForm.countryEn.trim() || jobForm.titleEn.trim(),
        bn: jobForm.countryBn.trim() || jobForm.countryEn.trim() || jobForm.titleEn.trim(),
      },
      summary: {
        en: jobForm.summaryEn.trim() || 'Official overseas work permit placement.',
        bn: jobForm.summaryBn.trim() || jobForm.summaryEn.trim() || 'বৈধ বিদেশী ওয়ার্ক পারমিট প্রসেসিং।',
      },
      salaryRange: {
        en: jobForm.salaryEn.trim() || '$900 – $1,300 / Month',
        bn: jobForm.salaryBn.trim() || jobForm.salaryEn.trim() || '$৯০০ – $১,৩০০ / মাস',
      },
      contractPeriod: {
        en: jobForm.contractEn.trim() || '2 Years (Renewable)',
        bn: jobForm.contractBn.trim() || '২ বছর (নবায়নযোগ্য)',
      },
      processingTime: {
        en: jobForm.processingEn.trim() || '8–12 Weeks',
        bn: jobForm.processingBn.trim() || '৮–১২ সপ্তাহ',
      },
      visaCategory: {
        en: jobForm.visaEn.trim() || 'Work Permit Visa',
        bn: jobForm.visaBn.trim() || 'ওয়ার্ক পারমিট ভিসা',
      },
      accommodation: {
        en: jobForm.accommodationEn.trim() || 'Employer Provided',
        bn: jobForm.accommodationBn.trim() || 'কোম্পানি কর্তৃক আবাসন',
      },
      sectors: sectorsList.length > 0 ? sectorsList : [{ en: 'General Skilled Work', bn: 'জেনারেল স্কিলড ওয়ার্ক' }],
      requirements: reqList.length > 0 ? reqList : [{ en: 'Valid Passport', bn: 'বৈধ পাসপোর্ট' }],
      benefits: [
        { en: 'Verified employment contract & legal visa stamping', bn: 'যাচাইকৃত চাকরির চুক্তি ও বৈধ ভিসা' },
      ],
    };

    onUpdateData((prev) => ({
      ...prev,
      jobs: editingJobId
        ? prev.jobs.map((j) => (j.id === editingJobId ? payload : j))
        : [...prev.jobs, payload],
    }));

    setShowAddJob(false);
    setEditingJobId(null);
  };

  const handleDeleteJob = (jobId: string) => {
    onUpdateData((prev) => ({
      ...prev,
      jobs: prev.jobs.filter((j) => j.id !== jobId),
    }));
  };

  if (!unlocked) {
    return (
      <section className="mx-auto max-w-md px-4 py-16">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B2358]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.backHome}</span>
        </button>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B2358] text-[#E5C16C]">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-slate-900">{t.pinTitle}</h1>
          <p className="mt-2 text-sm text-slate-600">{t.pinDesc}</p>

          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder={t.pinPlaceholder}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#0B2358] focus:outline-none"
            />
            {pinError && (
              <p className="text-xs font-medium text-red-600">{t.pinError}</p>
            )}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#0B2358] py-2.5 text-sm font-semibold text-white hover:bg-[#133378]"
            >
              {t.unlockBtn}
            </button>
          </form>

          <p className="mt-4 text-center font-mono-num text-xs text-slate-500">
            {t.pinHint}
          </p>
        </div>
      </section>
    );
  }

  const activeCountry = data.countries.find((c) => c.id === selectedCountryId);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B2358]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.backHome}</span>
          </button>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.exportJson}</span>
          </button>
          <button
            type="button"
            onClick={onResetDefaults}
            className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.resetDefaults}</span>
          </button>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
        {(
          [
            { id: 'countries', label: t.tabs.countries },
            { id: 'store', label: t.tabs.store },
            { id: 'jobs', label: t.tabs.jobs },
            { id: 'submissions', label: t.tabs.submissions },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-[#0B2358] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Countries & Universities */}
      {activeTab === 'countries' && (
        <div className="mt-8 space-y-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-slate-900">
                {t.tabs.countries}
              </h2>
              <button
                type="button"
                onClick={() => setShowAddCountry((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2358] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#133378]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{t.addCountry}</span>
              </button>
            </div>

            {showAddCountry && (
              <form
                onSubmit={handleCreateCountry}
                className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3"
              >
                <input
                  type="text"
                  required
                  placeholder="Country Name (EN) e.g. Japan"
                  value={countryForm.nameEn}
                  onChange={(e) => setCountryForm({ ...countryForm, nameEn: e.target.value })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="Country Name (BN) e.g. জাপান"
                  value={countryForm.nameBn}
                  onChange={(e) => setCountryForm({ ...countryForm, nameBn: e.target.value })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="Code (e.g. JP)"
                  value={countryForm.code}
                  onChange={(e) => setCountryForm({ ...countryForm, code: e.target.value })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="Tagline (EN)"
                  value={countryForm.taglineEn}
                  onChange={(e) => setCountryForm({ ...countryForm, taglineEn: e.target.value })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:col-span-2"
                />
                <input
                  type="text"
                  placeholder="Visa Type (EN) e.g. CoE Student Visa"
                  value={countryForm.visaEn}
                  onChange={(e) => setCountryForm({ ...countryForm, visaEn: e.target.value })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <div className="sm:col-span-3 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddCountry(false)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600"
                  >
                    {t.cancelBtn}
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0B2358] px-4 py-1.5 text-xs font-semibold text-white"
                  >
                    {t.saveBtn}
                  </button>
                </div>
              </form>
            )}

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {data.countries.map((c) => (
                <div
                  key={c.id}
                  className={`flex items-center justify-between rounded-xl border p-4 transition-colors ${
                    selectedCountryId === c.id
                      ? 'border-[#0B2358] bg-slate-50'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCountryId(c.id)}
                    className="flex-1 text-left"
                  >
                    <span className="font-mono-num text-xs font-bold text-[#C89B3C]">
                      {c.code}
                    </span>
                    <p className="text-sm font-bold text-slate-900">{c.name[lang]}</p>
                    <p className="font-mono-num text-xs text-slate-500">
                      {c.universities.length} Universities
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCountry(c.id)}
                    className="p-2 text-slate-400 hover:text-red-600"
                    title={t.deleteBtn}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {activeCountry && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-lg font-bold text-slate-900">
                  {activeCountry.name[lang]} — Universities
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setEditingUniId(null);
                    setUniForm({
                      nameEn: '',
                      nameBn: '',
                      cityEn: '',
                      cityBn: '',
                      programsEn: '',
                      programsBn: '',
                      tuitionEn: '',
                      tuitionBn: '',
                      intakeEn: '',
                      intakeBn: '',
                      scholarshipEn: '',
                      scholarshipBn: '',
                    });
                    setShowAddUni((v) => !v);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2358] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#133378]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{t.addUniversity}</span>
                </button>
              </div>

              {showAddUni && (
                <form
                  onSubmit={handleSaveUniversity}
                  className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2"
                >
                  <input
                    type="text"
                    required
                    placeholder="University Name (EN)"
                    value={uniForm.nameEn}
                    onChange={(e) => setUniForm({ ...uniForm, nameEn: e.target.value })}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="University Name (BN)"
                    value={uniForm.nameBn}
                    onChange={(e) => setUniForm({ ...uniForm, nameBn: e.target.value })}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="City (EN)"
                    value={uniForm.cityEn}
                    onChange={(e) => setUniForm({ ...uniForm, cityEn: e.target.value })}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Tuition Range (EN)"
                    value={uniForm.tuitionEn}
                    onChange={(e) => setUniForm({ ...uniForm, tuitionEn: e.target.value })}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Programs (EN)"
                    value={uniForm.programsEn}
                    onChange={(e) => setUniForm({ ...uniForm, programsEn: e.target.value })}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:col-span-2"
                  />
                  <input
                    type="text"
                    placeholder="Intake (EN) e.g. March & September"
                    value={uniForm.intakeEn}
                    onChange={(e) => setUniForm({ ...uniForm, intakeEn: e.target.value })}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Scholarship Info (EN)"
                    value={uniForm.scholarshipEn}
                    onChange={(e) => setUniForm({ ...uniForm, scholarshipEn: e.target.value })}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                  />
                  <div className="sm:col-span-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddUni(false);
                        setEditingUniId(null);
                      }}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600"
                    >
                      {t.cancelBtn}
                    </button>
                    <button
                      type="submit"
                      className="rounded-lg bg-[#0B2358] px-4 py-1.5 text-xs font-semibold text-white"
                    >
                      {t.saveBtn}
                    </button>
                  </div>
                </form>
              )}

              <div className="mt-5 divide-y divide-slate-100">
                {activeCountry.universities.length === 0 ? (
                  <p className="py-6 text-sm text-slate-500">{t.noItems}</p>
                ) : (
                  activeCountry.universities.map((u) => (
                    <div
                      key={u.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900">{u.name[lang]}</p>
                        <p className="text-xs text-slate-500">
                          {u.city[lang]} · {u.tuitionRange[lang]}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => openEditUni(u)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          <span>{t.editBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteUni(activeCountry.id, u.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{t.deleteBtn}</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Store Categories & Products */}
      {activeTab === 'store' && (
        <div className="mt-8 space-y-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-slate-900">Categories</h2>
              <button
                type="button"
                onClick={() => setShowAddCategory((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2358] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#133378]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{t.addCategory}</span>
              </button>
            </div>

            {showAddCategory && (
              <form
                onSubmit={handleCreateCategory}
                className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3"
              >
                <input
                  type="text"
                  required
                  placeholder="Category Name (EN)"
                  value={catForm.nameEn}
                  onChange={(e) => setCatForm({ ...catForm, nameEn: e.target.value })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="Category Name (BN)"
                  value={catForm.nameBn}
                  onChange={(e) => setCatForm({ ...catForm, nameBn: e.target.value })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <select
                  value={catForm.visualType}
                  onChange={(e) =>
                    setCatForm({
                      ...catForm,
                      visualType: e.target.value as StoreCategory['visualType'],
                    })
                  }
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                >
                  <option value="electronics">Electronics</option>
                  <option value="fashion">Fashion</option>
                  <option value="lifestyle">Lifestyle</option>
                  <option value="travel">Travel Equipment</option>
                  <option value="live">Live Shopping</option>
                </select>
                <div className="sm:col-span-3 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddCategory(false)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600"
                  >
                    {t.cancelBtn}
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0B2358] px-4 py-1.5 text-xs font-semibold text-white"
                  >
                    {t.saveBtn}
                  </button>
                </div>
              </form>
            )}

            <div className="mt-4 flex flex-wrap gap-3">
              {data.categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 px-3.5 py-2 text-xs"
                >
                  <span className="font-semibold text-slate-800">{cat.name[lang]}</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat.id)}
                    className="text-slate-400 hover:text-red-600"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-lg font-bold text-slate-900">
                Products ({data.products.length})
              </h2>
              <button
                type="button"
                onClick={() => {
                  setEditingProductId(null);
                  setShowAddProduct((v) => !v);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2358] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#133378]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{t.addProduct}</span>
              </button>
            </div>

            {showAddProduct && (
              <form
                onSubmit={handleSaveProduct}
                className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2"
              >
                <select
                  value={prodForm.categoryId}
                  onChange={(e) => setProdForm({ ...prodForm, categoryId: e.target.value })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                >
                  {data.categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name[lang]}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  required
                  placeholder="Product Name (EN)"
                  value={prodForm.nameEn}
                  onChange={(e) => setProdForm({ ...prodForm, nameEn: e.target.value })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="Product Name (BN)"
                  value={prodForm.nameBn}
                  onChange={(e) => setProdForm({ ...prodForm, nameBn: e.target.value })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    required
                    placeholder="Price BDT"
                    value={prodForm.priceBdt}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, priceBdt: Number(e.target.value) })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                  />
                  <input
                    type="number"
                    required
                    placeholder="Stock"
                    value={prodForm.stock}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, stock: Number(e.target.value) })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Specs (EN)"
                  value={prodForm.specsEn}
                  onChange={(e) => setProdForm({ ...prodForm, specsEn: e.target.value })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  placeholder="Variants (comma separated)"
                  value={prodForm.variants}
                  onChange={(e) => setProdForm({ ...prodForm, variants: e.target.value })}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:col-span-2">
                  <input
                    type="checkbox"
                    checked={prodForm.isLiveShopping}
                    onChange={(e) =>
                      setProdForm({ ...prodForm, isLiveShopping: e.target.checked })
                    }
                  />
                  <span>Feature in Live Shopping Showcase</span>
                </label>
                <div className="sm:col-span-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddProduct(false)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600"
                  >
                    {t.cancelBtn}
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0B2358] px-4 py-1.5 text-xs font-semibold text-white"
                  >
                    {t.saveBtn}
                  </button>
                </div>
              </form>
            )}

            <div className="mt-5 divide-y divide-slate-100">
              {data.products.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{p.name[lang]}</p>
                    <p className="font-mono-num text-xs text-slate-500">
                      ৳{p.priceBdt.toLocaleString('en-US')} · Stock: {p.stock}
                      {p.isLiveShopping ? ' · Live Shopping' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditProduct(p)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>{t.editBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(p.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>{t.deleteBtn}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Global Jobs */}
      {activeTab === 'jobs' && (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-slate-900">
              Work Permits ({data.jobs.length})
            </h2>
            <button
              type="button"
              onClick={() => {
                setEditingJobId(null);
                setShowAddJob((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2358] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#133378]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{t.addJob}</span>
            </button>
          </div>

          {showAddJob && (
            <form
              onSubmit={handleSaveJob}
              className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2"
            >
              <input
                type="text"
                required
                placeholder="Work Permit Title (EN) e.g. Romania Work Permit"
                value={jobForm.titleEn}
                onChange={(e) => setJobForm({ ...jobForm, titleEn: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Work Permit Title (BN)"
                value={jobForm.titleBn}
                onChange={(e) => setJobForm({ ...jobForm, titleBn: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Country Name (EN)"
                value={jobForm.countryEn}
                onChange={(e) => setJobForm({ ...jobForm, countryEn: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Country Code (e.g. RO)"
                value={jobForm.countryCode}
                onChange={(e) => setJobForm({ ...jobForm, countryCode: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Monthly Salary (EN)"
                value={jobForm.salaryEn}
                onChange={(e) => setJobForm({ ...jobForm, salaryEn: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Processing Time (EN)"
                value={jobForm.processingEn}
                onChange={(e) => setJobForm({ ...jobForm, processingEn: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="Summary (EN)"
                value={jobForm.summaryEn}
                onChange={(e) => setJobForm({ ...jobForm, summaryEn: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:col-span-2"
              />
              <input
                type="text"
                placeholder="Sectors (comma separated)"
                value={jobForm.sectorsComma}
                onChange={(e) => setJobForm({ ...jobForm, sectorsComma: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs sm:col-span-2"
              />
              <div className="sm:col-span-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddJob(false)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#0B2358] px-4 py-1.5 text-xs font-semibold text-white"
                >
                  {t.saveBtn}
                </button>
              </div>
            </form>
          )}

          <div className="mt-5 divide-y divide-slate-100">
            {data.jobs.map((job) => (
              <div
                key={job.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">{job.title[lang]}</p>
                  <p className="text-xs text-slate-500">
                    {job.salaryRange[lang]} · {job.processingTime[lang]}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openEditJob(job)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>{t.editBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteJob(job.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{t.deleteBtn}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Orders & Inquiries */}
      {activeTab === 'submissions' && (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Store Orders ({data.orders.length})
            </h2>
            {data.orders.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500">{t.noItems}</p>
            ) : (
              <div className="mt-4 space-y-4">
                {data.orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="rounded-xl border border-slate-200 p-4 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-num font-bold text-[#0B2358]">
                        {ord.id}
                      </span>
                      <span className="font-mono-num font-semibold text-slate-900">
                        ৳{ord.totalBdt.toLocaleString('en-US')}
                      </span>
                    </div>
                    <p className="font-semibold text-slate-800">
                      {ord.customerName} · {ord.phone}
                    </p>
                    <p className="text-slate-500">
                      {ord.address}, {ord.city} ({ord.paymentMethod.toUpperCase()})
                    </p>
                    <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                      <span className="text-slate-600">
                        {ord.items.map((i) => `${i.name[lang]} x${i.quantity}`).join(', ')}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            orders: prev.orders.map((o) =>
                              o.id === ord.id
                                ? {
                                    ...o,
                                    status:
                                      o.status === 'confirmed'
                                        ? 'processing'
                                        : o.status === 'processing'
                                        ? 'shipped'
                                        : 'confirmed',
                                  }
                                : o
                            ),
                          }))
                        }
                        className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 font-semibold text-slate-700 hover:bg-slate-200"
                      >
                        <Check className="h-3 w-3" />
                        <span>{ord.status}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Counseling &amp; Job Applications ({data.submissions.length})
            </h2>
            {data.submissions.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500">{t.noItems}</p>
            ) : (
              <div className="mt-4 space-y-4">
                {data.submissions.map((sub) => (
                  <div
                    key={sub.id}
                    className="rounded-xl border border-slate-200 p-4 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold uppercase text-[#C89B3C]">
                        {sub.type} · {sub.targetTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            submissions: prev.submissions.map((s) =>
                              s.id === sub.id
                                ? {
                                    ...s,
                                    status: s.status === 'new' ? 'contacted' : 'new',
                                  }
                                : s
                            ),
                          }))
                        }
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700"
                      >
                        {sub.status}
                      </button>
                    </div>
                    <p className="font-bold text-slate-900">
                      {sub.fullName} · {sub.phone}
                    </p>
                    <p className="text-slate-600">
                      {sub.detailPrimary} ({sub.detailSecondary})
                    </p>
                    {sub.message && (
                      <p className="text-slate-500 italic">{sub.message}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
