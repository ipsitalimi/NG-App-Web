import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import AppIntro from "@/components/explore/AppIntro";
import RoleCards from "@/components/explore/RoleCards";
import ExperienceExplorer from "@/components/explore/ExperienceExplorer";
import SharedFeatures from "@/components/explore/SharedFeatures";
import FaqSection from "@/components/explore/FaqSection";
import FinalDownload from "@/components/explore/FinalDownload";

export const Route = createFileRoute("/_site/explore")({
  head: () => ({
    meta: [
      { title: "Explore the App — Nature's Grace" },
      {
        name: "description",
        content:
          "A guided walkthrough of the Nature's Grace app: what users, practitioners and sellers each get, shared features and answers to common questions.",
      },
      { property: "og:title", content: "Explore the App — Nature's Grace" },
      {
        property: "og:description",
        content: "See how the Nature's Grace app works for users, practitioners and sellers.",
      },
    ],
  }),
  component: ExploreRoute,
});

function ExploreRoute() {
  const [activeExperience, setActiveExperience] = useState("user");

  const handleExplore = (id) => {
    setActiveExperience(id);
    const target = document.getElementById("experience-explorer");
    if (!target) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <>
      <AppIntro />
      <RoleCards onExplore={handleExplore} />
      <ExperienceExplorer active={activeExperience} onSelect={setActiveExperience} />
      <SharedFeatures />
      <FaqSection />
      <FinalDownload />
    </>
  );
}