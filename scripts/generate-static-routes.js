import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const sitemapFile = path.resolve(rootDir, 'public', 'sitemap.xml');
const templateHtmlFile = path.resolve(distDir, 'index.html');

if (!fs.existsSync(templateHtmlFile)) {
  console.error('Error: dist/index.html does not exist. Run "vite build" first.');
  process.exit(1);
}

if (!fs.existsSync(sitemapFile)) {
  console.error('Error: public/sitemap.xml does not exist.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(templateHtmlFile, 'utf-8');
const sitemapContent = fs.readFileSync(sitemapFile, 'utf-8');

// Parse services from departmentsData.ts
const deptText = fs.readFileSync(path.resolve(rootDir, 'src/data/departmentsData.ts'), 'utf-8');
const servicesMap = {};
const serviceRegex = /\{\s*id:\s*['"]([^'"]+)['"]\s*,\s*departmentId:\s*['"]([^'"]+)['"]\s*,\s*titleEn:\s*['"]([^'"]+)['"]/g;
let sMatch;
while ((sMatch = serviceRegex.exec(deptText)) !== null) {
  const [_, id, departmentId, titleEn] = sMatch;
  const start = sMatch.index;
  const chunk = deptText.slice(start, start + 1200);
  const descMatch = chunk.match(/shortDescEn:\s*['"]([^'"]+)['"]/);
  const feeMatch = chunk.match(/govFee:\s*([\d.]+)/);
  const shortDescEn = descMatch ? descMatch[1] : '';
  const govFee = feeMatch ? parseFloat(feeMatch[1]) : 0;
  servicesMap[id] = { id, departmentId, titleEn, shortDescEn, govFee };
}

// Parse blog articles from blogData.ts
const blogText = fs.readFileSync(path.resolve(rootDir, 'src/data/blogData.ts'), 'utf-8');
const blogMap = {};
const blogRegex = /slug:\s*['"]([^'"]+)['"]\s*,\s*titleEn:\s*['"]([^'"]+)['"]/g;
let bMatch;
while ((bMatch = blogRegex.exec(blogText)) !== null) {
  const [_, slug, titleEn] = bMatch;
  const start = bMatch.index;
  const chunk = blogText.slice(start, start + 1200);
  const excerptMatch = chunk.match(/excerptEn:\s*['"]([^'"]+)['"]/);
  const imgMatch = chunk.match(/featuredImage:\s*['"]([^'"]+)['"]/);
  const dateMatch = chunk.match(/publishedDate:\s*['"]([^'"]+)['"]/);
  blogMap[slug] = {
    slug,
    titleEn,
    excerptEn: excerptMatch ? excerptMatch[1] : '',
    featuredImage: imgMatch ? imgMatch[1] : '/assets/images/Main%20Banner,%20bg.webp',
    publishedDate: dateMatch ? dateMatch[1] : '2026-02-15',
  };
}

// Extract all <loc> URLs from sitemap.xml
const locRegex = /<loc>(https:\/\/ess\.ae(\/[^<]*))<\/loc>/g;
const routes = new Set();
let match;

while ((match = locRegex.exec(sitemapContent)) !== null) {
  let route = match[2];
  if (!route || route === '' || route === '/') {
    continue; // root already has dist/index.html
  }
  // Remove any trailing slash
  route = route.replace(/\/+$/, '');
  if (route) {
    routes.add(route);
  }
}

// Base Organization Schema Node (Consistent @id across Knowledge Graph)
const BASE_ORGANIZATION_SCHEMA = {
  '@type': 'GovernmentBuilding',
  '@id': 'https://ess.ae/#organization',
  name: 'Karama Medical Fitness Center',
  alternateName: [
    'Karama Medical Center',
    'Karama Medical Fitness Express Service Center',
    'Emirates Secretarial Services',
    'Emirates Business Center',
    'ESS',
    'KMFC',
  ],
  url: 'https://ess.ae',
  telephone: '+971-4-342-6666',
  email: 'info@ess.ae',
  logo: 'https://ess.ae/ess-logo-transparent.png',
  image: 'https://ess.ae/assets/images/Main%20Banner,%20bg.webp',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Fajer Building - 9 19d Street - opposite Karama Post Office - Al Karama',
    addressLocality: 'Dubai',
    addressRegion: 'Dubai',
    postalCode: '00000',
    addressCountry: 'AE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 25.2447,
    longitude: 55.3023,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:30',
      closes: '21:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '08:00',
      closes: '14:00',
    },
  ],
  sameAs: [
    'https://share.google/ZfP0R890gVJxn7aG0',
    'https://www.facebook.com/KaramaMedicalFitnessCenter',
    'https://www.instagram.com/karamamedicalfitnesscenter/',
    'https://www.linkedin.com/company/karamamedicalfitnesscenter/',
    'https://www.tiktok.com/@karamamedicalcenter.kmfc',
  ],
};

const AMER_CENTER_ENTITY_SCHEMA = {
  '@type': ['LocalBusiness', 'ProfessionalService'],
  '@id': 'https://ess.ae/amer-center-karama/#amer-center',
  name: 'Amer Center Karama Dubai',
  alternateName: [
    'Amer Center Al Karama',
    'Amer Centre Karama',
    'Amer Center Bur Dubai',
    'Amer Center Dubai',
    'Amer Center License 772',
  ],
  url: 'https://ess.ae/amer-center-karama/',
  telephone: '+971-4-342-6666',
  email: 'info@ess.ae',
  hasMap: 'https://share.google/jsnhyqPxK3cT3Au1j',
  sameAs: [
    'https://share.google/jsnhyqPxK3cT3Au1j',
    'https://www.youtube.com/channel/UCkZvVRnR4s2l4QVuWJKCNGQ',
    'https://www.facebook.com/amerkarama.ae/',
    'https://www.instagram.com/amerkarama.ae/',
    'https://www.linkedin.com/company/amer-karama-center/',
  ],
  parentOrganization: {
    '@id': 'https://ess.ae/#organization',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Ground Floor, Al Fajer Building, Opposite Central Karama Post Office, Al Karama',
    addressLocality: 'Dubai',
    addressRegion: 'Dubai',
    postalCode: '00000',
    addressCountry: 'AE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 25.2453731,
    longitude: 55.309525,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '20:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '08:00',
      closes: '17:00',
    },
  ],
  priceRange: '$$',
};

const GOV_OPERATORS = {
  amer: {
    name: 'General Directorate of Residency and Foreigners Affairs (GDRFA)',
    url: 'https://gdrfad.gov.ae',
  },
  'golden-visa': {
    name: 'General Directorate of Residency and Foreigners Affairs (GDRFA)',
    url: 'https://gdrfad.gov.ae',
  },
  ded: {
    name: 'Department of Economy and Tourism (DET Dubai)',
    url: 'https://www.investindubai.gov.ae/',
  },
  tasheel: {
    name: 'Ministry of Human Resources and Emiratisation (MoHRE)',
    url: 'https://www.mohre.gov.ae',
  },
  icp: {
    name: 'Federal Authority for Identity, Citizenship, Customs and Port Security (ICP)',
    url: 'https://icp.gov.ae',
  },
  municipality: {
    name: 'Dubai Municipality & Dubai Land Department (DLD Ejari)',
    url: 'https://www.dm.gov.ae',
  },
  ohc: {
    name: 'Dubai Health Authority (DHA)',
    url: 'https://dha.gov.ae',
  },
  attestation: {
    name: 'Ministry of Foreign Affairs (MOFA UAE)',
    url: 'https://www.mofa.gov.ae',
  },
  notary: {
    name: 'Dubai Courts Notary Public',
    url: 'https://www.dc.gov.ae',
  },
  typing: {
    name: 'Ministry of Justice (MOJ UAE)',
    url: 'https://moj.gov.ae',
  },
  salem: {
    name: 'Dubai Health Authority (DHA Salem)',
    url: 'https://dha.gov.ae',
  },
  rta: {
    name: 'Roads and Transport Authority (RTA Dubai)',
    url: 'https://www.rta.ae',
  },
  tawjeeh: {
    name: 'Ministry of Human Resources and Emiratisation (MoHRE)',
    url: 'https://www.mohre.gov.ae',
  },
  tadbeer: {
    name: 'Ministry of Human Resources and Emiratisation (MoHRE)',
    url: 'https://www.mohre.gov.ae',
  },
  'vip-mobile': {
    name: 'Karama Medical Fitness Center VIP Concierge',
    url: 'https://ess.ae',
  },
};

