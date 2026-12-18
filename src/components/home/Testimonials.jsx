import { useState } from "react";
import { Play } from "lucide-react";
import Container from "@/components/site/Container";
import SectionLabel from "@/components/site/SectionLabel";
import AssetPlaceholder from "@/components/site/AssetPlaceholder";
import Reveal from "@/components/site/Reveal";
import { home } from "@/lib/site-content";

const videoPreviews = {
  one: "https://drive.google.com/file/d/1N45k7cVWpOLYJ7PCPXDe2xjc5f6NBUZl9JHjQO--DeA/preview",
  two: "https://drive.google.com/file/d/1wn2HPrh62qZMlgk0w0jBYvxOoSLnQkX6mDMWM_MZl94/preview",
};

export default function Testimonials() {
  const { eyebrow, heading, body, items } = home.testimonials;
  const [activeVideo, setActiveVideo] = useState(null);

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
                <div className="relative aspect-video overflow-hidden bg-forest">
                  {activeVideo === item.id ? (
                    <iframe
                      key={item.id}
                      src={videoPreviews[item.id]}
                      title={item.name === "Name to be added" ? `Nature's Grace testimonial video ${index + 1}` : `Testimonial from ${item.name}`}
                      allow="autoplay; fullscreen"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  ) : (
                    <>
                      <AssetPlaceholder
                        label={item.asset.label}
                        note={item.asset.note}
                        ratio={item.asset.ratio}
                        className="h-full rounded-none border-0"
                      />
                      <button
                        type="button"
                        onClick={() => setActiveVideo(item.id)}
                        aria-label={`Play testimonial video ${index + 1}`}
                        className="absolute inset-0 flex items-center justify-center bg-forest/10 transition-colors hover:bg-forest/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-forest"
                      >
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-forest/20 bg-card/90 transition-transform hover:scale-105">
                          <Play className="ml-0.5 h-3.5 w-3.5 fill-forest text-forest" />
                        </span>
                      </button>
                    </>
                  )}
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
