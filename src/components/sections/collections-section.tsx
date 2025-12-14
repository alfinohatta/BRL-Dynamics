import { ContentSection } from "@/components/content-section";

export function CollectionsSection() {
  const content = "Unlock new levels of liquidity and accessibility by tokenizing assets on the BRL platform. From real estate to receivables, our infrastructure enables the creation of digital tokens representing real-world assets. This opens up fractional ownership, broader market access, and more efficient transaction processes for a diverse range of asset classes.";

  return (
    <ContentSection
      id="collections"
      title="Tokenized Asset Collections"
      description="Explore the new frontier of digital ownership on-chain."
      className="bg-secondary/30"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="rounded-lg overflow-hidden border shadow-lg aspect-square bg-secondary/30 flex items-center justify-center">
            <span className="text-muted-foreground">Image Placeholder</span>
        </div>
        <div className="prose prose-lg text-foreground/90 max-w-none text-left">
          <p>{content}</p>
        </div>
      </div>
    </ContentSection>
  );
}