// Specific metadata for core pages (50-60 chars title, 120-160 chars desc)
const CORE_PAGES_META = {
  '/about': {
    title: 'About Karama Medical Fitness Center | Dubai PRO & ESS',
    desc: 'Over 20 years of authorized Dubai DHA medical fitness and government PRO services at Karama Medical Fitness Center & Emirates Secretarial Services.',
    keywords: 'About Karama Medical Fitness Center, Karama Medical Center, Emirates Business Center, Emirates Secretarial Services, Tasheel Dubai, Dubai PRO center',
  },
  '/departments': {
    title: '14 Dubai Service Centers | Karama Medical Fitness Center',
    desc: 'Access 14 official departments under one roof at Karama Medical Fitness Center & Emirates Business Center: DHA Salem, Tasheel, DET, ICP & notary.',
    keywords: 'Government departments Dubai, Karama Medical Fitness Center, DET licensing Dubai, Tasheel MOHRE Dubai, ICP Emirates ID typing, DHA Salem medical',
  },
  '/knowledge-hub': {
    title: 'UAE Visa & Medical Guides | Karama Medical Fitness Hub',
    desc: 'Authoritative UAE visa guides, DHA Salem medical tips, Golden Visa rules, Emirates ID steps & DET business setup by Karama Medical Fitness Center.',
    keywords: 'UAE visa guide, Dubai residence renewal guide, Golden Visa eligibility rules, Emirates ID renewal steps, Karama Medical Fitness Center',
  },
  '/faq': {
    title: 'Dubai Visa & Medical FAQ | Karama Medical Fitness Center',
    desc: 'Find answers on DHA Salem medical fitness tests, UAE residence visas, Golden Visa eligibility, DET trade licenses & Tasheel at Karama Medical Center.',
    keywords: 'Dubai visa FAQ, Salem medical fitness test FAQ, Golden Visa questions Dubai, trade license renewal FAQ, Karama Medical Fitness Center',
  },
  '/contact': {
    title: 'Contact Karama Medical Fitness Center | Location & Phone',
    desc: 'Visit Karama Medical Fitness Center & Emirates Secretarial Services next to Karama Post Office Dubai. Call +971 4 342 6666 for express VIP support.',
    keywords: 'Contact Karama Medical Fitness Center, Karama Medical Center location, Emirates Secretarial Services phone, DHA Salem Karama contact, Emirates Business Center',
  },
  '/team': {
    title: 'Our PRO & Medical Team | Karama Medical Fitness Center',
    desc: 'Meet our team of licensed PROs, DHA medical fitness staff, and legal specialists at Emirates Secretarial Services & Karama Medical Fitness Center.',
    keywords: 'ESS team Dubai, certified PRO Dubai, government liaison officers, DHA medical staff Karama, Karama Medical Fitness Center team',
  },
  '/ceo': {
    title: 'CEO Message & Vision | Emirates Secretarial Services',
    desc: 'Leadership message from Emirates Secretarial Services & Karama Medical Fitness Center on delivering premier, zero-delay government services in Dubai.',
    keywords: 'CEO Emirates Secretarial Services, Karama Medical Fitness Center leadership, Dubai government services vision, ESS corporate governance',
  },
  '/awards': {
    title: 'Awards & Accreditations | Karama Medical Fitness Center',
    desc: 'Recognized excellence: Official DHA Salem accreditations, GDRFA honors, and Dubai government awards earned by Karama Medical Fitness Center.',
    keywords: 'GDRFA awards, DHA approved center Dubai, ESS certifications, Karama Medical Fitness Center awards, Emirates Business Center accreditation',
  },
  '/clients': {
    title: 'Corporate PRO Clients & Enterprise Partners | ESS Dubai',
    desc: 'Trusted corporate PRO partner for multinational firms, hotel groups, and enterprise business setup across Dubai and the United Arab Emirates.',
    keywords: 'Corporate PRO Dubai, enterprise immigration management, group visa processing Dubai, corporate secretarial services UAE',
  },
  '/events': {
    title: 'Community Events & Delegations | Karama Medical Center',
    desc: 'Explore community outreach, government delegation visits, and customer appreciation milestones at Karama Medical Fitness Center & ESS Dubai.',
    keywords: 'ESS events Dubai, government delegations Karama, community initiatives Dubai, Karama Medical Fitness Center milestones',
  },
  '/gallery': {
    title: 'Center Gallery & VIP Majlis | Karama Medical Fitness',
    desc: 'View photos of our 14-counter government hall, luxury VIP Majlis lounge, DHA Salem medical clinic, and corporate suites in Al Karama, Dubai.',
    keywords: 'Karama Medical Fitness Center photo gallery, Karama Medical Center photos, VIP Majlis lounge Dubai, Emirates Business Center Dubai',
  },
  '/Business-setup-dubai': {
    title: 'Business Setup in Dubai UAE | From AED 3,838 | ESS Dubai',
    desc: 'Start your business in Dubai, UAE from AED 3,838 with Emirates Business Center & ESS. Free Zone & Mainland packages, 60-min setup, visas & medical support.',
    keywords: 'Business Setup in Dubai, Business Setup UAE, Dubai Company Formation, Free Zone License Dubai, Dubai Mainland License, Emirates Business Center, Emirates Secretarial Services',
  },
  '/tawajood-mobile-medical': {
    title: 'TAWAJOOD Mobile Medical Truck Dubai | Blood Test & X-Ray',
    desc: 'TAWAJOOD by Karama Medical Fitness Center & ESS brings Reception, Blood Test & Chest X-Ray on board anywhere in Dubai 24/7. 30–70 staff per 3-hour slot.',
    keywords: 'TAWAJOOD mobile medical truck Dubai, door to door visa medical Dubai, mobile chest X-ray blood test UAE, on-site corporate visa medical Dubai, Karama Medical Fitness Center, Emirates Secretarial Services',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Karama Medical & Emirates Secretarial',
    desc: 'Read the Privacy Policy of Emirates Secretarial Services & Karama Medical Fitness Center detailing data collection, security, retention, and user rights.',
    keywords: 'Privacy Policy, Karama Medical Fitness Center, Emirates Secretarial Services, Emirates Business Center, ess.ae data protection Dubai',
  },
  '/return-policy': {
    title: 'Return & Refund Policy | Karama Medical & ESS Dubai UAE',
    desc: 'Review the service cancellation and refund terms for Emirates Secretarial Services and Karama Medical Fitness Center in Dubai, including 24-hour notice rules.',
    keywords: 'Return Policy, Refund Policy, Cancellation Terms, Karama Medical Fitness Center, Emirates Secretarial Services, Emirates Business Center',
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions | Emirates Secretarial & Medical Hub',
    desc: 'Official Terms and Conditions governing website use, service appointments, intellectual property, and liability at ess.ae and Karama Medical Fitness Center.',
    keywords: 'Terms and Conditions, Website Terms of Use, Emirates Secretarial Services, Emirates Business Center, Karama Medical Fitness Center',
  },
  '/cookie-policy': {
    title: 'Cookie Policy | Emirates Secretarial Services ess.ae',
    desc: 'Learn how Emirates Secretarial Services & Karama Medical Fitness Center use necessary, functional, performance, and analytics cookies on ess.ae.',
    keywords: 'Cookie Policy, Cookie Usage Policy, ess.ae cookies, Emirates Secretarial Services, Karama Medical Fitness Center',
  },
  '/disclaimer': {
    title: 'Website Disclaimer | Karama Medical & ESS Dubai UAE',
    desc: 'Read the official disclaimer regarding general information, accuracy, and service updates on ess.ae for Emirates Secretarial Services & Karama Medical Center.',
    keywords: 'Disclaimer, Legal Notice, ess.ae, Emirates Secretarial Services, Emirates Business Center, Karama Medical Center',
  },
};

