import React, { useState } from 'react';
import {
  Check,
  PhoneCall,
  Clock,
  Shield,
  CreditCard,
  Zap,
  FileText,
  SearchCheck,
  Rocket,
  Landmark,
  Star,
  ChevronDown,
  ChevronUp,
  MapPin,
  Mail,
  ExternalLink,
  X,
  ArrowRight,
  Building2,
  Users,
  Briefcase,
  Globe,
  CheckCircle2,
} from 'lucide-react';
import { Language } from '../types';
import { BrandLogo } from './BrandLogo';
import { detDepartmentImg, businessHubImg } from '../data/centerOriginalPhotos';
import {
  OFFICIAL_PHONE,
  OFFICIAL_PHONE_TEL,
  getWhatsAppUrl,
  openWhatsApp,
  formatBusinessSetupWhatsAppMessage,
} from '../utils/whatsapp';

interface BusinessSetupLandingPageProps {
  language: Language;
  onLanguageToggle: () => void;
  onNavigateToHome: () => void;
  onNavigatePage?: (page: string) => void;
}

interface PackageTier {
  id: string;
  labelEn: string;
  labelAr: string;
  subtitleEn: string;
  subtitleAr: string;
  priceAed: number;
  visaCountLabelEn: string;
  visaCountLabelAr: string;
  featured?: boolean;
  featuresEn: string[];
  featuresAr: string[];
}

const GOOGLE_REVIEWS_LINK = 'https://share.google/ZfP0R890gVJxn7aG0';

const COUNTRY_CODES = [
  { code: '+971', label: 'UAE (+971)' },
  { code: '+966', label: 'KSA (+966)' },
  { code: '+974', label: 'QAT (+974)' },
  { code: '+965', label: 'KWT (+965)' },
  { code: '+973', label: 'BHR (+973)' },
  { code: '+968', label: 'OMN (+968)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+1', label: 'US/CA (+1)' },
  { code: '+91', label: 'IND (+91)' },
  { code: '+92', label: 'PAK (+92)' },
  { code: '+20', label: 'EGY (+20)' },
  { code: '+', label: 'Other' },
];

const BUSINESS_TYPES = [
  { en: 'E-Commerce / Online Trading', ar: 'التجارة الإلكترونية والمتاجر الرقمية' },
  { en: 'Management / Business Consultancy', ar: 'الاستشارات الإدارية والأعمال' },
  { en: 'General Trading / Import & Export', ar: 'التجارة العامة والاستيراد والتصدير' },
  { en: 'IT / Software / Digital Marketing', ar: 'تقنية المعلومات والتسويق الرقمي' },
  { en: 'Real Estate / Technical Contracting', ar: 'العقارات والمقاولات والخدمات الفنية' },
  { en: 'Freelance / Solo Professional Permit', ar: 'تصريح العمل الحر والمهني المستقل' },
  { en: 'Restaurant / Hospitality / Retail', ar: 'المطاعم والضيافة وتجارة التجزئة' },
  { en: 'Other Commercial / Professional Activity', ar: 'نشاط تجاري أو مهني آخر' },
];

const START_TIMELINES = [
  { en: 'Immediately (This Week)', ar: 'فوراً (خلال هذا الأسبوع)' },
  { en: 'Within 2 – 4 Weeks', ar: 'خلال أسبوعين إلى شهر' },
  { en: 'Within 1 – 3 Months', ar: 'خلال 1 إلى 3 أشهر' },
  { en: 'Just Exploring Options & Costs', ar: 'أستكشف الخيارات والتكاليف حالياً' },
];

const STARTER_LICENSE_PACKAGE: PackageTier = {
  id: 'fz-0-visa',
  labelEn: 'Free Zone License — 0 Visa Starter',
  labelAr: 'رخصة المنطقة الحرة — بدون تأشيرة',
  subtitleEn: 'Ideal for founders who already hold a UAE residency visa or operate remotely',
  subtitleAr: 'مثالية لرواد الأعمال الحاصلين على إقامة سارية أو العاملين عن بُعد',
  priceAed: 3838,
  visaCountLabelEn: '0 Visa Allocation (License Only)',
  visaCountLabelAr: 'بدون تأشيرة (رخصة تجارية فقط)',
  featuresEn: [
    'UAE Business Trade License (100% Ownership)',
    'Multiple Business Activities Eligible',
    'Fast-Track License Issuance in 60 Mins',
    'Digital Lease / Business Address Included',
    'Dedicated Dubai Business Setup Advisor',
    'No Hidden Charges',
  ],
  featuresAr: [
    'رخصة تجارية إماراتية (تملك أجنبي 100%)',
    'إمكانية إضافة عدة أنشطة تجارية',
    'إصدار سريع للرخصة خلال 60 دقيقة',
    'عنوان عمل وعقد إيجار رقمي معتمد',
    'مستشار مخصص لتأسيس الشركات في الكرامة',
    'بدون أي رسوم مخفية',
  ],
};

const VISA_PACKAGES: PackageTier[] = [
  {
    id: 'fz-1-visa',
    labelEn: 'Free Zone License',
    labelAr: 'رخصة المنطقة الحرة',
    subtitleEn: '1 Visa Package',
    subtitleAr: 'باقة تأشيرة واحدة',
    priceAed: 7999,
    visaCountLabelEn: '1 Residency Visa Assistance',
    visaCountLabelAr: 'إجراءات تأشيرة إقامة واحدة',
    featuresEn: [
      '1 Residency Visa Assistance',
      'Establishment Card',
      'Emirates ID Typing and Medical',
      'E-channel Registration',
      'Co-working Facility',
      'No Hidden Charges',
    ],
    featuresAr: [
      'إجراءات تأشيرة إقامة واحدة',
      'بطاقة المنشأة الرسمية',
      'طباعة الهوية الإماراتية والفحص الطبي',
      'تسجيل نظام القنوات الذكية (E-channel)',
      'مساحة عمل مشتركة معتمدة',
      'بدون أي رسوم مخفية',
    ],
  },
  {
    id: 'fz-2-visas',
    labelEn: 'Free Zone License',
    labelAr: 'رخصة المنطقة الحرة',
    subtitleEn: '2 Visas Package · Most Popular',
    subtitleAr: 'باقة تأشيرتين · الأكثر طلباً',
    priceAed: 12999,
    visaCountLabelEn: '2 Residency Visa Assistance',
    visaCountLabelAr: 'إجراءات تأشيرتي إقامة',
    featured: true,
    featuresEn: [
      '2 Residency Visa Assistance',
      'Establishment Card',
      'Emirates ID Typing and Medical',
      'E-channel Registration',
      'Co-working Facility',
      'No Hidden Charges',
    ],
    featuresAr: [
      'إجراءات تأشيرتي إقامة',
      'بطاقة المنشأة الرسمية',
      'طباعة الهوية الإماراتية والفحص الطبي',
      'تسجيل نظام القنوات الذكية (E-channel)',
      'مساحة عمل مشتركة معتمدة',
      'بدون أي رسوم مخفية',
    ],
  },
  {
    id: 'fz-3-visas',
    labelEn: 'Free Zone License',
    labelAr: 'رخصة المنطقة الحرة',
    subtitleEn: '3 Visas Package',
    subtitleAr: 'باقة 3 تأشيرات',
    priceAed: 15999,
    visaCountLabelEn: '3 Residency Visa Assistance',
    visaCountLabelAr: 'إجراءات 3 تأشيرات إقامة',
    featuresEn: [
      '3 Residency Visa Assistance',
      'Establishment Card',
      'Emirates ID Typing and Medical',
      'E-channel Registration',
      'Co-working Facility',
      'No Hidden Charges',
    ],
    featuresAr: [
      'إجراءات 3 تأشيرات إقامة',
      'بطاقة المنشأة الرسمية',
      'طباعة الهوية الإماراتية والفحص الطبي',
      'تسجيل نظام القنوات الذكية (E-channel)',
      'مساحة عمل مشتركة معتمدة',
      'بدون أي رسوم مخفية',
    ],
  },
];

