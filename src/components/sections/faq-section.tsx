import { ContentSection } from "@/components/content-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What exactly is the BRLV stablecoin?",
    answer: "BRLV is a digital token that maintains a stable value by being pegged 1:1 to the Brazilian Real. It is fully backed by a segregated portfolio of highly liquid Brazilian government bonds, ensuring stability, transparency, and trust for all on-chain transactions."
  },
  {
    question: "Who is the ideal user for the BRL Dynamics platform?",
    answer: "Our platform is engineered for a diverse clientele, including innovative fintech startups, large financial institutions, multinational enterprises, and individual developers. Anyone needing a secure, compliant, and efficient infrastructure for on-chain finance in Brazil will find immense value."
  },
  {
    question: "How do you ensure regulatory compliance and transparency?",
    answer: "Compliance is at our core. BRLV is structured to offer institutional-grade transparency. We conduct regular, independent audits of our reserves and operations, publishing attestations to ensure the integrity of our collateral and adherence to the highest regulatory standards."
  },
  {
    question: "What are some practical applications I can build with BRL Dynamics?",
    answer: "The possibilities are vast. Developers and businesses can build solutions for instant cross-border payments, automated and programmable payroll, create and manage tokenized real-world assets, and integrate seamlessly with global DeFi protocols, all on a secure and regulated platform."
  },
  {
    question: "What makes BRLV different from other digital currencies?",
    answer: "BRLV's key differentiators are its unwavering commitment to regulatory compliance within the Brazilian framework, its full 1:1 collateralization with highly liquid government bonds, and its specific focus on bridging the traditional and digital financial systems within Brazil, providing a reliable on-ramp to the digital economy."
  },
    {
    question: "What are the fees for transacting with BRLV?",
    answer: "We offer a competitive, volume-based fee structure designed to be scalable for all users. Our goal is to make on-chain transactions affordable and accessible. Please refer to our Pricing section for detailed information or contact our sales team for an enterprise quote."
  },
];

export function FaqSection() {
  return (
    <ContentSection
      id="faq"
      title="Your Questions, Answered"
      description="Have questions? We have clear, concise answers. If you can't find what you're looking for, please don't hesitate to contact us directly."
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
