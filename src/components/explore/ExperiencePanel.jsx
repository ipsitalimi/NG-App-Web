import AssetMedia from "@/components/site/AssetMedia";
import { explore } from "@/lib/site-content";

export default function ExperiencePanel({ experience }) {
  return (
    <div>
      <div className="max-w-2xl">
        <h3 className="font-heading text-[1.9rem] leading-tight text-forest sm:text-[2.2rem]">{experience.title}</h3>
        <p className="mt-3 text-[15px] leading-[1.8] text-ink">{experience.intro}</p>
      </div>

      <div className="mt-10">
        {experience.features.map((feature, index) => (
          <article
            key={feature.title}
            className="grid gap-7 border-t border-border/70 py-9 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-12"
          >
            <div className={index % 2 === 1 ? "lg:order-2" : ""}>
              <AssetMedia
                asset={feature.asset}
                className="mx-auto w-full max-w-[248px] border border-border bg-cream"
              />
            </div>

            <div className={index % 2 === 1 ? "lg:order-1" : ""}>
              <span className="text-[10px] uppercase tracking-[0.22em] text-gold">
                {feature.label || String(index + 1).padStart(2, "0")}
              </span>
              <h4 className="mt-3 font-heading text-[1.45rem] leading-snug text-forest sm:text-[1.7rem]">
                {feature.title}
              </h4>
              {feature.body ? (
                <p className="mt-3 max-w-md text-[14px] leading-[1.8] text-ink">{feature.body}</p>
              ) : null}

              {feature.points?.length ? (
                <ul className="mt-5 max-w-md space-y-2.5 border-t border-border pt-4">
                  {feature.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[13px] leading-relaxed text-ink/85">
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}