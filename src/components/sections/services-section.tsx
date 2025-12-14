import { generateSectionContent } from "@/ai/flows/generate-section-content";
import { ContentSection } from "@/components/content-section";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, ArrowRightLeft, Code, Landmark } from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "Regulated & Secure",
    topic: "Detail the institutional-grade transparency, compliance, and full backing by Brazilian government bonds, ensuring trust and security.",
  },
  {
    icon: ArrowRightLeft,
    title: "Programmable Payments",
    topic: "Explain how developers can build solutions with programmable payments and settlements, enabling automation and new business models.",
  },
  {
    icon: Code,
    title: "Developer-Friendly API",
    topic: "Describe the secure infrastructure and robust APIs designed for fintechs, enterprises, and developers to easily integrate BRLV.",
  },
  {
    icon: Landmark,
    title: "Tokenized Assets",
    topic: "Introduce the capability for tokenized asset operations, allowing for the creation and management of digital assets on-chain.",
  },
];

export async function ServicesSection() {
  const serviceContents = await Promise.all(
    services.map((service) =>
      generateSectionContent({
        sectionName: "Services",
        topicDetails: service.topic,
      })
    )
  );

  return (
    <ContentSection
      id="services"
      title="Our Core Services"
      description="Powering the next generation of finance with a robust and compliant infrastructure."
      className="bg-secondary/30"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <Card key={service.title} className="text-center shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
              </div>
              <CardTitle>{service.title}</CardTitle>
              <CardDescription className="pt-2 text-foreground/80">
                {serviceContents[index].content}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </ContentSection>
  );
}
