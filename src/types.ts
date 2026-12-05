export type Language = 'en' | 'bn';

export interface LocalizedText {
  en: string;
  bn: string;
}

export type RouteView = 'home' | 'international' | 'store' | 'jobs' | 'admin';

export interface University {
  id: string;
  name: LocalizedText;
  city: LocalizedText;
  programs: LocalizedText;
  tuitionRange: LocalizedText;
  intake: LocalizedText;
  scholarship: LocalizedText;
  highlights: LocalizedText;
}

export interface CountryPortal {
  id: string;
  code: string;
  name: LocalizedText;
  tagline: LocalizedText;
  overview: LocalizedText;
  visaType: LocalizedText;
  processingTime: LocalizedText;
  languageRequirement: LocalizedText;
  accentColor: string;
  requirements: LocalizedText[];
  universities: University[];
}

export interface StoreCategory {
  id: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  visualType: 'electronics' | 'fashion' | 'lifestyle' | 'travel' | 'live';
}

export interface Product {
  id: string;
  categoryId: string;
  name: LocalizedText;
  description: LocalizedText;
  priceBdt: number;
  originalPriceBdt?: number;
  stock: number;
  badge?: LocalizedText;
  variants: string[];
  visualType: 'electronics' | 'fashion' | 'lifestyle' | 'travel' | 'live';
  isLiveShopping: boolean;
  liveSchedule?: LocalizedText;
  specs: LocalizedText;
}

export interface CartItem {
  productId: string;
  variant: string;
  quantity: number;
}

export interface StoreOrder {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'cod' | 'bkash' | 'nagad' | 'card';
  note?: string;
  items: {
    productId: string;
    name: LocalizedText;
    variant: string;
    quantity: number;
    unitPriceBdt: number;
  }[];
  subtotalBdt: number;
  deliveryFeeBdt: number;
  totalBdt: number;
  status: 'confirmed' | 'processing' | 'shipped';
}

export interface WorkPermitJob {
  id: string;
  countryCode: string;
  title: LocalizedText;
  countryName: LocalizedText;
  summary: LocalizedText;
  salaryRange: LocalizedText;
  contractPeriod: LocalizedText;
  processingTime: LocalizedText;
  visaCategory: LocalizedText;
  accommodation: LocalizedText;
  sectors: LocalizedText[];
  requirements: LocalizedText[];
  benefits: LocalizedText[];
}

export interface InquirySubmission {
  id: string;
  createdAt: string;
  type: 'counseling' | 'job';
  targetId: string;
  targetTitle: string;
  fullName: string;
  phone: string;
  email: string;
  detailPrimary: string;
  detailSecondary: string;
  message: string;
  status: 'new' | 'contacted';
}

export interface EdunexaStoreState {
  countries: CountryPortal[];
  categories: StoreCategory[];
  products: Product[];
  jobs: WorkPermitJob[];
  orders: StoreOrder[];
  submissions: InquirySubmission[];
}