// Specific metadata for 14 authorized departments (50-60 chars title, 120-160 chars desc)
const DEPARTMENTS_META = {
  amer: {
    title: 'Amer Center Karama Dubai | UAE Visa & Immigration Services',
    desc: 'Looking for an Amer Center in Karama, Dubai? Get assistance with UAE residence visas, renewals, cancellations, family visas, visit visas and immigration services.',
    keywords: 'Amer Center, Amer Center Karama, Amer Center Dubai, Amer Centre, Amer Services, Amer Center Near Me, Amer Visa Services, Amer Immigration Services, Amer Typing Center, Amer Center Bur Dubai',
  },
  'golden-visa': {
    title: 'Golden Visa Dubai UAE | 10-Year Residency Center ESS',
    desc: 'Apply for 10-year UAE Golden Visa in Dubai for property investors & executives. Fast VIP approvals, nomination vetting & Salem medical.',
    keywords: 'Golden Visa Dubai, golden visa uae, 10 year visa UAE, Golden Visa Karama, property investor Golden Visa, executive Golden Visa Dubai',
  },
  ded: {
    title: 'DET Business Setup Dubai | Trade License Center ESS',
    desc: 'Authorized DET center in Karama Dubai. New commercial trade licenses, Instant license, e-Trader, renewals, and Ejari registration.',
    keywords: 'DET Dubai, DED Dubai license renewal, instant license Dubai, e-trader license, trade name reservation, business setup Karama',
  },
  tasheel: {
    title: 'Tasheel Center Karama Dubai | MOHRE Work Permits ESS',
    desc: 'Authorized Tasheel Center (#4108) in Karama. Electronic work permits, MOHRE labor contracts, quota verification & company establishment.',
    keywords: 'Tasheel Karama, tasheel dubai, Tasheel center Dubai, MOHRE work permit, electronic work permit renewal, labor contract Dubai',
  },
  icp: {
    title: 'ICP Emirates ID Center Karama | New & Renewal Typing',
    desc: 'Authorized ICP Emirates ID typing in Karama Dubai. Urgent biometric booking, new applications, replacement, and renewal processing.',
    keywords: 'ICP Dubai, emirates id renewal, emirates id status, new Emirates ID, Emirates ID urgent biometrics, ICP smart services',
  },
  municipality: {
    title: 'Dubai Municipality Ejari Services | Karama Center ESS',
    desc: 'Dubai Municipality & DLD Ejari center in Karama. Official Ejari tenancy registration, cancellation, Foodwatch & Montaji product approvals.',
    keywords: 'Ejari registration Karama, ejari services, DLD Ejari cancellation, Dubai Municipality permits, Montaji registration, Foodwatch Dubai',
  },
  ohc: {
    title: 'OHC Occupational Health Card Dubai | Food & Salon ESS',
    desc: 'Authorized Occupational Health Card (OHC) typing in Dubai. Mandatory medical screening for food handlers, salon staff, and drivers.',
    keywords: 'OHC card Dubai, occupational health card Karama, food handlers card Dubai, salon health card, DHA occupational health screening',
  },
  attestation: {
    title: 'Atlas Attestation Dubai | MOFA & Embassy Legalization',
    desc: 'Official Atlas Attestation in Karama. Fast UAE MOFA document attestation, embassy legalization, degree equivalency & apostille services.',
    keywords: 'Atlas Attestation Dubai, MOFA attestation Dubai, certificate attestation Karama, embassy legalization Dubai, apostille UAE',
  },
  notary: {
    title: 'Dubai Courts Notary Public | Power of Attorney Karama',
    desc: 'Certified Dubai Courts & Private Notary in Karama. General & Special Power of Attorney (POA), corporate MOA signing, and legal petitions.',
    keywords: 'Dubai notary public, private notary Karama, Power of Attorney Dubai, POA typing, MOA notary signing, Dubai courts civil suit',
  },
  typing: {
    title: 'Legal Translation Dubai | MOJ Certified Typing Center',
    desc: 'Ministry of Justice (MOJ) certified legal translation into 30+ languages, government NOC petition drafting, and corporate board resolutions.',
    keywords: 'Legal translation Dubai, MOJ certified translation Karama, Arabic translation Dubai, government NOC typing, embassy visa application',
  },
  salem: {
    title: 'Salem Medical Fitness Center Karama | 2Hr Visa Medical',
    desc: 'Authorized DHA Salem Medical Fitness Center (KMFC) in Karama. Express 2-hour VIP, urgent 6-hour & 24-hour UAE residency visa screening.',
    keywords: 'DHA Salem Karama, medical for dubai visa, Karama medical fitness center, KMFC Dubai, visa medical test Karama, express medical fitness',
  },
  rta: {
    title: 'RTA Driving License & Mulkiya Renewal | Karama Center',
    desc: 'Official RTA counter in Karama Dubai. UAE driving license renewal, vehicle Mulkiya registration, International Driving Permits & fines.',
    keywords: 'RTA Karama, driving license renewal Dubai, vehicle Mulkiya renewal, international driving permit IDP, traffic fine inquiry Dubai',
  },
  tawjeeh: {
    title: 'Tawjeeh Center Karama Dubai | MOHRE Worker Awareness',
    desc: 'Authorized Tawjeeh Center in Karama. Mandatory worker awareness classes in 16 languages, labor contracts orientation & ID handover.',
    keywords: 'tawjeeh center, Tawjeeh Karama, Tawjeeh center Dubai, worker awareness class MOHRE, UAE labor law orientation',
  },
  tadbeer: {
    title: 'Tadbeer Center Dubai | Housemaid & Maid Visa Karama',
    desc: 'Licensed Tadbeer center in Karama Dubai. Full domestic worker sponsorship, housemaid visa processing, nanny permits & maid contract renewal.',
    keywords: 'Tadbeer Karama, housemaid visa Dubai, nanny visa sponsorship, domestic worker visa UAE, Tadbeer maid contract renewal',
  },
  'vip-mobile': {
    title: 'VIP Mobile Government Van Dubai | Doorstep PRO Service',
    desc: 'Luxury doorstep mobile government van in Dubai. On-demand Amer, Tasheel, Emirates ID biometrics & Salem blood collection at your door.',
    keywords: 'VIP mobile government van Dubai, doorstep visa service Dubai, VIP Majlis government service, executive corporate PRO concierge',
  },
};

