import { ContentSection } from "@/components/content-section";
import { cn } from "@/lib/utils";

const partners_tier1 = [
  "AlphaPay Gateway",
  "Ventura Capital",
  "Banco Digital Nexus",
  "Synthetix Finance",
  "Quantum Ledger",
  "Stellar Bridge",
];

const partners_tier2 = [
    "Nova Assets",
    "Apex Digital",
    "Momentum FS",
    "InfraChain",
    "Horizon Exchange",
    "Equinox Labs"
];

const PartnerLogo = ({ name }: { name: string }) => (
  <div className="flex-shrink-0 w-[200px] h-24 mx-4 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm rounded-lg shadow-lg border border-primary/10 hover:border-primary/50 transition-all">
    <h3 className="text-center text-lg font-semibold text-glow">{name}</h3>
  </div>
);

const PartnerLane = ({
  partners,
  duration = "40s",
  reverse = false,
}: {
  partners: string[];
  duration?: string;
  reverse?: boolean;
}) => {
  const repeatedPartners = [...partners, ...partners];

  return (
    <div
      className={cn(
        "flex animate-scroll-x items-center",
        reverse && "animate-scroll-x-reverse"
      )}
      style={{ animationDuration: duration }}
    >
      {repeatedPartners.map((partner, index) => (
        <PartnerLogo key={`${partner}-${index}`} name={partner} />
      ))}
    </div>
  );
};

export function PartnersSection() {
  const content =
    "We forge strategic alliances with a dynamic and expanding network of pioneers, from tier-one financial institutions to agile DeFi protocols. By integrating our secure and regulated stablecoin infrastructure, our partners unlock new dimensions of value, enhance their product ecosystems, and deliver hyper-efficient financial services. Our synergistic approach ensures mutual amplification and accelerated innovation across the entire digital asset landscape.";

  return (
    <ContentSection
      id="partners"
      title="Our Strategic Alliance Matrix"
      description={content}
      className="bg-secondary/50"
    >
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
        <div className="flex flex-col gap-8 py-8">
          <PartnerLane partners={partners_tier1} duration="30s" />
          <PartnerLane partners={partners_tier2} duration="50s" reverse={true} />
          <PartnerLane partners={[...partners_tier1].reverse()} duration="35s" />
        </div>
      </div>
    </ContentSection>
  );
}
