import { Button } from "@/components/ui/button";

export function HomeSection() {
  const headline = "The On-Chain Financial Infrastructure for Brazil";
  const subHeadline = "BRL Dynamics delivers a secure, regulated, and highly programmable platform for the digital economy, anchored by the BRLV stablecoin. Our institutional-grade infrastructure empowers developers and enterprises to build the future of finance with unwavering confidence, regulatory compliance, and unparalleled efficiency.";

  return (
    <section id="home" className="relative w-full h-[calc(100dvh-4rem)] overflow-hidden">
        <div className="absolute inset-0 bg-secondary/20">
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
                    <a href="#services">Explore Our Services</a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <a href="#contact">
                        Contact Enterprise Sales
                    </a>
                </Button>
            </div>
            </div>
        </div>
    </section>
  );
}
