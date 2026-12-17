import React from 'react';
import {
  ShieldCheck,
  RotateCcw,
  FileText,
  Cookie,
  AlertCircle,
  ChevronRight,
  ChevronLeft,
  PhoneCall,
  Mail,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';
import { Language } from '../types';
import { LEGAL_POLICIES, LEGAL_POLICY_ORDER, LegalPolicyKey } from '../data/legalPoliciesData';
import { getWhatsAppUrl, OFFICIAL_PHONE, OFFICIAL_PHONE_TEL } from '../utils/whatsapp';

interface LegalPolicyPageProps {
  policyType: LegalPolicyKey;
  language: Language;
  onNavigateToHome: () => void;
  onNavigateToContact: () => void;
  onSelectPolicy: (policy: LegalPolicyKey) => void;
}

const POLICY_ICONS: Record<LegalPolicyKey, React.FC<{ className?: string }>> = {
  privacy: ShieldCheck,
  return_policy: RotateCcw,
  terms: FileText,
  cookie: Cookie,
  disclaimer: AlertCircle,
};

export const LegalPolicyPage: React.FC<LegalPolicyPageProps> = ({
  policyType,
  language,
  onNavigateToHome,
  onNavigateToContact,
  onSelectPolicy,
}) => {
  const isAr = language === 'ar';
  const doc = LEGAL_POLICIES[policyType];
  const ArrowIcon = isAr ? ChevronLeft : ChevronRight;
  const ActiveIcon = POLICY_ICONS[policyType];

  const whatsAppUrl = getWhatsAppUrl(
    isAr
      ? `مرحباً، لدي استفسار بخصوص ${doc.navLabelAr} في مركز الإمارات لخدمات السكرتارية / مركز الكرامة للياقة الطبية.`
      : `Hello, I have an inquiry regarding the ${doc.navLabelEn} at Emirates Secretarial Services / Karama Medical Fitness Center.`
  );

  return (
    <div className={`min-h-screen bg-slate-50 pt-18 sm:pt-22 lg:pt-24 pb-20 ${isAr ? 'font-arabic' : ''}`}>
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium flex-wrap">
            <button
              type="button"
              onClick={onNavigateToHome}
              className="hover:text-[#128B94] transition-colors cursor-pointer"
            >
              {isAr ? 'الرئيسية' : 'Home'}
            </button>
            <ArrowIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-500">{isAr ? 'السياسات القانونية' : 'Legal & Compliance'}</span>
            <ArrowIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-900 font-semibold">{isAr ? doc.navLabelAr : doc.navLabelEn}</span>
          </nav>
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#01403F] via-[#085C5E] to-[#128B94] text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium text-teal-100/90">
              <ActiveIcon className="w-4 h-4 text-teal-200 shrink-0" />
              <span>{isAr ? doc.effectiveDateAr : doc.effectiveDateEn}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight text-balance">
              {isAr ? doc.titleAr : doc.titleEn}
            </h1>

            <p className="text-sm sm:text-base text-teal-50/90 leading-relaxed max-w-2xl">
              {isAr ? doc.subtitleAr : doc.subtitleEn}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar Navigation & Official Contact */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-2">
                {isAr ? 'السياسات والوثائق القانونية' : 'Legal & Policy Pages'}
              </h2>
              <nav aria-label={isAr ? 'التنقل بين السياسات' : 'Legal Policies Navigation'} className="space-y-1">
                {LEGAL_POLICY_ORDER.map((key) => {
                  const item = LEGAL_POLICIES[key];
                  const Icon = POLICY_ICONS[key];
                  const active = key === policyType;
                  return (
                    <a
                      key={key}
                      href={isAr ? `/ar${item.slug}` : item.slug}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectPolicy(key);
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        active
                          ? 'bg-[#01403F] text-white'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-[#01403F]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-teal-200' : 'text-[#128B94]'}`} />
                        <span className="truncate">{isAr ? item.navLabelAr : item.navLabelEn}</span>
                      </span>
                      <ArrowIcon className={`w-4 h-4 shrink-0 ${active ? 'text-teal-200' : 'text-slate-400'}`} />
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Official Help & Verification Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  {isAr ? 'قنوات التواصل الرسمية' : 'Official Compliance Desk'}
                </h2>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {isAr
                    ? 'شركة الإمارات لخدمات السكرتارية ومركز الكرامة للياقة الطبية (مركز الإمارات للأعمال)'
                    : 'Emirates Secretarial Services · Emirates Business Center · Karama Medical Fitness Center'}
                </p>
              </div>

              <div className="space-y-2.5 text-xs text-slate-700 pt-2 border-t border-slate-100">
                <a
                  href="mailto:info@ess.ae"
                  className="flex items-center gap-2.5 hover:text-[#01403F] transition-colors font-medium"
                >
                  <Mail className="w-4 h-4 text-[#128B94] shrink-0" />
                  <span>info@ess.ae</span>
                </a>
                <a
                  href={OFFICIAL_PHONE_TEL}
                  className="flex items-center gap-2.5 hover:text-[#01403F] transition-colors font-medium font-mono tabular-nums"
                  dir="ltr"
                >
                  <PhoneCall className="w-4 h-4 text-[#128B94] shrink-0" />
                  <span>{OFFICIAL_PHONE}</span>
                </a>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#128B94] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    {isAr
                      ? 'بناية الفجر، الكرامة، بجوار بريد الكرامة، دبي، الإمارات العربية المتحدة'
                      : 'Al Karama, Next to Karama Post Office, Dubai, United Arab Emirates'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-white font-bold text-xs text-center transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <span>{isAr ? 'واتساب' : 'WhatsApp'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={onNavigateToContact}
                  className="py-2.5 px-3 rounded-xl bg-[#01403F] hover:bg-[#025554] text-white font-bold text-xs text-center transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isAr ? 'صفحة التواصل' : 'Contact Page'}
                </button>
              </div>
            </div>
          </aside>

          {/* Main Legal Document Body */}
          <article className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 space-y-8">
            {/* Introduction */}
            <div className="space-y-4 pb-6 border-b border-slate-200">
              {(isAr ? doc.introParagraphsAr : doc.introParagraphsEn).map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            {/* Policy Sections */}
            <div className="space-y-8">
              {doc.sections.map((section, idx) => {
                const heading = isAr ? section.headingAr : section.headingEn;
                const paragraphs = isAr ? section.paragraphsAr : section.paragraphsEn;
                const bullets = isAr ? section.bulletsAr : section.bulletsEn;

                return (
                  <section key={idx} className="space-y-3">
                    <h2 className="text-lg sm:text-xl font-bold text-[#01403F] tracking-tight">
                      {heading}
                    </h2>

                    {paragraphs &&
                      paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                          {p}
                        </p>
                      ))}

                    {bullets && bullets.length > 0 && (
                      <ul className="space-y-2.5 pt-1">
                        {bullets.map((bullet, bIdx) => {
                          const colonIdx = bullet.indexOf(':');
                          const hasLabel = colonIdx > 0 && colonIdx < 45;
                          return (
                            <li
                              key={bIdx}
                              className="flex items-start gap-3 text-sm sm:text-base text-slate-700 leading-relaxed"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-[#128B94] shrink-0 mt-2.5"
                                aria-hidden="true"
                              />
                              <span>
                                {hasLabel ? (
                                  <>
                                    <strong className="font-semibold text-slate-900">
                                      {bullet.slice(0, colonIdx + 1)}
                                    </strong>
                                    {bullet.slice(colonIdx + 1)}
                                  </>
                                ) : (
                                  bullet
                                )}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </section>
                );
              })}
            </div>

            {/* Closing Note */}
            {(isAr ? doc.closingNoteAr : doc.closingNoteEn) && (
              <div className="pt-6 border-t border-slate-200">
                <p className="text-sm font-medium text-slate-600 leading-relaxed">
                  {isAr ? doc.closingNoteAr : doc.closingNoteEn}
                </p>
              </div>
            )}
          </article>
        </div>
      </section>
    </div>
  );
};
