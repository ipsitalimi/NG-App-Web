import Container from "@/components/site/Container";
import SectionLabel from "@/components/site/SectionLabel";
import Reveal from "@/components/site/Reveal";
import { home } from "@/lib/site-content";

export default function IntroSection() {
  const { eyebrow, heading, paragraphs, highlights } = home.intro;

  return (
    <section className="border-b border-border/70">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <SectionLabel>{eyebrow}</SectionLabel>
            <h2 className="mt-5 max-w-md font-heading text-[1.9rem] leading-[1.16] text-forest sm:text-[2.5rem]">
              {heading}
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-xl text-[15px] leading-[1.8] text-ink">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        <div className="mt-14 grid border-t border-border/70 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.06}
              className="border-b border-border/70 py-6 sm:px-6 sm:odd:pl-0 sm:even:border-l lg:border-b-0 lg:border-l lg:py-7 lg:first:border-l-0 lg:first:pl-0"
            >
              <h3 className="font-heading text-[1.35rem] leading-tight text-forest">{item.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.7] text-ink/85">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}