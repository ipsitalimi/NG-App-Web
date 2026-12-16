import Container from "@/components/site/Container";
import SectionLabel from "@/components/site/SectionLabel";
import PlayStoreButton from "@/components/site/PlayStoreButton";
import AssetMedia from "@/components/site/AssetMedia";
import Reveal from "@/components/site/Reveal";
import { home } from "@/lib/site-content";

export default function LaunchBand() {
  const { eyebrow, heading, body, instruction, caption, asset } = home.launch;

  return (
    <section className="bg-forest text-cream">
      <Container className="grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20 lg:py-20">
        <Reveal>
          <SectionLabel tone="light">{eyebrow}</SectionLabel>
          <h2 className="mt-5 max-w-xl font-heading text-[2rem] leading-[1.14] text-cream sm:text-[2.6rem] lg:text-[3rem]">
            {heading}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.75] text-cream/75">{body}</p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <PlayStoreButton variant="cream" />
            <p className="text-[11px] uppercase tracking-[0.16em] text-cream/50">{caption}</p>
          </div>

          <p className="mt-8 max-w-md border-t border-cream/15 pt-5 text-[13px] leading-[1.75] text-cream/60">
            {instruction}
          </p>
        </Reveal>

        <Reveal delay={0.12} className="w-full lg:justify-self-end">
          <div className="mx-auto w-full max-w-[260px] rounded-[16px] border border-gold/40 bg-cream p-4">
            <AssetMedia asset={asset} tone="cream" className="bg-white" />
            <p className="mt-3 text-center text-[10px] uppercase tracking-[0.2em] text-forest/55">
              Scan to download
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}