// Curated 20 Knowledge Hub guides (50-60 chars title, 120-160 chars desc)
const ARTICLES_META = {
  'emirates-id-renewal-guide': {
    title: 'Emirates ID Renewal Guide 2026 | ICP Karama Dubai ESS',
    desc: 'Official guide on Emirates ID renewal in Dubai. Step-by-step biometric booking, required documents, ICP government portal steps, and fast delivery.',
    keywords: 'emirates id renewal, emirates id status, ICP smart services, Emirates ID biometrics Dubai, renew emirates id online',
  },
  'uae-residence-visa-renewal': {
    title: 'UAE Residence Visa Renewal Guide | Amer Center Dubai',
    desc: 'Complete guide on UAE residency visa renewal in Dubai. GDRFA document requirements, 2-year timelines, medical fitness test, and Emirates ID steps.',
    keywords: 'uae residence visa renewal, dubai residency renewal, amer center near me, residence visa renewal documents, GDRFA renewal',
  },
  'uae-visa-status-change': {
    title: 'UAE Visa Status Change Guide | In-Country Amer Dubai',
    desc: 'Learn how to change your UAE visa status inside the country without exit. Official Amer Center Karama process, guidelines, and GDRFA approval tips.',
    keywords: 'uae visa status change, inside country status change, amer center dubai, status change without exit, visa transfer dubai',
  },
  'uae-overstay-fines-guide': {
    title: 'UAE Overstay Fines Guide 2026 | Fine Reduction Dubai',
    desc: 'Check and reduce UAE overstay visa fines in Dubai. Step-by-step GDRFA waiver application, daily penalty calculation, and outpass clearance.',
    keywords: 'overstay fine in uae, reduce visa fine dubai, check overstay fines, outpass uae, gdrfa fine reduction',
  },
  'uae-golden-visa-eligibility': {
    title: 'UAE Golden Visa Eligibility Guide 2026 | Dubai ESS',
    desc: 'Complete 10-year UAE Golden Visa eligibility guide for real estate investors, executives, and doctors. Requirements, approval steps, and VIP processing.',
    keywords: 'golden visa dubai, golden visa uae, 10 year visa uae, property investor golden visa, executive golden visa dubai',
  },
  'dubai-trade-licence-guide': {
    title: 'Dubai Trade License Guide 2026 | DET Business Setup',
    desc: 'How to choose the right Dubai trade license: commercial, professional, and industrial. 100% foreign ownership rules and DET Karama setup procedures.',
    keywords: 'dubai trade license, trade license dubai with visa, DET business setup, mainland commercial license, LLC formation dubai',
  },
  'dubai-instant-licence': {
    title: 'Dubai Instant License Guide | 5-Minute Setup DET ESS',
    desc: 'Issue your Dubai trade license instantly without lease agreement for year one. DET eligibility criteria, activity list, and official setup guidelines.',
    keywords: 'dubai instant licence, instant trade license dubai, DET instant license, start business dubai, trade license without office',
  },
  'dubai-trade-licence-renewal': {
    title: 'Dubai Trade License Renewal Guide | Ejari & DET ESS',
    desc: 'Step-by-step trade license renewal in Dubai. Required Ejari certificate, partner passport copies, DET penalty avoidance, and official voucher steps.',
    keywords: 'dubai trade license renewal, renew trade license dubai, ejari trade license renewal, DET license renewal, avoid trade license penalties',
  },
  'uae-work-permit-guide': {
    title: 'UAE Work Permit Guide 2026 | MOHRE Tasheel Dubai ESS',
    desc: 'Comprehensive guide to UAE electronic work permits. Quota applications, MOHRE offer letters, labor contracts, and Tasheel Karama typing guidelines.',
    keywords: 'tasheel dubai, uae work permit, electronic work permit mohre, labor contract dubai, tasheel center dubai',
  },
  'uae-employment-contract-changes': {
    title: 'UAE Labor Contract Changes & Cancellation | Tasheel',
    desc: 'How to modify job titles, amend salary in MOHRE contracts, and process work permit cancellations smoothly at Tasheel Karama in Dubai.',
    keywords: 'uae employment contract changes, mohre contract amendment, work permit cancellation dubai, tasheel contract typing',
  },
  'uae-wage-protection-system': {
    title: 'UAE WPS Wage Protection System Guide | Employer PRO',
    desc: 'Complete guide on UAE Wage Protection System (WPS) compliance for companies. Avoid MOHRE blockages, salary transfer rules, and bank setup.',
    keywords: 'wps uae, wage protection system compliance, mohre wps salary transfer, avoid company ban wps, corporate pro services dubai',
  },
  'dubai-ejari-registration-guide': {
    title: 'Dubai Ejari Registration Guide 2026 | DLD Center ESS',
    desc: 'Official guide for tenancy contract Ejari registration in Dubai. Required documents for tenants and landlords, DLD guidelines, and fast approvals.',
    keywords: 'ejari services, ejari registration dubai, tenancy contract registration, dld ejari karama, renew ejari online',
  },
  'ejari-digital-services': {
    title: 'Digital Ejari & Tenancy Verification Guide | Dubai',
    desc: 'Explore digital Ejari renewal, cancellation, and title deed verification online and at Emirates Business Center. Fast-track DLD compliance.',
    keywords: 'digital ejari, ejari cancellation dubai, title deed verification, dld cube, ejari services near me',
  },
  'uae-residency-medical-fitness': {
    title: 'UAE Visa Medical Fitness Guide | DHA Salem Karama ESS',
    desc: 'Everything you need to know about DHA Salem medical fitness tests for Dubai residency. Blood tests, chest X-rays, VIP 2-hour packages & results.',
    keywords: 'medical for dubai visa, dha salem, visa medical test karama, kmfc dubai, 2 hour express medical test',
  },
  'dubai-occupational-health-card': {
    title: 'Dubai Occupational Health Card Guide | OHC DHA ESS',
    desc: 'Mandatory Occupational Health Card (OHC) requirements in Dubai for food handlers, restaurant staff, salons, and commercial drivers.',
    keywords: 'ohc card dubai, occupational health card karama, food handlers medical test, salon staff health card, dha ohc test',
  },
  'uae-document-attestation-guide': {
    title: 'UAE Document Attestation Guide | MOFA & Embassy ESS',
    desc: 'Complete step-by-step guide to attesting birth, marriage, and educational degrees for UAE residency. MOFA authentication & embassy legalization.',
    keywords: 'mofa attestation dubai, atlas attestation, degree attestation uae, marriage certificate attestation, embassy legalization',
  },
  'mofa-digital-attestation': {
    title: 'MOFA Digital Attestation vs Courier Guide | Dubai ESS',
    desc: 'Understand digital MOFA e-attestation versus physical courier-based legalization in Dubai. Official procedures, turnaround times, and apostille details.',
    keywords: 'digital attestation mofa, mofa online verification, apostille dubai, atlas attestation karama, certificate verification',
  },
  'uae-legal-translation-guide': {
    title: 'UAE MOJ Legal Translation Guide | Sworn Typing Dubai',
    desc: 'When is Ministry of Justice (MOJ) certified translation required in Dubai? Court submissions, embassies, immigration, and 30+ languages.',
    keywords: 'legal translation dubai, sworn translator dubai, moj certified translation, arabic translation karama, court document translation',
  },
  'uae-corporate-tax-compliance': {
    title: 'UAE Corporate Tax Compliance Guide | Small Business',
    desc: 'Essential UAE Corporate Tax checks for SMEs and freezone companies. FTA registration, 9% threshold rules, bookkeeping, and penalty avoidance.',
    keywords: 'uae corporate tax guide, fta tax registration, corporate tax compliance, small business tax dubai, corporate pro services',
  },
  'dubai-sme-business-support': {
    title: 'Dubai SME Business Setup Support Guide | DET Karama',
    desc: 'Learn about Dubai SME incentives, licensing fee exemptions, government procurement preferences, and startup support at Emirates Business Center.',
    keywords: 'dubai sme business support, DET startup incentives, entrepreneur business setup, trade license exemption, emirates business center dubai',
  },
};