const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Ibrahim Arman',
    roleEn: 'Founder, Digital Consultancy Firm',
    roleAr: 'مؤسس شركة استشارات رقمية',
    initials: 'IA',
    quoteEn:
      'Emirates Business Center made setting up my digital consultancy firm effortless. Their team guided me through trade name approval, licensing, and residency medical under one roof with total professionalism. Highly recommended.',
    quoteAr:
      'جعل مركز الإمارات للأعمال تأسيس شركتي الاستشارية الرقمية في غاية السهولة. رافقني الفريق في حجز الاسم التجاري والرخصة والفحص الطبي تحت سقف واحد باحترافية عالية.',
  },
  {
    id: 't2',
    name: 'Omer Baloush',
    roleEn: 'Managing Director, General Trading LLC',
    roleAr: 'المدير العام، شركة تجارة عامة ذ.م.م',
    initials: 'OB',
    quoteEn:
      'My business setup experience was smooth and completely transparent. The consultants in Al Karama were cooperative, explained every government step upfront, and delivered our trade license much faster than expected.',
    quoteAr:
      'كانت تجربتي في تأسيس الشركة سلسة وواضحة تماماً. فريق المستشارين في الكرامة متعاون للغاية، وتم إصدار الرخصة التجارية أسرع بكثير مما توقعت.',
  },
  {
    id: 't3',
    name: 'Shiny John',
    roleEn: 'Director, E-Commerce & Corporate Services',
    roleAr: 'مديرة شركة تجارة إلكترونية وخدمات شركات',
    initials: 'SJ',
    quoteEn:
      'Outstanding service with an organized, all-in-one approach. Having trade licensing, establishment card, Emirates ID typing, and medical fitness handled in the same building saved us weeks of paperwork.',
    quoteAr:
      'خدمة ممتازة ومنظمة للغاية. إنجاز الرخصة التجارية وبطاقة المنشأة والهوية الإماراتية والفحص الطبي في نفس المبنى وفر علينا أسابيع من المعاملات.',
  },
];

