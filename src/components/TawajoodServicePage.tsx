import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileCheck,
  HeartPulse,
  MapPin,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  Truck,
  Users,
  Zap,
} from 'lucide-react';
import { Language } from '../types';
import {
  OFFICIAL_PHONE,
  OFFICIAL_PHONE_TEL,
  formatTawajoodWhatsAppMessage,
  getWhatsAppUrl,
} from '../utils/whatsapp';

interface TawajoodServicePageProps {
  language: Language;
  onNavigateToHome: () => void;
  onNavigateToDepartment: (deptId: string) => void;
  onNavigateToContact: () => void;
}

const TAWAJOOD_TRUCK_IMAGE = '/assets/images/knowledge-hub/truck-cutout%20(1).webp';

interface FaqEntry {
  qEn: string;
  qAr: string;
  aEn: string;
  aAr: string;
}

const TAWAJOOD_FAQS: FaqEntry[] = [
  {
    qEn: 'What is TAWAJOOD?',
    qAr: 'ما هي خدمة تواجد (TAWAJOOD)؟',
    aEn: 'TAWAJOOD is the first fully functional mobile medical truck in the UAE, with reception, blood test and X-ray facilities on board, providing door-to-door visa medical testing in Dubai.',
    aAr: 'تواجد هي أول شاحنة فحص طبي متنقلة متكاملة في دولة الإمارات، مجهزة بقسم استقبال ومختبر سحب دم وغرفة أشعة سينية على متنها، لتقديم خدمة فحص اللياقة الطبية للإقامة من الباب إلى الباب في دبي.',
  },
  {
    qEn: 'Who can book TAWAJOOD?',
    qAr: 'من يمكنه حجز شاحنة تواجد؟',
    aEn: 'Companies, corporate organisations, labour camps and individuals in Dubai — including elderly or injured people who cannot travel — provided their typing services are done with Emirates Secretarial Services.',
    aAr: 'الشركات والمؤسسات ومساكن العمال والأفراد في دبي — بما في ذلك كبار السن والمصابون الذين يصعب تنقلهم — بشرط إنجاز خدمات الطباعة الحكومية لدى الإمارات لخدمات السكرتارية.',
  },
  {
    qEn: 'How many employees can be tested?',
    qAr: 'كم عدد الموظفين الذين يمكن فحصهم؟',
    aEn: 'One three-hour slot covers 30 to 70 employees. Companies with 50, 100 or more staff can book two or more slots according to their needs.',
    aAr: 'تغطي الفترة الواحدة (3 ساعات) ما بين 30 إلى 70 موظفاً. ويمكن للشركات التي تضم 50 أو 100 موظف أو أكثر حجز فترتين أو أكثر حسب احتياجها.',
  },
  {
    qEn: 'Is X-ray included?',
    qAr: 'هل الأشعة السينية للصدر مشمولة داخل الشاحنة؟',
    aEn: 'Yes. First-time visa applicants complete both blood test and chest X-ray inside the truck. Renewal cases need the blood test only, as X-ray is not required for renewal.',
    aAr: 'نعم. يكمل المتقدمون للإقامة لأول مرة كلاً من فحص الدم والأشعة السينية للصدر داخل الشاحنة في نفس الزيارة. أما حالات التجديد فتحتاج إلى فحص الدم فقط لأن الأشعة غير مطلوبة للتجديد.',
  },
  {
    qEn: 'Where does the truck park, and does it need power?',
    qAr: 'أين تقف الشاحنة وهل تحتاج إلى توصيل كهربائي خارجي؟',
    aEn: 'The truck can park anywhere suitable at your premises or location; only parking space is needed. It has an inbuilt power generator, so no external power supply is required.',
    aAr: 'يمكن للشاحنة الوقوف في أي مكان مناسب بمقرك أو موقعك (ساحة، أمام المستودع، مدخل السكن، أو موقف المكتب)؛ المساحة المناسبة للوقوف هي المتطلب الوحيد، حيث تحتوي الشاحنة على مولد كهربائي مدمج ولا تحتاج إلى مصدر كهرباء خارجي.',
  },
  {
    qEn: 'What are the working hours?',
    qAr: 'ما هي ساعات عمل خدمة تواجد؟',
    aEn: 'TAWAJOOD is available 24/7, including night shifts and weekends, anywhere in Dubai.',
    aAr: 'تتوفر خدمة تواجد على مدار الساعة طوال أيام الأسبوع (24/7)، بما في ذلك الورديات الليلية وعطلات نهاية الأسبوع، في أي مكان داخل إمارة دبي.',
  },
  {
    qEn: 'How do we book, and what is the price?',
    qAr: 'كيف نتمكن من الحجز وما هي التكلفة؟',
    aEn: 'Booking will be through our online application, link shared soon, for customers whose typing is done with us. Until launch, bookings are confirmed directly via consultation. Pricing is intentionally not published publicly and is shared directly through consultation based on group size, slots, timing, and location.',
    aAr: 'سيتم الحجز عبر تطبيقنا الإلكتروني الذي سيُطلق قريباً لعملائنا الذين ينجزون الطباعة معنا، وحتى إطلاقه يتم تأكيد الحجوزات مباشرة عبر الاستشارة. ولا تُنشر الأسعار علناً بل تُشارك مباشرة مع كل شركة أو عميل عبر الاستشارة وفقاً لحجم المجموعة وعدد الفترات والتوقيت والموقع.',
  },
];

