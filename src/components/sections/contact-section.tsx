import { ContentSection } from "@/components/content-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  const content = "We're excited to connect with fintechs, enterprises, and developers who are ready to build the future of finance. Whether you're interested in a partnership, an integration, or simply want to learn more about our platform, our team is ready to help. Reach out and let's start the conversation.";

  return (
    <ContentSection
      id="contact"
      title="Get in Touch"
      description="Let's build the future of finance together. We're here to answer your questions and explore opportunities."
    >
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="prose prose-lg text-foreground/90 max-w-none text-left">
          <p>{content}</p>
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
