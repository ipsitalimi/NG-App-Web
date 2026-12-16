import Container from "@/components/site/Container";
import SectionLabel from "@/components/site/SectionLabel";
import ActionLink from "@/components/site/ActionLink";
import PlayStoreButton from "@/components/site/PlayStoreButton";
import AssetMedia from "@/components/site/AssetMedia";
import Reveal from "@/components/site/Reveal";
import { home } from "@/lib/site-content";
import { SITE } from "@/lib/site-config";

export default function Hero() {
  const { eyebrow, headline, body, primaryCta, asset } = home.hero;

  return (
    <section className="border-b border-border/70">
      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-24">
        <Reveal className="max-w-xl">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h1 className="mt-6 font-heading text-[2.4rem] leading-[1.08] tracking-[-0.01em] text-forest sm:text-[3.4rem] lg:text-[4.1rem]">
            {headline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-lg text-[15px] leading-[1.75] text-ink sm:text-base">{body}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ActionLink to={SITE.routes.explore} variant="solid">
              {primaryCta}
            </ActionLink>
            <PlayStoreButton variant="light" />
          </div>
        </Reveal>

        <Reveal delay={0.12} className="w-full lg:justify-self-end">
          <AssetMedia asset={asset} className="mx-auto max-w-[300px] sm:max-w-[340px]" />
        </Reveal>
      </Container>
    </section>
  );
}