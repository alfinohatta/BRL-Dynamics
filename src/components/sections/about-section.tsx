import { ContentSection } from "@/components/content-section";

export function AboutSection() {
  const content = "BRL Dynamics is not merely a platform; it is an entire financial dimension, built upon the immutable bedrock of the BRLV stablecoin. Each BRLV token is a digital twin of the Brazilian Real, fully collateralized by a meticulously curated and audited portfolio of Brazilian government bonds. This structure provides an unparalleled level of institutional-grade trust and deep-seated compliance, forming a frictionless bridge between the rigidity of traditional finance and the fluid potential of a decentralized world. Our core mandate is to catalyze economic expansion, amplify financial inclusion, and introduce a new paradigm of transactional velocity and transparency for Brazil and its global partners.";

  return (
    <ContentSection
      id="about"
      title="The New Dimension of Brazilian Finance"
      description="Enter a hyper-realistic financial ecosystem where transparency is absolute, security is paramount, and innovation is the only constant."
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="prose prose-xl text-foreground/90 max-w-none text-left leading-relaxed">
          <p>{content}</p>
        </div>
        <div className="relative rounded-lg aspect-square bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 p-8 shadow-2xl transition-all duration-300 hover:shadow-primary/40 hover:scale-105">
           <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
           <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
              <h3 className="text-2xl font-bold text-glow">Our Visionary Core</h3>
              <p className="mt-4 text-muted-foreground">Architecting a financial reality built on principles of digital integrity and economic empowerment.</p>
           </div>
        </div>
      </div>
    </ContentSection>
  );
}
