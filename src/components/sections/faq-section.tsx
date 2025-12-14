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
    answer: "BRLV is a regulated stablecoin pegged 1:1 to the Brazilian Real. It is fully backed by a portfolio of Brazilian government bonds, ensuring stability and trust."
  },
  {
    question: "Who can use the BRL platform?",
    answer: "Our platform is designed for a wide range of users, including fintechs, financial institutions, enterprises, and developers who need a secure and compliant infrastructure for on-chain finance."
  },
  {
    question: "Is BRLV compliant and audited?",
    answer: "Yes, BRLV is built to offer institutional-grade transparency and compliance. We conduct regular audits to ensure the integrity of our reserves and operations."
  },
  {
    question: "What can I build with BRL Dynamics?",
    answer: "The possibilities are vast. You can build solutions for programmable payments, automated settlements, create and manage tokenized assets, and integrate with DeFi protocols, all on a secure and regulated platform."
  },
  {
    question: "How is BRLV different from other stablecoins?",
    answer: "BRLV's key differentiators are its strong regulatory compliance, full collateralization with highly liquid Brazilian government bonds, and its specific focus on bridging the traditional and digital financial systems within the Brazilian market."
  },
];

export function FaqSection() {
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
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </ContentSection>
  );
}