const SETUP_FAQS = [
  {
    qEn: 'What is included in the AED 3,838 offer versus the AED 7,999 – 15,999 packages?',
    qAr: 'ما الفرق بين عرض 3,838 درهم وباقات 7,999 إلى 15,999 درهم؟',
    aEn: 'AED 3,838 covers the UAE Free Zone Business License (0-visa starter package) with 100% foreign ownership—ideal if you already have UAE residency or do not need a visa yet. The AED 7,999 (1 visa), AED 12,999 (2 visas), and AED 15,999 (3 visas) packages bundle your Free Zone license together with residency visa assistance, Establishment Card, Emirates ID typing, medical fitness, E-channel registration, and co-working facility with no hidden charges.',
    aAr: 'يشمل عرض 3,838 درهم الرخصة التجارية في المنطقة الحرة (بدون تأشيرة) بتملك أجنبي 100%. أما باقات 7,999 درهم (تأشيرة واحدة) و12,999 درهم (تأشيرتين) و15,999 درهم (3 تأشيرات) فتتضمن الرخصة التجارية مع تأشيرات الإقامة وبطاقة المنشأة وطباعة الهوية والفحص الطبي وتسجيل القنوات الذكية ومساحة العمل المشتركة دون رسوم مخفية.',
  },
  {
    qEn: 'Can I really launch my Dubai business license in 60 minutes?',
    qAr: 'هل يمكن فعلاً إصدار الرخصة التجارية في دبي خلال 60 دقيقة؟',
    aEn: 'Yes. For standard pre-approved Free Zone and Dubai Mainland (DET) Instant License activities, once your passport copy and trade name selection are verified, our Al Karama licensing specialists submit directly through official portals to issue your trade license within 60 minutes.',
    aAr: 'نعم، للأنشطة المعتمدة مسبقاً في المناطق الحرة والرخصة الفورية من اقتصادية دبي (DET)، بمجرد التحقق من نسخة جواز السفر والاسم التجاري، يقوم فريقنا بإصدار الرخصة خلال 60 دقيقة.',
  },
  {
    qEn: 'Do you handle both UAE Free Zone and Dubai Mainland (DET) company formation?',
    qAr: 'هل تقدمون خدمات التأسيس في المناطق الحرة والبر الرئيسي لدبي (DET) معاً؟',
    aEn: 'Yes. Emirates Business Center (ESS) operates authorized DET licensing desks as well as direct partnerships with leading UAE Free Zones. During your free consultation, our advisor compares Free Zone vs. Dubai Mainland costs, 100% ownership rules, and visa quotas to recommend the best fit.',
    aAr: 'نعم، يضم مركز الإمارات للأعمال منصات معتمدة لدائرة الاقتصاد والسياحة (DET) وشراكات مباشرة مع أبرز المناطق الحرة في الإمارات لتقديم المقارنة الأنسب لنشاطك.',
  },
  {
    qEn: 'Are medical fitness and Emirates ID typing done at your center?',
    qAr: 'هل يتم إجراء الفحص الطبي وطباعة الهوية الإماراتية في نفس المركز؟',
    aEn: 'Yes. Unlike online-only agencies, Emirates Business Center houses on-site DHA Salem Medical Fitness testing, ICP Emirates ID typing, Tasheel/Tawjeeh, Notary Public, and Corporate PRO desks under one roof opposite Karama Post Office in Dubai.',
    aAr: 'نعم، على عكس المكاتب الإلكترونية فقط، يضم مركز الإمارات للأعمال فحص اللياقة الطبية (سالم) وطباعة الهوية الإماراتية وتسهيل والكاتب العدل تحت سقف واحد مقابل بريد الكرامة في دبي.',
  },
  {
    qEn: 'Do you assist with UAE corporate bank account opening and flexible payment options?',
    qAr: 'هل تساعدون في فتح الحساب البنكي للشركة وتوفير خيارات دفع مرنة؟',
    aEn: 'Yes. We provide dedicated guidance to prepare your compliance profile and connect you with leading UAE corporate banks, and we offer flexible payment options to help founders launch smoothly without capital strain.',
    aAr: 'نعم، نوفر إرشاداً كاملاً لتجهيز ملف الامتثال وفتح الحساب البنكي للشركة لدى البنوك الإماراتية الرائدة، مع خيارات دفع مرنة لتسهيل انطلاقة مشروعك.',
  },
];

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={`${className} fill-current shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.301-.15-1.782-.879-2.057-.98-.276-.1-.476-.15-.676.15-.2.301-.776.98-.952 1.18-.175.2-.351.226-.652.075-1.928-.965-3.197-1.724-4.471-3.914-.337-.58-.034-.894.116-1.044.136-.135.301-.351.452-.527.15-.175.2-.301.3-.501.1-.2.05-.376-.025-.526-.075-.15-.676-1.63-.927-2.232-.244-.587-.492-.507-.676-.516-.175-.008-.376-.01-.577-.01-.2 0-.526.075-.802.376-.276.301-1.053 1.028-1.053 2.507 0 1.479 1.078 2.908 1.228 3.109.15.2 2.122 3.24 5.141 4.544 2.155.93 2.998.988 4.07.828.653-.098 1.782-.728 2.033-1.431.251-.703.251-1.305.176-1.431-.076-.126-.276-.201-.577-.352z" />
  </svg>
);

const pushLeadEvent = (eventName: string, payload: Record<string, unknown>) => {
  try {
    const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: eventName,
      landing_page: '/Business-setup-dubai',
      ...payload,
    });
  } catch {
    // Safe fallback
  }
};

export const BusinessSetupLandingPage: React.FC<BusinessSetupLandingPageProps> = ({
  language,
  onLanguageToggle,
  onNavigateToHome,
  onNavigatePage,
}) => {
  const isAr = language === 'ar';

  // Hero Consultation Form State
  const [heroForm, setHeroForm] = useState({
    name: '',
    countryCode: '+971',
    phone: '',
    email: '',
    businessType: '',
    startTimeline: '',
  });
  const [heroError, setHeroError] = useState('');
  const [heroSubmittedWaUrl, setHeroSubmittedWaUrl] = useState<string | null>(null);

  // Offer Modal State
  const [selectedOffer, setSelectedOffer] = useState<PackageTier | null>(null);
  const [offerForm, setOfferForm] = useState({ name: '', countryCode: '+971', phone: '', email: '', notes: '' });
  const [offerError, setOfferError] = useState('');
  const [offerSubmittedWaUrl, setOfferSubmittedWaUrl] = useState<string | null>(null);

  // FAQ Accordion State
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHeroError('');

    if (!heroForm.name.trim()) {
      setHeroError(isAr ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full name.');
      return;
    }
    const cleanPhone = heroForm.phone.replace(/[^\d]/g, '');
    if (cleanPhone.length < 7) {
      setHeroError(isAr ? 'يرجى إدخال رقم هاتف / واتساب صحيح.' : 'Please enter a valid phone / WhatsApp number.');
      return;
    }
    if (!validateEmail(heroForm.email)) {
      setHeroError(isAr ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.');
      return;
    }
    if (!heroForm.businessType) {
      setHeroError(isAr ? 'يرجى اختيار نوع النشاط التجاري.' : 'Please select the type of business you are planning.');
      return;
    }
    if (!heroForm.startTimeline) {
      setHeroError(isAr ? 'يرجى اختيار الموعد المتوقع للبدء.' : 'Please select when you plan to start.');
      return;
    }

    const fullPhone = `${heroForm.countryCode} ${heroForm.phone.trim()}`;
    const msg = formatBusinessSetupWhatsAppMessage({
      source: 'Hero Consultation Form',
      name: heroForm.name.trim(),
      phone: fullPhone,
      email: heroForm.email.trim(),
      businessType: heroForm.businessType,
      startTimeline: heroForm.startTimeline,
    });
    const waUrl = getWhatsAppUrl(msg);

    pushLeadEvent('business_setup_lead', {
      lead_source: 'hero_form',
      business_type: heroForm.businessType,
      start_timeline: heroForm.startTimeline,
    });

    setHeroSubmittedWaUrl(waUrl);
    openWhatsApp(msg);
  };

  const openPackageModal = (pkg: PackageTier) => {
    setSelectedOffer(pkg);
    setOfferError('');
    setOfferSubmittedWaUrl(null);
  };

  const handleOfferModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOffer) return;
    setOfferError('');

    if (!offerForm.name.trim()) {
      setOfferError(isAr ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full name.');
      return;
    }
    const cleanPhone = offerForm.phone.replace(/[^\d]/g, '');
    if (cleanPhone.length < 7) {
      setOfferError(isAr ? 'يرجى إدخال رقم هاتف / واتساب صحيح.' : 'Please enter a valid phone / WhatsApp number.');
      return;
    }
    if (offerForm.email.trim() && !validateEmail(offerForm.email)) {
      setOfferError(isAr ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.');
      return;
    }

    const packageTitle = `${selectedOffer.labelEn} (${selectedOffer.subtitleEn}) — AED ${selectedOffer.priceAed.toLocaleString()}`;
    const msg = formatBusinessSetupWhatsAppMessage({
      source: 'Package Offer Inquiry',
      name: offerForm.name.trim(),
      phone: `${offerForm.countryCode} ${offerForm.phone.trim()}`,
      email: offerForm.email.trim() || undefined,
      selectedPackage: packageTitle,
      visaCount: selectedOffer.visaCountLabelEn,
      estimatedTotalAed: selectedOffer.priceAed,
      notes: offerForm.notes.trim() || undefined,
    });
    const waUrl = getWhatsAppUrl(msg);

    pushLeadEvent('business_setup_package_lead', {
      package_id: selectedOffer.id,
      package_price_aed: selectedOffer.priceAed,
    });

    setOfferSubmittedWaUrl(waUrl);
    openWhatsApp(msg);
  };

  const directConsultationWaUrl = getWhatsAppUrl(
    isAr
      ? 'مرحباً فريق مركز الإمارات للأعمال، أرغب في الحصول على استشارة مجانية لتأسيس شركة في دبي (عرض ess.ae/Business-setup-dubai).'
      : 'Hello Emirates Business Center (ESS), I would like a free consultation for Dubai Business Setup (from ess.ae/Business-setup-dubai).'
  );

  return (
    <div className="min-h-screen bg-[#F8FAFA] text-[#1E2528] pb-20 sm:pb-16">
      {/* Focused 3-Zone Top Bar (BrandLogo — 5 Single-Line Anchor Links — 1 Primary Action) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={onNavigateToHome}
            className="flex items-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128B94] rounded-lg"
            aria-label="Emirates Business Center — Emirates Secretarial Services Home"
          >
            <BrandLogo variant="compact" />
          </button>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700">
            <button
              type="button"
              onClick={() => scrollToSection('packages')}
              className="hover:text-[#128B94] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isAr ? 'الباقات والأسعار' : 'Packages'}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('process')}
              className="hover:text-[#128B94] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isAr ? 'خطوات التأسيس' : 'How It Works'}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('why-us')}
              className="hover:text-[#128B94] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isAr ? 'لماذا نحن' : 'Why ESS'}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('reviews')}
              className="hover:text-[#128B94] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isAr ? 'آراء العملاء' : 'Testimonials'}
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('consultation-form')}
              className="px-4 sm:px-5 py-2.5 rounded-lg bg-[#01403F] hover:bg-[#128B94] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isAr ? 'استشارة مجانية' : 'Get Free Consultation'}
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION: Offer + Trust Proof + Above-the-Fold Lead Form */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#012E2E] via-[#01403F] to-[#0B676D] text-white">
        {/* Authentic Center Architectural Backdrop with Measured Contrast Scrim */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={detDepartmentImg}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-15"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#012A2A]/95 via-[#01403F]/90 to-[#085358]/85" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          {/* Quiet Utility Line (Metadata + Language Switcher) */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/15 mb-8 lg:mb-10">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-teal-100/90 font-medium">
              <span>{isAr ? 'مركز الإمارات للأعمال — الإمارات لخدمات رجال الأعمال' : 'Emirates Business Center — ESS'}</span>
              <span aria-hidden="true">·</span>
              <span>{isAr ? 'الكرامة، دبي' : 'Al Karama, Dubai'}</span>
              <span aria-hidden="true">·</span>
              <span>{isAr ? 'تأسس عام 2013' : 'Est. 2013'}</span>
            </div>
            <button
              type="button"
              onClick={onLanguageToggle}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-100 hover:text-white transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Value Proposition, Price Anchor & Proof */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.08] text-balance">
                  {isAr ? 'المركز رقم #1 لتأسيس الشركات في الإمارات' : '#1 Business Setup in UAE'}
                </h1>

                <p className="text-base sm:text-lg text-teal-50/90 leading-relaxed max-w-2xl">
                  {isAr
                    ? 'ابدأ مشروعك في دبي والإمارات مع مركز الإمارات للأعمال (ESS) لإنجاز سريع وسلس ودعم متخصص تحت سقف واحد.'
                    : 'Start your business in Dubai, UAE with Emirates Business Center (ESS) for fast, hassle-free setup and expert support.'}
                </p>

                {/* Price Anchor Block (Reconciled transparently with 0-visa Free Zone offer) */}
                <div className="pt-2 flex flex-wrap items-baseline gap-x-5 gap-y-2">
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-teal-200 tracking-wide">
                      {isAr ? 'تبدأ الرخصة التجارية من' : 'From Just'}
                    </div>
                    <div className="flex items-baseline gap-2.5 tabular-nums">
                      <span className="text-xl sm:text-2xl font-bold text-teal-200">AED</span>
                      <span className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight">3,838</span>
                    </div>
                  </div>
                  <div className="text-xs sm:text-sm text-teal-100/85 max-w-xs leading-snug">
                    {isAr
                      ? 'رخصة المنطقة الحرة (بدون تأشيرة · تملك 100%). باقات الإقامة تبدأ من 7,999 درهم.'
                      : 'UAE Free Zone License (0 Visa · 100% Ownership). Visa-inclusive packages from AED 7,999.'}
                  </div>
                </div>

                {/* 3 Key Highlights Strip (Matching competitor's 3-column divider strip) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15 rtl:sm:divide-x-reverse border-y border-white/15 py-5">
                  <div className="flex items-center gap-3 pb-3 sm:pb-0 sm:pe-4">
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <CreditCard className="w-5 h-5 text-teal-200" />
                    </div>
                    <div className="text-sm font-bold text-white leading-snug">
                      {isAr ? 'خيارات دفع مرنة' : 'Flexible Payment Option'}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 py-3 sm:py-0 sm:px-4">
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <Zap className="w-5 h-5 text-teal-200" />
                    </div>
                    <div className="text-sm font-bold text-white leading-snug">
                      {isAr ? 'إجراءات سريعة ومباشرة' : 'Fast Processing'}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pt-3 sm:pt-0 sm:ps-4">
                    <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-teal-200" />
                    </div>
                    <div className="text-sm font-bold text-white leading-snug">
                      {isAr ? 'تأسيس الشركة في 60 دقيقة' : 'Business Setup in 60 mins'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Google Trust Proof + Direct WhatsApp & Call CTAs */}
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  <span className="font-bold text-white">
                    {isAr ? 'الأعلى تقييماً لخدمات تأسيس الشركات في الإمارات' : 'Top Rated Business Setup Center in UAE'}
                  </span>
                  <span className="text-white/30" aria-hidden="true">|</span>
                  <a
                    href={GOOGLE_REVIEWS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-teal-100 hover:text-white transition-colors font-semibold"
                  >
                    <span className="flex items-center gap-0.5 text-amber-300" aria-label="4.8 out of 5 stars">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className="w-4 h-4 fill-amber-300 text-amber-300" />
                      ))}
                    </span>
                    <span className="tabular-nums">4.8/5 Google</span>
                    <span className="underline underline-offset-2 text-xs text-teal-200">
                      {isAr ? '(12,000+ عميل)' : '(12,000+ Clients Served)'}
                    </span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={directConsultationWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => pushLeadEvent('business_setup_whatsapp_click', { location: 'hero_cta' })}
                    className="px-6 py-3.5 rounded-lg bg-[#25D366] hover:bg-[#1fb858] text-white font-bold text-sm shadow-md transition-colors inline-flex items-center gap-2.5 whitespace-nowrap"
                  >
                    <WhatsAppGlyph className="w-4 h-4" />
                    <span>{isAr ? 'احصل على استشارة مجانية عبر واتساب' : 'Get Free Consultation on WhatsApp'}</span>
                  </a>

                  <a
                    href={OFFICIAL_PHONE_TEL}
                    onClick={() => pushLeadEvent('business_setup_call_click', { location: 'hero_cta' })}
                    className="px-5 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <PhoneCall className="w-4 h-4 text-teal-200 shrink-0" />
                    <span dir="ltr">{OFFICIAL_PHONE}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: High-Converting Lead Capture Form */}
            <div id="consultation-form" className="lg:col-span-5 scroll-mt-24">
              <div className="bg-white text-[#1E2528] rounded-2xl shadow-xl border border-slate-200/80 p-6 sm:p-8 h-full flex flex-col justify-center">
                <div className="mb-6">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#01403F] leading-snug">
                    {isAr
                      ? 'احصل على استشارة مجانية لتأسيس شركتك الآن!'
                      : 'Get Your Free Business Setup Consultation Now!'}
                  </h2>
                  <p className="text-sm text-slate-600 mt-1.5">
                    {isAr
                      ? 'املأ النموذج ودع مركز الإمارات للأعمال (ESS) يتولى كل شيء!'
                      : 'Fill the form & let Emirates Business Center (ESS) handle it!'}
                  </p>
                </div>

                {heroSubmittedWaUrl ? (
                  <div className="space-y-5 py-4">
                    <div className="p-5 rounded-xl bg-teal-50 border border-teal-200 space-y-2">
                      <div className="flex items-center gap-2 text-[#01403F] font-bold text-base">
                        <CheckCircle2 className="w-5 h-5 text-[#128B94] shrink-0" />
                        <span>
                          {isAr
                            ? 'تم تجهيز طلبك وإرساله إلى واتساب!'
                            : 'Your Consultation Request Is Ready on WhatsApp!'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {isAr
                          ? 'تم فتح محادثة واتساب الرسمية مع كافة تفاصيل مشروعك. إذا لم تفتح تلقائياً، اضغط على الزر أدناه.'
                          : 'Your details have been formatted for our Dubai Business Setup desk. If WhatsApp did not open automatically, click below.'}
                      </p>
                    </div>

                    <a
                      href={heroSubmittedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-5 rounded-lg bg-[#25D366] hover:bg-[#1fb858] text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
                    >
                      <WhatsAppGlyph className="w-4 h-4" />
                      <span>{isAr ? 'فتح وإرسال عبر واتساب الآن' : 'Send Details on WhatsApp Now'}</span>
                    </a>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <a
                        href={OFFICIAL_PHONE_TEL}
                        className="text-xs font-bold text-[#01403F] hover:text-[#128B94] inline-flex items-center gap-1.5"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span dir="ltr">{OFFICIAL_PHONE}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setHeroSubmittedWaUrl(null);
                          setHeroForm({
                            name: '',
                            countryCode: '+971',
                            phone: '',
                            email: '',
                            businessType: '',
                            startTimeline: '',
                          });
                        }}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-800 underline cursor-pointer"
                      >
                        {isAr ? 'إرسال طلب آخر' : 'Submit another inquiry'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleHeroSubmit} className="space-y-4" noValidate>
                    <div>
                      <label htmlFor="bs-name" className="sr-only">
                        {isAr ? 'الاسم الكامل' : 'Name'}
                      </label>
                      <input
                        id="bs-name"
                        type="text"
                        required
                        value={heroForm.name}
                        onChange={(e) => setHeroForm({ ...heroForm, name: e.target.value })}
                        placeholder={isAr ? 'الاسم الكامل' : 'Name'}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                      />
                    </div>

                    <div className="flex gap-2" dir="ltr">
                      <label htmlFor="bs-code" className="sr-only">
                        Country Code
                      </label>
                      <select
                        id="bs-code"
                        value={heroForm.countryCode}
                        onChange={(e) => setHeroForm({ ...heroForm, countryCode: e.target.value })}
                        className="w-32 shrink-0 px-2.5 py-3 rounded-lg border border-slate-300 bg-slate-50 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <label htmlFor="bs-phone" className="sr-only">
                        Phone Number
                      </label>
                      <input
                        id="bs-phone"
                        type="tel"
                        required
                        value={heroForm.phone}
                        onChange={(e) => setHeroForm({ ...heroForm, phone: e.target.value })}
                        placeholder={isAr ? 'رقم الهاتف / واتساب (50 123 4567)' : '50 123 4567'}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                      />
                    </div>

                    <div>
                      <label htmlFor="bs-email" className="sr-only">
                        {isAr ? 'البريد الإلكتروني' : 'Email'}
                      </label>
                      <input
                        id="bs-email"
                        type="email"
                        required
                        value={heroForm.email}
                        onChange={(e) => setHeroForm({ ...heroForm, email: e.target.value })}
                        placeholder={isAr ? 'البريد الإلكتروني' : 'Email'}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                      />
                    </div>

                    <div>
                      <label htmlFor="bs-type" className="sr-only">
                        {isAr ? 'ما نوع النشاط التجاري الذي تخطط له؟' : 'What type of business are you planning?'}
                      </label>
                      <select
                        id="bs-type"
                        required
                        value={heroForm.businessType}
                        onChange={(e) => setHeroForm({ ...heroForm, businessType: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                      >
                        <option value="">
                          {isAr ? 'ما نوع النشاط التجاري الذي تخطط له؟' : 'What type of business are you planning?'}
                        </option>
                        {BUSINESS_TYPES.map((bt) => (
                          <option key={bt.en} value={bt.en}>
                            {isAr ? bt.ar : bt.en}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="bs-timeline" className="sr-only">
                        {isAr ? 'متى تخطط للبدء؟' : 'When are you planning to start?'}
                      </label>
                      <select
                        id="bs-timeline"
                        required
                        value={heroForm.startTimeline}
                        onChange={(e) => setHeroForm({ ...heroForm, startTimeline: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                      >
                        <option value="">
                          {isAr ? 'متى تخطط للبدء؟' : 'When are you planning to start?'}
                        </option>
                        {START_TIMELINES.map((tl) => (
                          <option key={tl.en} value={tl.en}>
                            {isAr ? tl.ar : tl.en}
                          </option>
                        ))}
                      </select>
                    </div>

                    {heroError && (
                      <p role="alert" className="text-xs font-semibold text-rose-600">
                        {heroError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-lg bg-gradient-to-r from-[#01403F] to-[#128B94] hover:from-[#013231] hover:to-[#0f747c] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <WhatsAppGlyph className="w-4 h-4" />
                      <span>{isAr ? 'إرسال الطلب عبر واتساب' : 'Submit & Get Free Quote'}</span>
                    </button>

                    <p className="text-[11px] text-slate-500 text-center">
                      {isAr
                        ? 'رد فوري عبر واتساب خلال دقائق · بياناتك محمية بسرية تامة'
                        : 'Instant WhatsApp response from our Dubai desk · Zero spam'}
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PACKAGES SECTION: Transparent AED 3,838 Starter + 3 Visa-Bundled Free Zone Packages */}
      <section id="packages" className="py-16 sm:py-20 bg-white border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2.5">
            <p className="text-xs sm:text-sm font-bold text-[#128B94] tracking-wide">
              {isAr ? 'باقات واضحة وشفافة · بدون رسوم مخفية' : 'Transparent UAE Packages · Zero Hidden Fees'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#01403F] tracking-tight text-balance">
              {isAr ? 'هل تخطط لتأسيس شركة في دبي، الإمارات؟' : 'Planning To Start a Business in Dubai, UAE?'}
            </h2>
            <p className="text-base text-slate-600">
              {isAr ? 'استكشف أفضل باقة تناسب نشاطك التجاري.' : 'Explore Your Best Package.'}
            </p>
          </div>

          {/* 3 Visa-Bundled Packages Grid (Matching Competitor's Exact 7,999 / 12,999 / 15,999 Ladder in ESS Brand Colors) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {VISA_PACKAGES.map((pkg) => {
              const isFeatured = Boolean(pkg.featured);
              return (
                <div
                  key={pkg.id}
                  className={`rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                    isFeatured
                      ? 'bg-gradient-to-b from-[#01403F] to-[#085A5D] text-white shadow-xl border border-[#128B94]/40'
                      : 'bg-white text-[#1E2528] shadow-sm border border-slate-200'
                  }`}
                >
                  <div>
                    {/* Top Card Header Bar */}
                    <div
                      className={`px-6 py-4 text-center border-b ${
                        isFeatured
                          ? 'bg-white text-[#01403F] border-slate-100'
                          : 'bg-[#01403F] text-white border-[#01403F]'
                      }`}
                    >
                      <h3 className="text-lg font-extrabold tracking-tight">
                        {isAr ? pkg.labelAr : pkg.labelEn}
                      </h3>
                      <p
                        className={`text-xs font-semibold mt-0.5 ${
                          isFeatured ? 'text-[#128B94]' : 'text-teal-200'
                        }`}
                      >
                        {isAr ? pkg.subtitleAr : pkg.subtitleEn}
                      </p>
                    </div>

                    {/* Price & Features Body */}
                    <div className="p-6 sm:p-8">
                      <div className="text-center pb-6 mb-6 border-b border-current/10 tabular-nums">
                        <div className="inline-flex items-baseline gap-1.5">
                          <span
                            className={`text-4xl sm:text-5xl font-extrabold tracking-tight ${
                              isFeatured ? 'text-white' : 'text-[#01403F]'
                            }`}
                          >
                            {pkg.priceAed.toLocaleString()}
                          </span>
                          <span
                            className={`text-base font-bold ${
                              isFeatured ? 'text-teal-200' : 'text-[#128B94]'
                            }`}
                          >
                            AED
                          </span>
                        </div>
                      </div>

                      <ul className="space-y-3.5 text-sm">
                        {(isAr ? pkg.featuresAr : pkg.featuresEn).map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <Check
                              className={`w-4 h-4 mt-0.5 shrink-0 ${
                                isFeatured ? 'text-teal-300' : 'text-[#128B94]'
                              }`}
                            />
                            <span className={isFeatured ? 'text-teal-50/95 font-medium' : 'text-slate-700 font-medium'}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="px-6 sm:px-8 pb-7 pt-2 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => openPackageModal(pkg)}
                      className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm transition-colors cursor-pointer ${
                        isFeatured
                          ? 'bg-white text-[#01403F] hover:bg-teal-50 shadow-md'
                          : 'bg-[#01403F] text-white hover:bg-[#128B94]'
                      }`}
                    >
                      {isAr ? 'احصل على هذا العرض!' : 'Get This Offer!'}
                    </button>

                    <a
                      href={getWhatsAppUrl(
                        `Hello Emirates Business Center (ESS), I am interested in the ${pkg.labelEn} (${pkg.subtitleEn}) package at AED ${pkg.priceAed.toLocaleString()}. Please share full details.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => pushLeadEvent('business_setup_package_wa', { package_id: pkg.id })}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 ${
                        isFeatured
                          ? 'text-teal-100 hover:bg-white/10'
                          : 'text-[#01403F] hover:bg-teal-50'
                      }`}
                    >
                      <WhatsAppGlyph className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>{isAr ? 'استفسار مباشر عبر واتساب' : 'Chat on WhatsApp About This Offer'}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Transparent Starter License Offer Strip (Reconciles Hero AED 3,838 Offer) */}
          <div className="mt-8 rounded-2xl bg-[#F8FAFA] border border-slate-200 p-6 sm:p-8">
            <div className="grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 space-y-1.5">
                <div className="text-xs font-bold text-[#128B94]">
                  {isAr ? 'عرض الانطلاقة بدون تأشيرة · رخصة فقط' : 'Starter License-Only Offer · 0 Visa Allocation'}
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#01403F]">
                  {isAr ? STARTER_LICENSE_PACKAGE.labelAr : STARTER_LICENSE_PACKAGE.labelEn}
                </h3>
                <p className="text-sm text-slate-600">
                  {isAr ? STARTER_LICENSE_PACKAGE.subtitleAr : STARTER_LICENSE_PACKAGE.subtitleEn}
                </p>
              </div>

              <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-semibold text-slate-700">
                {(isAr ? STARTER_LICENSE_PACKAGE.featuresAr : STARTER_LICENSE_PACKAGE.featuresEn)
                  .slice(0, 4)
                  .map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#128B94] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
              </div>

              <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3">
                <div className="tabular-nums lg:text-right">
                  <div className="text-xs font-semibold text-slate-500">
                    {isAr ? 'تبدأ من' : 'Starting From'}
                  </div>
                  <div className="text-3xl font-extrabold text-[#01403F]">
                    3,838 <span className="text-sm font-bold text-[#128B94]">AED</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => openPackageModal(STARTER_LICENSE_PACKAGE)}
                  className="px-6 py-3 rounded-xl bg-[#128B94] hover:bg-[#01403F] text-white font-bold text-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  {isAr ? 'احصل على عرض 3,838 درهم' : 'Get AED 3,838 Offer'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-STEP PROCESS SECTION */}
      <section id="process" className="py-16 sm:py-20 bg-white border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2.5">
            <p className="text-xs sm:text-sm font-bold text-[#128B94]">
              {isAr ? 'رحلة تأسيس مبسطة من 4 خطوات' : '4-Step Company Formation Process'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#01403F] tracking-tight text-balance">
              {isAr
                ? 'تأسيس شركة في الإمارات أصبح سريعاً وسهلاً مع فريقنا!'
                : 'Setting Up a Company in the UAE made Quick & Easy with Our Assistance!'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                stepEn: 'Step 1',
                stepAr: 'الخطوة 1',
                titleEn: 'Submit your documents',
                titleAr: 'قدّم مستنداتك الأساسية',
                descEn: 'Share your passport copy and basic founder details securely via WhatsApp or at our Al Karama center.',
                descAr: 'شارك نسخة جواز السفر وبيانات المؤسس عبر واتساب أو مباشرة في مركزنا بالكرامة.',
                icon: FileText,
              },
              {
                num: '02',
                stepEn: 'Step 2',
                stepAr: 'الخطوة 2',
                titleEn: 'Verify Business Name & Activity',
                titleAr: 'التحقق من الاسم والنشاط التجاري',
                descEn: 'We check trade name availability, match exact DET or Free Zone activities, and secure initial approval.',
                descAr: 'نتحقق فوراً من توفر الاسم التجاري ومطابقة الأنشطة والحصول على الموافقة المبدئية.',
                icon: SearchCheck,
              },
              {
                num: '03',
                stepEn: 'Step 3',
                stepAr: 'الخطوة 3',
                titleEn: 'Launch Business in 60 Minutes',
                titleAr: 'أطلق شركتك خلال 60 دقيقة',
                descEn: 'Receive your official UAE trade license, establishment card, and initiate medical & Emirates ID in-house.',
                descAr: 'استلم رخصتك التجارية وبطاقة المنشأة وابدأ الفحص الطبي والهوية الإماراتية في نفس المكان.',
                icon: Rocket,
              },
              {
                num: '04',
                stepEn: 'Step 4',
                stepAr: 'الخطوة 4',
                titleEn: 'Open Your Bank Account',
                titleAr: 'افتح حسابك البنكي للشركة',
                descEn: 'Get dedicated assistance preparing corporate KYC documents and opening your UAE business bank account.',
                descAr: 'احصل على دعم كامل لتجهيز ملف الشركة وفتح الحساب البنكي التجاري في الإمارات.',
                icon: Landmark,
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="p-6 rounded-2xl bg-[#F8FAFA] border border-slate-200 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-[#01403F] text-white flex items-center justify-center">
                        <Icon className="w-5 h-5 text-teal-200" />
                      </div>
                      <span className="text-2xl font-extrabold text-slate-300 tabular-nums">{step.num}</span>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#128B94] mb-1">
                        {isAr ? step.stepAr : step.stepEn}
                      </div>
                      <h3 className="text-lg font-extrabold text-[#01403F] leading-snug">
                        {isAr ? step.titleAr : step.titleEn}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {isAr ? step.descAr : step.descEn}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE EMIRATES BUSINESS CENTER (ESS) — 2-Column Split with Real Center Photo */}
      <section id="why-us" className="py-16 sm:py-20 bg-[#F8FAFA] border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-bold text-[#128B94]">
                  {isAr ? 'مقر فعلي معتمد في دبي منذ 2013' : 'Established Physical Center in Dubai Since 2013'}
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#01403F] tracking-tight text-balance">
                  {isAr ? 'لماذا تختار مركز الإمارات للأعمال (ESS)؟' : 'Why Choose Emirates Business Center (ESS)?'}
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  {isAr
                    ? 'في مركز الإمارات للأعمال (الإمارات لخدمات رجال الأعمال)، نجعل تأسيس شركتك في دبي والإمارات سريعاً وبسيطاً وخالياً من التعقيد. بفضل إرشاد خبرائنا، والأسعار الشفافة، والحلول المصممة خصيصاً لنشاطك، نضمن لك تجربة سلسة من البداية حتى النهاية. سجلنا الحافل بأكثر من 12,000 عميل راضٍ منذ عام 2013 يتحدث عن نفسه — من تأسيس الشركات والتراخيص التجارية إلى الإقامات والفحص الطبي والخدمات البنكية والقانونية تحت سقف واحد.'
                    : 'At Emirates Business Center (Emirates Secretarial Services), we make business setup in Dubai, UAE fast, simple, and hassle-free. With expert guidance, transparent pricing, and tailored solutions, we ensure a smooth process from start to finish. Our proven track record of 12,000+ satisfied clients since 2013 speaks for itself. From company formation and trade licensing to visas, on-site medical fitness, banking, and legal services, we handle it all—so you can focus on growing your business.'}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    icon: Building2,
                    titleEn: 'One-Roof Flagship Hub in Al Karama',
                    titleAr: 'مقر متكامل في قلب الكرامة',
                    descEn: 'Opposite Karama Post Office — DET licensing, medical fitness, ICP ID & notary in one location.',
                    descAr: 'مقابل بريد الكرامة — التراخيص والفحص الطبي والهوية والكاتب العدل في مبنى واحد.',
                  },
                  {
                    icon: Users,
                    titleEn: '12,000+ Satisfied Clients',
                    titleAr: 'أكثر من 12,000 عميل سعيد',
                    descEn: 'Trusted by solo founders, SMEs, and international corporations expanding to Dubai.',
                    descAr: 'موثوق من قبل رواد الأعمال والشركات الصغيرة والمتوسطة والعالمية في دبي.',
                  },
                  {
                    icon: Shield,
                    titleEn: '100% Transparent Pricing',
                    titleAr: 'أسعار واضحة 100%',
                    descEn: 'Clear itemized government and package fees upfront with zero surprise add-ons.',
                    descAr: 'بيان كامل للرسوم والباقات مسبقاً دون أي تكاليف مفاجئة.',
                  },
                  {
                    icon: Briefcase,
                    titleEn: 'End-to-End Post-Setup PRO',
                    titleAr: 'خدمات علاقات حكومية متكاملة',
                    descEn: 'Ongoing renewals, staff visas, Ejari, corporate tax registration, and bank account support.',
                    descAr: 'التجديدات وتأشيرات الموظفين وإيجاري والضرائب المؤسسية ودعم البنوك.',
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5">
                      <div className="flex items-center gap-2.5 text-[#01403F] font-bold text-sm">
                        <Icon className="w-4 h-4 text-[#128B94] shrink-0" />
                        <span>{isAr ? item.titleAr : item.titleEn}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {isAr ? item.descAr : item.descEn}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={directConsultationWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-white font-bold text-sm transition-colors inline-flex items-center gap-2"
                >
                  <WhatsAppGlyph className="w-4 h-4" />
                  <span>{isAr ? 'تحدث مع مستشار التأسيس الآن' : 'Speak With a Setup Advisor on WhatsApp'}</span>
                </a>
                <a
                  href={OFFICIAL_PHONE_TEL}
                  className="px-5 py-3 rounded-xl bg-white hover:bg-teal-50 text-[#01403F] border border-slate-300 font-bold text-sm transition-colors inline-flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4 text-[#128B94]" />
                  <span dir="ltr">{OFFICIAL_PHONE}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-md h-80 lg:h-full min-h-[340px] bg-slate-900">
                <img
                  src={businessHubImg}
                  alt="Emirates Business Center Executive Business Hub & Company Setup Consultation Suite in Dubai"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <div className="text-xs font-bold text-teal-300">
                    {isAr ? 'جناح تأسيس الشركات · الكرامة، دبي' : 'Executive Business Setup Suite · Al Karama, Dubai'}
                  </div>
                  <div className="text-base font-bold leading-snug">
                    {isAr
                      ? 'مقابل بريد الكرامة المركزي — مفتوح الإثنين إلى السبت'
                      : 'Opposite Central Karama Post Office — Open Mon to Sat'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIALS + VERIFIED GOOGLE RATING */}
      <section id="reviews" className="py-16 sm:py-20 bg-white border-b border-slate-200 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-bold text-[#128B94]">
                {isAr ? 'آراء رواد الأعمال والمستثمرين' : 'Verified Entrepreneur Feedback'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#01403F] tracking-tight">
                {isAr ? 'شهادات عملائنا' : 'Client Testimonials'}
              </h2>
            </div>

            <a
              href={GOOGLE_REVIEWS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#F8FAFA] border border-slate-200 hover:border-[#128B94] transition-colors self-start md:self-auto"
            >
              <span className="flex items-center gap-0.5 text-amber-500">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </span>
              <span className="text-sm font-bold text-[#01403F] tabular-nums">4.8 / 5</span>
              <span className="text-xs font-semibold text-slate-600 inline-flex items-center gap-1">
                {isAr ? 'تقييمات Google' : 'Google Reviews'}
                <ExternalLink className="w-3.5 h-3.5 text-[#128B94]" />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="p-6 sm:p-7 rounded-2xl bg-[#F8FAFA] border border-slate-200 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                    "{isAr ? t.quoteAr : t.quoteEn}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-200/80">
                  <div className="w-10 h-10 rounded-full bg-[#01403F] text-white font-bold text-sm flex items-center justify-center shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-[#01403F]">{t.name}</div>
                    <div className="text-xs text-slate-500">{isAr ? t.roleAr : t.roleEn}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS SETUP FAQ SECTION (Addresses competitor's missing FAQ gap) */}
      <section id="faq" className="py-16 sm:py-20 bg-[#F8FAFA] border-b border-slate-200 scroll-mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-2">
            <p className="text-xs sm:text-sm font-bold text-[#128B94]">
              {isAr ? 'إجابات واضحة قبل البدء' : 'Clear Answers Before You Launch'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#01403F] tracking-tight">
              {isAr ? 'الأسئلة الشائعة حول تأسيس الشركات في دبي' : 'Dubai Business Setup FAQs'}
            </h2>
          </div>

          <div className="space-y-3">
            {SETUP_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left rtl:text-right cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base font-bold text-[#01403F]">
                      {isAr ? item.qAr : item.qEn}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#128B94] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {isAr ? item.aAr : item.aEn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="py-14 sm:py-18 bg-gradient-to-r from-[#01403F] to-[#128B94] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-balance">
            {isAr
              ? 'أطلق مشروعك في الإمارات خلال دقائق — ابدأ الآن!'
              : 'Launch Your UAE Business in Minutes – Get Started Now!'}
          </h2>
          <p className="text-sm sm:text-base text-teal-50/90 max-w-3xl mx-auto leading-relaxed">
            {isAr
              ? 'تقدم شركة الإمارات لخدمات السكرتارية (مركز الإمارات للأعمال) خدمات استشارات تأسيس الشركات والمعاملات الحكومية المعتمدة في دبي لمساعدتك على إطلاق أعمالك بسرعة وكفاءة عالية، لتتفرغ تماماً لنمو مشروعك.'
              : 'Emirates Secretarial Services & Emirates Business Center provides expert UAE business setup consultancy and authorized transaction facilitation in Al Karama, Dubai—helping you navigate licensing, visas, medical fitness, and banking quickly so you can focus on growing your business.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={OFFICIAL_PHONE_TEL}
              onClick={() => pushLeadEvent('business_setup_call_click', { location: 'bottom_banner' })}
              className="px-6 py-3.5 rounded-xl bg-white text-[#01403F] hover:bg-teal-50 font-bold text-sm shadow-md transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4 text-[#128B94]" />
              <span>{isAr ? 'اتصل الآن' : 'Call Back / Call Now'}</span>
            </a>

            <a
              href={directConsultationWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => pushLeadEvent('business_setup_whatsapp_click', { location: 'bottom_banner' })}
              className="px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-white font-bold text-sm shadow-md transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <WhatsAppGlyph className="w-4 h-4" />
              <span>{isAr ? 'تواصل عبر واتساب' : 'WhatsApp Consultation'}</span>
            </a>
          </div>
        </div>
      </section>

      {/* CLEAN LANDING PAGE FOOTER WITH REAL OFFICE ADDRESS, EMAIL & PHONE */}
      <footer className="bg-[#012828] text-teal-100/85 py-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 space-y-3">
              <button
                type="button"
                onClick={onNavigateToHome}
                className="cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded-xl"
              >
                <BrandLogo inverted />
              </button>
              <p className="text-xs text-teal-100/75 leading-relaxed max-w-md">
                {isAr
                  ? 'شركة الإمارات لخدمات السكرتارية ومركز الإمارات للأعمال — تأسيس الشركات، التراخيص التجارية، التأشيرات، والفحص الطبي تحت سقف واحد في دبي.'
                  : 'Emirates Secretarial Services & Emirates Business Center — Dubai Business Setup, Free Zone & Mainland Licensing, Visas, and Corporate Support under one roof.'}
              </p>
            </div>

            <div className="md:col-span-7 grid sm:grid-cols-3 gap-4 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white mb-0.5">{isAr ? 'العنوان' : 'Dubai Office'}</div>
                  <div>
                    {isAr
                      ? 'بناية الفجر، مقابل بريد الكرامة، الكرامة، دبي'
                      : 'Al Fajer Building, Opposite Karama Post Office, Al Karama, Dubai, UAE'}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <PhoneCall className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white mb-0.5">{isAr ? 'الهاتف والواتساب' : 'Phone & WhatsApp'}</div>
                  <a href={OFFICIAL_PHONE_TEL} className="hover:text-white block" dir="ltr">
                    {OFFICIAL_PHONE}
                  </a>
                  <span className="text-teal-200/75 block mt-0.5">
                    {isAr ? 'الإثنين – السبت' : 'Mon – Sat · 8:00 AM – 8:00 PM'}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-teal-300 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white mb-0.5">{isAr ? 'البريد والموقع' : 'Email & Portal'}</div>
                  <a href="mailto:info@ess.ae" className="hover:text-white block">
                    info@ess.ae
                  </a>
                  <button
                    type="button"
                    onClick={onNavigateToHome}
                    className="text-teal-300 hover:text-white inline-flex items-center gap-1 mt-0.5 cursor-pointer"
                  >
                    <span>{isAr ? 'الموقع الرئيسي ess.ae' : 'Visit Main Site (ess.ae)'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-teal-100/65">
            <span>
              {isAr
                ? '© 2026 جميع الحقوق محفوظة — الإمارات لخدمات السكرتارية ومركز الإمارات للأعمال (ESS).'
                : '© 2026 Copyright, All Rights Reserved by Emirates Secretarial Services & Emirates Business Center (ESS).'}
            </span>
            <nav
              aria-label={isAr ? 'السياسات القانونية' : 'Legal Policies'}
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-teal-100/80"
            >
              {[
                { slug: 'privacy-policy', en: 'Privacy Policy', ar: 'سياسة الخصوصية' },
                { slug: 'return-policy', en: 'Return Policy', ar: 'سياسة الإرجاع' },
                { slug: 'terms-and-conditions', en: 'Terms & Conditions', ar: 'الشروط والأحكام' },
                { slug: 'cookie-policy', en: 'Cookie Policy', ar: 'سياسة ملفات الارتباط' },
                { slug: 'disclaimer', en: 'Disclaimer', ar: 'إخلاء المسؤولية' },
              ].map((item) => (
                <a
                  key={item.slug}
                  href={isAr ? `/ar/${item.slug}` : `/${item.slug}`}
                  onClick={(e) => {
                    if (onNavigatePage) {
                      e.preventDefault();
                      onNavigatePage(item.slug);
                    }
                  }}
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  {isAr ? item.ar : item.en}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </footer>

      {/* COMPACT STICKY BOTTOM CONVERSION BAR (<= 56px, strictly within 15% mobile sticky cap) */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg">
        <div className="max-w-5xl mx-auto px-3 py-2 grid grid-cols-2 gap-2.5">
          <a
            href={OFFICIAL_PHONE_TEL}
            onClick={() => pushLeadEvent('business_setup_call_click', { location: 'sticky_bar' })}
            className="py-2.5 px-3 rounded-lg bg-[#01403F] hover:bg-[#025554] text-white font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <PhoneCall className="w-4 h-4 shrink-0" />
            <span>{isAr ? 'اتصال' : 'Call Now'}</span>
          </a>

          <a
            href={directConsultationWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => pushLeadEvent('business_setup_whatsapp_click', { location: 'sticky_bar' })}
            className="py-2.5 px-3 rounded-lg bg-[#25D366] hover:bg-[#1fb858] text-white font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <WhatsAppGlyph className="w-4 h-4" />
            <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
          </a>
        </div>
      </div>

      {/* PACKAGE OFFER MODAL */}
      {selectedOffer && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="offer-modal-title"
        >
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-[#01403F] text-white px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-teal-200">
                  {isAr ? selectedOffer.subtitleAr : selectedOffer.subtitleEn}
                </div>
                <h3 id="offer-modal-title" className="text-lg font-extrabold mt-0.5">
                  {isAr ? selectedOffer.labelAr : selectedOffer.labelEn} — AED {selectedOffer.priceAed.toLocaleString()}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOffer(null)}
                className="p-1.5 rounded-lg text-teal-100 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {offerSubmittedWaUrl ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-sm text-[#01403F] font-semibold flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#128B94] shrink-0" />
                    <span>
                      {isAr
                        ? 'تم تجهيز طلب الباقة لإرساله مباشرة عبر واتساب!'
                        : 'Your package offer request is ready on WhatsApp!'}
                    </span>
                  </div>
                  <a
                    href={offerSubmittedWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-white font-bold text-sm flex items-center justify-center gap-2"
                  >
                    <WhatsAppGlyph className="w-4 h-4" />
                    <span>{isAr ? 'فتح المحادثة في واتساب' : 'Open Offer Inquiry in WhatsApp'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedOffer(null)}
                    className="w-full py-2.5 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    {isAr ? 'إغلاق' : 'Close'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleOfferModalSubmit} className="space-y-3.5" noValidate>
                  <p className="text-xs text-slate-600">
                    {isAr
                      ? 'أدخل بياناتك للحصول على هذا العرض فوراً عبر واتساب مع جدول الإجراءات والرسوم.'
                      : 'Enter your details below to lock in this package offer and send all details directly to our WhatsApp desk.'}
                  </p>

                  <input
                    type="text"
                    required
                    value={offerForm.name}
                    onChange={(e) => setOfferForm({ ...offerForm, name: e.target.value })}
                    placeholder={isAr ? 'الاسم الكامل' : 'Full Name'}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#128B94]"
                  />

                  <div className="flex gap-2" dir="ltr">
                    <select
                      value={offerForm.countryCode}
                      onChange={(e) => setOfferForm({ ...offerForm, countryCode: e.target.value })}
                      className="w-28 shrink-0 px-2 py-3 rounded-lg border border-slate-300 bg-slate-50 text-xs font-bold focus:outline-none"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      required
                      value={offerForm.phone}
                      onChange={(e) => setOfferForm({ ...offerForm, phone: e.target.value })}
                      placeholder="50 123 4567"
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#128B94]"
                    />
                  </div>

                  <input
                    type="email"
                    value={offerForm.email}
                    onChange={(e) => setOfferForm({ ...offerForm, email: e.target.value })}
                    placeholder={isAr ? 'البريد الإلكتروني (اختياري)' : 'Email (Optional)'}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#128B94]"
                  />

                  <input
                    type="text"
                    value={offerForm.notes}
                    onChange={(e) => setOfferForm({ ...offerForm, notes: e.target.value })}
                    placeholder={isAr ? 'نشاط الشركة أو ملاحظات إضافية' : 'Planned Business Activity (Optional)'}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#128B94]"
                  />

                  {offerError && (
                    <p role="alert" className="text-xs font-semibold text-rose-600">
                      {offerError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#01403F] to-[#128B94] hover:from-[#013231] hover:to-[#0f747c] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <WhatsAppGlyph className="w-4 h-4" />
                    <span>{isAr ? 'احجز العرض عبر واتساب' : 'Claim Offer via WhatsApp'}</span>
                  </button>

                  <a
                    href={OFFICIAL_PHONE_TEL}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#01403F] font-bold text-xs flex items-center justify-center gap-1.5"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#128B94]" />
                    <span dir="ltr">{OFFICIAL_PHONE}</span>
                  </a>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
