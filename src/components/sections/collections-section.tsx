import { generateSectionContent } from "@/ai/flows/generate-section-content";
import { ContentSection } from "@/components/content-section";
import ThreePlaceholder from "@/components/shared/three-placeholder";

export async function CollectionsSection() {
  const contentResponse = await generateSectionContent({
    sectionName: "Collections",
    topicDetails:
      "Describe the concept of tokenized asset operations enabled by BRL. Mention examples of what can be tokenized and the benefits, like liquidity and accessibility.",
  });

  return (
    <ContentSection
      id="collections"
      title="Tokenized Asset Collections"
      description="Explore the new frontier of digital ownership on-chain."
      className="bg-secondary/30"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="rounded-lg overflow-hidden border shadow-lg aspect-square">
          <ThreePlaceholder />
        </div>
        <div className="prose prose-lg text-foreground/90 max-w-none text-left">
          <p>{contentResponse.content}</p>
        </div>
      </div>
    </ContentSection>
  );
}
