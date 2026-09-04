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
  credits: CreditItem[];
  description: string;
  link: string;
  video: string;
}

export interface SocialLink {
  name: string;
  url: string | null;
  comingSoon: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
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
export const SERVICES_DATA: ServiceItem[] = [
  { id: '001', title: 'Website Design & Development', subtitle: 'Portfolio, company profile, or blog sites, built on WordPress, Wix, or custom code, so you get the platform that actually fits your project.' },
  { id: '002', title: 'E-commerce Development', subtitle: 'Online stores built to convert, on WooCommerce, Shopify, or a custom solution shaped around how you actually sell and manage orders.' },
  { id: '003', title: 'Maintenance & Support', subtitle: 'Ongoing updates, security patches, and technical support after launch, so your site keeps running smoothly without extra effort on your end.' },
  { id: '004', title: 'Analytics & SEO', subtitle: 'Analytics setup, SEO basics, and site speed audits, so you know exactly how visitors find, use, and move through your site.' },
  { id: '005', title: 'Integrations', subtitle: 'Payment gateways, contact forms, CRM, WhatsApp Business, and other third-party tools, integrated smoothly into your site.' },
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
      { key: 'Development by', value: 'Mulaworks' },
      { key: 'Managed by', value: 'Mulaworks' },
      { key: 'Tech Stack', value: 'Next.js' },
    ],
    description: 'A portfolio site with a custom admin panel, built so the client can rearrange layouts freely, not just fill in fields.',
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
      { key: 'Development by', value: 'Mulaworks' },
      { key: 'Managed by', value: 'Davinc Studio' },
      { key: 'Tech Stack', value: 'WordPress, WooCommerce' },
    ],
    description: 'A WordPress and WooCommerce site hand-built to match the client\'s design. Inquiries are now coming in from overseas.',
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
      { key: 'Development by', value: 'Mulaworks' },
      { key: 'Managed by', value: 'Mulaworks' },
      { key: 'Tech Stack', value: 'Laravel, PHP' },
    ],
    description: 'A semi-e-commerce build shaped around the client\'s sales flow, with flexible pricing, WhatsApp checkout, and full order management.',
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
      { key: 'Development by', value: 'Mulaworks' },
      { key: 'Managed by', value: 'Davinc Studio' },
      { key: 'Tech Stack', value: 'Wix' },
    ],
    description: 'A Wix site built from an existing design under a tight deadline, delivered on time and ready to launch.',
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
      { key: 'Development by', value: 'Mulaworks' },
      { key: 'Managed by', value: 'Efata Solutions' },
      { key: 'Tech Stack', value: 'Astro, JavaScript' },
    ],
    description: 'A portfolio and blog site with a custom admin panel, built for the client to manage independently, no outside help needed.',
    link: 'https://www.damastudio.id/',
    video: '/video-dama-crt.mp4',
  },
];

// ---------------------------------------------------------------------------
// FAQ Data
// ---------------------------------------------------------------------------
export const FAQ_DATA: FaqItem[] = [
  {
    question: 'White-label Partnership: Can you develop our Figma designs as a white-label partner?',
    answer: 'Yes, absolutely. We frequently act as the dedicated technical execution arm for creative agencies. In fact, we have successfully partnered with three different creative agencies across Indonesia and Malaysia. You handle the client and the UI/UX design, and we translate your Figma files into pixel-perfect, high-performance websites. We operate strictly under NDA, remaining completely behind the scenes.',
  },
  {
    question: 'Business Integrations: Can the new website connect with our existing operations or e-commerce platforms?',
    answer: 'Definitely. We have extensive experience developing, customizing, and integrating systems across platforms like WordPress, Shopify, Wix, and Odoo. Whether syncing customer data from your online store to an internal CRM or building custom automations for your operations dashboard, we ensure your entire digital ecosystem works efficiently.',
  },
  {
    question: 'Project Governance: What is the process if we need system modifications or design changes during development?',
    answer: 'We embrace agile adjustments while keeping the project strictly on track. To ensure smooth delivery, we include up to 2 rounds of minor revisions during development, with each round allowing a maximum of 5 distinct minor changes (defined as localized adjustments that operate independently without altering other components or the agreed foundational blueprint).\n\nAny changes exceeding this limit, or requests diverging from the initial approved scope, will incur an additional fee ranging from 10% to 50% of the initial project deal value, along with a deadline extension. If a requested modification exceeds 50% in scale or alters core architecture, it will be handled as a separate, new project. Furthermore, we never erase the auditor meta and your timeline; every revision is meticulously logged to guarantee total transparency.',
  },
  {
    question: 'Premium Aesthetics vs. Performance: How do you ensure the website looks premium but still loads fast?',
    answer: 'We do not rely on heavy, bloated templates. By building custom frontends using modern frameworks, we craft bespoke interactions while meticulously optimizing asset delivery under the hood. Your brand gets a high-end visual presence while maintaining green performance scores for fast loading and better SEO.',
  },
  {
    question: 'Code Ownership: Once the website is live, do we own the code, and what happens if we need maintenance?',
    answer: 'Yes. Upon the full settlement of all project payments, 100% of the intellectual property and full source code are legally handed over to your company. We provide a 60-day post-launch warranty covering any technical bugs or system-level issues originating strictly from our code. This warranty does not cover issues caused by incorrect data entry or unauthorized system modifications by your team. Beyond 60 days, we offer scalable maintenance retainers.',
  },
];

// ---------------------------------------------------------------------------
// Social Links
// ---------------------------------------------------------------------------
export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/steven-mulya-tjendratama', comingSoon: false },
  { name: 'GitHub', url: null, comingSoon: true },
  { name: 'Instagram', url: null, comingSoon: true },
  { name: 'Facebook', url: null, comingSoon: true },
];
