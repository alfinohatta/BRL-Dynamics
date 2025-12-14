import { ContentSection } from "@/components/content-section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is the ontological nature of the BRLV stablecoin?",
    answer: "BRLV is a digital entity that maintains a persistent 1:1 value peg to the Brazilian Real. Its existence is guaranteed by a segregated, fully-audited portfolio of high-liquidity Brazilian government bonds, ensuring its stability and integrity within the digital dimension."
  },
  {
    question: "Who is the ideal user of the BRL Dynamics platform?",
    answer: "Our platform is engineered for a diverse range of entities: from visionary fintech startups and global financial institutions to multinational corporations and individual sovereign developers. It is for anyone who requires a secure, compliant, and hyper-efficient infrastructure for on-chain finance in the Brazilian nexus."
  },
  {
    question: "How is regulatory compliance and ontological transparency maintained?",
    answer: "Compliance is our foundational axiom. BRLV is architected for institutional-grade transparency. We perform regular, independent audits of our reserve assets and operational protocols, publishing cryptographic attestations to ensure the integrity of our collateral and our adherence to the highest regulatory and ethical standards."
  },
  {
    question: "What are some practical applications I can construct with BRL Dynamics?",
    answer: "The potential is limitless. Developers and enterprises can construct solutions for instantaneous, frictionless cross-border payments, build complex and automated payroll systems, create and manage tokenized real-world assets, and integrate seamlessly with the global DeFi ecosystem, all upon a secure and regulated substrate."
  },
  {
    question: "What distinguishes BRLV from other digital currencies?",
    answer: "BRLV's primary differentiators are its unwavering allegiance to the Brazilian regulatory framework, its complete 1:1 collateralization with high-quality, liquid government bonds, and its specific mission to bridge the traditional and digital financial systems within Brazil, providing a high-fidelity on-ramp to the digital economy."
  },
    {
    question: "What are the transactional costs associated with BRLV?",
    answer: "We employ a competitive, volume-based fee architecture designed for infinite scalability. Our objective is to make on-chain transactions economically viable and universally accessible. Refer to our Pricing section for detailed schematics or contact our enterprise division for a custom-calibrated quote."
  },
];

export function FaqSection() {
  return (
    <ContentSection
      id="faq"
      title="Frequently Asked Questions"
      description="Have inquiries? We provide clear, concise answers. If your query is not addressed, do not hesitate to establish direct contact."
      className="bg-secondary/50"
    >
      <div className="max-w-4xl mx-auto">
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index} className="bg-background/80 backdrop-blur-sm border border-primary/20 rounded-lg shadow-lg px-4 transition-all hover:border-primary/50">
              <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline text-glow">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-foreground/80 pt-2">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </ContentSection>
  );
}
