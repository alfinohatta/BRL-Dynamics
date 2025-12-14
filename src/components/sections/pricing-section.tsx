import { ContentSection } from "@/components/content-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Developer",
    price: "Free",
    description: "For individuals and startups prototyping the financial applications of tomorrow.",
    features: ["Full API & SDK Access", "Complete Sandbox Environment", "Community & Discord Support", "Up to 1M BRLV in monthly transaction volume", "Basic Analytics & Reporting"],
    cta: "Start Building for Free",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For established institutions with high-volume, mission-critical operational needs.",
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
  const content = "Our pricing model is a transparent framework engineered for scalability and value. Whether you are a solo developer experimenting with a novel concept or a large enterprise processing immense transactional volumes, we provide a plan that resonates with your strategic imperatives. We are committed to a cost-effective trajectory, allowing you to grow seamlessly within our ecosystem as your ambitions expand.";
  
  return (
    <ContentSection
      id="pricing"
      title="Flexible and Transparent Pricing"
      description={content}
    >
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {tiers.map((tier) => (
          <Card key={tier.name} className={`relative flex flex-col h-full shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 bg-card/60 overflow-hidden ${tier.featured ? 'border-primary ring-4 ring-primary/20' : 'border-primary/20'}`}>
            {tier.featured && (
                <div className="absolute top-0 right-0 py-1.5 px-4 bg-primary text-primary-foreground text-sm font-semibold rounded-bl-lg">Most Popular</div>
            )}
            <CardHeader className="p-8">
              <CardTitle className="text-3xl font-bold text-glow">{tier.name}</CardTitle>
              <CardDescription className="text-base pt-2 h-16">{tier.description}</CardDescription>
              <div className="pt-6">
                <span className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">{tier.price}</span>
                {tier.name === 'Fintech Scale-Up' && <span className="text-muted-foreground"> /transaction</span>}
              </div>
            </CardHeader>
            <CardContent className="flex-grow p-8">
              <ul className="space-y-4">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="text-accent w-5 h-5 mr-3 mt-1" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="p-8 mt-auto">
              <Button size="lg" className={`w-full ${tier.featured ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-primary/40' : 'bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg hover:shadow-accent/40'} transition-all duration-300 transform hover:scale-105`}>
                {tier.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </ContentSection>
  );
}
