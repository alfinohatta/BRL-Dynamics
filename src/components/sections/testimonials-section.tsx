import { ContentSection } from "@/components/content-section";
import { Card, CardContent } from "@/components/ui/card";

const testimonialsData = [
  {
    name: "Julia Santos",
    title: "CEO, Fintech PagVeloz",
    testimonial: "The stability, low transaction costs, and deep compliance of BRLV have been absolute game-changers for our cross-border payment solutions. Integration was remarkably seamless, and the institutional-grade security is second to none, giving us and our clients total peace of mind."
  },
  {
    name: "Marcos Lima",
    title: "Lead Developer, InovaCode",
    testimonial: "As a developer, the clarity of the documentation and the robustness of the BRLV API and SDKs made building our new DeFi lending application a breeze. I highly recommend it for its unwavering reliability, superb developer experience, and responsive technical support."
  },
  {
    name: "Carla Rossi",
    title: "CFO, Mercado Digital Bank",
    testimonial: "Using BRLV for our daily treasury operations and settlements has significantly improved our capital efficiency and drastically reduced counterparty risk. Its 1:1 peg with the Real and its full backing provides the financial stability we absolutely require in the digital asset space."
  },
];

export function TestimonialsSection() {
  return (
    <ContentSection
      id="testimonials"
      title="Transmissions From Our Partners"
      description="Direct accounts from the innovators and leaders materializing the future on the BRL Dynamics platform."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonialsData.map((testimonial) => {
          return (
            <Card key={testimonial.name} className="shadow-xl bg-background/70 backdrop-blur-sm border-primary/10 transition-all duration-300 hover:shadow-primary/20 hover:scale-105">
              <CardContent className="pt-8">
                <blockquote className="border-l-4 border-accent pl-6 text-lg italic text-foreground/80">
                  "{testimonial.testimonial}"
                </blockquote>
                <div className="mt-6 flex items-center">
                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold text-xl shadow-md">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <p className="font-semibold text-lg">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </ContentSection>
  );
}
