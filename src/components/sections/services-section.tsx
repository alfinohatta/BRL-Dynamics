import { ContentSection } from "@/components/content-section";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Code, Terminal, Building2 } from 'lucide-react';

const services = [
  {
    icon: ShieldCheck,
    title: "Regulated & Fully-Backed",
    description: "Experience institutional-grade transparency and compliance. Our platform is fully collateralized by a segregated portfolio of Brazilian government bonds, ensuring unparalleled trust and security for all your digital asset transactions.",
  },
  {
    icon: Code,
    title: "Programmable Transactions",
    description: "Leverage our powerful APIs to build innovative financial solutions with programmable payments, complex conditional transfers, and automated multi-party settlements, unlocking new business models and enhancing operational efficiency.",
  },
  {
    icon: Terminal,
    title: "Developer-Centric API",
    description: "Integrate BRLV effortlessly with our secure and well-documented infrastructure. Our robust APIs and SDKs are specifically designed for fintechs, enterprises, and developers to innovate and build with confidence and speed.",
  },
  {
    icon: Building2,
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
      className="bg-secondary/50"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <Card key={service.title} className="text-center shadow-xl hover:shadow-primary/20 border-transparent hover:border-primary/30 border transition-all duration-300 transform hover:-translate-y-2 bg-background/80 backdrop-blur-sm">
            <CardHeader className="p-8">
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-gradient-to-br from-primary/80 to-accent/80 rounded-xl text-primary-foreground shadow-lg">
                  <service.icon className="w-8 h-8" />
                </div>
              </div>
              <CardTitle className="text-glow">{service.title}</CardTitle>
              <CardDescription className="pt-2 text-foreground/80 leading-relaxed">
                {service.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </ContentSection>
  );
}