export const TawajoodServicePage: React.FC<TawajoodServicePageProps> = ({
  language,
  onNavigateToHome,
  onNavigateToDepartment,
  onNavigateToContact,
}) => {
  const isAr = language === 'ar';
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  // Interactive Consultation Form State (mirrors PDF Page 7 "What to Share in Consultation")
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [groupSizeNum, setGroupSizeNum] = useState<string>('50');
  const [dubaiLocation, setDubaiLocation] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [shiftTiming, setShiftTiming] = useState('Day Shift (08:00 AM – 06:00 PM)');
  const [applicantMix, setApplicantMix] = useState('Mixed (First-Time Blood + X-Ray & Renewals)');
  const [typingStatus, setTypingStatus] = useState('Need Emirates Secretarial Services typing + TAWAJOOD');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  // Automatic 3-hour slot calculator strictly based on PDF (30–70 employees per 3-hour slot)
  const slotRecommendation = useMemo(() => {
    const count = parseInt(groupSizeNum, 10);
    if (isNaN(count) || count <= 0) {
      return {
        slots: 1,
        labelEn: '1 Slot (3 Hours) · Custom Consultation',
        labelAr: 'فترة واحدة (3 ساعات) · استشارة مخصصة',
      };
    }
    if (count <= 70) {
      return {
        slots: 1,
        labelEn: count < 30 ? '1 Slot (3 Hours) · Small Group / Home Visit' : '1 Slot (3 Hours) · Covers 30–70 Staff',
        labelAr: count < 30 ? 'فترة واحدة (3 ساعات) · مجموعة صغيرة / زيارة منزلية' : 'فترة واحدة (3 ساعات) · تغطي 30–70 موظفاً',
      };
    }
    const needed = Math.ceil(count / 70);
    return {
      slots: needed,
      labelEn: `${needed} Consecutive Slots (${needed * 3} Hours) · Up to ${needed * 70} Staff`,
      labelAr: `${needed} فترات متتالية (${needed * 3} ساعات) · حتى ${needed * 70} موظفاً`,
    };
  }, [groupSizeNum]);

  const scrollToConsultation = () => {
    const el = document.getElementById('tawajood-consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim() || !phone.trim() || !dubaiLocation.trim()) {
      setFormError(
        isAr
          ? 'يرجى إدخال الاسم، رقم الهاتف/واتساب، والموقع في دبي لتأكيد الخطة المناسبة.'
          : 'Please enter your name, phone/WhatsApp number, and Dubai location so our team can plan your slot.'
      );
      return;
    }

    const msg = formatTawajoodWhatsAppMessage({
      name: name.trim(),
      phone: phone.trim(),
      companyName: companyName.trim() || undefined,
      employeeCount: groupSizeNum.trim() ? `${groupSizeNum.trim()} people` : 'To be confirmed',
      recommendedSlots: slotRecommendation.labelEn,
      dubaiLocation: dubaiLocation.trim(),
      preferredDate: preferredDate || undefined,
      shiftTiming,
      applicantMix,
      typingStatus,
      notes: notes.trim() || undefined,
    });

    const waUrl = getWhatsAppUrl(msg);
    setSubmittedWaUrl(waUrl);

    try {
      const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: 'tawajood_consultation_submit',
        group_size: groupSizeNum,
        recommended_slots: slotRecommendation.slots,
        dubai_location: dubaiLocation.trim(),
      });
    } catch {
      // Safe fallback
    }
  };

  const directWaUrl = getWhatsAppUrl(
    isAr
      ? 'مرحباً فريق مركز الكرامة للياقة الطبية والإمارات لخدمات السكرتارية، أرغب في الاستشارة وحجز فترة لشاحنة تواجد (TAWAJOOD) للفحص الطبي المتنقل في دبي.'
      : 'Hello Karama Medical Fitness Center & Emirates Secretarial Services, I would like a consultation and slot plan for TAWAJOOD Door to Door Mobile Medical Services in Dubai.'
  );

  return (
    <div className="bg-[#F8FAFA] text-[#1E2528] min-h-screen">
      {/* =====================================================================
          BREADCRUMB STRIP
          ===================================================================== */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between flex-wrap gap-3 text-xs text-slate-600">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 flex-wrap">
            <button
              onClick={onNavigateToHome}
              className="hover:text-[#128B94] transition-colors cursor-pointer font-medium"
            >
              {isAr ? 'الرئيسية' : 'Home'}
            </button>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <button
              onClick={() => onNavigateToDepartment('salem')}
              className="hover:text-[#128B94] transition-colors cursor-pointer font-medium"
            >
              {isAr ? 'مركز الكرامة للياقة الطبية (سالم)' : 'Karama Medical Fitness Center'}
            </button>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span className="font-bold text-[#01403F]">
              {isAr ? 'تواجد — الفحص الطبي المتنقل' : 'TAWAJOOD Mobile Medical Services'}
            </span>
          </nav>

          <button
            onClick={() => onNavigateToDepartment('salem')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#128B94] hover:text-[#01403F] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>{isAr ? 'العودة لقسم الفحص الطبي' : 'Back to Medical Fitness'}</span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          HERO SECTION — PROPOSITION + REAL TAWAJOOD TRUCK SHOWCASE
          ===================================================================== */}
      <section className="bg-white border-b border-slate-200 py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top 2-Column Editorial Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              {/* Quiet unboxed metadata line */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#128B94]">
                <span>{isAr ? 'مركز الكرامة للياقة الطبية' : 'Karama Medical Fitness Center'}</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>{isAr ? 'الإمارات لخدمات السكرتارية' : 'Emirates Secretarial Services'}</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-slate-500">{isAr ? 'دبي فقط · متاح 24/7' : 'Dubai Only · Available 24/7'}</span>
              </div>

              <div className="space-y-3">
                <p className="text-sm sm:text-base font-extrabold tracking-widest uppercase text-[#01403F]">
                  {isAr ? 'تواجد — خدمات الفحص الطبي من الباب إلى الباب' : 'TAWAJOOD — Door to Door Medical Services'}
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#01403F] leading-[1.12] text-balance">
                  {isAr
                    ? 'فحص اللياقة الطبية للإقامة، الآن حتى باب مقرك'
                    : 'Visa Medical Testing, Now at Your Doorstep'}
                </h1>
              </div>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                {isAr
                  ? 'أول شاحنة فحص طبي متنقلة متكاملة في دولة الإمارات — مجهزة بالكامل بقسم استقبال، ومختبر سحب دم، وغرفة أشعة سينية على متنها. تصل مباشرة إلى شركتك أو مستودعك أو سكن العمال أو منزلك في أي مكان بدبي.'
                  : 'The first fully functional mobile medical truck in the UAE — carrying Reception, Blood Test, and Chest X-Ray all on board. Delivered directly to your company, office, warehouse, labour camp, or home anywhere in Dubai.'}
              </p>

              {/* On-Board Capabilities Strip (Unboxed typographic) */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-[#01403F] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#128B94]" />
                  <span>{isAr ? 'استقبال على متن الشاحنة' : 'Reception On Board'}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#128B94]" />
                  <span>{isAr ? 'فحص الدم على متن الشاحنة' : 'Blood Test On Board'}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#128B94]" />
                  <span>{isAr ? 'أشعة سينية على متن الشاحنة' : 'Chest X-Ray On Board'}</span>
                </span>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={scrollToConsultation}
                  className="px-6 py-3.5 rounded-lg bg-[#01403F] hover:bg-[#128B94] text-white text-sm font-bold transition-colors cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shadow-sm"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{isAr ? 'احجز استشارة وخطة الفترات' : 'Request Slot Consultation'}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>

                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-lg bg-[#25D366] hover:bg-[#1fb857] text-white text-sm font-bold transition-colors inline-flex items-center gap-2 whitespace-nowrap shadow-sm"
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.301-.15-1.782-.879-2.057-.98-.276-.1-.476-.15-.676.15-.2.301-.776.98-.952 1.18-.175.2-.351.226-.652.075-1.928-.965-3.197-1.724-4.471-3.914-.337-.58-.034-.894.116-1.044.136-.135.301-.351.452-.527.15-.175.2-.301.3-.501.1-.2.05-.376-.025-.526-.075-.15-.676-1.63-.927-2.232-.244-.587-.492-.507-.676-.516-.175-.008-.376-.01-.577-.01-.2 0-.526.075-.802.376-.276.301-1.053 1.028-1.053 2.507 0 1.479 1.078 2.908 1.228 3.109.15.2 2.122 3.24 5.141 4.544 2.155.93 2.998.988 4.07.828.653-.098 1.782-.728 2.033-1.431.251-.703.251-1.305.176-1.431-.076-.126-.276-.201-.577-.352z" />
                  </svg>
                  <span>{isAr ? 'استشارة فورية عبر واتساب' : 'WhatsApp Consultation'}</span>
                </a>

                <a
                  href={OFFICIAL_PHONE_TEL}
                  className="px-4 py-3.5 rounded-lg border border-slate-300 bg-white hover:border-[#128B94] hover:text-[#128B94] text-slate-800 text-sm font-bold transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#128B94]" />
                  <span className="tabular-nums" dir="ltr">{OFFICIAL_PHONE}</span>
                </a>
              </div>
            </div>

            {/* Real TAWAJOOD Mobile Medical Truck Visual Showcase */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl border border-slate-200 bg-gradient-to-br from-[#EEF7F8] via-white to-[#E2F2F3] p-6 sm:p-10 overflow-hidden">
                <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-6">
                  <span>{isAr ? 'الوحدة الطبية المتحركة الرسمية — تواجد' : 'Official TAWAJOOD Mobile Medical Unit'}</span>
                  <span className="font-mono text-[#01403F] font-semibold">KMFC · Smart Salem</span>
                </div>

                <div className="relative py-4 sm:py-6 flex items-center justify-center">
                  <img
                    src={TAWAJOOD_TRUCK_IMAGE}
                    alt="TAWAJOOD Mobile Medical Fitness Truck — Karama Medical Fitness Center & Smart Salem Dubai Health"
                    className="w-full h-auto max-h-[300px] object-contain relative z-10 drop-shadow-[0_18px_22px_rgba(1,64,63,0.18)]"
                    referrerPolicy="no-referrer"
                    loading="eager"
                  />
                  {/* Subtle studio floor shadow */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-2 left-8 right-8 h-5 rounded-full bg-slate-900/12 blur-md"
                  />
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <span>
                    {isAr
                      ? 'الاستقبال · سحب الدم · الأشعة السينية — كلها داخل الشاحنة'
                      : 'Reception · Blood Collection · Digital Chest X-Ray — All Inside'}
                  </span>
                  <span className="font-semibold text-[#128B94]">
                    {isAr ? 'تعمل بمولد مدمج بدون كهرباء خارجية' : 'Self-Powered Inbuilt Generator'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Quick Facts Strip (Below Hero Split) */}
          <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">
                {isAr ? 'نطاق التغطية' : 'Service Coverage'}
              </p>
              <p className="text-lg sm:text-xl font-extrabold text-[#01403F]">
                {isAr ? 'جميع مناطق دبي' : 'Dubai Only'}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {isAr ? 'الشركات، المستودعات، السكن والمنازل' : 'Offices, sites, camps & home visits'}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">
                {isAr ? 'ساعات التشغيل' : 'Operating Hours'}
              </p>
              <p className="text-lg sm:text-xl font-extrabold text-[#01403F] tabular-nums">
                {isAr ? '24/7 ليلاً ونهاراً' : 'Available 24/7'}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {isAr ? 'يشمل الورديات الليلية وعطلات الأسبوع' : 'Including night shifts & weekends'}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">
                {isAr ? 'السعة لكل فترة' : 'Slot Capacity'}
              </p>
              <p className="text-lg sm:text-xl font-extrabold text-[#01403F] tabular-nums">
                {isAr ? '30–70 موظفاً / 3 ساعات' : '30–70 Staff / 3 Hrs'}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {isAr ? 'إمكانية حجز عدة فترات متتالية' : 'Book 2 or more consecutive slots'}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">
                {isAr ? 'متطلبات الموقع' : 'Site Requirements'}
              </p>
              <p className="text-lg sm:text-xl font-extrabold text-[#01403F]">
                {isAr ? 'موقف مناسب فقط' : 'Parking Space Only'}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                {isAr ? 'مولد كهرباء مدمج بالكامل على متنها' : 'Inbuilt power generator on board'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          01. SERVICE OVERVIEW — WHAT IS ON BOARD, WHAT HAS CHANGED & CAPACITY
          ===================================================================== */}
      <section className="py-16 sm:py-20 border-b border-slate-200 bg-[#F8FAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-wider uppercase text-[#128B94] mb-2">
              {isAr ? '01. نظرة عامة على الخدمة' : '01. Service Overview'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#01403F] tracking-tight text-balance">
              {isAr
                ? 'كل مرافق الفحص الطبي للإقامة على متن شاحنة واحدة'
                : 'Every Visa Medical Facility Carried On Board'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {isAr
                ? 'تواجد هي خدمة فحص لياقة طبية متنقلة جديدة من مركز الكرامة للياقة الطبية بالتعاون مع الإمارات لخدمات السكرتارية، صُممت لتغيير تجربة فحص الإقامة في دبي بالكامل، بعد أن سمحت الجهات الحكومية للمراكز الطبية بتقديم الخدمات الطبية المتنقلة.'
                : 'TAWAJOOD is a mobile medical fitness service by Karama Medical Fitness Center, in association with Emirates Secretarial Services, created to transform visa medical testing in Dubai. Now that authorities allow medical centres to provide mobile medical services, TAWAJOOD stands as the first fully functional mobile medical truck in the UAE.'}
            </p>
          </div>

          {/* 2-Column Split: What Is On Board vs. What Has Changed & Who It Is For */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: What Is On Board (4 items) */}
            <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-[#01403F]">
                  {isAr ? 'ما الذي يتوفر على متن الشاحنة؟' : 'What Is on Board'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {isAr ? 'تجربة فحص متكاملة في زيارة واحدة دون الحاجة لأي رحلة إضافية' : 'Complete medical fitness infrastructure inside a single mobile unit'}
                </p>
              </div>

              <div className="divide-y divide-slate-100">
                {[
                  {
                    icon: Users,
                    titleEn: 'Reception on board',
                    titleAr: 'قسم استقبال على متن الشاحنة',
                    descEn: 'Registration, verification, and smooth employee queue flow managed directly inside the truck.',
                    descAr: 'تسجيل البيانات وتنظيم دخول وتدفق الموظفين بسلاسة داخل الشاحنة.',
                  },
                  {
                    icon: HeartPulse,
                    titleEn: 'Blood test on board',
                    titleAr: 'فحص الدم على متن الشاحنة',
                    descEn: 'Safe, hygienic blood sample collection required for both first-time and renewal visa medicals.',
                    descAr: 'سحب عينات الدم وفق أعلى معايير التعقيم والسلامة لكل من الإقامات الجديدة والتجديد.',
                  },
                  {
                    icon: Stethoscope,
                    titleEn: 'Chest X-ray on board',
                    titleAr: 'غرفة الأشعة السينية على متن الشاحنة',
                    descEn: 'Mandatory chest X-ray for first-time UAE visa medicals completed in the exact same visit.',
                    descAr: 'الأشعة السينية للصدر المطلوبة للمتقدمين للإقامة لأول مرة تُنجز في نفس الزيارة.',
                  },
                  {
                    icon: CheckCircle2,
                    titleEn: 'One visit, complete test',
                    titleAr: 'زيارة واحدة، فحص مكتمل بالكامل',
                    descEn: 'No separate X-ray trip to a clinic and zero staff transportation logistics to arrange.',
                    descAr: 'لا حاجة لرحلة منفصلة لإجراء الأشعة ولا لتوفير حافلات لنقل الموظفين.',
                  },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#EBF6F7] text-[#128B94] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm sm:text-base font-bold text-[#1E2528]">
                          {isAr ? item.titleAr : item.titleEn}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {isAr ? item.descAr : item.descEn}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: What Has Changed + Who TAWAJOOD Is For */}
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
                <h3 className="text-lg sm:text-xl font-bold text-[#01403F] mb-2">
                  {isAr ? 'ما الذي تغيّر مع خدمة تواجد؟' : 'What Has Changed'}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {isAr
                    ? 'في السابق، كان فحص الإقامة لأول مرة — والذي يتطلب فحص دم وأشعة سينية للصدر — لا يمكن إتمامه إلا داخل المركز الطبي، بينما كانت حالات التجديد (فحص الدم فقط) هي الوحيدة التي يمكن تنفيذها خارج المركز. تزيل شاحنة تواجد هذا القيد تماماً: بدلاً من نقل فريقك بالكامل وخسارة ساعات العمل والانتظار في الطوابير، تأتي الشاحنة مباشرة إلى شركتك أو مكتبك أو مستودعك أو سكن العمال في أي مكان بدبي.'
                    : 'Until now, a first-time UAE visa medical—which requires both a blood test and a chest X-ray—could only be completed inside a medical centre. Only renewals, which need a blood test alone, could be handled off-site. TAWAJOOD removes that limitation: instead of transporting your entire team, losing working hours, and managing queues, the truck comes directly to your company, office, warehouse, labour camp, or site anywhere in Dubai.'}
                </p>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
                <h3 className="text-lg sm:text-xl font-bold text-[#01403F] mb-4">
                  {isAr ? 'لمن صُممت خدمة تواجد؟' : 'Who TAWAJOOD Is For'}
                </h3>
                <ul className="space-y-3 text-sm text-slate-700">
                  {[
                    {
                      en: 'Large corporates with 50, 100 or more staff who cannot afford to lose a working day.',
                      ar: 'الشركات الكبرى التي تضم 50 أو 100 موظف أو أكثر ولا ترغب بخسارة يوم عمل كامل.',
                    },
                    {
                      en: 'Contractors, staffing firms, and labour camps testing entire teams in scheduled slots.',
                      ar: 'شركات المقاولات والتوظيف ومساكن العمال لإجراء فحوصات الفرق الكاملة في فترات مجدولة.',
                    },
                    {
                      en: 'Individuals who cannot travel easily, including elderly or injured residents at home.',
                      ar: 'الأفراد الذين يصعب عليهم التنقل مثل كبار السن أو المصابين لإجراء الفحص في المنزل.',
                    },
                    {
                      en: 'Night-shift operations needing visa medical testing outside normal centre hours, 24/7.',
                      ar: 'الشركات ذات الورديات الليلية التي تحتاج إلى الفحص خارج ساعات عمل المراكز التقليدية (24/7).',
                    },
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#128B94] shrink-0 mt-1" />
                      <span className="leading-relaxed">{isAr ? item.ar : item.en}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Capacity at a Glance Table */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#01403F]">
                  {isAr ? 'نظرة سريعة على السعة الاستيعابية' : 'Capacity at a Glance'}
                </h3>
                <p className="text-xs text-slate-500">
                  {isAr
                    ? 'سرعة وخصوصية وراحة وفحص طبي متكامل — دون تنقل أي موظف'
                    : 'Speed, privacy, comfort, and complete medical fitness testing — without anyone travelling anywhere'}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#128B94] tabular-nums">
                {isAr ? 'مدة الفترة الواحدة: 3 ساعات' : 'Standard Unit: 3-Hour Slot'}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left rtl:text-right border-collapse">
                <thead>
                  <tr className="bg-[#01403F] text-white text-xs font-bold uppercase tracking-wider">
                    <th className="py-3.5 px-6">{isAr ? 'وحدة الحجز' : 'Booking Unit'}</th>
                    <th className="py-3.5 px-6">{isAr ? 'السعة الاستيعابية' : 'Capacity'}</th>
                    <th className="py-3.5 px-6">{isAr ? 'الأنسب لـ' : 'Best For'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  <tr className="bg-white">
                    <td className="py-4 px-6 font-bold text-[#01403F] tabular-nums">
                      {isAr ? 'فترة واحدة (3 ساعات)' : '1 Slot (3 Hours)'}
                    </td>
                    <td className="py-4 px-6 font-semibold text-slate-800 tabular-nums">
                      {isAr ? '30–70 موظفاً' : '30–70 employees'}
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      {isAr ? 'فريق واحد أو قسم محدد' : 'Single team or department'}
                    </td>
                  </tr>
                  <tr className="bg-[#F8FAFA]">
                    <td className="py-4 px-6 font-bold text-[#01403F] tabular-nums">
                      {isAr ? 'فترتان (6 ساعات)' : '2 Slots (6 Hours)'}
                    </td>
                    <td className="py-4 px-6 font-semibold text-slate-800 tabular-nums">
                      {isAr ? '60–140 موظفاً' : '60–140 employees'}
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      {isAr ? 'الشركات المتوسطة' : 'Mid-size companies'}
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="py-4 px-6 font-bold text-[#01403F] tabular-nums">
                      {isAr ? '3 فترات فأكثر (9+ ساعات)' : '3+ Slots (9+ Hours)'}
                    </td>
                    <td className="py-4 px-6 font-semibold text-slate-800 tabular-nums">
                      {isAr ? '90–210+ موظف' : '90–210+ employees'}
                    </td>
                    <td className="py-4 px-6 text-slate-600">
                      {isAr ? 'الشركات الكبرى ومساكن العمال' : 'Large corporates and labour camps'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. CUSTOMER JOURNEY — FROM BOOKING TO RESULTS, STEP BY STEP
          ===================================================================== */}
      <section className="py-16 sm:py-20 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-wider uppercase text-[#128B94] mb-2">
              {isAr ? '02. رحلة العميل خطوة بخطوة' : '02. Customer Journey'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#01403F] tracking-tight text-balance">
              {isAr ? 'من الحجز حتى صدور النتائج، خطوة بخطوة' : 'From Booking to Results, Step by Step'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {isAr
                ? 'صُممت رحلة عميل تواجد لتكون بسيطة للشركات ومريحة لكل موظف. تبدأ بالطباعة لدى الإمارات لخدمات السكرتارية، وتمر بحجز سلس مع مركز الكرامة للياقة الطبية، وتنتهي بإنجاز الفحص بالكامل في موقعك.'
                : 'The TAWAJOOD customer journey begins with typing at Emirates Secretarial Services, moves through a simple consultation and booking with Karama Medical Fitness Center, and finishes with complete on-site testing in scheduled slots — with no staff travel at any stage.'}
            </p>
          </div>

          {/* 6-Step Journey Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                titleEn: 'Typing Services',
                titleAr: 'إنجاز خدمات الطباعة',
                descEn: 'Booking is available when typing services are completed with Emirates Secretarial Services, keeping applications and medical testing aligned in one trusted place.',
                descAr: 'يتاح الحجز عند إنجاز خدمات الطباعة معنا في الإمارات لخدمات السكرتارية لضمان توافق المعاملات مع الفحص الطبي بدقة.',
              },
              {
                num: '02',
                titleEn: 'Book Your Slot',
                titleAr: 'حجز الفترة الزمنية',
                descEn: 'Book through our upcoming online application (launching soon) or direct consultation — choosing date, time, Dubai location, and employee count.',
                descAr: 'احجز عبر تطبيقنا الإلكتروني (قريباً) أو عبر الاستشارة المباشرة بتحديد التاريخ والوقت والموقع في دبي وعدد الموظفين.',
              },
              {
                num: '03',
                titleEn: 'Confirm Slots & Pricing',
                titleAr: 'تأكيد الفترات والتسعير',
                descEn: 'One 3-hour slot covers 30 to 70 employees. Larger teams easily reserve two or more consecutive slots, including night and weekend slots.',
                descAr: 'تغطي الفترة الواحدة (3 ساعات) من 30 إلى 70 موظفاً، ويمكن للفرق الأكبر حجز فترتين أو أكثر بما يشمل الفترات الليلية.',
              },
              {
                num: '04',
                titleEn: 'Truck Arrival',
                titleAr: 'وصول شاحنة تواجد',
                descEn: 'TAWAJOOD parks at the agreed Dubai location. Only safe, accessible parking is needed — the inbuilt generator means no external power connection.',
                descAr: 'تصل الشاحنة وتقف في الموقع المتفق عليه بدبي. الموقف المناسب هو المتطلب الوحيد بفضل المولد الكهربائي المدمج.',
              },
              {
                num: '05',
                titleEn: 'On-Board Testing Flow',
                titleAr: 'مسار الفحص داخل الشاحنة',
                descEn: 'Reception and registration first, then blood test, then chest X-ray for first-time visa applicants. Renewals finish right after the blood test.',
                descAr: 'الاستقبال والتسجيل أولاً، ثم فحص الدم، ثم الأشعة السينية لمتقدمي الإقامة الجديدة. وتنتهي حالات التجديد بعد فحص الدم.',
              },
              {
                num: '06',
                titleEn: 'Back to Work',
                titleAr: 'العودة المباشرة للعمل',
                descEn: 'Employees return straight to their work area while medical fitness results are processed through the official channel, guided by our team.',
                descAr: 'يعود الموظفون مباشرة لأعمالهم بينما تستكمل إجراءات ونتائج اللياقة الطبية عبر القنوات الرسمية بإشراف فريقنا.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-xl bg-[#F8FAFA] border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono font-bold text-[#128B94] mb-3 tabular-nums">
                    {isAr ? `الخطوة ${step.num}` : `Step ${step.num}`}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-[#01403F] mb-2">
                    {isAr ? step.titleAr : step.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {isAr ? step.descAr : step.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Journey at a Glance Table */}
          <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
            <div className="px-6 py-4 border-b border-slate-200 bg-[#F8FAFA]">
              <h3 className="text-sm sm:text-base font-bold text-[#01403F]">
                {isAr ? 'ملخص مراحل الرحلة' : 'Journey at a Glance'}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left rtl:text-right border-collapse">
                <thead>
                  <tr className="bg-[#01403F] text-white text-xs font-bold uppercase tracking-wider">
                    <th className="py-3 px-6">{isAr ? 'المرحلة' : 'Stage'}</th>
                    <th className="py-3 px-6">{isAr ? 'المكان / القناة' : 'Where'}</th>
                    <th className="py-3 px-6">{isAr ? 'دور العميل' : 'Customer Effort'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  <tr>
                    <td className="py-3.5 px-6 font-bold text-[#01403F]">{isAr ? 'الطباعة والحجز' : 'Typing + booking'}</td>
                    <td className="py-3.5 px-6 text-slate-700">{isAr ? 'التطبيق الإلكتروني / الاستشارة' : 'Online application / consultation'}</td>
                    <td className="py-3.5 px-6 text-slate-600">{isAr ? 'اختيار الفترات ومشاركة عدد الموظفين' : 'Choose slots, share group size'}</td>
                  </tr>
                  <tr className="bg-[#F8FAFA]">
                    <td className="py-3.5 px-6 font-bold text-[#01403F]">{isAr ? 'التأكيد' : 'Confirmation'}</td>
                    <td className="py-3.5 px-6 text-slate-700">{isAr ? 'الاستشارة المباشرة' : 'Consultation'}</td>
                    <td className="py-3.5 px-6 text-slate-600">{isAr ? 'تحديد الموقع والموقف والتسعير' : 'Agree location, parking, pricing'}</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-6 font-bold text-[#01403F]">{isAr ? 'الفحص الطبي' : 'Testing'}</td>
                    <td className="py-3.5 px-6 text-slate-700">{isAr ? 'شاحنة تواجد في موقعك' : 'TAWAJOOD truck on site'}</td>
                    <td className="py-3.5 px-6 text-slate-600">{isAr ? 'توجه الموظفين سيراً إلى الشاحنة' : 'Employees walk to the truck'}</td>
                  </tr>
                  <tr className="bg-[#F8FAFA]">
                    <td className="py-3.5 px-6 font-bold text-[#01403F]">{isAr ? 'الإنجاز والنتائج' : 'Completion'}</td>
                    <td className="py-3.5 px-6 text-slate-700">{isAr ? 'في الموقع' : 'On site'}</td>
                    <td className="py-3.5 px-6 text-slate-600">{isAr ? 'استلام النتائج عبر القنوات الرسمية' : 'Results via official process'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. CUSTOMER DETAILS TO KNOW BEFORE BOOKING
          ===================================================================== */}
      <section className="py-16 sm:py-20 border-b border-slate-200 bg-[#F8FAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-bold tracking-wider uppercase text-[#128B94] mb-2">
              {isAr ? '03. تفاصيل مهمة قبل الحجز' : '03. Customer Details to Know'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#01403F] tracking-tight text-balance">
              {isAr ? 'ما يجب أن يعرفه كل عميل قبل الحجز' : 'What Every Customer Should Know Before Booking'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Key Details List (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 divide-y divide-slate-100">
              {[
                {
                  icon: MapPin,
                  labelEn: 'Location',
                  labelAr: 'الموقع',
                  textEn: 'Dubai only — company site, office, warehouse, labour camp, or home for elderly and injured individuals.',
                  textAr: 'إمارة دبي فقط — مقر الشركة، المكتب، المستودع، سكن العمال، أو المنزل لكبار السن والمصابين.',
                },
                {
                  icon: Clock,
                  labelEn: 'Slot System',
                  labelAr: 'نظام الفترات',
                  textEn: 'Every booking is built from 3-hour slots covering 30 to 70 employees. Book one, two, or more consecutive slots according to headcount.',
                  textAr: 'يُبنى كل حجز على فترات مدة كل منها 3 ساعات تغطي 30 إلى 70 موظفاً، مع إمكانية حجز عدة فترات حسب العدد.',
                },
                {
                  icon: FileCheck,
                  labelEn: 'Eligibility',
                  labelAr: 'أهلية الحجز',
                  textEn: 'Available when typing services are completed with Emirates Secretarial Services, keeping documents and applications aligned before testing day.',
                  textAr: 'متاح للعملاء الذين ينجزون خدمات الطباعة لدى الإمارات لخدمات السكرتارية لضمان جاهزية المستندات قبل يوم الفحص.',
                },
                {
                  icon: ShieldCheck,
                  labelEn: 'Pricing',
                  labelAr: 'التسعير',
                  textEn: 'Not published publicly. Pricing is shared directly with each company or customer through consultation based on group size, slots, timing, and location.',
                  textAr: 'لا تُنشر الأسعار علناً؛ بل تُشارك مباشرة عبر الاستشارة وفقاً لحجم المجموعة وعدد الفترات والتوقيت والموقع.',
                },
                {
                  icon: Truck,
                  labelEn: 'Parking',
                  labelAr: 'الموقف',
                  textEn: 'The truck can park anywhere suitable — yard, warehouse front, camp entrance, or office parking. Safe, accessible parking space is the only site requirement.',
                  textAr: 'تقف الشاحنة في أي موقع مناسب (ساحة، أمام المستودع، مدخل السكن، أو موقف المكتب)؛ الموقف الآمن هو المتطلب الوحيد.',
                },
                {
                  icon: Zap,
                  labelEn: 'Power Supply',
                  labelAr: 'مصدر الطاقة',
                  textEn: 'Inbuilt power generator on board — no external electricity or site utilities are needed from the customer.',
                  textAr: 'تحتوي الشاحنة على مولد كهربائي مدمج بالكامل، فلا حاجة لأي توصيل كهربائي خارجي من الموقع.',
                },
                {
                  icon: Building2,
                  labelEn: 'On-Site Coordinator',
                  labelAr: 'منسّق ميداني بالموقع',
                  textEn: 'Having an on-site coordinator guide employees in batches keeps the queue smooth and finishes every slot on schedule.',
                  textAr: 'يساعد وجود منسّق من الشركة لتوجيه الموظفين على دفعات في انسيابية الدور وإنجاز الفترة في وقتها المحدد.',
                },
              ].map((detail, idx) => {
                const Icon = detail.icon;
                return (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[#EBF6F7] text-[#128B94] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#01403F]">
                        {isAr ? detail.labelAr : detail.labelEn}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        {isAr ? detail.textAr : detail.textEn}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Reference Table (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="px-6 py-4 bg-[#01403F] text-white">
                  <h3 className="text-sm sm:text-base font-bold">
                    {isAr ? 'المرجع السريع لخدمة تواجد' : 'Quick Reference'}
                  </h3>
                </div>
                <table className="w-full text-left rtl:text-right border-collapse text-sm">
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="py-3.5 px-5 font-bold text-[#01403F] bg-[#F8FAFA] w-2/5">
                        {isAr ? 'نطاق الخدمة' : 'Service area'}
                      </td>
                      <td className="py-3.5 px-5 text-slate-700">
                        {isAr ? 'دبي فقط' : 'Dubai only'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-bold text-[#01403F] bg-[#F8FAFA]">
                        {isAr ? 'ساعات العمل' : 'Hours'}
                      </td>
                      <td className="py-3.5 px-5 text-slate-700 tabular-nums">
                        {isAr ? '24/7 شامل الليل وعطلة الأسبوع' : '24/7, including nights and weekends'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-bold text-[#01403F] bg-[#F8FAFA]">
                        {isAr ? 'نظام الفترة' : 'Slot'}
                      </td>
                      <td className="py-3.5 px-5 text-slate-700 tabular-nums">
                        {isAr ? '3 ساعات، 30–70 موظفاً، فترات متعددة' : '3 hours, 30–70 employees, multiple slots allowed'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-bold text-[#01403F] bg-[#F8FAFA]">
                        {isAr ? 'متطلبات الموقع' : 'Site needs'}
                      </td>
                      <td className="py-3.5 px-5 text-slate-700">
                        {isAr ? 'مساحة موقف فقط؛ مولد مدمج' : 'Parking space only; inbuilt generator'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-5 font-bold text-[#01403F] bg-[#F8FAFA]">
                        {isAr ? 'التسعير' : 'Pricing'}
                      </td>
                      <td className="py-3.5 px-5 text-slate-700">
                        {isAr ? 'عبر الاستشارة (غير منشور علناً)' : 'Through consultation, not published'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-2">
                <h4 className="text-sm font-bold text-[#01403F]">
                  {isAr ? 'تطبيق الحجز الإلكتروني قريباً' : 'Online Booking Application Launching Soon'}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {isAr
                    ? 'سيتم مشاركة رابط تطبيق الحجز الإلكتروني قريباً. وحتى الإطلاق، فإن مشاركة العدد الدقيق للمجموعة والموقع والتوقيت المفضل أثناء الاستشارة تساعدنا في تخصيص العدد الأنسب من الفترات وحماية يوم عملك.'
                    : 'Our online booking application link will be shared soon. Until then, sharing your accurate group size, exact Dubai location, and preferred timing during consultation helps assign the right number of slots and protect your working day.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. EMPLOYEE GUIDELINES ON TESTING DAY
          ===================================================================== */}
      <section className="py-16 sm:py-20 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl">
            <p className="text-xs font-bold tracking-wider uppercase text-[#128B94] mb-2">
              {isAr ? '04. إرشادات الموظفين يوم الفحص' : '04. Employee Guideline'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#01403F] tracking-tight text-balance">
              {isAr ? 'إرشادات الموظفين في يوم الفحص الطبي' : 'Guidelines for Employees on Testing Day'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {isAr
                ? 'لا يتنقل الموظفون إلى أي مكان؛ حيث تقف شاحنة تواجد في مقر العمل ويكتمل الفحص على متنها. اتباع هذه الإرشادات يضمن انسيابية الدور لإنجاز 30 إلى 70 موظفاً بكل راحة خلال كل فترة (3 ساعات).'
                : 'Employees do not travel anywhere: the TAWAJOOD truck from Karama Medical Fitness Center parks at the workplace and the complete medical test happens on board. Following this guideline keeps the queue moving comfortably for 30 to 70 employees inside each three-hour slot.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Before Your Slot + Inside the Truck */}
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 sm:p-7 rounded-xl bg-[#F8FAFA] border border-slate-200">
                <h3 className="text-base sm:text-lg font-bold text-[#01403F] mb-4">
                  {isAr ? 'قبل موعد فترتك' : 'Before Your Slot'}
                </h3>
                <ul className="space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#128B94] shrink-0 mt-1" />
                    <span>
                      {isAr
                        ? 'اعرف موعد فترتك وتوجّه إلى منطقة الشاحنة عند استدعاء دفعتك، وليس جميع الموظفين دفعة واحدة.'
                        : 'Know your slot time and report to the truck area when your batch is called, not all at once.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#128B94] shrink-0 mt-1" />
                    <span>
                      {isAr
                        ? 'أحضر الهوية الأصلية والمستندات المطلوبة وفق توجيهات فريق الطباعة، واجعلها جاهزة قبل الاستقبال.'
                        : 'Bring original identification and documents as instructed by the typing team, kept ready before reception.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#128B94] shrink-0 mt-1" />
                    <span>
                      {isAr
                        ? 'التزم بالدور، واجعل الهاتف على الوضع الصامت، واتبع تعليمات الطاقم في كل مرحلة.'
                        : 'Follow the queue, keep phones silent, and follow staff instructions at every stage.'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="p-6 sm:p-7 rounded-xl bg-[#F8FAFA] border border-slate-200">
                <h3 className="text-base sm:text-lg font-bold text-[#01403F] mb-4">
                  {isAr ? 'داخل شاحنة تواجد' : 'Inside the Truck'}
                </h3>
                <ul className="space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#128B94] shrink-0 mt-1" />
                    <span>
                      <strong>{isAr ? 'الاستقبال أولاً: ' : 'Reception first: '}</strong>
                      {isAr
                        ? 'يتم تسجيل البيانات والتحقق منها داخل الشاحنة قبل بدء الفحص.'
                        : 'Details are registered and verified inside the truck before testing begins.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#128B94] shrink-0 mt-1" />
                    <span>
                      <strong>{isAr ? 'فحص الدم: ' : 'Blood test: '}</strong>
                      {isAr
                        ? 'يقوم طاقم طبي مدرّب بسحب العينة بإجراءات آمنة ومعقمة.'
                        : 'A sample is collected by trained medical staff using safe, hygienic procedures.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#128B94] shrink-0 mt-1" />
                    <span>
                      <strong>{isAr ? 'الأشعة السينية (الإقامة الجديدة فقط): ' : 'X-ray (first-time visa only): '}</strong>
                      {isAr
                        ? 'التوجه لغرفة الأشعة في نفس الزيارة. أما متقدمو التجديد فينتهي فحصهم بعد فحص الدم لأن الأشعة غير مطلوبة للتجديد.'
                        : 'Proceed to the X-ray room in the same visit. Renewal applicants finish after the blood test, as X-ray is not required for renewal.'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#128B94] shrink-0 mt-1" />
                    <span>
                      <strong>{isAr ? 'تحضير الأشعة السينية: ' : 'For the X-ray: '}</strong>
                      {isAr
                        ? 'انزع القطع المعدنية مثل المجوهرات والأحزمة والساعات، وقف بثبات واحبس نفسك للحظات عند الطلب.'
                        : 'Remove metal items such as jewellery, belts, or watches, stand still, and hold your breath briefly when instructed.'}
                    </span>
                  </li>
                </ul>

                <div className="mt-5 p-4 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
                  <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    {isAr
                      ? 'تنبيه سلامة: يُرجى إبلاغ الفريق الطبي قبل إجراء أي أشعة سينية في حال وجود احتمال حمل، وإبلاغ الطاقم فوراً عند الشعور بأي تعب أو دوار في أي وقت.'
                      : 'Safety notice: Inform the medical team before any X-ray if you may be pregnant, and alert staff immediately if you feel unwell at any point.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Testing Flow Summary Table (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                <div className="px-6 py-4 bg-[#01403F] text-white">
                  <h3 className="text-sm sm:text-base font-bold">
                    {isAr ? 'ملخص تسلسل الفحص' : 'Testing Flow Summary'}
                  </h3>
                </div>
                <table className="w-full text-left rtl:text-right border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F8FAFA] border-b border-slate-200 text-xs font-bold text-slate-600 uppercase">
                      <th className="py-3 px-4 w-14">{isAr ? 'الترتيب' : 'Order'}</th>
                      <th className="py-3 px-4">{isAr ? 'المرحلة' : 'Stage'}</th>
                      <th className="py-3 px-4">{isAr ? 'الفئة' : 'Who'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="py-3.5 px-4 font-mono font-bold text-[#128B94] tabular-nums">1</td>
                      <td className="py-3.5 px-4 font-semibold text-[#1E2528]">
                        {isAr ? 'الاستقبال والتسجيل' : 'Reception and registration'}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{isAr ? 'جميع الموظفين' : 'All employees'}</td>
                    </tr>
                    <tr className="bg-[#F8FAFA]">
                      <td className="py-3.5 px-4 font-mono font-bold text-[#128B94] tabular-nums">2</td>
                      <td className="py-3.5 px-4 font-semibold text-[#1E2528]">
                        {isAr ? 'فحص الدم' : 'Blood test'}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{isAr ? 'جميع الموظفين' : 'All employees'}</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-4 font-mono font-bold text-[#128B94] tabular-nums">3</td>
                      <td className="py-3.5 px-4 font-semibold text-[#1E2528]">
                        {isAr ? 'الأشعة السينية للصدر' : 'Chest X-ray'}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#01403F]">
                        {isAr ? 'متقدمو الإقامة الجديدة فقط' : 'First-time visa applicants only'}
                      </td>
                    </tr>
                    <tr className="bg-[#F8FAFA]">
                      <td className="py-3.5 px-4 font-mono font-bold text-[#128B94] tabular-nums">4</td>
                      <td className="py-3.5 px-4 font-semibold text-[#1E2528]">
                        {isAr ? 'الخروج والعودة للعمل' : 'Exit and return to work'}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{isAr ? 'جميع الموظفين' : 'All employees'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-6 rounded-xl bg-[#F8FAFA] border border-slate-200 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <strong className="text-[#01403F] block mb-1.5">
                  {isAr ? 'بعد الانتهاء من الفحص' : 'After Testing'}
                </strong>
                {isAr
                  ? 'يُرجى مغادرة الشاحنة فور الانتهاء لإفساح المجال للدفعة التالية وإبقاء المدخل خالياً، والعودة مباشرة إلى منطقة العمل. تُعالج نتائج اللياقة الطبية عبر القنوات الرسمية وتُبلغ من خلال شركتك وفريقنا.'
                  : 'Exit the truck promptly so the next batch can enter, keep the entrance clear, and return directly to your work area. Results and medical fitness status are processed through the official channel and communicated through your company and our team.'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          05. BOOK YOUR SLOT THROUGH CONSULTATION (INTERACTIVE FORM)
          ===================================================================== */}
      <section id="tawajood-consultation" className="py-16 sm:py-20 border-b border-slate-200 bg-[#01403F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info: 5 Steps & What to Share in Consultation */}
            <div className="lg:col-span-6 space-y-8">
              <div>
                <p className="text-xs font-bold tracking-wider uppercase text-[#7CE5EB] mb-2">
                  {isAr ? '05. الاستشارة وحجز الفترات والتسعير' : '05. Booking & Pricing Consultation'}
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white text-balance">
                  {isAr ? 'احجز فترتك عبر الاستشارة المباشرة' : 'Book Your Slot Through Consultation'}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-teal-50/90 leading-relaxed">
                  {isAr
                    ? 'لا تُنشر أسعار خدمة تواجد علناً عن قصد لأن كل طلب يختلف حسب حجم الفريق وعدد الفترات والتوقيت والموقع في دبي. ابدأ باستشارة سريعة لنعد لك خطة الفترات الدقيقة والتسعير الشفاف دون أي مفاجآت.'
                    : 'Pricing is intentionally not published on the website because every requirement differs — team size, number of slots, timing, and Dubai location all affect the final quotation. Start a short consultation so we can plan the exact slots and share accurate pricing directly.'}
                </p>
              </div>

              {/* Booking in Five Steps */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#7CE5EB]">
                  {isAr ? 'خطوات الحجز الخمس' : 'Booking in Five Steps'}
                </h3>
                <ol className="space-y-2.5 text-sm text-teal-50/90">
                  {[
                    {
                      en: '1. Complete typing with Emirates Secretarial Services.',
                      ar: '1. إنجاز خدمات الطباعة لدى الإمارات لخدمات السكرتارية.',
                    },
                    {
                      en: '2. Share company name, Dubai location, headcount, first-time vs renewal mix, and timing.',
                      ar: '2. مشاركة اسم الشركة والموقع في دبي وعدد الموظفين ونسبة الجديد للتجديد والوقت المفضل.',
                    },
                    {
                      en: '3. Receive confirmed availability, slot plan (1, 2 or more 3-hour slots), and direct pricing.',
                      ar: '3. استلام تأكيد التوفر وخطة الفترات (فترة أو أكثر × 3 ساعات) والتسعير الدقيق.',
                    },
                    {
                      en: '4. Confirm via our upcoming online booking app (launching soon) or direct consultation.',
                      ar: '4. تأكيد الحجز عبر تطبيقنا الإلكتروني (قريباً) أو مباشرة عبر الاستشارة.',
                    },
                    {
                      en: '5. Reserve suitable parking on site — no external power connection required.',
                      ar: '5. تجهيز موقف مناسب للشاحنة بالموقع — دون الحاجة لتوصيل كهربائي خارجي.',
                    },
                  ].map((s, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {isAr ? s.ar : s.en}
                    </li>
                  ))}
                </ol>
              </div>

              {/* What to Share Table */}
              <div className="rounded-xl border border-white/15 bg-white/5 overflow-hidden">
                <div className="px-5 py-3.5 border-b border-white/15 text-xs font-bold uppercase tracking-wider text-[#7CE5EB]">
                  {isAr ? 'ما يُفضل مشاركته أثناء الاستشارة' : 'What to Share in Consultation'}
                </div>
                <table className="w-full text-left rtl:text-right border-collapse text-xs sm:text-sm">
                  <tbody className="divide-y divide-white/10">
                    <tr>
                      <td className="py-3 px-5 font-bold text-white w-2/5">{isAr ? 'حجم المجموعة' : 'Group size'}</td>
                      <td className="py-3 px-5 text-teal-100/85">{isAr ? 'يحدد عدد فترات الـ 3 ساعات المطلوبة' : 'Decides number of 3-hour slots'}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-5 font-bold text-white">{isAr ? 'الموقع في دبي' : 'Location in Dubai'}</td>
                      <td className="py-3 px-5 text-teal-100/85">{isAr ? 'تخطيط المسار والموقف ووقت الوصول' : 'Route, parking and arrival planning'}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-5 font-bold text-white">{isAr ? 'التاريخ والتوقيت' : 'Date and timing'}</td>
                      <td className="py-3 px-5 text-teal-100/85">{isAr ? 'جدولة نهارية أو ليلية على مدار 24/7' : 'Day or night scheduling, 24/7'}</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-5 font-bold text-white">{isAr ? 'الجديد مقابل التجديد' : 'First-time vs renewal mix'}</td>
                      <td className="py-3 px-5 text-teal-100/85">{isAr ? 'تخطيط سعة غرفة الأشعة السينية على متن الشاحنة' : 'X-ray capacity planning on board'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Interactive Consultation Card */}
            <div className="lg:col-span-6">
              <div className="bg-white text-[#1E2528] rounded-2xl p-6 sm:p-8 shadow-xl">
                <div className="mb-6">
                  <h3 className="text-xl font-extrabold text-[#01403F]">
                    {isAr ? 'طلب استشارة وخطة فترات تواجد' : 'Request Your TAWAJOOD Slot Plan'}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    {isAr
                      ? 'أدخل تفاصيل فريقك لإرسالها مباشرة لفريق تنسيق تواجد عبر واتساب وتأكيد التوفر والتسعير.'
                      : 'Share your team details to receive instant slot planning and direct pricing from our TAWAJOOD coordination desk.'}
                  </p>
                </div>

                {submittedWaUrl ? (
                  <div className="space-y-5 py-4">
                    <div className="p-5 rounded-xl bg-teal-50 border border-teal-200 space-y-2">
                      <div className="flex items-center gap-2 text-[#01403F] font-bold">
                        <CheckCircle2 className="w-5 h-5 text-[#128B94]" />
                        <span>{isAr ? 'تم تجهيز طلب الاستشارة بنجاح!' : 'Your TAWAJOOD Consultation Is Ready!'}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {isAr
                          ? `الخطة المقترحة: ${slotRecommendation.labelAr}. اضغط أدناه لإرسال تفاصيلك مباشرة لفريق التنسيق على واتساب لتأكيد التوقيت والتسعير.`
                          : `Recommended plan: ${slotRecommendation.labelEn}. Click below to send your details directly on WhatsApp to confirm availability and pricing.`}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={submittedWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3.5 px-5 rounded-lg bg-[#25D366] hover:bg-[#1fb857] text-white font-bold text-sm text-center inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        <span>{isAr ? 'إرسال الطلب عبر واتساب الآن' : 'Send Request on WhatsApp'}</span>
                        <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                      </a>
                      <a
                        href={OFFICIAL_PHONE_TEL}
                        className="py-3.5 px-5 rounded-lg border border-slate-300 hover:border-[#128B94] text-[#01403F] font-bold text-sm text-center inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#128B94]" />
                        <span className="tabular-nums" dir="ltr">{OFFICIAL_PHONE}</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSubmittedWaUrl(null)}
                      className="text-xs font-semibold text-slate-500 hover:text-[#128B94] underline cursor-pointer"
                    >
                      {isAr ? 'تعديل تفاصيل الطلب' : 'Edit consultation details'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleConsultationSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {isAr ? 'الاسم الكامل *' : 'Full Name *'}
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={isAr ? 'الاسم / مسؤول الموارد البشرية' : 'Your Name / HR Manager'}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {isAr ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                        </label>
                        <input
                          type="tel"
                          dir="ltr"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+971 50 000 0000"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {isAr ? 'اسم الشركة أو الجهة' : 'Company / Organization'}
                        </label>
                        <input
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder={isAr ? 'اسم الشركة (أو زيارة منزلية)' : 'Company name (or Home Visit)'}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {isAr ? 'عدد الموظفين / الأفراد' : 'Number of Employees / People'}
                        </label>
                        <input
                          type="number"
                          min={1}
                          max={2000}
                          value={groupSizeNum}
                          onChange={(e) => setGroupSizeNum(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                        />
                      </div>
                    </div>

                    {/* Live Auto-Recommended Slot Indicator */}
                    <div className="px-4 py-3 rounded-lg bg-[#F0F9FA] border border-[#128B94]/25 flex items-center justify-between gap-3 text-xs">
                      <span className="font-semibold text-slate-600">
                        {isAr ? 'الفترات المقترحة تلقائياً:' : 'Recommended Slot Plan:'}
                      </span>
                      <span className="font-bold text-[#01403F] tabular-nums">
                        {isAr ? slotRecommendation.labelAr : slotRecommendation.labelEn}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {isAr ? 'الموقع في دبي *' : 'Location in Dubai *'}
                        </label>
                        <input
                          type="text"
                          value={dubaiLocation}
                          onChange={(e) => setDubaiLocation(e.target.value)}
                          placeholder={isAr ? 'مثال: القوز، جبل علي، الخليج التجاري' : 'e.g. Al Quoz, Jebel Ali, Business Bay'}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {isAr ? 'التاريخ المفضل' : 'Preferred Date'}
                        </label>
                        <input
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {isAr ? 'الوقت / الوردية (24/7)' : 'Preferred Shift (24/7)'}
                        </label>
                        <select
                          value={shiftTiming}
                          onChange={(e) => setShiftTiming(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                        >
                          <option value="Day Shift (08:00 AM – 06:00 PM)">
                            {isAr ? 'فترة نهارية (8 ص – 6 م)' : 'Day Shift (08:00 AM – 06:00 PM)'}
                          </option>
                          <option value="Evening Shift (06:00 PM – 11:00 PM)">
                            {isAr ? 'فترة مسائية (6 م – 11 م)' : 'Evening Shift (06:00 PM – 11:00 PM)'}
                          </option>
                          <option value="Night Shift (11:00 PM – 07:00 AM)">
                            {isAr ? 'وردية ليلية (11 م – 7 ص)' : 'Night Shift (11:00 PM – 07:00 AM)'}
                          </option>
                          <option value="Weekend Slot (Saturday / Sunday)">
                            {isAr ? 'عطلة نهاية الأسبوع (السبت / الأحد)' : 'Weekend Slot (Saturday / Sunday)'}
                          </option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          {isAr ? 'نوع الفحوصات (جديد / تجديد)' : 'First-Time vs Renewal Mix'}
                        </label>
                        <select
                          value={applicantMix}
                          onChange={(e) => setApplicantMix(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                        >
                          <option value="Mixed (First-Time Blood + X-Ray & Renewals)">
                            {isAr ? 'مختلط (إقامة جديدة + تجديد)' : 'Mixed (First-Time + Renewals)'}
                          </option>
                          <option value="First-Time Visas Only (Blood Test + Chest X-Ray)">
                            {isAr ? 'إقامات جديدة فقط (دم + أشعة سينية)' : 'First-Time Visas Only (Blood + X-Ray)'}
                          </option>
                          <option value="Renewals Only (Blood Test Only)">
                            {isAr ? 'تجديد إقامات فقط (فحص دم فقط)' : 'Renewals Only (Blood Test Only)'}
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {isAr ? 'حالة الطباعة الحكومية (ESS)' : 'Typing Status (Emirates Secretarial Services)'}
                      </label>
                      <select
                        value={typingStatus}
                        onChange={(e) => setTypingStatus(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                      >
                        <option value="Need Emirates Secretarial Services typing + TAWAJOOD">
                          {isAr ? 'نحتاج إنجاز الطباعة لدى ESS مع حجز تواجد' : 'Need ESS typing services + TAWAJOOD together'}
                        </option>
                        <option value="Typing already completed with Emirates Secretarial Services">
                          {isAr ? 'تم إنجاز الطباعة بالفعل لدى الإمارات لخدمات السكرتارية' : 'Typing already completed with ESS'}
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {isAr ? 'ملاحظات إضافية (اختياري)' : 'Additional Notes (Optional)'}
                      </label>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={isAr ? 'مثال: تفاصيل الموقف أو الاحتياجات الخاصة لكبار السن' : 'e.g. Parking gate access, split shifts, or home visit details'}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#128B94] focus:border-[#128B94]"
                      />
                    </div>

                    {formError && (
                      <p className="text-xs font-semibold text-red-600">{formError}</p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-lg bg-[#128B94] hover:bg-[#01403F] text-white font-bold text-sm transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                    >
                      <span>{isAr ? 'تأكيد طلب الاستشارة والتسعير' : 'Get Slot Plan & Consultation Pricing'}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          06. FREQUENTLY ASKED QUESTIONS (ALL 7 OFFICIAL FAQS FROM PDF)
          ===================================================================== */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-bold tracking-wider uppercase text-[#128B94] mb-2">
              {isAr ? '06. الأسئلة الشائعة' : '06. Frequently Asked Questions'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#01403F] tracking-tight">
              {isAr ? 'أكثر الأسئلة شيوعاً حول شاحنة تواجد' : 'Common Questions About TAWAJOOD'}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {isAr
                ? 'إجابات واضحة على أبرز استفسارات الشركات والأفراد، وأي تفاصيل إضافية يتم تأكيدها خلال الاستشارة.'
                : 'Clear answers to the questions customers ask most about TAWAJOOD by Karama Medical Fitness Center and Emirates Secretarial Services.'}
            </p>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {TAWAJOOD_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left rtl:text-right cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#01403F] group-hover:text-[#128B94] transition-colors">
                      {isAr ? faq.qAr : faq.qEn}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#128B94]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-6 rtl:pr-0 rtl:pl-6">
                      {isAr ? faq.aAr : faq.aEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Direct Contact Strip */}
          <div className="mt-12 p-6 sm:p-8 rounded-xl bg-[#F8FAFA] border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#01403F]">
                {isAr ? 'هل لديك استفسار آخر حول جدولة فريقك؟' : 'Still have a question about scheduling your team?'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {isAr
                  ? 'تواصل مع مركز الكرامة للياقة الطبية والإمارات لخدمات السكرتارية لتأكيد الفترات والتسعير.'
                  : 'Ask during your booking consultation — pricing, parking coordination, and slots are confirmed directly.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={scrollToConsultation}
                className="px-5 py-2.5 rounded-lg bg-[#01403F] hover:bg-[#128B94] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                {isAr ? 'احجز استشارتك الآن' : 'Book Consultation'}
              </button>
              <button
                onClick={onNavigateToContact}
                className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:border-[#128B94] text-slate-800 hover:text-[#128B94] text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                {isAr ? 'تواصل معنا' : 'Contact Us'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
