import Container from "@/components/site/Container";
import SectionLabel from "@/components/site/SectionLabel";
import Reveal from "@/components/site/Reveal";
import { explore } from "@/lib/site-content";

export default function SharedFeatures() {
  const { eyebrow, heading, items } = explore.shared;

  return (
    <section className="border-b border-border/70 bg-sage/25">
      <Container className="py-16 sm:py-20">
        <Reveal className="max-w-2xl">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h2 className="mt-5 font-heading text-[1.9rem] leading-[1.16] text-forest sm:text-[2.5rem]">{heading}</h2>
        </Reveal>

        <div className="mt-12 grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.06}
              className="border-b border-border py-6 sm:px-6 sm:odd:pl-0 sm:even:border-l lg:border-b-0 lg:border-l lg:py-7 lg:first:border-l-0 lg:first:pl-0"
            >
              <h3 className="font-heading text-[1.3rem] leading-tight text-forest">{item.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.7] text-ink/85">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}