import { generateSectionContent } from "@/ai/flows/generate-section-content";
import { ContentSection } from "@/components/content-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is BRLV?",
    topic: "Explain that BRLV is a regulated stablecoin pegged 1:1 to the Brazilian Real, fully backed by Brazilian government bonds."
  },
  {
    question: "Who can use the BRL platform?",
    topic: "Describe the target audience: fintechs, enterprises, and developers looking for secure on-chain financial infrastructure."
  },
  {
    question: "Is BRLV compliant and audited?",
    topic: "Confirm that BRLV offers institutional-grade transparency and compliance, including regular audits."
  },
  {
    question: "What can I build with BRL Dynamics?",
    topic: "List use cases like programmable payments, settlements, and creating tokenized asset operations."
  },
  {
    question: "How is BRLV different from other stablecoins?",
    topic: "Highlight the key differentiators: regulation, full collateralization with government bonds, and focus on the Brazilian market."
  },
];

export async function FaqSection() {
  const faqContents = await Promise.all(faqs.map(faq =>
    generateSectionContent({
      sectionName: "FAQ",
      topicDetails: faq.topic,
    })
  ));

  return (
    <ContentSection
      id="faq"
      title="Frequently Asked Questions"
      description="Have questions? We have answers. If you can't find what you're looking for, feel free to contact us."
      className="bg-secondary/30"
    >
      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger className="text-left text-lg hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-foreground/80">
                {faqContents[index].content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </ContentSection>
  );
}
