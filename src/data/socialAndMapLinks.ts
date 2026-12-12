/**
 * Official verified social media channels, Google Business Profile, and Google Maps embed configuration
 * for Karama Medical Fitness Center (KMFC) & Emirates Secretarial Services (ESS) / Emirates Business Center.
 */

export const OFFICIAL_SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/karamamedicalfitnesscenter/',
  facebook: 'https://www.facebook.com/KaramaMedicalFitnessCenter',
  linkedin: 'https://www.linkedin.com/company/karamamedicalfitnesscenter/',
  tiktok: 'https://www.tiktok.com/@karamamedicalcenter.kmfc',
} as const;

export const OFFICIAL_MAPS = {
  shareUrl: 'https://share.google/ZfP0R890gVJxn7aG0',
  embedIframeUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3716.823654789384!2d55.309525!3d25.2453731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f42d5daeab927%3A0xfdc87d85f9e5af4e!2sKarama%20Medical%20Fitness%20Express%20service%20Center%20-%20KMFC!5e1!3m2!1sen!2sae!4v1792662438593!5m2!1sen!2sae',
  placeName: 'Karama Medical Fitness Express service Center - KMFC',
  locationDetailsEn: 'Al Karama, Next to Karama Post Office, Dubai, United Arab Emirates',
  locationDetailsAr: 'منطقة الكرامة، بجوار مكتب بريد الكرامة، دبي، الإمارات العربية المتحدة',
  coordinates: {
    latitude: 25.2453731,
    longitude: 55.309525,
  },
} as const;

export const OFFICIAL_CONTACT = {
  phonePrimary: '04-342-6666',
  phonePrimaryIntl: '+97143426666',
  whatsappIntl: '+97143426666',
  whatsappUrl: 'https://wa.me/97143426666',
  email: 'info@ess.ae',
  website: 'https://ess.ae',
} as const;

/**
 * Array of official sameAs profile links for Schema.org LocalBusiness & Organization
 */
export const OFFICIAL_SAME_AS: readonly string[] = [
  OFFICIAL_MAPS.shareUrl,
  OFFICIAL_SOCIAL_LINKS.instagram,
  OFFICIAL_SOCIAL_LINKS.facebook,
  OFFICIAL_SOCIAL_LINKS.linkedin,
  OFFICIAL_SOCIAL_LINKS.tiktok,
  OFFICIAL_CONTACT.website,
];

/**
 * Dedicated verified channels, Google Business Profile, and sameAs links
 * strictly and exclusively for Amer Center Karama Dubai (License #772).
 * Kept strictly isolated from other departments and parent ESS identity.
 */
export const AMER_OFFICIAL_SOCIAL_LINKS = {
  youtube: 'https://www.youtube.com/channel/UCkZvVRnR4s2l4QVuWJKCNGQ',
  facebook: 'https://www.facebook.com/amerkarama.ae/',
  instagram: 'https://www.instagram.com/amerkarama.ae/',
  linkedin: 'https://www.linkedin.com/company/amer-karama-center/',
} as const;

export const AMER_OFFICIAL_GBP = {
  shareUrl: 'https://share.google/jsnhyqPxK3cT3Au1j',
  titleEn: 'Amer Center Karama Dubai',
  titleAr: 'مركز آمر الكرامة دبي',
  addressEn: 'Ground Floor, Al Fajer Building, Opposite Central Karama Post Office, Al Karama, Dubai, United Arab Emirates',
  addressAr: 'الطابق الأرضي، بناية الفجر، مقابل بريد الكرامة المركزي، الكرامة، دبي، الإمارات العربية المتحدة',
  coordinates: {
    latitude: 25.2453731,
    longitude: 55.309525,
  },
  phonePrimary: '04-342-6666',
  phonePrimaryIntl: '+97143426666',
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '20:00' },
    { days: ['Saturday'], opens: '08:00', closes: '17:00' },
  ],
} as const;

export const AMER_SAME_AS: readonly string[] = [
  AMER_OFFICIAL_GBP.shareUrl,
  AMER_OFFICIAL_SOCIAL_LINKS.youtube,
  AMER_OFFICIAL_SOCIAL_LINKS.facebook,
  AMER_OFFICIAL_SOCIAL_LINKS.instagram,
  AMER_OFFICIAL_SOCIAL_LINKS.linkedin,
];
