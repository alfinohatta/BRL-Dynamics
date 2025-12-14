import { ContentSection } from "@/components/content-section";

export function AboutSection() {
  const content = "BRL Dynamics is at the forefront of financial innovation in Brazil, powered by the BRLV, a regulated stablecoin pegged 1:1 to the Brazilian Real. Our platform is built for fintechs, enterprises, and developers, providing a secure and transparent on-chain ecosystem. BRLV is fully collateralized by Brazilian government bonds, offering institutional-grade trust and compliance for the next generation of digital finance.";

  return (
    <ContentSection
      id="about"
      title="About BRL Dynamics"
      description="Discover the foundation of Brazil's on-chain financial future."
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="prose prose-lg text-foreground/90 max-w-none text-left">
          <p>{content}</p>
        </div>
        <div className="rounded-lg overflow-hidden border shadow-lg aspect-square bg-secondary/30 flex items-center justify-center">
            <span className="text-muted-foreground">Image Placeholder</span>
        </div>
      </div>
    </ContentSection>
  );
}
