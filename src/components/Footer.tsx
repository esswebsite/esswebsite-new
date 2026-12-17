import React from 'react';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ChevronRight, ChevronLeft, Award, Users, Building2, Sparkles, BookOpen, Star } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import { OFFICIAL_MAPS } from '../data/socialAndMapLinks';
import { SocialLinks } from './SocialLinks';
import { getWhatsAppUrl, OFFICIAL_PHONE, OFFICIAL_PHONE_TEL } from '../utils/whatsapp';

interface FooterProps {
  language: Language;
  onNavigatePage?: (page: string) => void;
  onNavClick: (sectionId: string) => void;
  onOpenBooking: () => void;
  onNavigateToDepartment?: (deptId: string) => void;
  onNavigateToService?: (serviceId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onNavigatePage,
  onNavClick,
  onOpenBooking,
  onNavigateToDepartment,
  onNavigateToService,
}) => {
  const t = TRANSLATIONS[language];
  const isAr = language === 'ar';

  const handlePageClick = (page: string) => {
    if (onNavigatePage) {
      onNavigatePage(page);
    } else {
      onNavClick(page);
    }
  };

  return (
    <footer className="bg-[#11181C] text-slate-300 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          {/* Brand & Authorization Summary (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="compact" inverted={true} />

            <p className="text-slate-300 leading-relaxed text-xs pr-4 rtl:pr-0 rtl:pl-4 mt-3">
              {t.footerDisclaimer}
            </p>

            <div className="pt-2 text-slate-300 space-y-1.5 text-[11px] border-t border-slate-800">
              <p>
                <strong className="text-white">{isAr ? 'التأسيس والريادة:' : 'Established:'}</strong>{' '}
                {isAr ? 'تأسس في عام 2013 · دبي، الإمارات' : 'Founded in 2013 · Dubai, UAE'}
              </p>
              <p>
                <strong className="text-white">{isAr ? 'الاعتمادات الوزارية:' : 'Accreditations:'}</strong>{' '}
                GDRFA Amer #772 · MoHRE Tasheel · DET · Dubai Courts
              </p>
              <p>
                <strong className="text-white">{isAr ? 'الفحص الطبي المعتمد:' : 'Clinical JCI:'}</strong>{' '}
                Al Karama Medical Fitness Express Center (Salem)
              </p>
              <p>
                <strong className="text-white">{isAr ? 'البوابة الرسمية:' : 'Official Hub:'}</strong>{' '}
                <span className="text-[#14B8A6] font-bold">ess.ae</span> ·{' '}
                <span className="text-[#14B8A6] font-bold">info@ess.ae</span>
              </p>
            </div>

            {/* Official Social Media Channels */}
            <div className="pt-2">
              <span className="text-[11px] font-bold text-slate-400 block mb-2 uppercase tracking-wider">
                {isAr ? 'منصات التواصل الرسمية' : 'Official Social Channels'}
              </span>
              <SocialLinks variant="icons" />
            </div>
          </div>

          {/* Quick Pages Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {isAr ? 'صفحات الموقع' : 'Main Pages'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handlePageClick('home')}
                  className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left rtl:text-right text-slate-300 block"
                >
                  {t.navHome || (isAr ? 'الرئيسية' : 'Home')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('about')}
                  className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left rtl:text-right text-slate-300 block"
                >
                  {t.navAbout || (isAr ? 'من نحن' : 'About Us')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('departments')}
                  className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left rtl:text-right text-slate-300 block"
                >
                  {t.navDepartmentsServices || (isAr ? 'الدوائر والخدمات' : 'Departments & Services')}
                </button>
              </li>

              <li>
                <button
                  onClick={() => handlePageClick('gallery')}
                  className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left rtl:text-right text-slate-300 block"
                >
                  {t.navGallery || (isAr ? 'معرض المركز' : 'Center Gallery')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('faq')}
                  className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left rtl:text-right text-slate-300 block"
                >
                  {t.navFaq || (isAr ? 'الأسئلة الشائعة' : 'FAQ')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('contact')}
                  className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left rtl:text-right text-slate-300 block"
                >
                  {t.navContact || (isAr ? 'اتصل بنا وموقع المركز' : 'Contact Us')}
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Profile Sections (2 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-[#128B94] uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              {isAr ? 'الملف المؤسسي والقيادة' : 'Company & Governance'}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => handlePageClick('ceo')}
                  className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left rtl:text-right text-slate-300 block font-semibold"
                >
                  {isAr ? 'السيد هاني إبراهيم (الرئيس التنفيذي)' : 'Hani Ebrahim (CEO / MD)'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('team')}
                  className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left rtl:text-right text-slate-300 block"
                >
                  {isAr ? 'فريق العمل ونخبة المستشارين' : 'Our Team & Officers'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('clients')}
                  className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left rtl:text-right text-slate-300 block"
                >
                  {isAr ? 'شركاء النجاح وكبار المتعاملين (28)' : 'Our Regular Clients (28)'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('awards')}
                  className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left rtl:text-right text-slate-300 block"
                >
                  {isAr ? 'شهادات الجودة والأوسمة (JCI & ISO)' : 'Awards & Certifications'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('events')}
                  className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left rtl:text-right text-slate-300 block"
                >
                  {isAr ? 'الفعاليات والاحتفالات الوطنية' : 'Events & Celebrations'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePageClick('blog')}
                  className="hover:text-[#14B8A6] transition-colors cursor-pointer text-left rtl:text-right text-slate-300 block"
                >
                  {isAr ? 'مركز المعرفة وأدلة المعاملات' : 'Knowledge Hub & Blog'}
                </button>
              </li>
            </ul>
          </div>

          {/* Location & Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {isAr ? 'المقر الرئيسي والتواصل' : 'Headquarters & Support'}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                <span>{t.footerAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#14B8A6] shrink-0" />
                <a
                  href={OFFICIAL_PHONE_TEL}
                  className="hover:text-white transition-colors font-mono tabular-nums text-slate-200"
                >
                  {OFFICIAL_PHONE} ({t.footerPhone})
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#14B8A6] shrink-0" />
                <a
                  href="mailto:info@ess.ae"
                  className="hover:text-white transition-colors text-slate-200"
                >
                  {t.footerEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1">
                <Clock className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                <span>{t.footerHours}</span>
              </li>
              <li className="pt-2 space-y-2">
                <a
                  href={getWhatsAppUrl(
                    isAr
                      ? 'مرحباً، أود التواصل مع خدمة العملاء والاستفسار عن المعاملات في مركز الكرامة للياقة الطبية والإمارات لخدمات السكرتارية.'
                      : 'Hello, I would like to contact customer support regarding transactions at Emirates Secretarial Services / Karama Medical Fitness Center.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs transition-colors text-center cursor-pointer shadow-md flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.301-.15-1.782-.879-2.057-.98-.276-.1-.476-.15-.676.15-.2.301-.776.98-.952 1.18-.175.2-.351.226-.652.075-1.928-.965-3.197-1.724-4.471-3.914-.337-.58-.034-.894.116-1.044.136-.135.301-.351.452-.527.15-.175.2-.301.3-.501.1-.2.05-.376-.025-.526-.075-.15-.676-1.63-.927-2.232-.244-.587-.492-.507-.676-.516-.175-.008-.376-.01-.577-.01-.2 0-.526.075-.802.376-.276.301-1.053 1.028-1.053 2.507 0 1.479 1.078 2.908 1.228 3.109.15.2 2.122 3.24 5.141 4.544 2.155.93 2.998.988 4.07.828.653-.098 1.782-.728 2.033-1.431.251-.703.251-1.305.176-1.431-.076-.126-.276-.201-.577-.352z" />
                  </svg>
                  <span>{isAr ? 'تواصل فوري عبر واتساب' : 'Direct WhatsApp Desk'}</span>
                </a>

                <button
                  onClick={onOpenBooking}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#128B94] hover:bg-[#0F766E] text-white font-bold text-xs transition-colors text-center cursor-pointer shadow-md"
                >
                  {t.bookAppointmentBtn}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Compliance Pages Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-center sm:justify-between gap-x-6 gap-y-2.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            {isAr ? 'السياسات واللوائح القانونية' : 'Legal & Compliance'}
          </span>
          <nav
            aria-label={isAr ? 'روابط السياسات القانونية' : 'Legal Policies Links'}
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-300"
          >
            <a
              href={isAr ? '/ar/privacy-policy' : '/privacy-policy'}
              onClick={(e) => {
                e.preventDefault();
                handlePageClick('privacy-policy');
              }}
              className="hover:text-[#14B8A6] transition-colors whitespace-nowrap"
            >
              {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </a>
            <a
              href={isAr ? '/ar/return-policy' : '/return-policy'}
              onClick={(e) => {
                e.preventDefault();
                handlePageClick('return-policy');
              }}
              className="hover:text-[#14B8A6] transition-colors whitespace-nowrap"
            >
              {isAr ? 'سياسة الإرجاع' : 'Return Policy'}
            </a>
            <a
              href={isAr ? '/ar/terms-and-conditions' : '/terms-and-conditions'}
              onClick={(e) => {
                e.preventDefault();
                handlePageClick('terms-and-conditions');
              }}
              className="hover:text-[#14B8A6] transition-colors whitespace-nowrap"
            >
              {isAr ? 'الشروط والأحكام' : 'Terms & Conditions'}
            </a>
            <a
              href={isAr ? '/ar/cookie-policy' : '/cookie-policy'}
              onClick={(e) => {
                e.preventDefault();
                handlePageClick('cookie-policy');
              }}
              className="hover:text-[#14B8A6] transition-colors whitespace-nowrap"
            >
              {isAr ? 'سياسة ملفات الارتباط' : 'Cookie Policy'}
            </a>
            <a
              href={isAr ? '/ar/disclaimer' : '/disclaimer'}
              onClick={(e) => {
                e.preventDefault();
                handlePageClick('disclaimer');
              }}
              className="hover:text-[#14B8A6] transition-colors whitespace-nowrap"
            >
              {isAr ? 'إخلاء المسؤولية' : 'Disclaimer'}
            </a>
          </nav>
        </div>

        {/* Bottom Legal Notice */}
        <div className="mt-5 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-[11px]">
          <p>{t.footerCopyright}</p>
          <div className="flex items-center gap-4 flex-wrap">
            <a
              href={OFFICIAL_MAPS.shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 hover:text-teal-300 font-bold flex items-center gap-1"
            >
              <MapPin className="w-3 h-3" />
              <span>{isAr ? 'ملف جوجل الرسمي الموثق' : 'Verified Google Business Profile'}</span>
            </a>
            <span aria-hidden="true">·</span>
            <span>UAE Sovereign Standards</span>
            <span aria-hidden="true">·</span>
            <span>JCI Accredited DHA Center</span>
            <span aria-hidden="true">·</span>
            <span>ISO 9001:2015 Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
