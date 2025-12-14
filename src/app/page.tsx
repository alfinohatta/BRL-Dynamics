import { Suspense } from 'react';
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
import { Skeleton } from '@/components/ui/skeleton';

const SectionSkeleton = () => (
  <section className="container mx-auto px-4 py-16 lg:py-24">
    <Skeleton className="h-10 w-1/3 mb-8" />
    <div className="space-y-4">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-[80%]" />
    </div>
  </section>
);

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<SectionSkeleton />}>
          <HomeSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <AboutSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <ServicesSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <CollectionsSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <PricingSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <TestimonialsSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <PartnersSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <EventsSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <FaqSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <CareersSection />
        </Suspense>
        <Suspense fallback={<SectionSkeleton />}>
          <ContactSection />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
