import { generateSectionContent } from "@/ai/flows/generate-section-content";
import { ContentSection } from "@/components/content-section";
import ThreePlaceholder from "@/components/shared/three-placeholder";

export async function AboutSection() {
  const contentResponse = await generateSectionContent({
    sectionName: "About",
    topicDetails:
      "Explain what BRL Dynamics is, focusing on the regulated stablecoin BRLV, its collateralization with Brazilian government bonds, and its target audience (fintechs, enterprises, developers).",
  });

  return (
    <ContentSection
      id="about"
      title="About BRL Dynamics"
      description="Discover the foundation of Brazil's on-chain financial future."
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="prose prose-lg text-foreground/90 max-w-none text-left">
          <p>{contentResponse.content}</p>
        </div>
        <div className="rounded-lg overflow-hidden border shadow-lg aspect-square">
          <ThreePlaceholder />
        </div>
      </div>
    </ContentSection>
  );
}
