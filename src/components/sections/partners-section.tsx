import { generateSectionContent } from "@/ai/flows/generate-section-content";
import { ContentSection } from "@/components/content-section";
import { BarChart, Bot, Building, Globe } from "lucide-react";

const partners = [
  { name: "Fintech Innovators", icon: BarChart },
  { name: "Enterprise Solutions", icon: Building },
  { name: "Global Exchanges", icon: Globe },
  { name: "DeFi Protocols", icon: Bot },
];

export async function PartnersSection() {
  const contentResponse = await generateSectionContent({
    sectionName: "Partners",
    topicDetails:
      "Generate a short text encouraging potential partners to collaborate with BRL Dynamics, highlighting the benefits of integrating our secure and regulated stablecoin infrastructure.",
  });

  return (
    <ContentSection
      id="partners"
      title="Our Partners & Collaborators"
      description={contentResponse.content}
      className="bg-secondary/30"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {partners.map((partner, index) => (
          <div key={index} className="flex flex-col items-center justify-center p-6 bg-background rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <partner.icon className="h-12 w-12 mb-4 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">{partner.name}</h3>
          </div>
        ))}
      </div>
    </ContentSection>
  );
}
