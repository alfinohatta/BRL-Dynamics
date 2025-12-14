import { ContentSection } from "@/components/content-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const tiers = [
  {
    name: "Developer",
    price: "Free",
    description: "For individuals and startups building and testing new financial applications.",
    features: ["Full API & SDK Access", "Complete Sandbox Environment", "Community & Discord Support", "Up to 1M BRLV in monthly transaction volume", "Basic Analytics & Reporting"],
    cta: "Start Building for Free",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For established businesses and financial institutions with high-volume, mission-critical needs.",
    features: ["Custom Volume-Based Discounts", "Dedicated Technical Account Manager", "Enterprise-grade, 99.99% Uptime SLA", "Advanced On-chain Compliance & AML Tools", "Bespoke Engineering & Integration Services"],
    cta: "Contact Enterprise Sales",
    featured: true,
  },
  {
    name: "Fintech Scale-Up",
    price: "Usage-Based",
    description: "For growing fintechs scaling their products and user base in the market.",
    features: ["Competitive, Transparent Pay-as-you-go Rates", "Dedicated Integration & Onboarding Support", "Advanced API Analytics & Performance Metrics", "Joint Go-to-Market & Co-marketing Opportunities", "Early Access to New Features & Beta Programs"],
    cta: "Get Started Now",
  },
];

export function PricingSection() {
  const content = "Our pricing is architected for transparency and scalability, providing exceptional value for every type of user on our platform. Whether you are a solo developer experimenting with a groundbreaking idea or a large enterprise managing high-volume transactions, we have a plan that aligns with your strategic goals. We focus on providing a clear and cost-effective path to grow with us as your needs evolve.";
  
  return (
    <ContentSection
      id="pricing"
      title="Flexible and Transparent Pricing"
      description={content}
    >
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {tiers.map((tier) => (
          <Card key={tier.name} className={`flex flex-col h-full shadow-lg ${tier.featured ? 'border-primary ring-2 ring-primary' : ''}`}>
            <CardHeader>
              <CardTitle>{tier.name}</CardTitle>
              <CardDescription>{tier.description}</CardDescription>
              <div className="pt-4">
                <span className="text-4xl font-bold">{tier.price}</span>
                {tier.name === 'Fintech Scale-Up' && <span className="text-muted-foreground"> /transaction</span>}
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <span className="text-accent mr-2 flex-shrink-0">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className={`w-full ${tier.featured ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-accent text-accent-foreground hover:bg-accent/90'}`}>
                {tier.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </ContentSection>
  );
}
