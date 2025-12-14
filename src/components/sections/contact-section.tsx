import { ContentSection } from "@/components/content-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  const content = "Our ecosystem is a living, breathing entity, and we seek to interface with other pioneers. If you are a fintech visionary, a financial institution poised for evolution, or a developer ready to build on the next layer of reality, we invite you to establish a connection. Whether your interest lies in a deep strategic partnership, a complex technical integration, or a simple desire to understand the mechanics of our platform, our team is prepared to engage. Initiate contact, and let's explore the powerful synergies that can reshape our collective financial destiny.";

  return (
    <ContentSection
      id="contact"
      title="Interface With Our Team"
      description="Let's co-create the financial future. We are prepared to answer your queries and explore profound collaborative ventures."
    >
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="prose prose-xl text-foreground/90 max-w-none text-left leading-relaxed">
          <p>{content}</p>
        </div>
        <Card className="shadow-2xl transition-shadow hover:shadow-primary/30 bg-card/80 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="text-glow text-2xl">Initiate Transmission</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="e.g. João Silva" className="bg-background" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Work Email</Label>
                  <Input id="email" type="email" placeholder="you@company.com" className="bg-background" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Partnership, Integration, or Inquiry" className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Your Message</Label>
                <Textarea id="message" placeholder="Please provide details about your inquiry..." rows={5} className="bg-background" />
              </div>
              <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-primary/40 transition-all duration-300 transform hover:scale-105">
                Transmit Inquiry
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </ContentSection>
  );
}
