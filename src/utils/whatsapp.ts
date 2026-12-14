/**
 * WhatsApp & Phone Communication Utilities
 * Official Contact: Emirates Secretarial Services & Emirates Business Center
 * Phone / WhatsApp: +971 4 342 6666 (International: 97143426666)
 */

export const OFFICIAL_PHONE = '+971 4 342 6666';
export const OFFICIAL_PHONE_TEL = 'tel:+97143426666';
export const OFFICIAL_WA_NUMBER = '97143426666';

/**
 * Builds an official WhatsApp link with optional pre-filled encoded text
 */
export const getWhatsAppUrl = (message?: string): string => {
  if (!message || !message.trim()) {
    return `https://wa.me/${OFFICIAL_WA_NUMBER}`;
  }
  return `https://wa.me/${OFFICIAL_WA_NUMBER}?text=${encodeURIComponent(message.trim())}`;
};

/**
 * Safely opens WhatsApp in a new tab/window
 */
export const openWhatsApp = (message?: string): void => {
  const url = getWhatsAppUrl(message);
  if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
};

export interface BookingDetailsPayload {
  referenceNumber: string;
  departmentName?: string;
  serviceTitle: string;
  serviceId?: string;
  channel?: 'flagship' | 'vip_majlis' | 'doorstep_van';
  date?: string;
  timeSlot?: string;
  fullName: string;
  phone: string;
  email?: string;
  companyName?: string;
  address?: string;
  notes?: string;
}

/**
 * Formats appointment/service booking into a structured WhatsApp message
 */
export const formatBookingWhatsAppMessage = (b: BookingDetailsPayload): string => {
  const channelLabel =
    b.channel === 'vip_majlis'
      ? 'VIP Executive Majlis'
      : b.channel === 'doorstep_van'
      ? 'Doorstep Mobile Government Van'
      : 'Karama Flagship Center';

  const lines = [
    '🏛️ *APPOINTMENT & SERVICE BOOKING*',
    '--------------------------------------',
    `📋 *Reference:* ${b.referenceNumber}`,
    b.departmentName ? `🏢 *Department:* ${b.departmentName}` : '',
    `📌 *Service:* ${b.serviceTitle}`,
    b.date ? `📅 *Preferred Date:* ${b.date}` : '',
    b.timeSlot ? `⏰ *Time Slot:* ${b.timeSlot}` : '',
    `🚗 *Service Channel:* ${channelLabel}`,
    '--------------------------------------',
    '👤 *APPLICANT DETAILS*',
    `• *Name:* ${b.fullName}`,
    `• *Phone / WhatsApp:* ${b.phone}`,
    b.email ? `• *Email:* ${b.email}` : '',
    b.companyName ? `• *Company:* ${b.companyName}` : '',
    b.address ? `• *Address / Location:* ${b.address}` : '',
    b.notes ? `• *Special Notes:* ${b.notes}` : '',
    '--------------------------------------',
    'Please confirm availability and document requirements. Thank you!',
  ].filter(Boolean);

  return lines.join('\n');
};

export interface ContactFormPayload {
  name: string;
  phone: string;
  email?: string;
  serviceType?: string;
  channel?: string;
  message?: string;
}

/**
 * Formats contact page inquiry into a structured WhatsApp message
 */
export const formatContactWhatsAppMessage = (c: ContactFormPayload): string => {
  const serviceLabels: Record<string, string> = {
    'golden-visa': '10-Year Golden Visa',
    'trade-license': 'DED / DET Instant License & Company Setup',
    'tasheel-labor': 'MoHRE Tasheel Labor & Work Permits',
    'dha-medical': 'DHA Medical Fitness (4-Hour Express / Salem)',
    'emirates-id': 'ICP Emirates ID & Biometrics',
    'notary-attestation': 'Notary Public & MOFA Attestation',
    'doorstep-van': 'Doorstep Mobile Government Van',
  };

  const channelLabels: Record<string, string> = {
    flagship: 'Karama Flagship Center',
    vip_majlis: 'VIP Executive Majlis',
    doorstep_van: 'Doorstep Mobile Van',
  };

  const serviceText = c.serviceType ? serviceLabels[c.serviceType] || c.serviceType : 'General Government Service';
  const channelText = c.channel ? channelLabels[c.channel] || c.channel : 'Karama Flagship Center';

  const lines = [
    '📩 *NEW DIRECT INQUIRY - EMIRATES SECRETARIAL SERVICES (ESS)*',
    '--------------------------------------',
    `👤 *Name:* ${c.name}`,
    `📞 *Phone / WhatsApp:* ${c.phone}`,
    c.email ? `✉️ *Email:* ${c.email}` : '',
    `🏛️ *Service of Interest:* ${serviceText}`,
    `🚗 *Preferred Channel:* ${channelText}`,
    c.message ? `📝 *Message / Requirements:*\n${c.message}` : '',
    '--------------------------------------',
    'Kindly review my request and contact me on WhatsApp/Phone. Thank you!',
  ].filter(Boolean);

  return lines.join('\n');
};

