import { ContentSection } from "@/components/content-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  const content = "We are building a powerful ecosystem and we're excited to connect with fintechs, financial institutions, enterprises, and developers who are ready to pioneer the future of finance. Whether you are interested in a strategic partnership, a technical integration, or simply want to learn more about our robust platform, our dedicated team is ready to provide the support and information you need. Reach out today and let's start a conversation that could reshape your business.";

  return (
    <ContentSection
      id="contact"
      title="Connect With Our Team"
      description="Let's build the future of finance together. We're here to answer your questions and explore powerful collaboration opportunities."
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
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="e.g. João Silva" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Work Email</Label>
                  <Input id="email" type="email" placeholder="you@company.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="Partnership, Integration, or Inquiry" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Your Message</Label>
                <Textarea id="message" placeholder="Please provide details about your inquiry..." rows={5} />
              </div>
              <Button type="submit" size="lg" className="w-full">
                Submit Inquiry
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </ContentSection>
  );
}
