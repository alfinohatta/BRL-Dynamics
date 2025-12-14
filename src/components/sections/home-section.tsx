import { generateSectionContent } from "@/ai/flows/generate-section-content";
import { Button } from "@/components/ui/button";
import ThreePlaceholder from "@/components/shared/three-placeholder";
import { ArrowRight } from "lucide-react";

export async function HomeSection() {
  const contentResponse = await generateSectionContent({
    sectionName: "Home",
    topicDetails:
      "Create a powerful, concise headline and a sub-headline for the hero section. The message should convey innovation, security, and the bridge between traditional finance and blockchain for the Brazilian Real.",
  });

  const [headline, ...subHeadlineParts] = contentResponse.content.split('. ');
  const subHeadline = subHeadlineParts.join('. ');


  return (
    <section id="home" className="relative w-full h-[calc(100dvh-4rem)] overflow-hidden">
        <div className="absolute inset-0">
            <ThreePlaceholder />
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4 bg-background/50 backdrop-blur-sm">
            <div className="max-w-4xl">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline text-foreground shadow-black/50 text-shadow">
                {headline}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-foreground/80">
                {subHeadline}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <a href="#services">Explore Services</a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <a href="#contact">
                        Contact Sales <ArrowRight className="ml-2 h-5 w-5" />
                    </a>
                </Button>
            </div>
            </div>
        </div>
    </section>
  );
}
