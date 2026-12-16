import Container from "@/components/site/Container";
import SectionLabel from "@/components/site/SectionLabel";
import AssetMedia from "@/components/site/AssetMedia";
import Reveal from "@/components/site/Reveal";
import { explore } from "@/lib/site-content";

export default function AppIntro() {
  const { eyebrow, heading, paragraphs, asset } = explore.intro;

  return (
    <section className="border-b border-border/70">
      <Container className="py-14 sm:py-20">
        <Reveal className="max-w-3xl">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h1 className="mt-6 font-heading text-[2.2rem] leading-[1.1] tracking-[-0.01em] text-forest sm:text-[3rem] lg:text-[3.5rem]">
            {heading}
          </h1>
          <div className="mt-6 space-y-4">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="max-w-2xl text-[15px] leading-[1.8] text-ink">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mt-12 sm:mt-14">
          <AssetMedia asset={asset} className="border border-border" />
        </Reveal>
      </Container>
    </section>
  );
}