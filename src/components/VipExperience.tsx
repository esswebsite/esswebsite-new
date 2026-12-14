import React from 'react';
import { Crown, Truck, Building, Sparkles, Check, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { getWhatsAppUrl } from '../utils/whatsapp';

import {
  vipMajlisLoungeImg,
  icpBiometricKioskImg,
  goldenVisaOfficeImg,
} from '../data/centerOriginalPhotos';

interface VipExperienceProps {
  language: Language;
  onBookMajlis: () => void;
  onBookMobileVan?: () => void;
  onExploreTawajood?: () => void;
}

const TAWAJOOD_TRUCK_IMAGE = '/assets/images/knowledge-hub/truck-cutout%20(1).webp';

export const VipExperience: React.FC<VipExperienceProps> = ({
  language,
  onBookMajlis,
  onExploreTawajood,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <section id="vip-mobile" className="py-16 sm:py-24 bg-[#F2F8F8] text-[#1E2528] overflow-hidden border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#128B94] uppercase mb-3">
            <Crown className="w-4 h-4 text-[#128B94]" />
            <span>{language === 'ar' ? 'الضيافة الحكومية والتنفيذية' : 'Executive Businessmen Hospitality'}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-slate-500">{language === 'ar' ? 'معايير 2026' : 'Dubai 2026 Standards'}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#1E2528] leading-tight text-balance">
            {t.vipSectionTitle}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.vipSectionDesc}
          </p>
        </div>

        {/* 2 Marquee Flagship Feature Bento Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Card 1: Private VIP Majlis Executive Lounge */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-md overflow-hidden flex flex-col justify-between group">
            <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-100">
              <img
                src={vipMajlisLoungeImg}
                alt="Emirates Business Center & ESS Authentic Private VIP Majlis Lounge in Dubai"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 bg-[#128B94] px-3 py-1.5 rounded text-xs font-bold text-white shadow-sm">
                {language === 'ar' ? 'مجلس كبار الشخصيات الأصلي' : 'Executive VIP Majlis'}
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1E2528] mb-2">
                  {t.majlisTitle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t.majlisDesc}
                </p>

                <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#128B94] shrink-0" />
                    <span>
                      {language === 'ar'
                        ? 'أجنحة خاصة معزولة للمستثمرين ورؤساء مجالس الإدارة'
                        : 'Private confidential consultation suites for UHNW & Corporate Boards'}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#128B94] shrink-0" />
                    <span>
                      {language === 'ar'
                        ? 'ضيافة إماراتية وقهوة عربية مع خدمة صف السيارات المجانية (Valet)'
                        : 'Authentic Emirati hospitality & complimentary VIP valet service'}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#128B94] shrink-0" />
                    <span>
                      {language === 'ar'
                        ? 'إنجاز الإقامة الذهبية والفحص الطبي في أقل من ساعة'
                        : 'Simultaneous Golden Visa, DHA medical results & Emirates ID in < 60 mins'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between flex-wrap gap-3">
                <span className="text-xs text-slate-500 font-medium">
                  {language === 'ar' ? 'متاح بالموعد المسبق' : 'By Advance Reservation'}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={getWhatsAppUrl(
                      language === 'ar'
                        ? 'مرحباً، أود الاستفسار وحجز مجلس كبار الشخصيات VIP Majlis في مركز الإمارات للأعمال.'
                        : 'Hello, I would like to inquire about and book the VIP Majlis Executive Lounge at Emirates Business Center.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-md transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.301-.15-1.782-.879-2.057-.98-.276-.1-.476-.15-.676.15-.2.301-.776.98-.952 1.18-.175.2-.351.226-.652.075-1.928-.965-3.197-1.724-4.471-3.914-.337-.58-.034-.894.116-1.044.136-.135.301-.351.452-.527.15-.175.2-.301.3-.501.1-.2.05-.376-.025-.526-.075-.15-.676-1.63-.927-2.232-.244-.587-.492-.507-.676-.516-.175-.008-.376-.01-.577-.01-.2 0-.526.075-.802.376-.276.301-1.053 1.028-1.053 2.507 0 1.479 1.078 2.908 1.228 3.109.15.2 2.122 3.24 5.141 4.544 2.155.93 2.998.988 4.07.828.653-.098 1.782-.728 2.033-1.431.251-.703.251-1.305.176-1.431-.076-.126-.276-.201-.577-.352z" />
                    </svg>
                    <span>{language === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                  </a>
                  <button
                    onClick={onBookMajlis}
                    className="px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#128B94] hover:bg-[#01403F] rounded-md transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
                  >
                    <span>{t.exploreMajlisBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: TAWAJOOD — Door to Door Mobile Medical Truck */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-md overflow-hidden flex flex-col justify-between group">
            <div className="relative h-64 sm:h-72 overflow-hidden bg-gradient-to-br from-[#EDF7F8] via-white to-[#E2F2F3] border-b border-slate-100 flex items-center justify-center p-5 sm:p-7">
              <img
                src={TAWAJOOD_TRUCK_IMAGE}
                alt="TAWAJOOD Mobile Medical Fitness Truck — Karama Medical Fitness Center & Smart Salem Dubai Health"
                className="w-full h-full object-contain drop-shadow-[0_14px_18px_rgba(1,64,63,0.16)] transition-transform duration-700 group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 bg-[#01403F] text-white px-3 py-1.5 rounded text-xs font-bold shadow-sm flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-teal-300" />
                <span>{language === 'ar' ? 'تواجد · أول شاحنة فحص طبي متكاملة' : 'TAWAJOOD · UAE’s First Full Mobile Truck'}</span>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#128B94] mb-1.5">
                  <span>{language === 'ar' ? 'مركز الكرامة للياقة الطبية' : 'Karama Medical Fitness Center'}</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span>{language === 'ar' ? 'الإمارات لخدمات السكرتارية' : 'Emirates Secretarial Services'}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1E2528] mb-2">
                  {language === 'ar'
                    ? 'تواجد — خدمة فحص اللياقة الطبية المتحركة'
                    : 'TAWAJOOD — Door to Door Medical Services'}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {language === 'ar'
                    ? 'أول شاحنة فحص لياقة طبية متكاملة في دولة الإمارات مجهزة بالاستقبال وسحب الدم والأشعة السينية على متنها — تصل إلى شركتك أو موقعك في أي مكان بدبي على مدار الساعة 24/7 دون تنقل الموظفين.'
                    : 'The first fully functional mobile medical truck in the UAE — carrying Reception, Blood Test, and Chest X-Ray all on board. Delivered directly to your company, warehouse, labour camp, or home anywhere in Dubai, 24/7.'}
                </p>

                <ul className="mt-5 space-y-2.5 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#128B94] shrink-0 mt-0.5" />
                    <span>
                      {language === 'ar'
                        ? 'استقبال وفحص دم وأشعة سينية على متن الشاحنة — للفحص الأول والتجديد في زيارة واحدة'
                        : 'Reception, Blood Test & Chest X-Ray on board — first-time & renewal visa medicals in one visit'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#128B94] shrink-0 mt-0.5" />
                    <span>
                      {language === 'ar'
                        ? 'تستوعب الفترة الواحدة (3 ساعات) من 30 إلى 70 موظفاً مع إمكانية حجز عدة فترات متتالية'
                        : '30–70 employees per 3-hour slot — book multiple consecutive slots for 100+ staff & night shifts'}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#128B94] shrink-0 mt-0.5" />
                    <span>
                      {language === 'ar'
                        ? 'مولد كهربائي مدمج (يتطلب موقفاً مناسباً فقط) — متاح للشركات، سكن العمال، وكبار السن بالمنزل'
                        : 'Self-powered with inbuilt generator (only suitable parking needed) — corporates, camps & home visits'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between flex-wrap gap-3">
                <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#128B94]" />
                  <span>{language === 'ar' ? 'دبي فقط · متاح 24/7 · التسعير عبر الاستشارة' : 'Dubai Only · 24/7 · Pricing via Consultation'}</span>
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={getWhatsAppUrl(
                      language === 'ar'
                        ? 'مرحباً فريق مركز الكرامة للياقة الطبية، أرغب في الاستفسار عن حجز شاحنة تواجد (TAWAJOOD) للفحص الطبي المتنقل في دبي.'
                        : 'Hello Karama Medical Fitness Center, I would like a consultation and slot plan for TAWAJOOD Door to Door Mobile Medical Truck in Dubai.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#25D366] hover:bg-[#20bd5a] rounded-md transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs whitespace-nowrap"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.301-.15-1.782-.879-2.057-.98-.276-.1-.476-.15-.676.15-.2.301-.776.98-.952 1.18-.175.2-.351.226-.652.075-1.928-.965-3.197-1.724-4.471-3.914-.337-.58-.034-.894.116-1.044.136-.135.301-.351.452-.527.15-.175.2-.301.3-.501.1-.2.05-.376-.025-.526-.075-.15-.676-1.63-.927-2.232-.244-.587-.492-.507-.676-.516-.175-.008-.376-.01-.577-.01-.2 0-.526.075-.802.376-.276.301-1.053 1.028-1.053 2.507 0 1.479 1.078 2.908 1.228 3.109.15.2 2.122 3.24 5.141 4.544 2.155.93 2.998.988 4.07.828.653-.098 1.782-.728 2.033-1.431.251-.703.251-1.305.176-1.431-.076-.126-.276-.201-.577-.352z" />
                    </svg>
                    <span>{language === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                  </a>
                  {onExploreTawajood && (
                    <button
                      onClick={onExploreTawajood}
                      className="px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#128B94] hover:bg-[#01403F] rounded-md transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs whitespace-nowrap"
                    >
                      <span>{language === 'ar' ? 'تفاصيل خدمة تواجد' : 'Explore TAWAJOOD'}</span>
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dual Spotlight: Smart Kiosks & Golden Visa Lounge */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Spotlight 1: Smart Kiosks & Instant Digital Biometrics */}
          <div className="p-6 sm:p-7 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
            <div className="w-full sm:w-2/5 rounded-lg overflow-hidden border border-slate-200 shrink-0">
              <img
                src={icpBiometricKioskImg}
                alt="ICP Certified Smart Biometric Kiosk Terminal"
                className="w-full h-44 object-cover object-center"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>

            <div className="w-full sm:w-3/5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#128B94] uppercase tracking-wider mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'التقنيات البيومترية الذكية' : 'Smart Biometric Infrastructure'}</span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-[#1E2528] mb-1.5">
                {language === 'ar'
                  ? 'محطات الهوية الذكية المعتمدة من الهيئة الاتحادية ICP'
                  : 'ICP Certified Biometric Verification & Smart Kiosk'}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'ar'
                  ? 'تجهيزات متطورة مطابقة لأحدث معايير هيئة الهوية والجنسية وإقامة دبي. التقاط فوري للبصمات ومسح الجوازات وتحديث UAE Pass دون أي طوابير.'
                  : 'Equipped with the latest Federal Authority for Identity (ICP) compliant biometric pods. Instant fingerprint capture, iris validation, and UAE Pass synchronization.'}
              </p>
            </div>
          </div>

          {/* Spotlight 2: Golden Visa Executive Suite */}
          <div className="p-6 sm:p-7 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
            <div className="w-full sm:w-2/5 rounded-lg overflow-hidden border border-slate-200 shrink-0">
              <img
                src={goldenVisaOfficeImg}
                alt="Emirates Business Center Golden Visa Holder Executive Suite"
                className="w-full h-44 object-cover object-center"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>

            <div className="w-full sm:w-3/5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#128B94] uppercase tracking-wider mb-1">
                <Crown className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'جناح المستثمرين الذهبي' : 'Investor Golden Visa Suite'}</span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-[#1E2528] mb-1.5">
                {language === 'ar'
                  ? 'صالة حاملي الإقامة الذهبية (10 سنوات)'
                  : 'Exclusive 10-Year Golden Visa Suite'}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {language === 'ar'
                  ? 'جناح استشارات خاص للمستثمرين العقاريين ورواد الأعمال وأصحاب المواهب التخصصية، لإنهاء إجراءات الإقامة الذهبية الشاملة في أجواء من الفخامة والخصوصية.'
                  : 'Private consultation suite designed for real estate investors, business founders, and specialized talents processing 10-year residency with complete privacy and expedited turnaround.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
