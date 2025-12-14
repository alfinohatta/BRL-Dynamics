import { ContentSection } from "@/components/content-section";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: "[Icon: Shield]",
    title: "Regulated & Fully-Backed",
    description: "Experience institutional-grade transparency and compliance. Our platform is fully collateralized by a segregated portfolio of Brazilian government bonds, ensuring unparalleled trust and security for all your digital asset transactions.",
  },
  {
    icon: "[Icon: Code]",
    title: "Programmable Transactions",
    description: "Leverage our powerful APIs to build innovative financial solutions with programmable payments, complex conditional transfers, and automated multi-party settlements, unlocking new business models and enhancing operational efficiency.",
  },
  {
    icon: "[Icon: Terminal]",
    title: "Developer-Centric API",
    description: "Integrate BRLV effortlessly with our secure and well-documented infrastructure. Our robust APIs and SDKs are specifically designed for fintechs, enterprises, and developers to innovate and build with confidence and speed.",
  },
  {
    icon: "[Icon: Building]",
    title: "Asset Tokenization",
    description: "Step into the future of digital ownership. Our platform enables the seamless tokenization of real-world assets like real estate or private debt, allowing you to create, manage, and trade digital securities on-chain with full compliance.",
  },
];

export function ServicesSection() {
  return (
    <ContentSection
      id="services"
      title="Our Core Financial Services"
      description="Powering the next generation of finance with a robust, compliant, and developer-friendly infrastructure."
      className="bg-secondary/30"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <Card key={service.title} className="text-center shadow-md hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-primary/10 rounded-full text-xl font-mono">
                  {service.icon}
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
