import { Facebook, ArrowUpRight, Play } from "lucide-react";
import Container from "@/components/site/Container";
import SectionLabel from "@/components/site/SectionLabel";
import Reveal from "@/components/site/Reveal";
import { home } from "@/lib/site-content";
import { SITE } from "@/lib/site-config";

const rowClass =
  "group flex min-h-[76px] items-center justify-between gap-4 border-b border-border px-1 py-5 transition-colors duration-300 hover:bg-forest/[0.03]";

export default function ConnectSection() {
  const { eyebrow, heading, body } = home.connect;

  return (
    <section>
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionLabel>{eyebrow}</SectionLabel>
            <h2 className="mt-5 max-w-sm font-heading text-[1.9rem] leading-[1.16] text-forest sm:text-[2.5rem]">
              {heading}
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-[1.75] text-ink">{body}</p>
          </Reveal>

          <Reveal delay={0.1} className="border-t border-border">
            <a
              href={SITE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={rowClass}
            >
              <span className="flex items-center gap-4">
                <Facebook className="h-4 w-4 text-forest" aria-hidden="true" />
                <span>
                  <span className="block text-[13px] font-medium text-forest">Facebook</span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.16em] text-ink/55">
                    Page link to be added
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-ink/40 transition-colors group-hover:text-forest" aria-hidden="true" />
            </a>

            <a href={SITE.playStoreUrl} target="_blank" rel="noopener noreferrer" className={rowClass}>
              <span className="flex items-center gap-4">
                <Play className="h-3.5 w-3.5 fill-forest text-forest" aria-hidden="true" />
                <span>
                  <span className="block text-[13px] font-medium text-forest">Download on Google Play</span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.16em] text-ink/55">
                    Android · Free
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-ink/40 transition-colors group-hover:text-forest" aria-hidden="true" />
            </a>

            <a href={SITE.routes.explore} className={rowClass}>
              <span>
                <span className="block text-[13px] font-medium text-forest">Explore the application</span>
                <span className="mt-1 block text-[11px] uppercase tracking-[0.16em] text-ink/55">
                  A guided walkthrough
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-ink/40 transition-colors group-hover:text-forest" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}