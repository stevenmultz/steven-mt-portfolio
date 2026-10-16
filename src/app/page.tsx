import GlobalScrollManager from '@/components/effects/GlobalScrollManager';

import SimpleHeroSection from '@/components/sections/SimpleHeroSection';
import ClientsSection from '@/components/sections/ClientsSection';
import OverviewSection from '@/components/sections/OverviewSection';
// import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import WorksSection from '@/components/sections/WorksSection';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <div style={{ position: 'relative', isolation: 'isolate' }}>
      <GlobalScrollManager />
      <SimpleHeroSection />
      <ClientsSection />
      <OverviewSection />
      {/* <AboutSection /> — hidden as requested */}
      <ServicesSection />
      <WorksSection />
      <ContactSection />
    </div>
  );
}
