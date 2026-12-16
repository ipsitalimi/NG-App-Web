import { ArrowRight } from "lucide-react";
import Container from "@/components/site/Container";
import SectionLabel from "@/components/site/SectionLabel";
import AssetPlaceholder from "@/components/site/AssetPlaceholder";
import Reveal from "@/components/site/Reveal";
import { explore } from "@/lib/site-content";

export default function RoleCards({ onExplore }) {
  const { eyebrow, heading, body } = explore.roles;

  return (
    <section className="border-b border-border/70 bg-sage/25">
      <Container className="py-16 sm:py-20">
        <Reveal className="max-w-2xl">
          <SectionLabel>{eyebrow}</SectionLabel>
          <h2 className="mt-5 font-heading text-[1.9rem] leading-[1.16] text-forest sm:text-[2.5rem]">{heading}</h2>
          <p className="mt-4 text-[15px] leading-[1.75] text-ink">{body}</p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {explore.experiences.map((experience, index) => (
            <Reveal key={experience.id} delay={index * 0.08}>
              <article className="flex h-full flex-col overflow-hidden rounded-[16px] border border-border bg-card transition-shadow duration-300 hover:shadow-[0_18px_40px_-32px_rgba(27,43,34,0.55)]">
                <AssetPlaceholder
                  label={experience.cardAsset.label}
                  note={experience.cardAsset.note}
                  ratio={experience.cardAsset.ratio}
                  className="rounded-none border-0 border-b border-border"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-[1.6rem] leading-tight text-forest">{experience.title}</h3>
                  <p className="mt-3 text-[13px] leading-[1.75] text-ink">{experience.intro}</p>

                  <ul className="mt-5 space-y-2 border-t border-border pt-4">
                    {experience.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2.5 text-[12px] text-ink/85">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onExplore(experience.id)}
                    className="mt-6 inline-flex min-h-[48px] items-center gap-2 self-start border-b border-forest/25 text-[11px] uppercase tracking-[0.18em] text-forest transition-colors duration-300 hover:border-forest"
                  >
                    Explore Experience
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}