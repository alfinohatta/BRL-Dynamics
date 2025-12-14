import { ContentSection } from "@/components/content-section";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

const testimonialsData = [
  {
    name: "Julia Santos",
    title: "CEO, Fintech PagVeloz",
    testimonial: "The stability and compliance of BRLV have been game-changers for our cross-border payments. Integration was seamless, and the security is top-notch."
  },
  {
    name: "Marcos Lima",
    title: "Lead Developer, InovaCode",
    testimonial: "As a developer, the ease of integration and robust API documentation for BRLV made building our new DeFi application a breeze. Highly recommended for its reliability."
  },
  {
    name: "Carla Rossi",
    title: "CFO, Mercado Digital",
    testimonial: "Using BRLV has significantly improved our treasury management. Its 1:1 peg with the Real and full backing provides the financial stability we need in the digital asset space."
  },
];

export function TestimonialsSection() {
  return (
    <ContentSection
      id="testimonials"
      title="What Our Users Say"
      description="Hear from the innovators building on BRL Dynamics."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonialsData.map((testimonial) => {
          return (
            <Card key={testimonial.name} className="shadow-lg">
              <CardContent className="pt-6">
                <blockquote className="border-l-4 border-primary pl-4 italic text-foreground/80">
                  {testimonial.testimonial}
                </blockquote>
                <div className="mt-4 flex items-center">
                  <Avatar>
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <p className="font-semibold">{testimonial.name}</p>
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
