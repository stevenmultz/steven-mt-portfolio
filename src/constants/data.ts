

export const WORKS_DATA = [
  {
    id: 1,
    title: "Gohte Architects",
    country: "Indonesia",
    logo: "/logo-gohte.svg",
    logoSize: 60,
    invertLogo: false,
    category: "Architecture & Interior Design",
    services: ["Planning & Strategy", "Web Development", "Deployment & Launch"],
    tech: ["Next.js", "Vercel", "Supabase"],
    credits: [
      { key: "Design by", value: "Jeremy Aditya" },
      { key: "Development by", value: "Steven Mulya" },
      { key: "Managed by", value: "Steven Mulya and Jeremy Aditya" },
      { key: "Tech Stack", value: "Next.js, Vercel, Supabase" }
    ],
    description: "Built a portfolio website with a custom admin panel that lets the client add new projects and edit each work's layout freely, not just fill in data. The result: a flexible system the client can grow on their own, and one they were genuinely happy with.",
    link: "https://www.andrewgohte.com/",
    video: "/video-gohte-crt.mp4"
  },
  {
    id: 2,
    title: "Daune",
    country: "Malaysia",
    logo: "/logo-daune.webp",
    logoSize: 60,
    invertLogo: false,
    category: "Body & Essential Oils",
    services: ["Web Development", "Deployment & Launch"],
    tech: ["WordPress", "WooCommerce"],
    credits: [
      { key: "Design by", value: "Davinc Studio" },
      { key: "Development by", value: "Steven Mulya" },
      { key: "Managed by", value: "Davinc Studio" },
      { key: "Tech Stack", value: "WordPress, WooCommerce" }
    ],
    description: "Developed on WordPress to match an existing Figma design with high fidelity, hand-coding custom layouts in PHP, CSS, and JS wherever the drag-and-builder fell short, while carefully preserving WooCommerce functionality underneath. The client was pleased with the result — and has since seen inquiries coming in from overseas.",
    link: "https://daune.my/",
    video: "/video-daune-crt.mp4"
  },
  {
    id: 3,
    title: "Hutama Maju Sukses",
    country: "Indonesia",
    logo: "/logo-hms.webp",
    logoSize: 40,
    invertLogo: false,
    category: "Construction Materials Distribution",
    services: ["Planning & Strategy", "Web Development", "Deployment & Launch"],
    tech: ["Laravel", "PHP", "React", "TypeScript", "MySQL"],
    credits: [
      { key: "Design by", value: "Airyne Liu" },
      { key: "Development by", value: "Steven Mulya" },
      { key: "Managed by", value: "Steven Mulya" },
      { key: "Tech Stack", value: "Laravel, PHP, React, TypeScript, MySQL" }
    ],
    description: "Built a semi-e-commerce site tailored to how the client actually sells — no fixed prices or online payment, since pricing and freight vary per deal, with every checkout routed straight to WhatsApp instead of a payment gateway. Also built a full admin system covering FAQs, blog, product catalog, customer data, and order tracking.",
    link: "https://hutamamajusukses.com/",
    video: "/video-hms-crt.mp4"
  },
  {
    id: 4,
    title: "Assurenex Trustee",
    country: "Malaysia",
    logo: "/logo-assurenex.webp",
    logoSize: 60,
    invertLogo: false,
    category: "Trust & Financial Services",
    services: ["Web Development", "Deployment & Launch"],
    tech: ["Wix"],
    credits: [
      { key: "Design by", value: "Davinc Studio" },
      { key: "Development by", value: "Steven Mulya" },
      { key: "Managed by", value: "Davinc Studio" },
      { key: "Tech Stack", value: "Wix" }
    ],
    description: "Developed on Wix from an existing design under a tight timeline. Delivered on schedule, and the client was happy with the result.",
    link: "https://www.assurenextrustee.com/",
    video: "/video-assurenex-crt.mp4"
  },
  {
    id: 5,
    title: "Dama Studio",
    country: "Indonesia",
    logo: "/logo-dama.webp",
    logoSize: 60,
    invertLogo: false, 
    category: "Fashion Consultant",
    services: ["Web Development", "Deployment & Launch"],
    tech: ["Astro", "React", "Node.js", "Vercel", "Supabase"],
    credits: [
      { key: "Design by", value: "Dama Studio" },
      { key: "Development by", value: "Steven Mulya" },
      { key: "Managed by", value: "Efata Solutions" },
      { key: "Tech Stack", value: "Astro, React, Node.js, Vercel, Supabase" }
    ],
    description: "Built a portfolio and blog website with an admin panel for managing work entries, blog posts, FAQs, and contact information — giving the client full control to keep the site updated without outside help.",
    link: "https://www.damastudio.id/",
    video: "/video-dama-crt.mp4"
  }
];



