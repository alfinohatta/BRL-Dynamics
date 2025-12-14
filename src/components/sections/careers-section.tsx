import { ContentSection } from "@/components/content-section";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CareersSection() {
  const content = "Join a team of passionate innovators dedicated to building the future of finance. At BRL Dynamics, you'll have the opportunity to work on cutting-edge technology that has a real-world impact. We foster a collaborative and dynamic culture where your ideas can thrive. If you're driven to solve complex challenges and redefine the financial landscape, we want to hear from you.";

  return (
    <ContentSection
      id="careers"
      title="Join Our Team"
      description="Shape the future of digital finance in Brazil and beyond."
    >
      <div className="grid lg:grid-cols-5 gap-12 items-center">
        <div className="lg:col-span-3 prose prose-lg text-foreground/90 max-w-none text-left">
          <p>{content}</p>
          <Button size="lg" className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
            View Open Positions
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
        <div className="lg:col-span-2 rounded-lg overflow-hidden border shadow-lg aspect-square bg-secondary/30 flex items-center justify-center">
          <span className="text-muted-foreground">Image Placeholder</span>
        </div>
      </div>
    </ContentSection>
  );
}
