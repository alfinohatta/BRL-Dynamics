import { generateSectionContent } from "@/ai/flows/generate-section-content";
import { ContentSection } from "@/components/content-section";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export async function CareersSection() {
  const contentResponse = await generateSectionContent({
    sectionName: "Careers",
    topicDetails:
      "Write an inspiring text about joining the BRL Dynamics team. Emphasize innovation, impact on the future of finance, and a collaborative work culture.",
  });

  const placeholderImage = PlaceHolderImages.find(p => p.id === "careers-team");


  return (
    <ContentSection
      id="careers"
      title="Join Our Team"
      description="Shape the future of digital finance in Brazil and beyond."
    >
      <div className="grid lg:grid-cols-5 gap-12 items-center">
        <div className="lg:col-span-3 prose prose-lg text-foreground/90 max-w-none text-left">
          <p>{contentResponse.content}</p>
          <Button size="lg" className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
            View Open Positions
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
        <div className="lg:col-span-2 rounded-lg overflow-hidden border shadow-lg">
          {placeholderImage && (
            <Image
              src={placeholderImage.imageUrl}
              alt={placeholderImage.description}
              width={600}
              height={600}
              className="object-cover w-full h-full aspect-square"
              data-ai-hint={placeholderImage.imageHint}
            />
          )}
        </div>
      </div>
    </ContentSection>
  );
}
