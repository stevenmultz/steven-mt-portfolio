import GlobalScrollManager from '@/components/effects/GlobalScrollManager';

import SimpleHeroSection from '@/components/sections/SimpleHeroSection';
import ClientsSection from '@/components/sections/ClientsSection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import WorksSection from '@/components/sections/WorksSection';
import FaqSection from '@/components/sections/FaqSection';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';

export default function Home() {
  return (
    <div style={{ position: 'relative', isolation: 'isolate' }}>
      <GlobalScrollManager />
      <SimpleHeroSection />
      <ClientsSection />
      <AboutSection />
      <ServicesSection />
      <WorksSection />
      <FaqSection />
      <WhatsAppFloat />
    </div>
  );
}
