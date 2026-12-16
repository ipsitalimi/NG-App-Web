import { createFileRoute } from "@tanstack/react-router";
import Container from "@/components/site/Container";
import SectionLabel from "@/components/site/SectionLabel";

export const Route = createFileRoute("/_site/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy — Nature's Grace" },
      { name: "description", content: "Privacy information for the Nature's Grace mobile application." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <section>
      <Container className="max-w-3xl py-16 sm:py-20">
        <SectionLabel>Legal</SectionLabel>
        <h1 className="mt-5 font-heading text-[2.2rem] leading-tight text-forest sm:text-[2.8rem]">
          Privacy
        </h1>
        <div className="mt-8 space-y-5 border-t border-border pt-8">
          <p className="text-[15px] leading-[1.8] text-ink">
            This page is reserved for the Nature's Grace privacy policy.
          </p>
          <p className="rounded-[16px] border border-border bg-sage/30 p-5 text-[13px] leading-[1.8] text-ink/85">
            The final policy text will be added here before launch. Nothing on this page should be
            read as a privacy commitment until the confirmed wording is published.
          </p>
        </div>
      </Container>
    </section>
  );
}