const DEPT_SUFFIXES = {
  amer: [
    ' | Amer Center Karama Dubai ESS',
    ' | Amer Center Karama Dubai',
    ' | Amer Center Karama ESS',
    ' | Amer Center Dubai ESS',
    ' | Amer Center Dubai',
    ' | Amer Karama ESS',
    ' | Amer Dubai ESS',
  ],
  'golden-visa': [
    ' | Golden Visa Center Karama Dubai',
    ' | Golden Visa Dubai Center ESS',
    ' | Golden Visa Dubai Karama',
    ' | Golden Visa Dubai ESS',
    ' | Golden Visa Dubai',
    ' | Golden Visa ESS',
  ],
  ded: [
    ' | DET Business Center Karama Dubai',
    ' | DET Center Karama Dubai ESS',
    ' | DET Center Karama Dubai',
    ' | DET Center Dubai ESS',
    ' | DET Dubai Center',
    ' | DET Dubai ESS',
  ],
  tasheel: [
    ' | Tasheel Center Karama Dubai ESS',
    ' | Tasheel Center Karama Dubai',
    ' | Tasheel Center Karama ESS',
    ' | Tasheel Center Dubai ESS',
    ' | Tasheel Dubai Center',
    ' | Tasheel Dubai ESS',
  ],
  icp: [
    ' | ICP Center Karama Dubai ESS',
    ' | ICP Emirates ID Karama Dubai',
    ' | ICP Emirates ID Karama ESS',
    ' | ICP Emirates ID Dubai ESS',
    ' | ICP Emirates ID Dubai',
    ' | ICP Dubai ESS',
  ],
  municipality: [
    ' | Dubai Municipality Karama ESS',
    ' | Dubai Municipality Center ESS',
    ' | DM Ejari Center Karama Dubai',
    ' | DM Ejari Karama Dubai',
    ' | DM Ejari Dubai ESS',
    ' | DM Karama ESS',
  ],
  ohc: [
    ' | OHC Health Center Karama Dubai',
    ' | OHC Center Karama Dubai ESS',
    ' | OHC Center Karama Dubai',
    ' | OHC Center Dubai ESS',
    ' | OHC Dubai ESS',
  ],
  attestation: [
    ' | Atlas Attestation Karama Dubai',
    ' | Atlas Attestation Dubai ESS',
    ' | Atlas Attestation Karama',
    ' | Atlas Attestation Dubai',
    ' | Atlas Attest ESS',
  ],
  notary: [
    ' | Notary Public Karama Dubai ESS',
    ' | Notary Public Karama Dubai',
    ' | Notary Public Dubai ESS',
    ' | Notary Public Dubai',
    ' | Notary Dubai ESS',
  ],
  typing: [
    ' | Legal Translation Karama Dubai',
    ' | Legal Translation Dubai ESS',
    ' | Legal Translation Karama',
    ' | Legal Translation Dubai',
    ' | Translation Dubai ESS',
  ],
  salem: [
    ' | DHA Salem Medical Karama Dubai',
    ' | DHA Salem Medical Karama ESS',
    ' | DHA Salem Karama Dubai ESS',
    ' | DHA Salem Karama Dubai',
    ' | DHA Salem Dubai ESS',
    ' | DHA Salem Dubai',
  ],
  rta: [
    ' | RTA Services Karama Dubai ESS',
    ' | RTA Center Karama Dubai ESS',
    ' | RTA Center Karama Dubai',
    ' | RTA Center Dubai ESS',
    ' | RTA Dubai ESS',
  ],
  tawjeeh: [
    ' | Tawjeeh Center Karama Dubai ESS',
    ' | Tawjeeh Center Karama Dubai',
    ' | Tawjeeh Center Karama ESS',
    ' | Tawjeeh Center Dubai ESS',
    ' | Tawjeeh Dubai ESS',
  ],
  tadbeer: [
    ' | Tadbeer Center Karama Dubai ESS',
    ' | Tadbeer Center Karama Dubai',
    ' | Tadbeer Center Karama ESS',
    ' | Tadbeer Center Dubai ESS',
    ' | Tadbeer Dubai ESS',
  ],
  'vip-mobile': [
    ' | VIP Mobile Service Dubai ESS',
    ' | VIP Mobile Service Karama',
    ' | VIP Mobile Dubai ESS',
    ' | VIP Dubai ESS',
  ],
};

function buildServiceTitle(service) {
  const title = service.titleEn;
  const dept = service.departmentId;
  const suffixes = DEPT_SUFFIXES[dept] || [
    ' | Emirates Business Center Dubai',
    ' | Emirates Secretarial Services',
    ' | Karama Medical Fitness Center',
    ' | ESS Dubai Center',
    ' | ESS Dubai',
  ];

  for (const suf of suffixes) {
    const cand = `${title}${suf}`.trim();
    if (cand.length >= 50 && cand.length <= 60) {
      return cand;
    }
  }

  const words = title.split(' ');
  while (words.length > 1) {
    words.pop();
    const shortTitle = words.join(' ');
    for (const suf of suffixes) {
      const cand = `${shortTitle}${suf}`.trim();
      if (cand.length >= 50 && cand.length <= 60) {
        return cand;
      }
    }
  }

  for (const suf of suffixes) {
    const cand = `${title} Dubai${suf}`.trim();
    if (cand.length >= 50 && cand.length <= 60) {
      return cand;
    }
  }

  return `${title} | Dubai Government ESS`.slice(0, 60);
}

function buildServiceDesc(service) {
  let desc = (service.shortDescEn || '').replace(/\s+/g, ' ').trim();
  const dept = service.departmentId;
  const title = service.titleEn;

  if (desc.length < 120) {
    if (dept === 'amer') {
      desc = `Official Amer Center Karama processing for ${title}. Fast UAE residency visa, entry permits, and family sponsorship at authorized desk.`;
    } else if (dept === 'golden-visa') {
      desc = `Official 10-year UAE Golden Visa application for ${title} in Dubai. Fast-track pre-approval, nomination vetting & VIP Majlis support.`;
    } else if (dept === 'tasheel') {
      desc = `Authorized Tasheel Center Karama processing for ${title}. Electronic work permits, MOHRE labor contracts, and quota verification in Dubai.`;
    } else if (dept === 'salem') {
      desc = `DHA Salem medical fitness testing for ${title} at Karama Medical Center (KMFC). VIP 2-hour, urgent 6-hour & 24-hour visa medical results.`;
    } else {
      desc = `Authorized Emirates Secretarial Services processing for ${title} in Dubai. Fast-track government typing, document verification, and VIP support.`;
    }
  }

  if (desc.length >= 120 && desc.length <= 160) {
    return desc;
  }

  if (desc.length > 160) {
    const cut = desc.slice(0, 159).replace(/\s+\S*$/, '');
    const cleanCut = cut.endsWith('.') ? cut : `${cut}.`;
    if (cleanCut.length >= 120 && cleanCut.length <= 160) {
      return cleanCut;
    }
    return `${cleanCut.slice(0, 157)}...`;
  } else {
    const pads = [
      ' Fast official processing at Karama Center.',
      ' Fast authorized processing in Dubai.',
      ' Official service at Karama Center Dubai.',
      ' Fast-track processing in Dubai UAE.',
    ];
    for (const p of pads) {
      const cand = desc.replace(/\.+$/, '') + p;
      if (cand.length >= 120 && cand.length <= 160) {
        return cand;
      }
    }
    return `${desc} Fast official processing in Dubai.`.slice(0, 160);
  }
}