/**
 * Formats callback request into a structured WhatsApp message
 */
export const formatCallbackWhatsAppMessage = (name: string, phone: string): string => {
  const lines = [
    '⚡ *PRIORITY 15-MIN CALLBACK REQUEST*',
    '--------------------------------------',
    `👤 *Applicant Name:* ${name || 'Prospective Client'}`,
    `📞 *Phone Number:* ${phone}`,
    '⏱️ *Requested Action:* Please call me back within 15 minutes regarding government transactions.',
    '--------------------------------------',
    'Emirates Secretarial Services & Emirates Business Center',
  ];
  return lines.join('\n');
};

export interface BusinessSetupLeadPayload {
  source: 'Hero Consultation Form' | 'Package Offer Inquiry' | 'Cost Calculator Estimate' | 'Call Back Request';
  name: string;
  phone: string;
  email?: string;
  businessType?: string;
  startTimeline?: string;
  selectedPackage?: string;
  jurisdiction?: string;
  visaCount?: string;
  officeType?: string;
  addons?: string[];
  estimatedTotalAed?: number;
  notes?: string;
}

/**
 * Formats Business Setup Dubai landing page form/calculator submissions for direct WhatsApp
 */
export const formatBusinessSetupWhatsAppMessage = (lead: BusinessSetupLeadPayload): string => {
  const lines = [
    '🏢 *DUBAI BUSINESS SETUP INQUIRY — EMIRATES BUSINESS CENTER (ESS)*',
    `📍 *Source:* ${lead.source} (ess.ae/Business-setup-dubai)`,
    '--------------------------------------',
    `👤 *Name:* ${lead.name}`,
    `📞 *Phone / WhatsApp:* ${lead.phone}`,
    lead.email ? `✉️ *Email:* ${lead.email}` : '',
    lead.selectedPackage ? `📦 *Selected Package:* ${lead.selectedPackage}` : '',
    lead.jurisdiction ? `🏛️ *Jurisdiction:* ${lead.jurisdiction}` : '',
    lead.businessType ? `💼 *Business Activity:* ${lead.businessType}` : '',
    lead.visaCount ? `🛂 *Residency Visas:* ${lead.visaCount}` : '',
    lead.officeType ? `🏢 *Office / Workspace:* ${lead.officeType}` : '',
    lead.addons && lead.addons.length > 0 ? `✨ *Add-ons:* ${lead.addons.join(', ')}` : '',
    lead.estimatedTotalAed ? `💰 *Estimated Cost:* AED ${lead.estimatedTotalAed.toLocaleString()}` : '',
    lead.startTimeline ? `🗓️ *Planned Start:* ${lead.startTimeline}` : '',
    lead.notes ? `📝 *Notes:* ${lead.notes}` : '',
    '--------------------------------------',
    'Please share the complete license breakdown and next steps on WhatsApp. Thank you!',
  ].filter(Boolean);

  return lines.join('\n');
};

export interface TawajoodConsultationPayload {
  name: string;
  phone: string;
  companyName?: string;
  employeeCount: string;
  recommendedSlots: string;
  dubaiLocation: string;
  preferredDate?: string;
  shiftTiming: string;
  applicantMix: string;
  typingStatus: string;
  notes?: string;
}

/**
 * Formats TAWAJOOD Door to Door Mobile Medical Truck consultation request for direct WhatsApp
 */
export const formatTawajoodWhatsAppMessage = (req: TawajoodConsultationPayload): string => {
  const lines = [
    '🚑 *TAWAJOOD MOBILE MEDICAL TRUCK — SLOT & PRICING CONSULTATION*',
    'Karama Medical Fitness Center · Emirates Secretarial Services',
    '--------------------------------------',
    `👤 *Contact Name:* ${req.name}`,
    `📞 *Phone / WhatsApp:* ${req.phone}`,
    req.companyName ? `🏢 *Company / Site:* ${req.companyName}` : '',
    `👥 *Group Size:* ${req.employeeCount} (${req.recommendedSlots})`,
    `📍 *Dubai Location:* ${req.dubaiLocation}`,
    req.preferredDate ? `📅 *Preferred Date:* ${req.preferredDate}` : '',
    `⏰ *Preferred Shift / Timing:* ${req.shiftTiming}`,
    `🩺 *First-Time vs Renewal Mix:* ${req.applicantMix}`,
    `📝 *Typing Status (ESS):* ${req.typingStatus}`,
    req.notes ? `💬 *Notes:* ${req.notes}` : '',
    '--------------------------------------',
    'Please confirm TAWAJOOD slot availability, parking coordination, and consultation pricing. Thank you!',
  ].filter(Boolean);

  return lines.join('\n');
};

