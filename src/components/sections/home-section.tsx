import { Button } from "@/components/ui/button";

export function HomeSection() {
  const headline = "The On-Chain Financial Reality for Brazil";
  const subHeadline = "BRL Dynamics presents a secure, regulated, and infinitely programmable reality for the digital economy, anchored by the BRLV stablecoin. Our institutional-grade infrastructure empowers developers and enterprises to construct the future of finance with absolute confidence, deep regulatory compliance, and unparalleled efficiency.";

  return (
    <section id="home" className="relative w-full h-dvh overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 -z-10" />
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20800%20800%22%3E%3Cg%20fill=%22none%22%20stroke=%22%23262626%22%20stroke-width=%221%22%3E%3Cpath%20d=%22M769%20229L1037%20260.9M927%20880L731%20737%20M72.5%205L140%200M-16.5%20322.5L264%20378M-244%20450L-16.5%20322.5%22/%3E%3Cpath%20d=%22M-416%20457.5L-244%20450M-197%20880L-16.5%20322.5M1016%20-250L927%20880%22/%3E%3Cpath%20d=%22M1069%20-28L927%20880M-71%20880L-16.5%20322.5M-205%20-140L-16.5%20322.5M-416%20457.5L264%20378M481%20-211L264%20378M927%20880L264%20378%22/%3E%3Cpath%20d=%22M-416%20457.5L-205%20-140M-416%20457.5L72.5%205M140%200L264%20378M-16.5%20322.5L140%200%22/%3E%3C/g%3E%3Cg%20fill=%22%23222222%22%3E%3Ccircle%20cx=%22769%22%20cy=%22229%22%20r=%225%22/%3E%3Ccircle%20cx=%221037%22%20cy=%22260.9%22%20r=%225%22/%3E%3Ccircle%20cx=%22927%22%20cy=%22880%22%20r=%225%22/%3E%3Ccircle%20cx=%22731%22%20cy=%22737%22%20r=%225%22/%3E%3Ccircle%20cx=%2272.5%22%20cy=%225%22%20r=%225%22/%3E%3Ccircle%20cx=%22140%22%20cy=%220%22%20r=%225%22/%3E%3Ccircle%20cx=%22-16.5%22%20cy=%22322.5%22%20r=%225%22/%3E%3Ccircle%20cx=%22264%22%20cy=%22378%22%20r=%225%22/%3E%3Ccircle%20cx=%22-244%22%20cy=%22450%22%20r=%225%22/%3E%3Ccircle%20cx=%22-416%22%20cy=%22457.5%22%20r=%225%22/%3E%3Ccircle%20cx=%22-197%22%20cy=%22880%22%20r=%225%22/%3E%3Ccircle%20cx=%221016%22%20cy=%22-250%22%20r=%225%22/%3E%3Ccircle%20cx=%221069%22%20cy=%22-28%22%20r=%225%22/%3E%3Ccircle%20cx=%22-71%22%20cy=%22880%22%20r=%225%22/%3E%3Ccircle%20cx=%22-205%22%20cy=%22-140%22%20r=%225%22/%3E%3Ccircle%20cx=%22481%22%20cy=%22-211%22%20r=%225%22/%3E%3C/g%3E%3C/svg%3E')]"></div>
        
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4 bg-background/60 backdrop-blur-sm">
            <div className="max-w-5xl">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl font-headline text-glow">
                    {headline}
                </h1>
                <p className="mt-6 text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto">
                    {subHeadline}
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                    <Button size="lg" asChild className="bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all duration-300 transform hover:scale-105">
                        <a href="#services">Explore Our Services</a>
                    </Button>
                    <Button size="lg" variant="outline" asChild className="bg-background/50 border-primary/50 backdrop-blur-sm hover:bg-primary/10 transition-all duration-300 transform hover:scale-105">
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
