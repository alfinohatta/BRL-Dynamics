import { ContentSection } from "@/components/content-section";

export function CollectionsSection() {
  const content = "Witness the transfiguration of tangible value into fluid, digital form. The BRL Dynamics platform provides the alchemical engine to tokenize real-world assets, converting static, illiquid holdings into globally accessible, fractionalized investment vehicles. Imagine skyscrapers, infrastructure networks, corporate debt, and agricultural yields—all represented as programmable, on-chain digital assets. This metamorphosis shatters traditional barriers, democratizing access to elite investment classes and injecting unprecedented liquidity into the market. Our infrastructure ensures every tokenized asset adheres to automated compliance protocols, facilitating instantaneous settlement and creating a more transparent, efficient, and inclusive investment dimension.";

  return (
    <ContentSection
      id="collections"
      title="The Alchemy of Asset Tokenization"
      description="Transmute illiquid, real-world assets into hyper-liquid digital instruments, unlocking a new universe of investment possibilities."
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative rounded-lg aspect-square bg-gradient-to-bl from-primary/20 via-secondary/20 to-accent/20 p-8 shadow-2xl transition-all duration-300 hover:shadow-primary/40 hover:scale-105">
           <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
           <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
              <h3 className="text-2xl font-bold text-glow">Digital Asset Universe</h3>
              <p className="mt-4 text-muted-foreground">A marketplace of tokenized assets, from real estate to complex derivatives, at your fingertips.</p>
           </div>
        </div>
        <div className="prose prose-xl text-foreground/90 max-w-none text-left leading-relaxed">
          <p>{content}</p>
        </div>
      </div>
    </ContentSection>
  );
}
