import { ContentSection } from "@/components/content-section";

const partners = [
  { name: "AlphaPay Gateway", description: "Pioneering frictionless cross-border remittances." },
  { name: "Ventura Capital", description: "Venturing into deep-tech financial instrument tokenization." },
  { name: "Banco Digital Nexus", description: "Integrating stablecoin liquidity for enhanced treasury operations." },
  { name: "Synthetix Finance", description: "Building next-generation decentralized derivative products." },
];

export function PartnersSection() {
  const content = "We forge strategic alliances with a dynamic and expanding network of pioneers, from tier-one financial institutions to agile DeFi protocols. By integrating our secure and regulated stablecoin infrastructure, our partners unlock new dimensions of value, enhance their product ecosystems, and deliver hyper-efficient financial services. Our synergistic approach ensures mutual amplification and accelerated innovation across the entire digital asset landscape.";

  return (
    <ContentSection
      id="partners"
      title="Our Strategic Alliance Matrix"
      description={content}
      className="bg-secondary/50"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {partners.map((partner) => (
          <div key={partner.name} className="flex flex-col items-center justify-center p-6 bg-background/80 backdrop-blur-sm rounded-lg shadow-xl hover:shadow-primary/20 border border-primary/10 transition-all duration-300 transform hover:-translate-y-2 hover:scale-105">
            <div className="h-16 w-16 mb-4 bg-gradient-to-br from-primary/80 to-accent/80 rounded-full flex items-center justify-center text-primary-foreground font-bold text-3xl shadow-inner">
              {partner.name.charAt(0)}
            </div>
            <h3 className="text-xl font-semibold text-glow">{partner.name}</h3>
            <p className="text-sm text-muted-foreground mt-2">{partner.description}</p>
          </div>
        ))}
      </div>
    </ContentSection>
  );
}
