export type LegalPolicyKey = 'privacy' | 'return_policy' | 'terms' | 'cookie' | 'disclaimer';

export interface PolicySectionBlock {
  headingEn: string;
  headingAr: string;
  paragraphsEn?: string[];
  paragraphsAr?: string[];
  bulletsEn?: string[];
  bulletsAr?: string[];
}

export interface LegalPolicyDocument {
  key: LegalPolicyKey;
  slug: string;
  navLabelEn: string;
  navLabelAr: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  effectiveDateEn: string;
  effectiveDateAr: string;
  introParagraphsEn: string[];
  introParagraphsAr: string[];
  sections: PolicySectionBlock[];
  closingNoteEn?: string;
  closingNoteAr?: string;
  includeContactCard?: boolean;
}

export const LEGAL_POLICY_ORDER: LegalPolicyKey[] = [
  'privacy',
  'return_policy',
  'terms',
  'cookie',
  'disclaimer',
];

export const LEGAL_POLICIES: Record<LegalPolicyKey, LegalPolicyDocument> = {
  privacy: {
    key: 'privacy',
    slug: '/privacy-policy',
    navLabelEn: 'Privacy Policy',
    navLabelAr: 'سياسة الخصوصية',
    titleEn: 'Privacy Policy',
    titleAr: 'سياسة الخصوصية',
    subtitleEn: 'Privacy Policy for Emirates Secretarial Services & Karama Medical Fitness Center',
    subtitleAr: 'سياسة الخصوصية لمركز الإمارات لخدمات السكرتارية ومركز الكرامة للياقة الطبية',
    effectiveDateEn: 'Effective Date: 2026 · Official Portal: ess.ae',
    effectiveDateAr: 'تاريخ السريان: 2026 · البوابة الرسمية: ess.ae',
    introParagraphsEn: [
      'Welcome to Emirates Secretarial Services & Karama Medical Fitness Center (also operating as Emirates Business Center and Karama Medical Center, collectively "we," "our," "us"). We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website (ess.ae), mobile application, or services (collectively, the "Platform").',
      'By accessing or using our Platform, you agree to the terms of this Privacy Policy. If you do not agree with the terms, please do not use our Platform.',
    ],
    introParagraphsAr: [
      'مرحباً بكم في شركة الإمارات لخدمات السكرتارية ومركز الكرامة للياقة الطبية (المعروف أيضاً بمركز الإمارات للأعمال ومركز الكرامة الطبي، ويُشار إلينا مجتمعين بـ "نحن" أو "لنا"). نلتزم بحماية خصوصيتكم وضمان أمن معلوماتكم الشخصية. توضح سياسة الخصوصية هذه كيفية جمع معلوماتكم واستخدامها والإفصاح عنها وحمايتها عند استخدامكم لموقعنا الإلكتروني (ess.ae) أو تطبيقنا أو خدماتنا (ويُشار إليها مجتمعة بـ "المنصة").',
      'من خلال الوصول إلى منصتنا أو استخدامها، فإنكم توافقون على شروط سياسة الخصوصية هذه. إذا كنتم لا توافقون على هذه الشروط، يرجى عدم استخدام المنصة.',
    ],
    sections: [
      {
        headingEn: '1. Information We Collect',
        headingAr: '1. المعلومات التي نقوم بجمعها',
        paragraphsEn: ['We may collect the following types of information:'],
        paragraphsAr: ['قد نقوم بجمع الأنواع التالية من المعلومات:'],
        bulletsEn: [
          'Personal Information: Name, email address, phone number, and other contact or transaction details provided during inquiries or bookings.',
          'Usage Data: IP address, browser type, device information, pages visited, time spent, and diagnostic browsing metrics.',
          'Cookies and Tracking Technologies: We use cookies to enhance your experience, analyze trends, and administer the Platform.',
        ],
        bulletsAr: [
          'المعلومات الشخصية: الاسم، البريد الإلكتروني، رقم الهاتف، وبيانات التواصل أو المعاملات المقدمة عند الاستفسار أو حجز المواعيد.',
          'بيانات الاستخدام: عنوان بروتوكول الإنترنت (IP)، ونوع المتصفح، ومعلومات الجهاز، والصفحات التي تمت زيارتها، ومدة التصفح.',
          'ملفات تعريف الارتباط وتقنيات التتبع: نستخدم ملفات تعريف الارتباط لتحسين تجربتكم وتحليل الاتجاهات وإدارة المنصة.',
        ],
      },
      {
        headingEn: '2. How We Use Your Information',
        headingAr: '2. كيفية استخدام معلوماتكم',
        paragraphsEn: ['We use your information for the following purposes:'],
        paragraphsAr: ['نستخدم معلوماتكم للأغراض التالية:'],
        bulletsEn: [
          'To provide, operate, and maintain our services.',
          'To process bookings, payments, and service requests.',
          'To communicate with you regarding your bookings, updates, and promotions.',
          'To improve our Platform and services.',
          'To comply with legal and regulatory requirements.',
          'To protect the security and integrity of our Platform.',
        ],
        bulletsAr: [
          'لتقديم خدماتنا وتشغيلها وصيانتها.',
          'لمعالجة الحجوزات والمدفوعات وطلبات الخدمات.',
          'للتواصل معكم بشأن حجوزاتكم وتحديثات المعاملات والعروض الترويجية.',
          'لتطوير وتحسين منصتنا وجودة خدماتنا.',
          'للامتثال للمتطلبات القانونية والتنظيمية المعمول بها في دولة الإمارات.',
          'لحماية أمن وسلامة منصتنا.',
        ],
      },
      {
        headingEn: '3. Sharing Your Information',
        headingAr: '3. مشاركة معلوماتكم',
        paragraphsEn: ['We may share your information strictly when required with:'],
        paragraphsAr: ['قد نشارك معلوماتكم حصرياً عند الحاجة مع:'],
        bulletsEn: [
          'Authorized UAE Government Authorities for completing requested applications and medical fitness registrations.',
          'Legal Obligations when required by applicable laws, court orders, or regulatory directives.',
        ],
        bulletsAr: [
          'الجهات الحكومية المختصة في دولة الإمارات العربية المتحدة لإنجاز المعاملات وفحوصات اللياقة الطبية المطلوبة.',
          'الالتزامات القانونية عندما يقتضي القانون أو الأوامر القضائية أو اللوائح التنظيمية ذلك.',
        ],
      },
      {
        headingEn: '4. Data Security',
        headingAr: '4. أمن البيانات',
        paragraphsEn: [
          'We implement appropriate technical and organizational measures to protect your information from unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure.',
        ],
        paragraphsAr: [
          'نطبق التدابير التقنية والتنظيمية المناسبة لحماية معلوماتكم من الوصول غير المصرح به أو الإفصاح أو التعديل أو الإتلاف. ومع ذلك، لا توجد وسيلة نقل عبر الإنترنت أو تخزين إلكتروني آمنة بنسبة 100%.',
        ],
      },
      {
        headingEn: '5. Your Rights',
        headingAr: '5. حقوقكم',
        paragraphsEn: ['Depending on applicable laws, you may have the following rights:'],
        paragraphsAr: ['وفقاً للقوانين المعمول بها، قد تتمتعون بالحقوق التالية:'],
        bulletsEn: [
          'Access: Request a copy of the personal information we hold about you.',
          'Correction: Request corrections to inaccurate or incomplete information.',
          'Deletion: Request deletion of your personal information, subject to legal and statutory retention requirements.',
        ],
        bulletsAr: [
          'الوصول: طلب نسخة من المعلومات الشخصية التي نحتفظ بها عنكم.',
          'التصحيح: طلب تصحيح أي معلومات غير دقيقة أو غير مكتملة.',
          'الحذف: طلب حذف معلوماتكم الشخصية، مع مراعاة المتطلبات القانونية والتنظيمية للاحتفاظ بالبيانات.',
        ],
      },
      {
        headingEn: '6. Retention of Information',
        headingAr: '6. الاحتفاظ بالمعلومات',
        paragraphsEn: [
          'We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy or as required by law.',
        ],
        paragraphsAr: [
          'نحتفظ بمعلوماتكم الشخصية فقط للمدة اللازمة لتحقيق الأغراض الموضحة في سياسة الخصوصية هذه أو وفقاً لما يقتضيه القانون.',
        ],
      },
      {
        headingEn: '7. Third-Party Links',
        headingAr: '7. روابط الأطراف الثالثة',
        paragraphsEn: [
          'Our Platform may contain links to third-party websites or official external portals. We are not responsible for the privacy practices or content of these third parties. Please review their privacy policies before providing any information.',
        ],
        paragraphsAr: [
          'قد تحتوي منصتنا على روابط لمواقع أو بوابات إلكترونية تابعة لأطراف ثالثة. نحن غير مسؤولين عن ممارسات الخصوصية أو المحتوى الخاص بتلك الجهات، ويرجى مراجعة سياسات الخصوصية الخاصة بها قبل تقديم أي معلومات.',
        ],
      },
      {
        headingEn: "8. Children's Privacy",
        headingAr: '8. خصوصية الأطفال',
        paragraphsEn: [
          'Our Platform is not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware of such collection, we will take steps to delete the information.',
        ],
        paragraphsAr: [
          'منصتنا غير موجهة للأفراد الذين تقل أعمارهم عن 18 عاماً. نحن لا نجمع معلومات شخصية من الأطفال عن قصد، وإذا علمنا بحدوث ذلك سنتخذ الخطوات اللازمة لحذف تلك المعلومات.',
        ],
      },
      {
        headingEn: '9. Changes to This Privacy Policy',
        headingAr: '9. التعديلات على سياسة الخصوصية',
        paragraphsEn: [
          'We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date. Your continued use of the Platform constitutes acceptance of the revised policy.',
        ],
        paragraphsAr: [
          'قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سيتم نشر أي تعديلات على هذه الصفحة مع تحديث تاريخ السريان، ويُعد استمراركم في استخدام المنصة موافقة على السياسة المعدلة.',
        ],
      },
      {
        headingEn: '10. Contact Us',
        headingAr: '10. تواصل معنا',
        paragraphsEn: [
          'If you have any questions or concerns about this Privacy Policy or our data practices, please contact us using the official channels below:',
        ],
        paragraphsAr: [
          'إذا كانت لديكم أي استفسارات أو ملاحظات حول سياسة الخصوصية هذه أو ممارسات البيانات لدينا، يرجى التواصل معنا عبر القنوات الرسمية أدناه:',
        ],
        bulletsEn: [
          'Email: info@ess.ae',
          'Phone: +971 4 342 6666 (04 342 6666)',
          'Address: Emirates Secretarial Services / Karama Medical Fitness Center, Al Karama, Next to Karama Post Office, Dubai, UAE',
        ],
        bulletsAr: [
          'البريد الإلكتروني: info@ess.ae',
          'الهاتف: ‎+971 4 342 6666 (04 342 6666)',
          'العنوان: الإمارات لخدمات السكرتارية / مركز الكرامة للياقة الطبية، الكرامة، بجوار بريد الكرامة، دبي، الإمارات العربية المتحدة',
        ],
      },
    ],
    closingNoteEn: 'Thank you for trusting Emirates Secretarial Services and Karama Medical Fitness Center and reviewing our Privacy Policy.',
    closingNoteAr: 'شكراً لثقتكم في الإمارات لخدمات السكرتارية ومركز الكرامة للياقة الطبية واطلاعكم على سياسة الخصوصية.',
    includeContactCard: true,
  },

  return_policy: {
    key: 'return_policy',
    slug: '/return-policy',
    navLabelEn: 'Return Policy',
    navLabelAr: 'سياسة الإرجاع والاسترداد',
    titleEn: 'Return & Refund Policy',
    titleAr: 'سياسة الإرجاع والاسترداد',
    subtitleEn: 'Service Cancellation and Refund Terms',
    subtitleAr: 'شروط إلغاء الخدمات واسترداد الرسوم',
    effectiveDateEn: 'Effective Date: 2026 · Emirates Secretarial Services & Karama Medical Fitness Center',
    effectiveDateAr: 'تاريخ السريان: 2026 · الإمارات لخدمات السكرتارية ومركز الكرامة للياقة الطبية',
    introParagraphsEn: [
      'At Emirates Secretarial Services & Karama Medical Fitness Center (also operating as Emirates Business Center and Karama Medical Center), customer satisfaction is our top priority. We strive to deliver reliable and timely services. In cases where you need to cancel or are not satisfied, please review the following policy:',
    ],
    introParagraphsAr: [
      'في شركة الإمارات لخدمات السكرتارية ومركز الكرامة للياقة الطبية (المعروف أيضاً بمركز الإمارات للأعمال ومركز الكرامة الطبي)، يُعد رضا المتعاملين أولويتنا القصوى، ونسعى جاهدين لتقديم خدمات موثوقة وسريعة. في الحالات التي تحتاجون فيها إلى إلغاء معاملة أو لم تكونوا راضين عن الخدمة، يرجى مراجعة السياسة التالية:',
    ],
    sections: [
      {
        headingEn: '1. Cancellation & Refund Eligibility Terms',
        headingAr: '1. شروط الإلغاء واستحقاق الاسترداد',
        bulletsEn: [
          'Cancellation or rescheduling must be requested at least 24 hours in advance by phone or email.',
          'Refunds are only applicable if the service has not yet started or if a fault on our part prevented service delivery.',
          'Services that have already started (e.g., medical screening, government application typing, or documentation processing) are considered non-refundable.',
          'Approved refunds are processed within 5–10 business days using the original payment method.',
          'Government authority fees, administrative charges, or third-party charges may be non-refundable even if an appointment is canceled.',
        ],
        bulletsAr: [
          'يجب طلب الإلغاء أو إعادة الجدولة قبل الموعد بـ 24 ساعة على الأقل عبر الهاتف أو البريد الإلكتروني.',
          'تُطبق طلبات الاسترداد فقط في حال عدم بدء تنفيذ الخدمة أو إذا حال خطأ من جانبنا دون تقديم الخدمة.',
          'تُعد الخدمات التي بدأ تنفيذها بالفعل (مثل الفحص الطبي، أو طباعة المعاملات الحكومية، أو تجهيز المستندات) غير قابلة للاسترداد.',
          'تتم معالجة المبالغ المستردة المعتمدة خلال 5 إلى 10 أيام عمل عبر وسيلة الدفع الأصلية.',
          'قد تكون الرسوم الحكومية أو الرسوم الإدارية أو رسوم الأطراف الثالثة غير قابلة للاسترداد حتى في حال إلغاء الموعد.',
        ],
      },
      {
        headingEn: '2. Contact Us for Refunds or Cancellations',
        headingAr: '2. التواصل لطلبات الاسترداد أو الإلغاء',
        paragraphsEn: [
          'Be sure to include your full name, appointment or receipt reference details, and reason for cancellation in your message.',
        ],
        paragraphsAr: [
          'يرجى التأكد من تضمين اسمكم الكامل، وتفاصيل الموعد أو رقم الإيصال، وسبب الإلغاء في رسالتكم.',
        ],
        bulletsEn: [
          'Email: info@ess.ae',
          'Phone: +971 4 342 6666',
          'Office Desk: Al Karama, Next to Karama Post Office, Dubai, UAE',
        ],
        bulletsAr: [
          'البريد الإلكتروني: info@ess.ae',
          'الهاتف: ‎+971 4 342 6666',
          'مقر الخدمة: الكرامة، بجوار بريد الكرامة، دبي، الإمارات العربية المتحدة',
        ],
      },
    ],
    closingNoteEn: 'All refund assessments are handled transparently in line with UAE consumer and government transaction rules.',
    closingNoteAr: 'تُعالج كافة طلبات الاسترداد بشفافية تامة وفقاً لأنظمة حماية المستهلك ولوائح المعاملات في دولة الإمارات.',
    includeContactCard: true,
  },

  terms: {
    key: 'terms',
    slug: '/terms-and-conditions',
    navLabelEn: 'Terms & Conditions',
    navLabelAr: 'الشروط والأحكام',
    titleEn: 'Terms & Conditions',
    titleAr: 'الشروط والأحكام',
    subtitleEn: 'Website Terms of Use & Service Conditions',
    subtitleAr: 'شروط استخدام الموقع الإلكتروني وتقديم الخدمات',
    effectiveDateEn: 'Effective Date: 2026 · Official Website: ess.ae',
    effectiveDateAr: 'تاريخ السريان: 2026 · الموقع الرسمي: ess.ae',
    introParagraphsEn: [
      "Welcome to Emirates Secretarial Services & Emirates Business Center's website (ess.ae), operated alongside Karama Medical Fitness Center and Karama Medical Center. These Terms and Conditions govern your use of our website and services:",
    ],
    introParagraphsAr: [
      'مرحباً بكم في الموقع الإلكتروني لشركة الإمارات لخدمات السكرتارية ومركز الإمارات للأعمال (ess.ae)، والذي يعمل جنباً إلى جنب مع مركز الكرامة للياقة الطبية ومركز الكرامة الطبي. تحكم هذه الشروط والأحكام استخدامكم لموقعنا وخدماتنا:',
    ],
    sections: [
      {
        headingEn: '1. Use of Website',
        headingAr: '1. استخدام الموقع الإلكتروني',
        bulletsEn: [
          'Content is for general information only. We may update or remove it without notice.',
          'Users must not misuse the website or attempt unauthorized access.',
        ],
        bulletsAr: [
          'المحتوى المنشور مخصص للمعلومات العامة فقط، ويجوز لنا تحديثه أو إزالته دون إشعار مسبق.',
          'يُحظر على المستخدمين إساءة استخدام الموقع الإلكتروني أو محاولة الوصول غير المصرح به إلى أنظمته.',
        ],
      },
      {
        headingEn: '2. Service Appointments',
        headingAr: '2. مواعيد الخدمات والمعاملات',
        bulletsEn: [
          'All bookings are subject to confirmation.',
          'Emirates Secretarial Services & Karama Medical Fitness Center reserves the right to reschedule or cancel appointments due to availability or operational changes.',
          'All services are subject to applicable taxes in accordance with government regulations.',
        ],
        bulletsAr: [
          'تخضع جميع الحجوزات للتأكيد المسبق.',
          'تحتفظ شركة الإمارات لخدمات السكرتارية ومركز الكرامة للياقة الطبية بالحق في إعادة جدولة المواعيد أو إلغائها بناءً على التوفر أو التغييرات التشغيلية.',
          'تخضع جميع الخدمات للضرائب والرسوم المطبقة وفقاً للأنظمة الحكومية في دولة الإمارات.',
        ],
      },
      {
        headingEn: '3. Intellectual Property',
        headingAr: '3. حقوق الملكية الفكرية',
        bulletsEn: [
          'All content, branding, trademarks, photography, and materials on ess.ae are the property of Emirates Secretarial Services, Emirates Business Center, and Karama Medical Fitness Center. No unauthorized use is permitted.',
        ],
        bulletsAr: [
          'جميع المحتويات والعلامات التجارية والصور والمواد المنشورة على ess.ae هي ملك لشركة الإمارات لخدمات السكرتارية ومركز الإمارات للأعمال ومركز الكرامة للياقة الطبية، ولا يُسمح بأي استخدام غير مصرح به.',
        ],
      },
      {
        headingEn: '4. Privacy and Data',
        headingAr: '4. الخصوصية وحماية البيانات',
        bulletsEn: [
          'Personal data is processed in accordance with our Privacy Policy.',
          'We do not sell or share personal data without your consent, except when required by law or needed to process requested government transactions.',
        ],
        bulletsAr: [
          'تتم معالجة البيانات الشخصية وفقاً لسياسة الخصوصية المعتمدة لدينا.',
          'نحن لا نبيع أو نشارك بياناتكم دون موافقتكم، باستثناء ما يقتضيه القانون أو لإنجاز المعاملات الحكومية المطلوبة.',
        ],
      },
      {
        headingEn: '5. Limitation of Liability',
        headingAr: '5. حدود المسؤولية',
        bulletsEn: [
          'Emirates Secretarial Services, Emirates Business Center, and Karama Medical Fitness Center are not responsible for damages arising from the use of the website or service delays beyond our reasonable operational control.',
        ],
        bulletsAr: [
          'لا تتحمل شركة الإمارات لخدمات السكرتارية ومركز الإمارات للأعمال ومركز الكرامة للياقة الطبية أي مسؤولية عن الأضرار الناشئة عن استخدام الموقع أو أي تأخيرات خارجة عن سيطرتنا التشغيلية المعقولة.',
        ],
      },
      {
        headingEn: '6. Changes to Terms',
        headingAr: '6. التعديلات على الشروط',
        bulletsEn: [
          'We may update these terms at any time. Please check this page periodically for changes.',
        ],
        bulletsAr: [
          'يجوز لنا تحديث هذه الشروط في أي وقت. يرجى مراجعة هذه الصفحة بشكل دوري للاطلاع على أي تغييرات.',
        ],
      },
    ],
    includeContactCard: true,
  },

  cookie: {
    key: 'cookie',
    slug: '/cookie-policy',
    navLabelEn: 'Cookie Policy',
    navLabelAr: 'سياسة ملفات الارتباط',
    titleEn: 'Cookie Policy',
    titleAr: 'سياسة ملفات تعريف الارتباط',
    subtitleEn: 'Cookie Usage Policy on ess.ae',
    subtitleAr: 'سياسة استخدام ملفات تعريف الارتباط على موقع ess.ae',
    effectiveDateEn: 'Effective Date: 2026 · Emirates Secretarial Services & Karama Medical Fitness Center',
    effectiveDateAr: 'تاريخ السريان: 2026 · الإمارات لخدمات السكرتارية ومركز الكرامة للياقة الطبية',
    introParagraphsEn: [
      'Emirates Secretarial Services & Karama Medical Fitness Center uses cookies on ess.ae to enhance user experience. This policy outlines how and why we use cookies:',
    ],
    introParagraphsAr: [
      'تستخدم شركة الإمارات لخدمات السكرتارية ومركز الكرامة للياقة الطبية ملفات تعريف الارتباط على موقع ess.ae لتحسين تجربة المستخدم. توضح هذه السياسة كيفية استخدام هذه الملفات والغرض منها:',
    ],
    sections: [
      {
        headingEn: '1. What Are Cookies?',
        headingAr: '1. ما هي ملفات تعريف الارتباط؟',
        paragraphsEn: [
          'Cookies are small data files stored on your device when you visit a website. They help us remember user preferences and understand how visitors interact with our platform.',
        ],
        paragraphsAr: [
          'ملفات تعريف الارتباط (Cookies) هي ملفات نصية صغيرة يتم تخزينها على جهازكم عند زيارة أي موقع إلكتروني، وتساعدنا في تذكر تفضيلات المستخدم وفهم كيفية تفاعل الزوار مع منصتنا.',
        ],
      },
      {
        headingEn: '2. Types of Cookies We Use',
        headingAr: '2. أنواع ملفات تعريف الارتباط التي نستخدمها',
        bulletsEn: [
          'Strictly Necessary Cookies: Required for core functionalities such as secure session management and page navigation.',
          'Performance Cookies: Track site performance and user navigation (e.g., pages visited) to keep loading times fast.',
          'Functionality Cookies: Store user preferences like language (English/Arabic) and region to personalize your experience.',
          'Analytics Cookies: Help us analyze user behavior using third-party tools such as Google Analytics and Google Tag Manager.',
        ],
        bulletsAr: [
          'ملفات تعريف الارتباط الضرورية للغاية: مطلوبة للوظائف الأساسية مثل إدارة الجلسة الآمنة والتنقل بين الصفحات.',
          'ملفات تعريف الارتباط الخاصة بالأداء: تتبع أداء الموقع وحركة التصفح (مثل الصفحات التي تمت زيارتها) للحفاظ على سرعة التحميل.',
          'ملفات تعريف الارتباط الوظيفية: تحفظ تفضيلات المستخدم مثل اللغة (العربية/الإنجليزية) لتخصيص تجربتكم.',
          'ملفات تعريف الارتباط التحليلية: تساعدنا في تحليل سلوك المستخدمين باستخدام أدوات مثل Google Analytics وGoogle Tag Manager.',
        ],
      },
      {
        headingEn: '3. Managing Cookies',
        headingAr: '3. إدارة ملفات تعريف الارتباط',
        paragraphsEn: [
          'You can manage or disable cookies through your browser settings. However, please note that disabling cookies may affect the functionality and performance of some areas of our website.',
        ],
        paragraphsAr: [
          'يمكنكم إدارة ملفات تعريف الارتباط أو تعطيلها من خلال إعدادات المتصفح الخاص بكم. ومع ذلك، يرجى الملاحظة أن تعطيلها قد يؤثر على كفاءة وأداء بعض أجزاء موقعنا الإلكتروني.',
        ],
      },
    ],
    includeContactCard: true,
  },

  disclaimer: {
    key: 'disclaimer',
    slug: '/disclaimer',
    navLabelEn: 'Disclaimer',
    navLabelAr: 'إخلاء المسؤولية',
    titleEn: 'Disclaimer',
    titleAr: 'إخلاء المسؤولية',
    subtitleEn: 'General Information Notice — ess.ae',
    subtitleAr: 'إشعار المعلومات العامة — موقع ess.ae',
    effectiveDateEn: 'Effective Date: 2026 · Emirates Secretarial Services · Emirates Business Center · Karama Medical Fitness Center',
    effectiveDateAr: 'تاريخ السريان: 2026 · الإمارات لخدمات السكرتارية · مركز الإمارات للأعمال · مركز الكرامة للياقة الطبية',
    introParagraphsEn: [
      'The information on ess.ae is provided by Emirates Secretarial Services, Emirates Business Center, and Karama Medical Fitness Center (including Karama Medical Center) for general informational purposes only.',
    ],
    introParagraphsAr: [
      'يتم توفير المعلومات المنشورة على موقع ess.ae من قبل شركة الإمارات لخدمات السكرتارية، ومركز الإمارات للأعمال، ومركز الكرامة للياقة الطبية (بما في ذلك مركز الكرامة الطبي) لأغراض إعلامية وتوضيحية عامة فقط.',
    ],
    sections: [
      {
        headingEn: '1. Accuracy & Completeness',
        headingAr: '1. دقة واكتمال المعلومات',
        paragraphsEn: [
          'While we strive to keep our content up to date and accurate, we make no warranties—express or implied—about the completeness, accuracy, reliability, or availability of any information presented.',
        ],
        paragraphsAr: [
          'على الرغم من سعينا الدائم للحفاظ على تحديث المحتوى ودقته، فإننا لا نقدم أي ضمانات — صريحة أو ضمنية — بشأن اكتمال أو دقة أو موثوقية أو توفر أي معلومات معروضة على الموقع.',
        ],
      },
      {
        headingEn: '2. Use at Your Own Risk & Limitation',
        headingAr: '2. الاستخدام على مسؤوليتكم الخاصة وحدود المسؤولية',
        paragraphsEn: [
          'Any reliance you place on such information is strictly at your own risk. We are not liable for any loss or damage that may occur from using this website.',
        ],
        paragraphsAr: [
          'يُعد أي اعتماد من جانبكم على تلك المعلومات على مسؤوليتكم الخاصة بالكامل، ولا نتحمل أي مسؤولية عن أي خسارة أو ضرر قد ينشأ عن استخدام هذا الموقع الإلكتروني.',
        ],
      },
      {
        headingEn: '3. Official Confirmation & Direct Verification',
        headingAr: '3. التأكيد الرسمي والتحقق المباشر',
        paragraphsEn: [
          'Government fees, medical fitness requirements, and processing timelines in Dubai are governed by UAE ministries and authorities and may change without prior notice. For the most accurate and up-to-date information about our services, we recommend contacting us directly through our official communication channels.',
        ],
        paragraphsAr: [
          'تخضع الرسوم الحكومية ومتطلبات الفحص الطبي والمدد الزمنية للإنجاز في دبي لأنظمة الوزارات والهيئات الاتحادية والمحلية بدولة الإمارات وقد تتغير دون إشعار مسبق. للحصول على أدق وأحدث المعلومات حول خدماتنا، نوصي بالتواصل معنا مباشرة عبر قنواتنا الرسمية.',
        ],
      },
    ],
    includeContactCard: true,
  },
};