export const FEATURES_LIST = [
  {
    src: '/videotron-deadpanel-detect.webp',
    title: 'Computer Vision',
    date: '2025',
    desc: "My thesis project focused on detecting dead panels on LED videotrons using a Roboflow-trained AI model deployed on Jetson Nano. The system captures frames every 5 minutes for power efficiency and sends instant alerts via Telegram.",
    isLocked: false,
    link: '#'
  },
  {
    src: '/flutter-homepage.webp',
    title: 'IoT Mobile Apps',
    date: '2024',
    desc: "For a university project, I built an ESP32-based device with a custom PCB and multi-sensor input (humidity, light, air quality) synced to Firebase, paired with a self-built Flutter app for real-time remote environmental monitoring.",
    isLocked: false,
    link: '#'
  },
  {
    src: '/mechanical-trigger.webp',
    title: 'Mechanical Triggers',
    date: '2024',
    desc: "A university project where I designed and assembled a microcontroller-free PCB to automate curtain movement using light sensors, a servo motor, and limit switches — closing at night, opening at dawn to save energy, inspired by daylight use in hospitals and glass buildings.",
    isLocked: false,
    link: '#'
  },
  {
    src: '/autocad.webp',
    title: '3D CAD Design',
    date: '2024',
    desc: "As part of a university project, I engineered a 3-tier stacked casing in AutoCAD for a smart air purifier, housing a custom PCB, centrifugal fan, and filter system — built for airflow efficiency, secure assembly, and easy maintenance.",
    isLocked: false,
    link: '#'
  },
  { 
    src: '/explore-chatwoot.svg', 
    title: 'Chatwoot', 
    date: 'June 2026',
    desc: "Self-hosting Chatwoot as an omnichannel inbox — merging Telegram, WhatsApp, Instagram, TikTok, Tokopedia, and Shopee into one dashboard — has been a great learning experience, with n8n as middleware translating each platform's API and syncing key conversations to Slack, all without relying on any SaaS subscription.", 
    isLocked: false, 
    link: '#' 
  },
  { 
    src: '/explore-nifi.svg', 
    title: 'Apache NiFi', 
    date: 'May 2026',
    desc: "Learning Apache NiFi to migrate tens of thousands of employee records from multiple source tables into Odoo has been a solid learning experience — its visual flow design, batch processing, and real-time provenance tracking made a complex, large-scale data migration far more manageable and transparent than writing manual ETL scripts.", 
    isLocked: false, 
    link: '#' 
  },
  { 
    src: '/split-bill.webp', 
    title: 'Split Bill AI', 
    date: 'May 2026',
    desc: "Built a split-bill web app using Gemini AI and Antigravity — snap a photo of the receipt, AI extracts the items, prices, and tax into text, then you assign names and items per person, and it automatically calculates who owes what, cross-checking the summed totals against the original bill to catch any errors.", 
    isLocked: false, 
    link: 'https://splitbill-rust.vercel.app/' 
  },
  { 
    src: '/explore-figma-weave.webp', 
    title: 'Figma Weave', 
    date: 'July 2026',
    desc: `Just starting to explore Figma Weave, recommended by my designer as a great entry point into AI-assisted design — since I come from a tech-heavy background, this feels like the right tool to finally get hands-on with design workflows instead of just admiring them from a distance.`, 
    isLocked: false, 
    link: '#' 
  },
  { 
    src: '/explore-font.webp', 
    title: 'Typography Basics', 
    date: 'June 2026',
    desc: `Also diving into font fundamentals as a beginner — beyond layout and color theory, I've realized typography is just as critical to good design, so I'm leveling up on things like font pairing, hierarchy, and readability to stop being "design-blind" outside of pure tech tools.`, 
    isLocked: false, 
    link: '#' 
  }
].reverse();
