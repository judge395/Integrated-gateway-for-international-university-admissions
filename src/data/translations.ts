import { Language } from '../types';

export const UI_COPY: Record<Language, {
  brand: string;
  nav: {
    home: string;
    international: string;
    store: string;
    jobs: string;
    admin: string;
  };
  langModal: {
    title: string;
    subtitle: string;
    englishBtn: string;
    englishDesc: string;
    banglaBtn: string;
    banglaDesc: string;
    hint: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    trust1: string;
    trust2: string;
    trust3: string;
  };
  gateway: {
    international: {
      title: string;
      desc: string;
      cta: string;
    };
    store: {
      title: string;
      desc: string;
      cta: string;
    };
    jobs: {
      title: string;
      desc: string;
      cta: string;
    };
  };
  homeSections: {
    consultTitle: string;
    consultDesc: string;
    metrics: {
      label: string;
      value: string;
    }[];
  };
  international: {
    backHome: string;
    backCountries: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    exploreCountry: string;
    universitiesCount: string;
    visaLabel: string;
    processingLabel: string;
    languageLabel: string;
    overviewHeading: string;
    requirementsHeading: string;
    universitiesHeading: string;
    searchPlaceholder: string;
    noUniversities: string;
    tuitionLabel: string;
    intakeLabel: string;
    scholarshipLabel: string;
    selectForCounseling: string;
    formTitle: string;
    formSubtitle: string;
    fullName: string;
    phone: string;
    email: string;
    preferredUniversity: string;
    academicBg: string;
    message: string;
    submitBtn: string;
    submittedTitle: string;
    submittedDesc: string;
    submitAnother: string;
  };
  store: {
    backHome: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    allCategories: string;
    searchPlaceholder: string;
    cartBtn: string;
    liveBannerTitle: string;
    liveBannerDesc: string;
    liveBadge: string;
    inStock: string;
    outOfStock: string;
    addToCart: string;
    viewDetails: string;
    variantLabel: string;
    quantityLabel: string;
    specsLabel: string;
    buyNow: string;
    noProducts: string;
    cartTitle: string;
    cartEmpty: string;
    cartEmptyHint: string;
    subtotal: string;
    delivery: string;
    freeDelivery: string;
    freeDeliveryHint: string;
    total: string;
    proceedCheckout: string;
    checkoutTitle: string;
    backToCart: string;
    customerName: string;
    phone: string;
    city: string;
    address: string;
    paymentMethod: string;
    cod: string;
    bkash: string;
    nagad: string;
    card: string;
    orderNote: string;
    placeOrder: string;
    orderConfirmedTitle: string;
    orderConfirmedDesc: string;
    orderRef: string;
    continueShopping: string;
  };
  jobs: {
    backHome: string;
    backJobs: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    viewPermit: string;
    salaryLabel: string;
    contractLabel: string;
    processingLabel: string;
    visaLabel: string;
    accommodationLabel: string;
    sectorsHeading: string;
    requirementsHeading: string;
    benefitsHeading: string;
    formTitle: string;
    formSubtitle: string;
    fullName: string;
    phone: string;
    email: string;
    passportStatus: string;
    passportReady: string;
    passportProcessing: string;
    preferredSector: string;
    experience: string;
    submitBtn: string;
    submittedTitle: string;
    submittedDesc: string;
    submitAnother: string;
  };
  admin: {
    backHome: string;
    title: string;
    subtitle: string;
    pinTitle: string;
    pinDesc: string;
    pinPlaceholder: string;
    unlockBtn: string;
    pinHint: string;
    pinError: string;
    tabs: {
      countries: string;
      store: string;
      jobs: string;
      submissions: string;
    };
    resetDefaults: string;
    exportJson: string;
    addCountry: string;
    addUniversity: string;
    addCategory: string;
    addProduct: string;
    addJob: string;
    deleteBtn: string;
    editBtn: string;
    saveBtn: string;
    cancelBtn: string;
    noItems: string;
  };
  footer: {
    tagline: string;
    addressTitle: string;
    address: string;
    contactTitle: string;
    portalsTitle: string;
    socialTitle: string;
    copyright: string;
  };
}> = {
  en: {
    brand: 'EDUNEXA',
    nav: {
      home: 'Home',
      international: 'International',
      store: 'Store',
      jobs: 'Global Jobs',
      admin: 'Admin',
    },
    langModal: {
      title: 'Choose Your Preferred Language',
      subtitle: 'Select English or বাংলা to browse Edunexa International, Store, and Global Jobs in your preferred language.',
      englishBtn: 'English',
      englishDesc: 'Continue the full platform in English',
      banglaBtn: 'বাংলা',
      banglaDesc: 'সম্পূর্ণ ওয়েবসাইট বাংলায় দেখুন',
      hint: 'You can switch languages anytime from the top navigation bar.',
    },
    hero: {
      eyebrow: 'Global Education · E-Commerce · Work Permits',
      title: 'Study, Career & Lifestyle: One Trusted Platform',
      subtitle: 'Choose the division you need. Dedicated specialists guide your university admission, overseas work permit, and curated shopping experience.',
      trust1: 'Verified University Partners',
      trust2: 'Direct Work Permit Guidance',
      trust3: 'Nationwide Cash on Delivery',
    },
    gateway: {
      international: {
        title: 'Edunexa International',
        desc: 'Student visas, university admissions, scholarship guidance & free academic counseling.',
        cta: 'Explore Universities',
      },
      store: {
        title: 'Edunexa Store',
        desc: 'Electronics, fashion, lifestyle, travel gear & interactive live shopping essentials.',
        cta: 'Browse Store',
      },
      jobs: {
        title: 'Edunexa Global Jobs',
        desc: 'Verified overseas work permits, document processing & international career placements.',
        cta: 'View Work Permits',
      },
    },
    homeSections: {
      consultTitle: 'Need direct guidance for study abroad, work permits, or bulk store orders?',
      consultDesc: 'Select any portal above or jump straight to your required service division.',
      metrics: [
        { label: 'Partner Universities', value: '45+' },
        { label: 'Work Permit Destinations', value: '3 Core' },
        { label: 'Store Categories', value: '5 Curated' },
        { label: 'Support Response', value: '< 2 hrs' },
      ],
    },
    international: {
      backHome: 'Back to Home',
      backCountries: 'All Destinations',
      eyebrow: 'Edunexa International',
      title: 'Study Abroad Destinations',
      subtitle: 'Select a destination country to inspect partnered universities, admission requirements, tuition guidance, and book free counseling.',
      exploreCountry: 'Open Country Portal',
      universitiesCount: 'Partnered Universities',
      visaLabel: 'Visa Track',
      processingLabel: 'Timeline',
      languageLabel: 'Medium / Test',
      overviewHeading: 'Admission Overview',
      requirementsHeading: 'Core Eligibility & Documents',
      universitiesHeading: 'Partnered Universities & Programs',
      searchPlaceholder: 'Search university, city, or program...',
      noUniversities: 'No matching universities found for your filter.',
      tuitionLabel: 'Tuition',
      intakeLabel: 'Intake',
      scholarshipLabel: 'Scholarship',
      selectForCounseling: 'Apply / Request Counseling',
      formTitle: 'Free Admission & Visa Counseling',
      formSubtitle: 'Submit your academic profile and our country specialist will contact you with tailored university options.',
      fullName: 'Full Name',
      phone: 'Phone / WhatsApp Number',
      email: 'Email Address',
      preferredUniversity: 'Preferred University / Program',
      academicBg: 'Last Education & GPA (e.g. HSC 4.80 / BSc 3.45)',
      message: 'Questions or Target Intake',
      submitBtn: 'Submit Counseling Request',
      submittedTitle: 'Counseling Request Received',
      submittedDesc: 'Our international admissions advisor will reach out within 24 hours.',
      submitAnother: 'Submit Another Inquiry',
    },
    store: {
      backHome: 'Back to Home',
      eyebrow: 'Edunexa Store',
      title: 'Curated Tech, Lifestyle & Travel Essentials',
      subtitle: 'Explore authentic electronics, apparel, everyday lifestyle gear, travel equipment, and live shopping drops with fast delivery.',
      allCategories: 'All Items',
      searchPlaceholder: 'Search products, specs, or categories...',
      cartBtn: 'Cart',
      liveBannerTitle: 'Live Shopping Showcase',
      liveBannerDesc: 'Featured live-demonstrated gear with verified studio specs and direct checkout.',
      liveBadge: 'Live Featured',
      inStock: 'In Stock',
      outOfStock: 'Out of Stock',
      addToCart: 'Add to Cart',
      viewDetails: 'Quick View',
      variantLabel: 'Select Option',
      quantityLabel: 'Quantity',
      specsLabel: 'Key Specifications',
      buyNow: 'Buy Now',
      noProducts: 'No products match this category or search query.',
      cartTitle: 'Your Shopping Bag',
      cartEmpty: 'Your shopping bag is currently empty.',
      cartEmptyHint: 'Add electronics, fashion, lifestyle, or travel gear to proceed.',
      subtotal: 'Subtotal',
      delivery: 'Delivery Fee',
      freeDelivery: 'Free',
      freeDeliveryHint: 'Free nationwide delivery on orders over ৳5,000',
      total: 'Total Payable',
      proceedCheckout: 'Proceed to Checkout',
      checkoutTitle: 'Complete Your Order',
      backToCart: 'Back to Cart',
      customerName: 'Recipient Full Name',
      phone: 'Mobile Number',
      city: 'City / District',
      address: 'Full Delivery Address',
      paymentMethod: 'Payment Method',
      cod: 'Cash on Delivery',
      bkash: 'bKash Mobile Payment',
      nagad: 'Nagad Payment',
      card: 'Card / Bank Transfer',
      orderNote: 'Delivery Note (Optional)',
      placeOrder: 'Confirm Order',
      orderConfirmedTitle: 'Order Confirmed',
      orderConfirmedDesc: 'Thank you for shopping with Edunexa Store. Your order is queued for dispatch.',
      orderRef: 'Order Reference',
      continueShopping: 'Continue Shopping',
    },
    jobs: {
      backHome: 'Back to Home',
      backJobs: 'All Work Permits',
      eyebrow: 'Edunexa Global Jobs',
      title: 'International Work Permit Portals',
      subtitle: 'Explore verified overseas employment pathways with transparent salary terms, sector options, and step-by-step permit processing.',
      viewPermit: 'View Permit Details',
      salaryLabel: 'Monthly Salary',
      contractLabel: 'Contract Term',
      processingLabel: 'Processing Time',
      visaLabel: 'Permit Type',
      accommodationLabel: 'Accommodation & Food',
      sectorsHeading: 'Available Job Sectors',
      requirementsHeading: 'Eligibility & Required Documents',
      benefitsHeading: 'Employment Benefits',
      formTitle: 'Work Permit Application & Inquiry',
      formSubtitle: 'Complete the form below to check your eligibility and begin document verification.',
      fullName: 'Applicant Full Name',
      phone: 'Phone / WhatsApp Number',
      email: 'Email Address',
      passportStatus: 'Passport Status',
      passportReady: 'Valid Passport Ready (12+ Months)',
      passportProcessing: 'Applied / Renewing Passport',
      preferredSector: 'Preferred Job Sector',
      experience: 'Work Experience & Skills Summary',
      submitBtn: 'Submit Work Permit Application',
      submittedTitle: 'Application Registered',
      submittedDesc: 'Our global placement coordinator will verify your profile and contact you shortly.',
      submitAnother: 'Submit Another Application',
    },
    admin: {
      backHome: 'Back to Site',
      title: 'Edunexa Dynamic Admin Panel',
      subtitle: 'Manage international countries, universities, store categories, products, work permits, and incoming customer submissions in real time.',
      pinTitle: 'Admin Workspace Access',
      pinDesc: 'Enter the administrator passcode to add, edit, or remove live website content.',
      pinPlaceholder: 'Enter passcode',
      unlockBtn: 'Unlock Admin Panel',
      pinHint: 'Demo Passcode: 1234',
      pinError: 'Incorrect passcode. Please use 1234 for demo access.',
      tabs: {
        countries: 'Countries & Universities',
        store: 'Store & Products',
        jobs: 'Global Jobs',
        submissions: 'Orders & Inquiries',
      },
      resetDefaults: 'Reset Demo Data',
      exportJson: 'Export JSON',
      addCountry: 'Add Country',
      addUniversity: 'Add University',
      addCategory: 'Add Category',
      addProduct: 'Add Product',
      addJob: 'Add Work Permit',
      deleteBtn: 'Delete',
      editBtn: 'Edit',
      saveBtn: 'Save Changes',
      cancelBtn: 'Cancel',
      noItems: 'No records available yet.',
    },
    footer: {
      tagline: 'Integrated gateway for international university admissions, curated commerce, and verified global work permits.',
      addressTitle: 'Corporate Office',
      address: 'House 42, Road 11, Banani, Dhaka 1213, Bangladesh',
      contactTitle: 'Direct Contact',
      portalsTitle: 'Portals',
      socialTitle: 'Connect',
      copyright: '© 2026 Edunexa Global Services. All rights reserved.',
    },
  },
  bn: {
    brand: 'EDUNEXA',
    nav: {
      home: 'হোম',
      international: 'International',
      store: 'Store',
      jobs: 'Global Jobs',
      admin: 'অ্যাডমিন',
    },
    langModal: {
      title: 'আপনার পছন্দের ভাষা নির্বাচন করুন',
      subtitle: 'Edunexa International, Store এবং Global Jobs-এর সম্পূর্ণ সেবা দেখতে English অথবা বাংলা নির্বাচন করুন।',
      englishBtn: 'English',
      englishDesc: 'Continue the full platform in English',
      banglaBtn: 'বাংলা',
      banglaDesc: 'সম্পূর্ণ ওয়েবসাইট বাংলায় দেখুন',
      hint: 'যেকোনো সময় উপরের মেনু থেকে ভাষা পরিবর্তন করতে পারবেন।',
    },
    hero: {
      eyebrow: 'উচ্চশিক্ষা · ই-কমার্স স্টোর · ওয়ার্ক পারমিট',
      title: 'পড়াশোনা, কর্মজীবন ও কেনাকাটা: এক প্ল্যাটফর্মে বিশ্বস্ত সেবা',
      subtitle: 'আপনার প্রয়োজনের সেবাটি বেছে নিন। প্রতিটি সেকশনে আলাদা বিশেষজ্ঞ দল আপনাকে শুরু থেকে শেষ পর্যন্ত সহায়তা করবে।',
      trust1: 'যাচাইকৃত বিশ্ববিদ্যালয় পার্টনার',
      trust2: 'সঠিক ওয়ার্ক পারমিট গাইডলাইন',
      trust3: 'সারাদেশে ক্যাশ অন ডেলিভারি',
    },
    gateway: {
      international: {
        title: 'Edunexa International',
        desc: 'স্টুডেন্ট ভিসা, ইউনিভার্সিটি অ্যাডমিশন, স্কলারশিপ তথ্য ও ফ্রি কাউন্সেলিং।',
        cta: 'ইউনিভার্সিটি দেখুন',
      },
      store: {
        title: 'Edunexa Store',
        desc: 'ইলেকট্রনিক্স, ফ্যাশন, লাইফস্টাইল, ট্রাভেল গিয়ার ও লাইভ শপিং কালেকশন।',
        cta: 'শপ দেখুন',
      },
      jobs: {
        title: 'Edunexa Global Jobs',
        desc: 'বিদেশে বৈধ ওয়ার্ক পারমিট, ডকুমেন্ট প্রসেসিং ও আন্তর্জাতিক ক্যারিয়ারের সুযোগ।',
        cta: 'চাকরি দেখুন',
      },
    },
    homeSections: {
      consultTitle: 'সরাসরি পরামর্শ বা সার্ভিস প্রয়োজন?',
      consultDesc: 'আপনার প্রয়োজন অনুযায়ী উপরের যেকোনো পোর্টালে প্রবেশ করে সরাসরি তথ্য ও আবেদন ফর্ম দেখুন।',
      metrics: [
        { label: 'পার্টনার ইউনিভার্সিটি', value: '৪৫+' },
        { label: 'ওয়ার্ক পারমিট দেশ', value: '৩টি' },
        { label: 'স্টোর ক্যাটাগরি', value: '৫টি' },
        { label: 'সাপোর্ট রেসপন্স', value: '< ২ ঘণ্টা' },
      ],
    },
    international: {
      backHome: 'হোমে ফিরুন',
      backCountries: 'সকল দেশ দেখুন',
      eyebrow: 'Edunexa International',
      title: 'উচ্চশিক্ষার গন্তব্যসমূহ',
      subtitle: 'যেকোনো দেশ সিলেক্ট করে পার্টনার ইউনিভার্সিটি, ভর্তির যোগ্যতা, টিউশন ফি ও ফ্রি কাউন্সেলিং ফর্ম দেখুন।',
      exploreCountry: 'পোর্টালে প্রবেশ করুন',
      universitiesCount: 'পার্টনার ইউনিভার্সিটি',
      visaLabel: 'ভিসা ক্যাটাগরি',
      processingLabel: 'সময়সীমা',
      languageLabel: 'মাধ্যম / পরীক্ষা',
      overviewHeading: 'ভর্তি ও ভিসা পরিচিতি',
      requirementsHeading: 'প্রাথমিক যোগ্যতা ও প্রয়োজনীয় কাগজপত্র',
      universitiesHeading: 'পার্টনার ইউনিভার্সিটি ও প্রোগ্রাম তালিকা',
      searchPlaceholder: 'ইউনিভার্সিটি, শহর বা প্রোগ্রাম খুঁজুন...',
      noUniversities: 'আপনার খোঁজা তথ্য অনুযায়ী কোনো ইউনিভার্সিটি পাওয়া যায়নি।',
      tuitionLabel: 'টিউশন ফি',
      intakeLabel: 'ইনটেক',
      scholarshipLabel: 'স্কলারশিপ',
      selectForCounseling: 'অ্যাডমিশন / কাউন্সেলিং ফর্ম',
      formTitle: 'ফ্রি অ্যাডমিশন ও ভিসা কাউন্সেলিং ফর্ম',
      formSubtitle: 'আপনার শিক্ষাগত তথ্য জমা দিন—আমাদের দেশের অভিজ্ঞ কাউন্সেলর আপনার সাথে যোগাযোগ করবেন।',
      fullName: 'পূর্ণ নাম',
      phone: 'মোবাইল / হোয়াটসঅ্যাপ নম্বর',
      email: 'ইমেইল ঠিকানা',
      preferredUniversity: 'পছন্দের ইউনিভার্সিটি / প্রোগ্রাম',
      academicBg: 'সর্বশেষ শিক্ষাগত যোগ্যতা ও জিপিএ (যেমন: HSC 4.80)',
      message: 'প্রশ্ন বা পছন্দের ইনটেক',
      submitBtn: 'কাউন্সেলিং অনুরোধ পাঠান',
      submittedTitle: 'আপনার অনুরোধ সফলভাবে জমা হয়েছে',
      submittedDesc: 'আমাদের ইন্টারন্যাশনাল অ্যাডমিশন টিম ২৪ ঘণ্টার মধ্যে যোগাযোগ করবে।',
      submitAnother: 'নতুন আবেদন করুন',
    },
    store: {
      backHome: 'হোমে ফিরুন',
      eyebrow: 'Edunexa Store',
      title: 'আধুনিক টেক, লাইফস্টাইল ও ট্রাভেল শপ',
      subtitle: 'যাচাইকৃত ইলেকট্রনিক্স, ফ্যাশন, লাইফস্টাইল, ট্রাভেল সরঞ্জাম এবং লাইভ শপিংয়ের বিশেষ পণ্য অর্ডার করুন।',
      allCategories: 'সব পণ্য',
      searchPlaceholder: 'পণ্য, ব্র্যান্ড বা ক্যাটাগরি খুঁজুন...',
      cartBtn: 'কার্ট',
      liveBannerTitle: 'লাইভ শপিং শোকেস',
      liveBannerDesc: 'লাইভ ডেমো সহ বিশেষ ফিচার্ড পণ্য—সরাসরি দেখে দ্রুত অর্ডার করুন।',
      liveBadge: 'লাইভ ফিচার্ড',
      inStock: 'স্টকে আছে',
      outOfStock: 'স্টক শেষ',
      addToCart: 'কার্টে যোগ করুন',
      viewDetails: 'বিস্তারিত দেখুন',
      variantLabel: 'ভ্যারিয়েন্ট নির্বাচন',
      quantityLabel: 'পরিমাণ',
      specsLabel: 'মূল বৈশিষ্ট্য',
      buyNow: 'এখনই কিনুন',
      noProducts: 'এই ক্যাটাগরি বা সার্চে কোনো পণ্য পাওয়া যায়নি।',
      cartTitle: 'আপনার শপিং কার্ট',
      cartEmpty: 'আপনার কার্টে এখনো কোনো পণ্য নেই।',
      cartEmptyHint: 'অর্ডার করতে ইলেকট্রনিক্স, ফ্যাশন বা লাইফস্টাইল পণ্য যোগ করুন।',
      subtotal: 'সাবটোটাল',
      delivery: 'ডেলিভারি চার্জ',
      freeDelivery: 'ফ্রি',
      freeDeliveryHint: '৳৫,০০০ টাকার বেশি অর্ডারে সারাদেশে ফ্রি ডেলিভারি',
      total: 'মোট মূল্য',
      proceedCheckout: 'চেকআউট করুন',
      checkoutTitle: 'অর্ডার সম্পন্ন করুন',
      backToCart: 'কার্টে ফিরুন',
      customerName: 'ক্রেতার পূর্ণ নাম',
      phone: 'মোবাইল নম্বর',
      city: 'শহর / জেলা',
      address: 'পূর্ণ ডেলিভারি ঠিকানা',
      paymentMethod: 'পেমেন্ট মাধ্যম',
      cod: 'ক্যাশ অন ডেলিভারি (COD)',
      bkash: 'বিকাশ (bKash)',
      nagad: 'নগদ (Nagad)',
      card: 'কার্ড / ব্যাংক ট্রান্সফার',
      orderNote: 'ডেলিভারি নোট (ঐচ্ছিক)',
      placeOrder: 'অর্ডার কনফার্ম করুন',
      orderConfirmedTitle: 'অর্ডার সফলভাবে গৃহীত হয়েছে',
      orderConfirmedDesc: 'Edunexa Store থেকে কেনাকাটার জন্য ধন্যবাদ। আপনার অর্ডারটি প্রসেসিংয়ে আছে।',
      orderRef: 'অর্ডার নম্বর',
      continueShopping: 'আরও কেনাকাটা করুন',
    },
    jobs: {
      backHome: 'হোমে ফিরুন',
      backJobs: 'সকল ওয়ার্ক পারমিট',
      eyebrow: 'Edunexa Global Jobs',
      title: 'আন্তর্জাতিক ওয়ার্ক পারমিট পোর্টাল',
      subtitle: 'স্বচ্ছ বেতন কাঠামো, কাজের সেক্টর এবং ধাপে ধাপে ভিসা প্রসেসিং তথ্যসহ বিদেশে বৈধ কাজের সুযোগ।',
      viewPermit: 'বিস্তারিত দেখুন',
      salaryLabel: 'মাসিক বেতন',
      contractLabel: 'চুক্তির মেয়াদ',
      processingLabel: 'প্রসেসিং সময়',
      visaLabel: 'পারমিট ধরন',
      accommodationLabel: 'থাকা ও খাওয়া',
      sectorsHeading: 'উপলব্ধ কাজের সেক্টর',
      requirementsHeading: 'যোগ্যতা ও প্রয়োজনীয় ডকুমেন্টস',
      benefitsHeading: 'সুযোগ-সুবিধা',
      formTitle: 'ওয়ার্ক পারমিট আবেদন ও ইনকোয়ারি ফর্ম',
      formSubtitle: 'আপনার যোগ্যতা যাচাই ও প্রাথমিক প্রসেসিং শুরু করতে নিচের ফর্মটি পূরণ করুন।',
      fullName: 'আবেদনকারীর পূর্ণ নাম',
      phone: 'মোবাইল / হোয়াটসঅ্যাপ নম্বর',
      email: 'ইমেইল ঠিকানা',
      passportStatus: 'পাসপোর্টের অবস্থা',
      passportReady: 'বৈধ পাসপোর্ট আছে (১২+ মাস মেয়াদ)',
      passportProcessing: 'আবেদনকৃত / রিনিউ চলছে',
      preferredSector: 'পছন্দের কাজের সেক্টর',
      experience: 'কাজের অভিজ্ঞতা ও দক্ষতার বিবরণ',
      submitBtn: 'আবেদন জমা দিন',
      submittedTitle: 'আবেদন সফলভাবে নিবন্ধিত হয়েছে',
      submittedDesc: 'আমাদের গ্লোবাল প্লেসমেন্ট টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।',
      submitAnother: 'নতুন আবেদন করুন',
    },
    admin: {
      backHome: 'মূল সাইটে ফিরুন',
      title: 'Edunexa ডায়নামিক অ্যাডমিন প্যানেল',
      subtitle: 'অ্যাডমিন প্যানেল থেকে রিয়েল-টাইমে দেশ, ইউনিভার্সিটি, স্টোর ক্যাটাগরি, পণ্য ও ওয়ার্ক পারমিট যোগ বা আপডেট করুন।',
      pinTitle: 'অ্যাডমিন প্যানেল অ্যাক্সেস',
      pinDesc: 'ওয়েবসাইটের কনটেন্ট পরিবর্তন ও আপডেট করতে পাসকোড দিন।',
      pinPlaceholder: 'পাসকোড লিখুন',
      unlockBtn: 'প্যানেল খুলুন',
      pinHint: 'ডেমো পাসকোড: 1234',
      pinError: 'পাসকোড সঠিক নয়। ডেমোর জন্য 1234 ব্যবহার করুন।',
      tabs: {
        countries: 'দেশ ও ইউনিভার্সিটি',
        store: 'স্টোর ও পণ্য',
        jobs: 'গ্লোবাল জবস',
        submissions: 'অর্ডার ও আবেদন',
      },
      resetDefaults: 'ডিফল্ট ডাটা রিসেট',
      exportJson: 'JSON ডাউনলোড',
      addCountry: 'নতুন দেশ যোগ করুন',
      addUniversity: 'নতুন ইউনিভার্সিটি যোগ',
      addCategory: 'নতুন ক্যাটাগরি যোগ',
      addProduct: 'নতুন পণ্য যোগ করুন',
      addJob: 'নতুন ওয়ার্ক পারমিট যোগ',
      deleteBtn: 'মুছুন',
      editBtn: 'এডিট',
      saveBtn: 'সংরক্ষণ করুন',
      cancelBtn: 'বাতিল',
      noItems: 'এখনো কোনো তথ্য নেই।',
    },
    footer: {
      tagline: 'আন্তর্জাতিক উচ্চশিক্ষা, কিউরেটেড ই-কমার্স স্টোর এবং যাচাইকৃত বিদেশী ওয়ার্ক পারমিটের সমন্বিত প্ল্যাটফর্ম।',
      addressTitle: 'অফিসের ঠিকানা',
      address: 'বাড়ি ৪২, রোড ১১, বনানী, ঢাকা ১২১৩, বাংলাদেশ',
      contactTitle: 'সরাসরি যোগাযোগ',
      portalsTitle: 'সার্ভিস পোর্টাল',
      socialTitle: 'সোশ্যাল মিডিয়া',
      copyright: '© ২০২৬ Edunexa। সর্বস্বত্ব সংরক্ষিত।',
    },
  },
};
