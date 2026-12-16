import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import Container from "@/components/site/Container";
import SectionLabel from "@/components/site/SectionLabel";
import PlayStoreButton from "@/components/site/PlayStoreButton";
import AssetMedia from "@/components/site/AssetMedia";
import Reveal from "@/components/site/Reveal";
import { explore } from "@/lib/site-content";
import { SITE } from "@/lib/site-config";

export default function FinalDownload() {
  const { eyebrow, heading, body, asset } = explore.finalCta;

  return (
    <section className="bg-sage/40">
      <Container className="py-16 sm:py-20">
        <Reveal className="rounded-[16px] border border-border bg-card p-7 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_auto] lg:items-center lg:gap-16">
            <div>
              <SectionLabel>{eyebrow}</SectionLabel>
              <h2 className="mt-5 max-w-lg font-heading text-[1.9rem] leading-[1.14] text-forest sm:text-[2.5rem]">
                {heading}
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-[1.75] text-ink">{body}</p>

              <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <PlayStoreButton variant="light" />
                <Link
                  to={SITE.routes.home}
                  className="inline-flex min-h-[44px] items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-forest/70 transition-colors hover:text-forest"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back to home
                </Link>
              </div>
            </div>

            <div className="w-full max-w-[210px] rounded-[16px] border border-gold/40 bg-cream p-3.5 lg:justify-self-end">
              <AssetMedia asset={asset} tone="cream" className="bg-white" />
              <p className="mt-2.5 text-center text-[9px] uppercase tracking-[0.18em] text-forest/55">
                Scan to download
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}