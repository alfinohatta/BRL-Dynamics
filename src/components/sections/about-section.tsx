import { ContentSection } from "@/components/content-section";

export function AboutSection() {
  const content = "BRL Dynamics is at the forefront of financial innovation in Brazil, powered by the BRLV, a regulated stablecoin pegged 1:1 to the Brazilian Real. Our platform is meticulously engineered for fintechs, enterprises, and developers, providing a secure, transparent, and highly efficient on-chain ecosystem. BRLV is fully collateralized by a diversified portfolio of Brazilian government bonds, offering institutional-grade trust and unwavering compliance for the next generation of digital finance. We are committed to bridging the gap between traditional finance and the decentralized future, fostering economic growth and accessibility across Brazil.";

  return (
    <ContentSection
      id="about"
      title="Pioneering Brazil's Digital Financial Future"
      description="Discover the bedrock of Brazil's on-chain economy, built on transparency, security, and innovation."
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="prose prose-lg text-foreground/90 max-w-none text-left">
          <p>{content}</p>
        </div>
        <div className="rounded-lg overflow-hidden border shadow-lg aspect-square bg-secondary/30 flex items-center justify-center">
            <span className="text-muted-foreground">About Us Visual</span>
        </div>
      </div>
    </ContentSection>
  );
}
