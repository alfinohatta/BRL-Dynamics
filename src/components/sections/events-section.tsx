import { ContentSection } from "@/components/content-section";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
  const content = "Connect with the BRL Dynamics leadership and engineering teams at upcoming industry events, exclusive webinars, and technical workshops. We are passionate about sharing our insights and exploring how our platform can revolutionize your projects. Stay informed about opportunities to meet us, network with peers, and discuss the evolving landscape of digital finance.";

  return (
    <ContentSection
      id="events"
      title="Our Upcoming Engagements"
      description={content}
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event, index) => (
          <Card key={index} className="flex flex-col shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>{event.title}</CardTitle>
              <CardDescription>{event.location}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-3">
              <div className="flex items-center text-sm text-muted-foreground">
                <span className="w-5 h-5 mr-2 text-center font-mono">[D]</span>
                <span>{event.date}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <span className="w-5 h-5 mr-2 text-center font-mono">[T]</span>
                <span>{event.time}</span>
              </div>
              <p className="pt-2 text-foreground/90">{event.description}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">Request Invitation</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </ContentSection>
  );
}
