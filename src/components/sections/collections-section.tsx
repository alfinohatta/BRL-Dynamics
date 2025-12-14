import { ContentSection } from "@/components/content-section";

export function CollectionsSection() {
  const content = "Unlock unprecedented levels of liquidity and global accessibility by tokenizing real-world assets on the BRL Dynamics platform. From prime commercial real estate and large-scale infrastructure projects to corporate debt instruments and agricultural commodities, our state-of-the-art infrastructure enables the seamless creation of digital tokens that represent tangible value. This process democratizes investment opportunities through fractional ownership, broadens market access for once-illiquid assets, and dramatically streamlines transaction processes with automated compliance and settlement for a diverse and expanding range of asset classes. Join us in building a more fluid and inclusive investment landscape.";

  return (
    <ContentSection
      id="collections"
      title="Digitized Real-World Assets"
      description="Explore the new frontier of digital ownership and investment, powered by our secure, compliant on-chain solutions."
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="rounded-lg overflow-hidden border shadow-lg aspect-square bg-secondary/30 flex items-center justify-center">
            <span className="text-muted-foreground">Tokenized Asset Marketplace</span>
        </div>
        <div className="prose prose-lg text-foreground/90 max-w-none text-left">
          <p>{content}</p>
        </div>
      </div>
    </ContentSection>
  );
}
