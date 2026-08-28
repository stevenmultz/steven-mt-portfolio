// Type definitions untuk data constants

interface CreditItem {
  key: string;
  value: string;
}

export interface WorkItem {
  id: number;
  title: string;
  country: string;
  logo: string;
  logoSize: number;
  invertLogo: boolean;
  category: string;
  services: string[];
  credits: CreditItem[];
  description: string;
  link: string;
  video: string;
}

export interface SocialLink {
  name: string;
  url: string;
  comingSoon: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
}

export interface ContactInfo {
  email: string;
  whatsapp: {
    display: string;
    url: string;
  };
}

// ---------------------------------------------------------------------------
// Contact Info — single source of truth for email & WhatsApp
// ---------------------------------------------------------------------------
export const CONTACT_INFO: ContactInfo = {
  email: 'stevenmulya@gmail.com',
  whatsapp: {
    display: '+62 877-7329-8907',
    url: 'https://wa.me/6287773298907',
  },
};

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------
export const SERVICES_DATA: ServiceItem[] = [
  { id: '001', title: 'Web Design & Development', subtitle: 'Portfolio, company profile, or blog sites, built on WordPress, Wix, or custom code.' },
  { id: '002', title: 'E-commerce Development', subtitle: 'Online stores built on WooCommerce, Shopify, or custom solutions.' },
  { id: '003', title: 'Backend & CMS Development', subtitle: 'Custom admin panels and databases for full content control.' },
  { id: '004', title: 'SEO Audit', subtitle: 'Better Google ranking, site speed, and analytics insights.' },
  { id: '005', title: 'Integration Services', subtitle: 'Payment systems, CRM, and third-party tools, connected.' },
];

// ---------------------------------------------------------------------------
// Works
// ---------------------------------------------------------------------------
export const WORKS_DATA: WorkItem[] = [
  {
    id: 1,
    title: 'Gohte Architects',
    country: 'Indonesia',
    logo: '/logo-gohte.svg',
    logoSize: 60,
    invertLogo: false,
    category: 'Architecture & Interior Design',
    services: ['Planning & Strategy', 'Web Development', 'Deployment & Launch'],
    credits: [
      { key: 'Design by', value: 'Jeremy Aditya' },
      { key: 'Development by', value: 'Mulatama' },
      { key: 'Managed by', value: 'Mulatama' },
      { key: 'Tech Stack', value: 'Next.js' },
    ],
    description: 'Portfolio site with a custom admin panel. Client manages layouts freely — not just fills in data.',
    link: 'https://www.andrewgohte.com/',
    video: '/video-gohte-crt.mp4',
  },
  {
    id: 2,
    title: 'Daune',
    country: 'Malaysia',
    logo: '/logo-daune.webp',
    logoSize: 60,
    invertLogo: false,
    category: 'Body & Essential Oils',
    services: ['Web Development', 'Deployment & Launch'],
    credits: [
      { key: 'Design by', value: 'Davinc Studio' },
      { key: 'Development by', value: 'Mulatama' },
      { key: 'Managed by', value: 'Davinc Studio' },
      { key: 'Tech Stack', value: 'WordPress, WooCommerce' },
    ],
    description: 'WordPress hand-built to match the Figma design. WooCommerce fully intact, inquiries now coming from overseas.',
    link: 'https://daune.my/',
    video: '/video-daune-crt.mp4',
  },
  {
    id: 3,
    title: 'Hutama Maju Sukses',
    country: 'Indonesia',
    logo: '/logo-hms.webp',
    logoSize: 40,
    invertLogo: false,
    category: 'Construction Materials Distribution',
    services: ['Planning & Strategy', 'Web Development', 'Deployment & Launch'],
    credits: [
      { key: 'Design by', value: 'Airyne Liu' },
      { key: 'Development by', value: 'Mulatama' },
      { key: 'Managed by', value: 'Mulatama' },
      { key: 'Tech Stack', value: 'Laravel, PHP' },
    ],
    description: 'Semi-e-commerce built around how the client sells. Flexible pricing, WhatsApp checkout, full admin for orders.',
    link: 'https://hutamamajusukses.com/',
    video: '/video-hms-crt.mp4',
  },
  {
    id: 4,
    title: 'Assurenex Trustee',
    country: 'Malaysia',
    logo: '/logo-assurenex.webp',
    logoSize: 60,
    invertLogo: false,
    category: 'Trust & Financial Services',
    services: ['Web Development', 'Deployment & Launch'],
    credits: [
      { key: 'Design by', value: 'Davinc Studio' },
      { key: 'Development by', value: 'Mulatama' },
      { key: 'Managed by', value: 'Davinc Studio' },
      { key: 'Tech Stack', value: 'Wix' },
    ],
    description: 'Wix site built from an existing design under a tight deadline. Delivered on schedule, client happy with the final result.',
    link: 'https://www.assurenextrustee.com/',
    video: '/video-assurenex-crt.mp4',
  },
  {
    id: 5,
    title: 'Dama Studio',
    country: 'Indonesia',
    logo: '/logo-dama.webp',
    logoSize: 60,
    invertLogo: false,
    category: 'Fashion Consultant',
    services: ['Web Development', 'Deployment & Launch'],
    credits: [
      { key: 'Design by', value: 'Dama Studio' },
      { key: 'Development by', value: 'Mulatama' },
      { key: 'Managed by', value: 'Efata Solutions' },
      { key: 'Tech Stack', value: 'Astro, JavaScript' },
    ],
    description: 'Portfolio and blog site with a custom admin panel. Client updates everything independently, no outside help needed.',
    link: 'https://www.damastudio.id/',
    video: '/video-dama-crt.mp4',
  },
];

// ---------------------------------------------------------------------------
// Social Links
// ---------------------------------------------------------------------------
export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/steven-mulya-tjendratama', comingSoon: false },
  { name: 'GitHub', url: '#', comingSoon: true },
  { name: 'Instagram', url: '#', comingSoon: true },
  { name: 'Facebook', url: '#', comingSoon: true },
];