function buildServiceKeywords(service) {
  const dept = service.departmentId;
  const title = service.titleEn;
  const baseKws = {
    amer: 'amer center, amer center near me, uae visa, residency visa dubai, family visa dubai, GDRFA dubai, amer license 772',
    'golden-visa': 'golden visa dubai, golden visa uae, 10 year visa uae, property investor golden visa, executive golden visa dubai',
    ded: 'pro services dubai, DET dubai, trade license renewal dubai, business setup dubai, commercial license dubai',
    tasheel: 'tasheel dubai, uae work permit, mohre labor contract, tasheel center dubai, electronic work permit',
    icp: 'emirates id renewal, emirates id status, ICP smart services, emirates id biometric dubai, renew emirates id',
    municipality: 'ejari services, ejari registration dubai, tenancy contract registration, dubai municipality permits, DLD ejari',
    ohc: 'ohc card dubai, occupational health card karama, food handlers medical, salon health card, dha occupational health',
    attestation: 'mofa attestation dubai, atlas attestation, degree attestation dubai, embassy legalization, apostille uae',
    notary: 'dubai notary public, power of attorney dubai, private notary karama, POA typing, MOA notary signing',
    typing: 'legal translation dubai, sworn translator dubai, MOJ certified translation, arabic translation dubai',
    salem: 'dha salem, medical for dubai visa, visa medical test karama, kmfc dubai, 2 hour express medical test',
    rta: 'driving license renewal dubai, vehicle mulkiya renewal, international driving permit, rta karama',
    tawjeeh: 'tawjeeh center, worker awareness class mohre, uae labor law orientation, tawjeeh karama',
    tadbeer: 'tadbeer karama, housemaid visa dubai, nanny visa sponsorship, domestic worker visa uae',
    'vip-mobile': 'vip mobile government van dubai, doorstep visa service dubai, VIP majlis government service',
  };

  const specificKws = baseKws[dept] || 'government services dubai, emirates business center, emirates secretarial services, ESS dubai';
  return `${title}, ${title} Dubai, ${specificKws}`;
}

const DEPARTMENT_SLUGS_TO_ID = {
  'amer-center-karama': 'amer',
  'golden-visa-center-karama': 'golden-visa',
  'det-center-karama': 'ded',
  'tasheel-center-karama': 'tasheel',
  'icp-center-karama': 'icp',
  'dubai-municipality-center-karama': 'municipality',
  'ohc-center-karama': 'ohc',
  'atlas-attestation-center-karama': 'attestation',
  'notary-courts-center-karama': 'notary',
  'legal-translation-center-karama': 'typing',
  'salem-medical-fitness-karama': 'salem',
  'salem-medical-center-karama': 'salem',
  'rta-center-karama': 'rta',
  'tawjeeh-center-karama': 'tawjeeh',
  'tadbeer-center-karama': 'tadbeer',
  'vip-mobile-center-karama': 'vip-mobile',
};

