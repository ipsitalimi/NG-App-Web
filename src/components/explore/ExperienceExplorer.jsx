import { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import Container from "@/components/site/Container";
import SectionLabel from "@/components/site/SectionLabel";
import ExperiencePanel from "@/components/explore/ExperiencePanel";
import { explore } from "@/lib/site-content";

export default function ExperienceExplorer({ active, onSelect }) {
  const reduceMotion = useReducedMotion();
  const tabsRef = useRef([]);
  const items = explore.experiences;
  const current = items.find((item) => item.id === active) ?? items[0];

  const handleKeyDown = (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const index = items.findIndex((item) => item.id === current.id);
    const nextIndex =
      event.key === "ArrowRight" ? (index + 1) % items.length : (index - 1 + items.length) % items.length;
    onSelect(items[nextIndex].id);
    tabsRef.current[nextIndex]?.focus();
  };

  return (
    <section id="experience-explorer" className="scroll-mt-[72px] border-b border-border/70">
      <Container className="pb-8 pt-14 sm:pb-10 sm:pt-20">
        <SectionLabel>Experience explorer</SectionLabel>
        <h2 className="mt-5 max-w-2xl font-heading text-[1.9rem] leading-[1.16] text-forest sm:text-[2.5rem]">
          Step inside each experience.
        </h2>
        <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-ink">
          Choose a role below. The walkthrough stays on this page — you can switch at any time.
        </p>
      </Container>

      <div className="sticky top-[72px] z-30 border-y border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
        <Container className="py-3">
          <div className="flex items-center justify-between gap-4">
            <p className="hidden text-[10px] uppercase tracking-[0.22em] text-ink/50 sm:block">
              Viewing
            </p>
            <div
              role="tablist"
              aria-label="Choose an experience"
              onKeyDown={handleKeyDown}
              className="grid w-full grid-cols-3 gap-1 rounded-[10px] border border-border bg-sage/40 p-1 sm:w-auto"
            >
              {items.map((item, index) => {
                const selected = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    ref={(element) => {
                      tabsRef.current[index] = element;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${item.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => onSelect(item.id)}
                    className={cn(
                      "min-h-[44px] rounded-[7px] px-2 text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 sm:px-7 sm:text-[11px]",
                      selected ? "bg-forest text-cream" : "text-ink/70 hover:text-forest",
                    )}
                  >
                    {item.tab}
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </div>

      <Container className="pb-14 pt-9 sm:pb-20 sm:pt-12">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            id={`panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            tabIndex={0}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ExperiencePanel experience={current} />
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}