import { ContentSection } from "@/components/content-section";

const partners = [
  { name: "Fintech Innovators" },
  { name: "Enterprise Solutions" },
  { name: "Global Exchanges" },
  { name: "DeFi Protocols" },
];

export function PartnersSection() {
  const content = "We are proud to collaborate with a diverse range of partners. By integrating our secure and regulated stablecoin infrastructure, our partners can unlock new opportunities and deliver enhanced financial services to their customers.";

  return (
    <ContentSection
      id="partners"
      title="Our Partners & Collaborators"
      description={content}
      className="bg-secondary/30"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {partners.map((partner, index) => (
          <div key={index} className="flex flex-col items-center justify-center p-6 bg-background rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="h-12 w-12 mb-4 bg-primary/10 rounded-full" />
            <h3 className="text-lg font-semibold text-foreground">{partner.name}</h3>
          </div>
        ))}
      </div>
    </ContentSection>
  );
}
