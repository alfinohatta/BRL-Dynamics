import { ContentSection } from "@/components/content-section";
import { Button } from "@/components/ui/button";

export function CareersSection() {
  const content = "Become a principal architect of tomorrow's financial reality. At BRL Dynamics, we are assembling a team of pioneers—visionaries and builders who thrive on solving multi-dimensional challenges. You will operate at the intersection of high finance and deep technology, crafting the very infrastructure that will define Brazil's economic future. We champion a culture of profound collaboration within a remote-first, globally-distributed ecosystem. Your intellect will be challenged, your contributions will have material impact, and your potential will be unlocked. If you possess the drive to deconstruct and rebuild financial paradigms, we invite you to claim your role in this revolution.";

  return (
    <ContentSection
      id="careers"
      title="Architect the Future of Finance"
      description="Join a convergence of brilliant minds dedicated to engineering the next epoch of digital economic infrastructure."
    >
      <div className="grid lg:grid-cols-5 gap-12 items-center">
        <div className="lg:col-span-3 prose prose-xl text-foreground/90 max-w-none text-left leading-relaxed">
          <p>{content}</p>
          <Button size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg hover:shadow-accent/40 transition-all duration-300 transform hover:scale-105">
            Explore Open Realities
          </Button>
        </div>
        <div className="lg:col-span-2 relative rounded-lg aspect-square bg-gradient-to-tr from-accent/20 to-primary/20 p-8 shadow-2xl transition-all duration-300 hover:shadow-accent/40 hover:scale-105">
           <div className="absolute inset-0 bg-dot-pattern opacity-10"></div>
           <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
              <h3 className="text-2xl font-bold text-glow">Your Legacy Starts Here</h3>
              <p className="mt-4 text-muted-foreground">Contribute to a project of historical significance and lasting impact.</p>
           </div>
        </div>
      </div>
    </ContentSection>
  );
}
