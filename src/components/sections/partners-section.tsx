import { ContentSection } from "@/components/content-section";

const partners = [
  { name: "Global Payment Gateways" },
  { name: "Venture Capital Firms" },
  { name: "Major Financial Institutions" },
  { name: "Leading DeFi Protocols" },
];

export function PartnersSection() {
  const content = "We are proud to collaborate with a diverse and growing ecosystem of forward-thinking partners. By integrating our secure and regulated stablecoin infrastructure, our partners can unlock new revenue streams, enhance their product offerings, and deliver superior financial services to their customers. Our collaborative approach ensures mutual growth and innovation.";

  return (
    <ContentSection
      id="partners"
      title="Our Strategic Partners & Collaborators"
      description={content}
      className="bg-secondary/30"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {partners.map((partner, index) => (
          <div key={index} className="flex flex-col items-center justify-center p-6 bg-background rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="h-12 w-12 mb-4 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xl">
              {index + 1}
            </div>
            <h3 className="text-lg font-semibold text-foreground">{partner.name}</h3>
          </div>
        ))}
      </div>
    </ContentSection>
  );
}
