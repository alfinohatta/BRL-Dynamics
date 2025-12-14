import { ContentSection } from "@/components/content-section";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock } from "lucide-react";

const events = [
  {
    title: "Web3 Summit Latam",
    date: "October 28, 2024",
    time: "9:00 AM - 5:00 PM (BRT)",
    location: "São Paulo Expo, São Paulo, Brazil",
    description: "Our CEO, Sofia Oliveira, will deliver a keynote on the macroeconomic impact and future of regulated stablecoins in Latin America.",
  },
  {
    title: "DeFi Conference 2024 (Virtual)",
    date: "November 15, 2024",
    time: "11:00 AM - 12:00 PM (BRT)",
    location: "Online",
    description: "A technical deep dive into building systems for programmable payments and atomic settlements using the BRLV infrastructure, hosted by our Head of Engineering.",
  },
  {
    title: "Fintech Forward Brazil",
    date: "December 02, 2024",
    time: "2:00 PM - 3:00 PM (BRT)",
    location: "Copacabana Palace, Rio de Janeiro, Brazil",
    description: "Join our hands-on workshop on integrating BRL Dynamics' robust infrastructure into your enterprise systems for enhanced treasury and risk management.",
  },
];

export function EventsSection() {
  const content = "Interface with the minds behind BRL Dynamics. We are materializing at key industry events, exclusive virtual seminars, and intensive technical workshops. These are opportunities to sync with our core team, absorb our insights, and discuss the hyper-evolution of digital finance. Stay connected to our event stream for your chance to meet us in this dimension.";

  return (
    <ContentSection
      id="events"
      title="Upcoming Interdimensional Engagements"
      description={content}
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event, index) => (
          <Card key={index} className="flex flex-col bg-card/50 border-primary/20 shadow-xl hover:shadow-primary/40 transition-all duration-300 transform hover:-translate-y-2">
            <CardHeader>
              <CardTitle className="text-glow text-2xl">{event.title}</CardTitle>
              <CardDescription className="text-primary font-semibold pt-1">{event.location}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="w-4 h-4 mr-2 text-accent" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Clock className="w-4 h-4 mr-2 text-accent" />
                <span>{event.time}</span>
              </div>
              <p className="pt-2 text-foreground/90">{event.description}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground">Request Invite</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </ContentSection>
  );
}
