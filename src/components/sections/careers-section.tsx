import { ContentSection } from "@/components/content-section";
import { Button } from "@/components/ui/button";

export function CareersSection() {
  const content = "Join a team of passionate innovators and visionary thinkers dedicated to building the foundational infrastructure for the future of finance. At BRL Dynamics, you'll have the unique opportunity to work on cutting-edge technology that has a tangible, real-world impact on Brazil's economic landscape. We foster a deeply collaborative, remote-first, and dynamic culture where your ideas can thrive and your contributions are valued and rewarded. If you are driven to solve complex challenges, push the boundaries of what's possible, and redefine the financial industry, we want to hear from you. Explore our open roles and find your place with us.";

  return (
    <ContentSection
      id="careers"
      title="Build Your Career With Us"
      description="Shape the future of digital finance in Brazil and beyond by joining our forward-thinking, globally-distributed team."
    >
      <div className="grid lg:grid-cols-5 gap-12 items-center">
        <div className="lg:col-span-3 prose prose-lg text-foreground/90 max-w-none text-left">
          <p>{content}</p>
          <Button size="lg" className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
            View Open Positions
          </Button>
        </div>
        <div className="lg:col-span-2 rounded-lg overflow-hidden border shadow-lg aspect-square bg-secondary/30 flex items-center justify-center">
          <span className="text-muted-foreground">Join Our Team</span>
        </div>
      </div>
    </ContentSection>
  );
}
