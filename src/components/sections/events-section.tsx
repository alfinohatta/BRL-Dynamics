import { generateSectionContent } from "@/ai/flows/generate-section-content";
import { ContentSection } from "@/components/content-section";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin } from "lucide-react";

const events = [
  {
    title: "Web3 Summit Latam",
    date: "Oct 28, 2024",
    time: "9:00 AM - 5:00 PM",
    location: "São Paulo, Brazil",
    description: "Join us for a keynote on the future of stablecoins in Latin America.",
  },
  {
    title: "DeFi Conference 2024",
    date: "Nov 15, 2024",
    time: "11:00 AM - 12:00 PM",
    location: "Virtual Event",
    description: "A deep dive into programmable payments and settlements with BRLV.",
  },
  {
    title: "Fintech Forward",
    date: "Dec 02, 2024",
    time: "2:00 PM - 3:00 PM",
    location: "Rio de Janeiro, Brazil",
    description: "Workshop on integrating BRL Dynamics infrastructure into your enterprise.",
  },
];

export async function EventsSection() {
  const contentResponse = await generateSectionContent({
    sectionName: "Events",
    topicDetails:
      "Generate a brief introduction inviting users to meet the BRL Dynamics team at upcoming industry events, webinars, and workshops.",
  });

  return (
    <ContentSection
      id="events"
      title="Upcoming Events"
      description={contentResponse.content}
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event, index) => (
          <Card key={index} className="flex flex-col shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>{event.title}</CardTitle>
              <CardDescription>Join us at this exciting event.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-3">
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="mr-2 h-4 w-4" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Clock className="mr-2 h-4 w-4" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="mr-2 h-4 w-4" />
                <span>{event.location}</span>
              </div>
              <p className="pt-2 text-foreground/90">{event.description}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">Register Now</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </ContentSection>
  );
}
