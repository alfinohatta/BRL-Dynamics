import { Button } from "@/components/ui/button";

export function HomeSection() {
  const headline = "The On-Chain Financial Reality for Brazil";
  const subHeadline = "BRL Dynamics presents a secure, regulated, and infinitely programmable reality for the digital economy, anchored by the BRLV stablecoin. Our institutional-grade infrastructure empowers developers and enterprises to construct the future of finance with absolute confidence, deep regulatory compliance, and unparalleled efficiency.";

  return (
    <section id="home" className="relative w-full h-dvh overflow-hidden flex items-center justify-center">
      {/* Background visual effects for 3D feel */}
      <div className="absolute inset-0 bg-background -z-20" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-40 -z-10" />
      <div 
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 30%, hsl(var(--primary) / 0.15), transparent 30%),
            radial-gradient(circle at 75% 70%, hsl(var(--accent) / 0.15), transparent 30%)
          `,
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] opacity-30"></div>


      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4 bg-background/50 backdrop-blur-sm rounded-3xl w-full max-w-7xl mx-auto">
        <div className="max-w-5xl">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl font-headline text-glow animate-in fade-in slide-in-from-bottom-8 duration-1000">
            {headline}
          </h1>
          <p className="mt-8 text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-200">
            {subHeadline}
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
            <Button size="lg" asChild className="bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all duration-300 transform hover:scale-105">
              <a href="#services">Explore Our Services</a>
            </Button>
            <Button size="lg" variant="outline" asChild className="bg-background/50 border-accent text-accent backdrop-blur-sm hover:bg-accent/10 transition-all duration-300 transform hover:scale-105">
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
