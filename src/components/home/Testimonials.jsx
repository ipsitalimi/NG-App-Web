import { Play } from "lucide-react";
import Container from "@/components/site/Container";
import SectionLabel from "@/components/site/SectionLabel";
import AssetPlaceholder from "@/components/site/AssetPlaceholder";
import Reveal from "@/components/site/Reveal";
import { home } from "@/lib/site-content";

export default function Testimonials() {
  const { eyebrow, heading, body, items } = home.testimonials;

  return (
    <section className="border-b border-border/70 bg-sage/25">
      <Container className="py-16 sm:py-20 lg:py-24">
        <Reveal className="max-w-2xl">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h2 className="mt-5 font-heading text-[1.9rem] leading-[1.16] text-forest sm:text-[2.5rem]">{heading}</h2>
          <p className="mt-4 text-[15px] leading-[1.75] text-ink">{body}</p>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:gap-10">
          {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.1}>
              <figure className="flex h-full flex-col overflow-hidden rounded-[16px] border border-border bg-card">
                <div className="relative">
                  <AssetPlaceholder
                    label={item.asset.label}
                    note={item.asset.note}
                    ratio={item.asset.ratio}
                    className="rounded-none border-0 border-b border-border"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-forest/20 bg-card/90"
                  >
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-forest text-forest" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <blockquote className="font-heading text-[1.35rem] leading-[1.45] text-forest">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-border pt-4">
                    <p className="text-[13px] font-medium text-forest">{item.name}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-ink/60">{item.role}</p>
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}