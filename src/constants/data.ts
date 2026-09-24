// Type definitions untuk data constants

export interface CreditItem {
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
  partners?: string[];
  credits: CreditItem[];
  description: string;
  link: string;
  video: string;
  thumbnail?: string;
}

export interface SocialLink {
  name: string;
  url: string | null;
  comingSoon: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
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
export interface ServiceCategory {
  title: string;
  items: string[];
}

export const SERVICES_CATEGORIES: ServiceCategory[] = [
  {
    title: 'RESEARCH',
    items: ['Tech Consultation', 'Market Research', 'SEO Research']
  },
  {
    title: 'DESIGN',
    items: ['UI/UX Design', 'Wireframing & Prototyping', 'Responsive Design']
  },
  {
    title: 'BUILD',
    items: ['Website Development', 'E-commerce Development', 'Maintenance & Support']
  },
  {
    title: 'AND MORE',
    items: ['Copywriting', 'Photography & Videography', 'Branding']
  }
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
    services: ['Website Development', 'UI/UX Design'],
    partners: ['MULA', 'Jeremy Aditya'],
    credits: [
      { key: 'Design by', value: 'Jeremy Aditya' },
      { key: 'Development by', value: 'MULA' },
      { key: 'Managed by', value: 'MULA' },
      { key: 'Tech Stack', value: 'Next.js' },
    ],
    description: 'A portfolio site with a custom admin panel, built so the client can rearrange layouts freely, not just fill in fields.',
    link: 'https://www.andrewgohte.com/',
    video: '/video-gohte-crt.mp4',
    thumbnail: '/gohte-new.png',
  },
  {
    id: 2,
    title: 'Daune',
    country: 'Malaysia',
    logo: '/logo-daune.webp',
    logoSize: 60,
    invertLogo: false,
    category: 'Body & Essential Oils',
    services: ['E-Commerce Development', 'UI/UX Design'],
    partners: ['MULA', 'Jeremy Aditya'],
    credits: [
      { key: 'Design by', value: 'Davinc Studio' },
      { key: 'Development by', value: 'MULA' },
      { key: 'Managed by', value: 'Davinc Studio' },
      { key: 'Tech Stack', value: 'WordPress, WooCommerce' },
    ],
    description: 'A WordPress and WooCommerce site hand-built to match the client\'s design. Inquiries are now coming in from overseas.',
    link: 'https://daune.my/',
    video: '/video-daune-crt.mp4',
    thumbnail: '/daune.png',
  },
  {
    id: 3,
    title: 'Hutama Maju Sukses',
    country: 'Indonesia',
    logo: '/logo-hms.webp',
    logoSize: 40,
    invertLogo: false,
    category: 'Construction Materials Distribution',
    services: ['E-Commerce Development', 'UI/UX Design'],
    partners: ['MULA', 'Airen'],
    credits: [
      { key: 'Design by', value: 'Airyne Liu' },
      { key: 'Development by', value: 'MULA' },
      { key: 'Managed by', value: 'MULA' },
      { key: 'Tech Stack', value: 'Laravel, PHP' },
    ],
    description: 'A semi-e-commerce build shaped around the client\'s sales flow, with flexible pricing, WhatsApp checkout, and full order management.',
    link: 'https://hutamamajusukses.com/',
    video: '/video-hms-crt.mp4',
    thumbnail: '/hutama.png',
  },
  {
    id: 4,
    title: 'Assurenex Trustee',
    country: 'Malaysia',
    logo: '/logo-assurenex.webp',
    logoSize: 60,
    invertLogo: false,
    category: 'Trust & Financial Services',
    services: ['Website Development', 'UI/UX Design'],
    partners: ['MULA', 'DavinC Studio'],
    credits: [
      { key: 'Design by', value: 'Davinc Studio' },
      { key: 'Development by', value: 'MULA' },
      { key: 'Managed by', value: 'Davinc Studio' },
      { key: 'Tech Stack', value: 'Wix' },
    ],
    description: 'A Wix site built from an existing design under a tight deadline, delivered on time and ready to launch.',
    link: 'https://www.assurenextrustee.com/',
    video: '/video-assurenex-crt.mp4',
    thumbnail: '/assure.png',
  },
  {
    id: 5,
    title: 'Dama Studio',
    country: 'Indonesia',
    logo: '/logo-dama.webp',
    logoSize: 60,
    invertLogo: false,
    category: 'Fashion Consultant',
    services: ['Website Development', 'UI/UX Design'],
    partners: ['MULA', 'Effatta Studio'],
    credits: [
      { key: 'Design by', value: 'Dama Studio' },
      { key: 'Development by', value: 'MULA' },
      { key: 'Managed by', value: 'Efata Solutions' },
      { key: 'Tech Stack', value: 'Astro, JavaScript' },
    ],
    description: 'A portfolio and blog site with a custom admin panel, built for the client to manage independently, no outside help needed.',
    link: 'https://www.damastudio.id/',
    video: '/video-dama-crt.mp4',
    thumbnail: '/dama.png',
  },
];

// ---------------------------------------------------------------------------
// Social Links
// ---------------------------------------------------------------------------
export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/steven-mulya-tjendratama', comingSoon: false },
];