function getSchemaForRoute(route, canonicalUrl, options) {
  const cleanRoute = route.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';

  // 1. Homepage (/)
  if (cleanRoute === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': 'https://ess.ae/#website',
          url: 'https://ess.ae',
          name: 'Karama Medical Fitness Center - Emirates Secretarial Services',
          publisher: {
            '@id': 'https://ess.ae/#organization',
          },
          potentialAction: {
            '@type': 'SearchAction',
            target: 'https://ess.ae/search?q={search_term_string}',
            'query-input': 'required name=search_term_string',
          },
        },
        BASE_ORGANIZATION_SCHEMA,
      ],
    };
  }

  // 2. Medical Fitness Clinic Landing Page (/salem-medical-fitness-karama, /salem-medical-center-karama, /medical-fitness)
  if (
    cleanRoute.includes('salem-medical-fitness') ||
    cleanRoute.includes('salem-medical-center') ||
    cleanRoute === '/medical-fitness'
  ) {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://ess.ae',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Medical Fitness Center (KMFC)',
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'MedicalClinic',
          '@id': 'https://ess.ae/#kmfc-clinic',
          name: 'Karama Medical Fitness Express Service Center (KMFC)',
          url: canonicalUrl,
          telephone: '+971-4-342-6666',
          parentOrganization: {
            '@id': 'https://ess.ae/#organization',
          },
          medicalSpecialty: [
            'https://schema.org/PublicHealth',
            'https://schema.org/OccupationalMedicine',
          ],
          accreditation: {
            '@type': 'GovernmentOrganization',
            name: 'Dubai Health Authority (DHA)',
            url: 'https://dha.gov.ae',
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Ground Floor, Karama Medical Fitness Center, Fajer Building, Al Karama',
            addressLocality: 'Dubai',
            addressRegion: 'Dubai',
            addressCountry: 'AE',
          },
          availableService: [
            {
              '@type': 'MedicalTest',
              name: 'Salem DHA Residency Visa Medical Test',
            },
            {
              '@type': 'MedicalTest',
              name: 'Dubai Municipality Occupational Health Card (OHC) Screening',
            },
            {
              '@type': 'MedicalTest',
              name: 'VIP Express 2-Hour Medical Fitness Examination',
            },
            {
              '@type': 'MedicalTest',
              name: 'Urgent 6-Hour Medical Fitness Examination',
            },
          ],
        },
      ],
    };
  }

  // 3. Clinical Medical Tests (e.g. Salem or OHC service subpages)
  if (options?.service && (options.service.departmentId === 'salem' || options.service.departmentId === 'ohc')) {
    const s = options.service;
    const isOhc = s.departmentId === 'ohc';
    const deptPath = isOhc ? 'ohc-center-karama' : 'salem-medical-fitness-karama';
    const deptName = isOhc ? 'Occupational Health Card (OHC)' : 'Medical Fitness (KMFC)';

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://ess.ae',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: deptName,
              item: `https://ess.ae/${deptPath}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: s.titleEn,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'MedicalTest',
          '@id': `${canonicalUrl}#test`,
          name: s.titleEn,
          description: s.shortDescEn || 'Mandatory medical examination for UAE residency visa issuance via DHA Salem system.',
          code: {
            '@type': 'MedicalCode',
            code: isOhc ? 'DHA-DM-OHC-CARD' : 'DHA-SALEM-RESIDENCY',
            codingSystem: 'Dubai Health Authority',
          },
          relevantSpecialty: {
            '@type': 'MedicalSpecialty',
            name: isOhc ? 'OccupationalMedicine' : 'PublicHealth',
          },
          bodyLocation: 'Blood, Lungs (Chest X-Ray)',
        },
        {
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What documents are required for the Salem Medical Fitness Test at Karama?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'You require your Original Passport, Original Emirates ID (for renewals), valid UAE Entry Permit copy, and 2 recent passport-size photos with a white background.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is fasting required before taking the residency medical test?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No, fasting is not required prior to standard UAE residency medical blood tests or chest X-rays.',
              },
            },
            {
              '@type': 'Question',
              name: 'How fast are medical test certificates certified by DHA?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'VIP Express results are delivered within 2 hours, Urgent within 6 hours, and Standard within 24 to 48 hours directly synced with GDRFA and ICP systems.',
              },
            },
          ],
        },
      ],
    };
  }

  // 4. Semi-Government Services (Amer, Golden Visa, DET, Tasheel, ICP, Notary, etc.)
  if (options?.service) {
    const s = options.service;
    const isAmer = s.departmentId === 'amer';
    const op = GOV_OPERATORS[s.departmentId] || {
      name: 'Government of Dubai',
      url: 'https://dubai.ae',
    };
    const deptSlug = DEPARTMENT_SLUGS_TO_ID[s.departmentId] || s.departmentId;

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://ess.ae',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: isAmer ? 'Amer Center Karama' : s.departmentId.toUpperCase(),
              item: isAmer ? 'https://ess.ae/amer-center-karama/' : `https://ess.ae/${deptSlug}`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: s.titleEn,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'GovernmentService',
          '@id': `${canonicalUrl}#service`,
          name: s.titleEn,
          serviceType: 'Government Document Clearing',
          provider: {
            '@id': isAmer ? 'https://ess.ae/amer-center-karama/#amer-center' : 'https://ess.ae/#organization',
          },
          serviceOperator: {
            '@type': 'GovernmentOrganization',
            name: op.name,
            url: op.url,
          },
          areaServed: {
            '@type': 'AdministrativeArea',
            name: 'Dubai, United Arab Emirates',
          },
          serviceAudience: {
            '@type': 'Audience',
            audienceType: 'UAE Residents, Expatriates, and Investors',
          },
        },
      ],
    };
  }

  // 5. Blog / Knowledge Hub Articles (/knowledge-hub/:slug)
  if (cleanRoute.startsWith('/knowledge-hub/')) {
    const slug = options?.articleSlug || cleanRoute.replace('/knowledge-hub/', '').trim();
    const blog = blogMap[slug];
    const meta = ARTICLES_META[slug];
    const headline = meta?.title || blog?.titleEn || 'UAE Government Services Guide';
    const description = meta?.desc || blog?.excerptEn || 'Comprehensive guide on UAE government regulations and procedures.';
    const imagePath = blog?.featuredImage || '/assets/images/Main%20Banner,%20bg.webp';
    const imageUrl = imagePath.startsWith('http') ? imagePath : `https://ess.ae${imagePath}`;

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://ess.ae',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Knowledge Hub',
              item: 'https://ess.ae/knowledge-hub',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: headline,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'BlogPosting',
          '@id': `${canonicalUrl}#article`,
          headline,
          description,
          image: imageUrl,
          datePublished: blog?.publishedDate ? `${blog.publishedDate}T09:00:00+04:00` : '2026-02-15T09:00:00+04:00',
          dateModified: '2026-03-01T11:30:00+04:00',
          mainEntityOfPage: canonicalUrl,
          author: {
            '@type': 'Person',
            name: 'Compliance & Medical Review Desk',
            jobTitle: 'Head of Government Transactions',
            worksFor: {
              '@id': 'https://ess.ae/#organization',
            },
          },
          publisher: {
            '@id': 'https://ess.ae/#organization',
          },
        },
      ],
    };
  }

  // 6. Contact Us Page (/contact)
  if (cleanRoute === '/contact') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': 'https://ess.ae/contact#breadcrumb',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://ess.ae',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Contact Us',
              item: 'https://ess.ae/contact',
            },
          ],
        },
        {
          '@type': 'ContactPage',
          '@id': 'https://ess.ae/contact#webpage',
          url: 'https://ess.ae/contact',
          mainEntity: {
            '@type': 'GovernmentBuilding',
            '@id': 'https://ess.ae/#organization',
            name: 'Karama Medical Fitness Center - Emirates Secretarial Services (ESS)',
            contactPoint: [
              {
                '@type': 'ContactPoint',
                telephone: '+971-4-342-6666',
                contactType: 'customer service',
                areaServed: 'AE',
                availableLanguage: ['Arabic', 'English', 'Hindi', 'Urdu'],
              },
              {
                '@type': 'ContactPoint',
                telephone: '+971-4-342-6667',
                contactType: 'technical support',
                name: 'KMFC Medical Fitness Inquiry Desk',
                areaServed: 'AE',
                availableLanguage: ['English', 'Arabic'],
              },
            ],
          },
        },
      ],
    };
  }

  // 7. Department Pages (e.g. /amer-center-karama, /det-center-karama, etc.)
  if (options?.deptId) {
    if (options.deptId === 'amer') {
      return {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BreadcrumbList',
            '@id': 'https://ess.ae/amer-center-karama/#breadcrumb',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://ess.ae',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Amer Center Karama',
                item: 'https://ess.ae/amer-center-karama/',
              },
            ],
          },
          AMER_CENTER_ENTITY_SCHEMA,
          {
            '@type': 'GovernmentService',
            '@id': 'https://ess.ae/amer-center-karama/#service',
            name: 'Amer Center Immigration & Visa Services Karama',
            serviceType: 'Immigration & Residency Services',
            provider: {
              '@id': 'https://ess.ae/amer-center-karama/#amer-center',
            },
            serviceOperator: {
              '@type': 'GovernmentOrganization',
              name: 'General Directorate of Residency and Foreigners Affairs (GDRFA)',
              url: 'https://gdrfad.gov.ae',
            },
            areaServed: {
              '@type': 'AdministrativeArea',
              name: 'Dubai, United Arab Emirates',
            },
          },
          {
            '@type': 'FAQPage',
            '@id': 'https://ess.ae/amer-center-karama/#faq',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Where is Amer Center located in Karama, Dubai?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Amer Center Karama is situated on the Ground Floor of Al Fajer Building, directly opposite the Central Karama Post Office in Al Karama, Dubai.',
                },
              },
              {
                '@type': 'Question',
                name: 'What services does Amer Center Karama provide?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Amer Center Karama provides comprehensive processing for UAE residence visas (new, renewal, cancellation), family sponsorship, visit visas, status change, overstay fine reduction, and absconding clearance under official GDRFA authority.',
                },
              },
              {
                '@type': 'Question',
                name: 'Can I complete DHA medical fitness and Emirates ID biometrics at Amer Center Karama?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. Our integrated facility directly co-locates the Karama Medical Fitness Express Service Center (KMFC / Salem) and ICP biometrics terminals under one roof for complete one-stop processing.',
                },
              },
              {
                '@type': 'Question',
                name: 'What are the working hours of Amer Center Karama?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Amer Center Karama is open Monday to Friday from 8:00 AM to 8:00 PM, and Saturday from 8:00 AM to 5:00 PM. We are closed on Sundays.',
                },
              },
            ],
          },
        ],
      };
    }

    const op = GOV_OPERATORS[options.deptId] || {
      name: 'Government of Dubai',
      url: 'https://dubai.ae',
    };

    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://ess.ae',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: options.deptId.toUpperCase(),
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'GovernmentService',
          '@id': `${canonicalUrl}#department`,
          name: `${options.deptId.toUpperCase()} Center Karama`,
          serviceType: 'Authorized Government Services',
          provider: {
            '@id': 'https://ess.ae/#organization',
          },
          serviceOperator: {
            '@type': 'GovernmentOrganization',
            name: op.name,
            url: op.url,
          },
          areaServed: {
            '@type': 'AdministrativeArea',
            name: 'Dubai, United Arab Emirates',
          },
        },
      ],
    };
  }

  // 8. General Core Pages (/about, /departments, /pricelist, /faq, etc.)
  if (cleanRoute.toLowerCase() === '/tawajood-mobile-medical') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://ess.ae',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Karama Medical Fitness Center',
              item: 'https://ess.ae/salem-medical-fitness-karama',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'TAWAJOOD Door to Door Medical Services',
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'Service',
          '@id': `${canonicalUrl}#service`,
          name: 'TAWAJOOD — Door to Door Mobile Medical Truck Services in Dubai',
          serviceType: 'Mobile Visa Medical Fitness Testing (Reception, Blood Test & Chest X-Ray On Board)',
          description:
            'The first fully functional mobile medical truck in the UAE by Karama Medical Fitness Center in association with Emirates Secretarial Services. Complete first-time and renewal visa medical testing with reception, blood test, and chest X-ray on board, available 24/7 anywhere in Dubai.',
          image: 'https://ess.ae/assets/images/knowledge-hub/truck-cutout%20(1).webp',
          provider: {
            '@id': 'https://ess.ae/#organization',
          },
          areaServed: {
            '@type': 'City',
            name: 'Dubai, United Arab Emirates',
          },
        },
      ],
    };
  }

  const pageName = cleanRoute.replace(/^\//, '').replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://ess.ae',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: pageName,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageName,
        publisher: {
          '@id': 'https://ess.ae/#organization',
        },
      },
    ],
  };
}

