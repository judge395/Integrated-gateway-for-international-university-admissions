import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { INITIAL_EDUNEXA_DATA } from './data/initialData';
import {
  EdunexaStoreState,
  InquirySubmission,
  Language,
  RouteView,
  StoreOrder,
} from './types';
import { LanguageModal } from './components/LanguageModal';
import { Navbar } from './components/Navbar';
import { HomeGateway } from './components/HomeGateway';
import { InternationalPortal } from './components/InternationalPortal';
import { StorePortal } from './components/StorePortal';
import { JobsPortal } from './components/JobsPortal';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';

const STORAGE_DATA_KEY = 'edunexa_dynamic_data_v1';
const STORAGE_LANG_KEY = 'edunexa_language_v1';
const STORAGE_LANG_CHOSEN_KEY = 'edunexa_language_chosen_v1';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'bn' || saved === 'en' ? saved : 'bn';
    } catch {
      return 'bn';
    }
  });

  const [showLanguageModal, setShowLanguageModal] = useState<boolean>(() => {
    try {
      return !localStorage.getItem(STORAGE_LANG_CHOSEN_KEY);
    } catch {
      return true;
    }
  });

  const [data, setData] = useState<EdunexaStoreState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_DATA_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as EdunexaStoreState;
        if (parsed && Array.isArray(parsed.countries) && Array.isArray(parsed.products)) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial seeded data
    }
    return INITIAL_EDUNEXA_DATA;
  });

  const [activeRoute, setActiveRoute] = useState<RouteView>('home');
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  const handleSelectLanguage = (selected: Language) => {
    setLang(selected);
    setShowLanguageModal(false);
    try {
      localStorage.setItem(STORAGE_LANG_KEY, selected);
      localStorage.setItem(STORAGE_LANG_CHOSEN_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  const handleToggleLanguage = () => {
    const next: Language = lang === 'en' ? 'bn' : 'en';
    handleSelectLanguage(next);
  };

  const handleNavigate = (route: RouteView) => {
    setActiveRoute(route);
    if (route !== 'international') {
      setSelectedCountryId(null);
    }
    if (route !== 'jobs') {
      setSelectedJobId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitInquiry = (
    payload: Omit<InquirySubmission, 'id' | 'createdAt' | 'status'>
  ) => {
    const newSubmission: InquirySubmission = {
      ...payload,
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: 'new',
    };
    setData((prev) => ({
      ...prev,
      submissions: [newSubmission, ...prev.submissions],
    }));
  };

  const handlePlaceOrder = (order: StoreOrder) => {
    setData((prev) => ({
      ...prev,
      orders: [order, ...prev.orders],
      products: prev.products.map((prod) => {
        const bought = order.items.find((i) => i.productId === prod.id);
        if (!bought) return prod;
        return {
          ...prod,
          stock: Math.max(0, prod.stock - bought.quantity),
        };
      }),
    }));
  };

  const handleResetDefaults = () => {
    setData(INITIAL_EDUNEXA_DATA);
    try {
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(INITIAL_EDUNEXA_DATA));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <LanguageModal
        isOpen={showLanguageModal}
        currentLang={lang}
        onSelectLanguage={handleSelectLanguage}
      />

      <Navbar
        lang={lang}
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onToggleLanguage={handleToggleLanguage}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeRoute}-${selectedCountryId || 'root'}-${selectedJobId || 'root'}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeRoute === 'home' && (
              <HomeGateway
                lang={lang}
                countries={data.countries}
                categories={data.categories}
                jobs={data.jobs}
                onNavigate={handleNavigate}
              />
            )}

            {activeRoute === 'international' && (
              <InternationalPortal
                lang={lang}
                countries={data.countries}
                selectedCountryId={selectedCountryId}
                onSelectCountry={(id) => {
                  setSelectedCountryId(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onBackHome={() => handleNavigate('home')}
                onSubmitInquiry={handleSubmitInquiry}
              />
            )}

            {activeRoute === 'store' && (
              <StorePortal
                lang={lang}
                categories={data.categories}
                products={data.products}
                onBackHome={() => handleNavigate('home')}
                onPlaceOrder={handlePlaceOrder}
              />
            )}

            {activeRoute === 'jobs' && (
              <JobsPortal
                lang={lang}
                jobs={data.jobs}
                selectedJobId={selectedJobId}
                onSelectJob={(id) => {
                  setSelectedJobId(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onBackHome={() => handleNavigate('home')}
                onSubmitApplication={handleSubmitInquiry}
              />
            )}

            {activeRoute === 'admin' && (
              <AdminPanel
                lang={lang}
                data={data}
                onUpdateData={setData}
                onResetDefaults={handleResetDefaults}
                onBackHome={() => handleNavigate('home')}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        lang={lang}
        onNavigate={handleNavigate}
        onOpenLanguageModal={() => setShowLanguageModal(true)}
      />
    </div>
  );
}
