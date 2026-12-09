import { STUDIO_NAME } from './site';

export interface WorkItem {
  id: number;
  title: string;
  country: string;
  logo: string;
  logoSize: number;
  category: string;
  services: string[];
  partners?: string[];
  link: string;
  video: string;
  thumbnail?: string;
}

export interface SocialLink {
  name: string;
  url: string | null;
  comingSoon: boolean;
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
export const SERVICES_CAPABILITIES: string[] = [
  'Research Stack',
  'UI / UX Design',
  'Web Development',
  'Testing',
  'Deploy',
  'Maintenance',
];

export interface ServiceOffering {
  title: string;
  tag: string;
}

export const SERVICES_AUDIENCES: ServiceOffering[] = [
  { title: 'Personal Portfolio', tag: 'Showcase & Identity' },
  { title: 'Company Profile', tag: 'Brand & Corporate' },
  { title: 'E-Commerce', tag: 'Storefront & Checkout' },
  { title: 'Booking Schedule', tag: 'Reservation Flow' },
  { title: 'Subscription Web', tag: 'Recurring Platform' },
  { title: 'Moka POS', tag: 'POS Integration' },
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
    category: 'Architecture & Interior Design',
    services: ['Website Development', 'UI/UX Design'],
    partners: [STUDIO_NAME, 'Jeremy Aditya'],
    link: 'https://www.andrewgohte.com/',
    video: '/video-gohte-crt.mp4',
    thumbnail: '/gohte-new.webp',
  },
  {
    id: 2,
    title: 'Daune',
    country: 'Malaysia',
    logo: '/logo-daune.webp',
    logoSize: 60,
    category: 'Body & Essential Oils',
    services: ['E-Commerce Development', 'UI/UX Design'],
    partners: [STUDIO_NAME, 'Jeremy Aditya'],
    link: 'https://daune.my/',
    video: '/video-daune-crt.mp4',
    thumbnail: '/daune.webp',
  },
  {
    id: 3,
    title: 'Hutama Maju Sukses',
    country: 'Indonesia',
    logo: '/logo-hms.webp',
    logoSize: 40,
    category: 'Construction Materials Distribution',
    services: ['E-Commerce Development', 'UI/UX Design'],
    partners: [STUDIO_NAME, 'Airen'],
    link: 'https://hutamamajusukses.com/',
    video: '/video-hms-crt.mp4',
    thumbnail: '/hutama.webp',
  },
  {
    id: 4,
    title: 'Assurenex Trustee',
    country: 'Malaysia',
    logo: '/logo-assurenex.webp',
    logoSize: 60,
    category: 'Trust & Financial Services',
    services: ['Website Development', 'UI/UX Design'],
    partners: [STUDIO_NAME, 'DavinC Studio'],
    link: 'https://www.assurenextrustee.com/',
    video: '/video-assurenex-crt.mp4',
    thumbnail: '/assure.webp',
  },
  {
    id: 5,
    title: 'Dama Studio',
    country: 'Indonesia',
    logo: '/logo-dama.webp',
    logoSize: 60,
    category: 'Fashion Consultant',
    services: ['Website Development', 'UI/UX Design'],
    partners: [STUDIO_NAME, 'Effatta Studio'],
    link: 'https://www.damastudio.id/',
    video: '/video-dama-crt.mp4',
    thumbnail: '/dama.webp',
  },
];

// ---------------------------------------------------------------------------
// Social Links
// ---------------------------------------------------------------------------
export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/steven-mulya-tjendratama', comingSoon: false },
];
