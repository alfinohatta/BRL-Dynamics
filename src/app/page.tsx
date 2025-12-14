import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { HomeSection } from '@/components/sections/home-section';
import { AboutSection } from '@/components/sections/about-section';
import { ServicesSection } from '@/components/sections/services-section';
import { CollectionsSection } from '@/components/sections/collections-section';
import { PricingSection } from '@/components/sections/pricing-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { PartnersSection } from '@/components/sections/partners-section';
import { EventsSection } from '@/components/sections/events-section';
import { FaqSection } from '@/components/sections/faq-section';
import { CareersSection } from '@/components/sections/careers-section';
import { ContactSection } from '@/components/sections/contact-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-1">
          <HomeSection />
          <AboutSection />
          <ServicesSection />
          <CollectionsSection />
          <PricingSection />
          <TestimonialsSection />
          <PartnersSection />
          <EventsSection />
          <FaqSection />
          <CareersSection />
          <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
