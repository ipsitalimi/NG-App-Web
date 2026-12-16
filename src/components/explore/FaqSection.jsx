import Container from "@/components/site/Container";
import SectionLabel from "@/components/site/SectionLabel";
import Reveal from "@/components/site/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { explore } from "@/lib/site-content";

export default function FaqSection() {
  const { eyebrow, heading, items } = explore.faq;

  return (
    <section id="faq" className="scroll-mt-[88px] border-b border-border/70">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionLabel>{eyebrow}</SectionLabel>
            <h2 className="mt-5 max-w-xs font-heading text-[1.9rem] leading-[1.16] text-forest sm:text-[2.4rem]">
              {heading}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <Accordion type="single" collapsible className="border-t border-border">
              {items.map((item) => (
                <AccordionItem key={item.question} value={item.question} className="border-b border-border">
                  <AccordionTrigger className="py-5 text-left font-heading text-[1.1rem] leading-snug text-forest hover:no-underline sm:text-[1.25rem] [&>svg]:text-gold">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pr-6">
                    <p className="text-[13px] leading-[1.8] text-ink">{item.answer}</p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-ink/45">
                      Editable placeholder
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}