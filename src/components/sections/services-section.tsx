import { ContentSection } from "@/components/content-section";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, ArrowRightLeft, Code, Landmark } from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "Regulated & Secure",
    description: "Experience institutional-grade transparency and compliance. Our platform is fully backed by Brazilian government bonds, ensuring utmost trust and security for all your transactions.",
  },
  {
    icon: ArrowRightLeft,
    title: "Programmable Payments",
    description: "Leverage our APIs to build innovative solutions with programmable payments and settlements, unlocking new automated business models and enhancing efficiency.",
  },
  {
    icon: Code,
    title: "Developer-Friendly API",
    description: "Integrate BRLV effortlessly with our secure infrastructure and robust APIs, specifically designed for fintechs, enterprises, and developers to build on.",
  },
  {
    icon: Landmark,
    title: "Tokenized Assets",
    description: "Step into the future of digital ownership. Our platform enables seamless tokenized asset operations, allowing you to create and manage digital assets on-chain with ease.",
  },
];

export function ServicesSection() {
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
                {service.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </ContentSection>
  );
}
