import { generateSectionContent } from "@/ai/flows/generate-section-content";
import { ContentSection } from "@/components/content-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Developer",
    price: "Free",
    description: "For individuals and startups exploring the platform.",
    features: ["API Access", "Sandbox Environment", "Community Support", "Up to 1M BRLV transactions/mo"],
    cta: "Start Building",
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For established businesses and financial institutions.",
    features: ["Volume Discounts", "Dedicated Support", "SLA Guarantees", "On-chain Compliance Tools"],
    cta: "Contact Sales",
    featured: true,
  },
  {
    name: "Fintech",
    price: "Usage-Based",
    description: "For fintechs scaling their operations.",
    features: ["Pay-as-you-go", "Integration Support", "Advanced Analytics", "Co-marketing Opportunities"],
    cta: "Get Started",
  },
];

export async function PricingSection() {
  const contentResponse = await generateSectionContent({
    sectionName: "Pricing",
    topicDetails:
      "Generate a brief introductory text for the pricing section. Emphasize transparency, scalability, and providing value for different types of users, from developers to large enterprises.",
  });

  return (
    <ContentSection
      id="pricing"
      title="Transparent Pricing"
      description={contentResponse.content}
    >
      <div className="grid lg:grid-cols-3 gap-8 items-start">
        {tiers.map((tier) => (
          <Card key={tier.name} className={`flex flex-col h-full shadow-lg ${tier.featured ? 'border-primary ring-2 ring-primary' : ''}`}>
            <CardHeader>
              <CardTitle>{tier.name}</CardTitle>
              <CardDescription>{tier.description}</CardDescription>
              <div className="pt-4">
                <span className="text-4xl font-bold">{tier.price}</span>
                {tier.name !== 'Enterprise' && <span className="text-muted-foreground">/mo</span>}
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <Check className="h-5 w-5 text-accent mr-2 flex-shrink-0" />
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
