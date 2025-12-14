import { generateSectionContent } from "@/ai/flows/generate-section-content";
import { ContentSection } from "@/components/content-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export async function ContactSection() {
  const contentResponse = await generateSectionContent({
    sectionName: "Contact",
    topicDetails:
      "Write a friendly and encouraging message inviting users (fintechs, enterprises, developers) to get in touch to discuss partnerships, integrations, or to learn more about the platform.",
  });

  return (
    <ContentSection
      id="contact"
      title="Get in Touch"
      description="Let's build the future of finance together. We're here to answer your questions and explore opportunities."
    >
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="prose prose-lg text-foreground/90 max-w-none text-left">
          <p>{contentResponse.content}</p>
        </div>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Send us a Message</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="your@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Inquiry Subject" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Your message..." rows={5} />
              </div>
              <Button type="submit" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </ContentSection>
  );
}