function getMetadataForRoute(route) {
  const canonicalUrl = `https://ess.ae${route}`;

  // 1. Core pages match
  if (CORE_PAGES_META[route]) {
    const meta = CORE_PAGES_META[route];
    const schema = getSchemaForRoute(route, canonicalUrl);
    return {
      title: meta.title,
      description: meta.desc,
      keywords: meta.keywords,
      canonicalUrl,
      schema,
    };
  }

  // 2. Knowledge hub articles (/knowledge-hub/:slug)
  if (route.startsWith('/knowledge-hub/')) {
    const slug = route.replace('/knowledge-hub/', '').trim();
    if (ARTICLES_META[slug]) {
      const meta = ARTICLES_META[slug];
      const schema = getSchemaForRoute(route, canonicalUrl, { articleSlug: slug });
      return {
        title: meta.title,
        description: meta.desc,
        keywords: meta.keywords,
        canonicalUrl,
        schema,
      };
    }
  }

  // 3. Department and Service routes
  const cleanRoute = route.replace(/^\/ar\//, '/');
  const segments = cleanRoute.split('/').filter(Boolean);

  if (segments.length === 1 && DEPARTMENT_SLUGS_TO_ID[segments[0]]) {
    const deptId = DEPARTMENT_SLUGS_TO_ID[segments[0]];
    if (DEPARTMENTS_META[deptId]) {
      const meta = DEPARTMENTS_META[deptId];
      const schema = getSchemaForRoute(route, canonicalUrl, { deptId });
      return {
        title: meta.title,
        description: meta.desc,
        keywords: meta.keywords,
        canonicalUrl,
        schema,
      };
    }
  }

  if (segments.length === 2 && DEPARTMENT_SLUGS_TO_ID[segments[0]]) {
    const deptId = DEPARTMENT_SLUGS_TO_ID[segments[0]];
    const servSlug = segments[1];

    let matchedService = null;
    for (const [id, s] of Object.entries(servicesMap)) {
      if (s.departmentId === deptId) {
        const cleanId = id.replace(
          /^(amer|det|ded|tasheel|icp|dm|ohc|atlas|typing|notary|courts|salem|rta|tawjeeh|tadbeer|vip-mobile|vip|golden-visa)-/,
          ''
        );
        if (cleanId === servSlug || id === servSlug) {
          matchedService = s;
          break;
        }
      }
    }

    if (matchedService) {
      const schema = getSchemaForRoute(route, canonicalUrl, { service: matchedService });
      return {
        title: buildServiceTitle(matchedService),
        description: buildServiceDesc(matchedService),
        keywords: buildServiceKeywords(matchedService),
        canonicalUrl,
        schema,
      };
    }
  }

  // Fallback for /service/:id or legacy
  if (route.startsWith('/service/')) {
    const rawId = route.replace('/service/', '').trim();
    for (const [id, s] of Object.entries(servicesMap)) {
      const cleanId = id.replace(
        /^(amer|det|ded|tasheel|icp|dm|ohc|atlas|typing|notary|courts|salem|rta|tawjeeh|tadbeer|vip-mobile|vip|golden-visa)-/,
        ''
      );
      if (cleanId === rawId || id === rawId) {
        const schema = getSchemaForRoute(route, canonicalUrl, { service: s });
        return {
          title: buildServiceTitle(s),
          description: buildServiceDesc(s),
          keywords: buildServiceKeywords(s),
          canonicalUrl,
          schema,
        };
      }
    }
  }

  const fallbackSchema = getSchemaForRoute(route, canonicalUrl);
  return {
    title: 'Karama Medical Fitness Center | Dubai Visa & PRO Hub',
    description: 'Authorized private center for DHA Salem medical fitness, Tasheel (#4108), DET, and Dubai PRO services under one roof at Emirates Secretarial Services.',
    keywords: 'Karama Medical Fitness Center, Karama Medical Center, Emirates Business Center, Emirates Secretarial Services, uae visa, golden visa dubai, tasheel dubai, pro services dubai',
    canonicalUrl,
    schema: fallbackSchema,
  };
}

console.log(`Starting physical HTML folder generation for ${routes.size} routes...`);

let generatedCount = 0;

for (const route of routes) {
  const targetDir = path.join(distDir, route);
  fs.mkdirSync(targetDir, { recursive: true });

  const seo = getMetadataForRoute(route);

  // Customize title, description, keywords, canonical URL, and OG metadata for this physical route
  let pageHtml = templateHtml;

  // Replace Title
  pageHtml = pageHtml.replace(
    /<title>.*?<\/title>/i,
    `<title>${seo.title}</title>`
  );

  // Replace Meta Description
  if (pageHtml.includes('name="description"')) {
    pageHtml = pageHtml.replace(
      /<meta\s+name="description"\s+content=".*?"\s*\/?>/i,
      `<meta name="description" content="${seo.description.replace(/"/g, '&quot;')}" />`
    );
  } else {
    pageHtml = pageHtml.replace(
      '</head>',
      `  <meta name="description" content="${seo.description.replace(/"/g, '&quot;')}" />\n  </head>`
    );
  }

  // Replace Meta Keywords
  if (pageHtml.includes('name="keywords"')) {
    pageHtml = pageHtml.replace(
      /<meta\s+name="keywords"\s+content=".*?"\s*\/?>/i,
      `<meta name="keywords" content="${seo.keywords.replace(/"/g, '&quot;')}" />`
    );
  } else {
    pageHtml = pageHtml.replace(
      '</head>',
      `  <meta name="keywords" content="${seo.keywords.replace(/"/g, '&quot;')}" />\n  </head>`
    );
  }

  // Replace Canonical Link (Strictly unique and self-referencing)
  if (pageHtml.includes('<link rel="canonical"')) {
    pageHtml = pageHtml.replace(
      /<link rel="canonical" href=".*?" \/>/i,
      `<link rel="canonical" href="${seo.canonicalUrl}" />`
    );
  } else {
    pageHtml = pageHtml.replace(
      '</head>',
      `  <link rel="canonical" href="${seo.canonicalUrl}" />\n  </head>`
    );
  }

  // Replace og:url
  pageHtml = pageHtml.replace(
    /<meta property="og:url" content=".*?" \/>/i,
    `<meta property="og:url" content="${seo.canonicalUrl}" />`
  );

  // Replace og:title
  pageHtml = pageHtml.replace(
    /<meta property="og:title" content=".*?" \/>/i,
    `<meta property="og:title" content="${seo.title.replace(/"/g, '&quot;')}" />`
  );

  // Replace og:description
  pageHtml = pageHtml.replace(
    /<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i,
    `<meta property="og:description" content="${seo.description.replace(/"/g, '&quot;')}" />`
  );

  // Replace twitter:title
  pageHtml = pageHtml.replace(
    /<meta name="twitter:title" content=".*?" \/>/i,
    `<meta name="twitter:title" content="${seo.title.replace(/"/g, '&quot;')}" />`
  );

  // Replace twitter:description
  pageHtml = pageHtml.replace(
    /<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${seo.description.replace(/"/g, '&quot;')}" />`
  );

  // Replace Schema.org JSON-LD Structured Data
  if (seo.schema) {
    const schemaJson = JSON.stringify(seo.schema, null, 2);
    if (pageHtml.includes('id="route-schema-jsonld"')) {
      pageHtml = pageHtml.replace(
        /<script\s+id="route-schema-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script id="route-schema-jsonld" type="application/ld+json">\n${schemaJson}\n    </script>`
      );
    } else if (pageHtml.includes('type="application/ld+json"')) {
      pageHtml = pageHtml.replace(
        /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script id="route-schema-jsonld" type="application/ld+json">\n${schemaJson}\n    </script>`
      );
    } else {
      pageHtml = pageHtml.replace(
        '</head>',
        `  <script id="route-schema-jsonld" type="application/ld+json">\n${schemaJson}\n    </script>\n  </head>`
      );
    }
  }

  const targetFile = path.join(targetDir, 'index.html');
  fs.writeFileSync(targetFile, pageHtml, 'utf-8');
  generatedCount++;
}

console.log(`Successfully generated physical index.html with custom meta heading, description, canonical, & Schema.org JSON-LD for ${generatedCount} routes in dist/!`);
