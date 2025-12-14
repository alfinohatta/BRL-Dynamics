import { generateSectionContent } from "@/ai/flows/generate-section-content";
import { ContentSection } from "@/components/content-section";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonialsData = [
  {
    name: "Julia Santos",
    title: "CEO, Fintech PagVeloz",
    avatarId: "avatar-julia"
  },
  {
    name: "Marcos Lima",
    title: "Lead Developer, InovaCode",
    avatarId: "avatar-marcos"
  },
  {
    name: "Carla Rossi",
    title: "CFO, Mercado Digital",
    avatarId: "avatar-carla"
  },
];

export async function TestimonialsSection() {
    const testimonialsContent = await Promise.all(
        testimonialsData.map(() => 
            generateSectionContent({
                sectionName: "Testimonials",
                topicDetails: "Generate a brief, positive testimonial about using BRLV for its stability, compliance, and ease of integration for cross-border payments or DeFi applications."
            })
        )
    );

  return (
    <ContentSection
      id="testimonials"
      title="What Our Users Say"
      description="Hear from the innovators building on BRL Dynamics."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonialsData.map((testimonial, index) => {
          const avatarImage = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
          return (
            <Card key={testimonial.name} className="shadow-lg">
              <CardContent className="pt-6">
                <blockquote className="border-l-4 border-primary pl-4 italic text-foreground/80">
                  {testimonialsContent[index].content}
                </blockquote>
                <div className="mt-4 flex items-center">
                  <Avatar>
                    {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={testimonial.name} data-ai-hint={avatarImage.imageHint} />}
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
