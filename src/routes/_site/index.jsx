import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import LaunchBand from "@/components/home/LaunchBand";
import IntroSection from "@/components/home/IntroSection";
import Testimonials from "@/components/home/Testimonials";
import ConnectSection from "@/components/home/ConnectSection";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Nature's Grace — A more mindful way to live" },
      {
        name: "description",
        content:
          "Nature's Grace brings holistic wellness, healing, mindful living and meaningful connections together in one app. Now available on Google Play.",
      },
      { property: "og:title", content: "Nature's Grace — A more mindful way to live" },
      {
        property: "og:description",
        content: "Holistic wellness, practitioners, products, courses and events in one calm mobile app.",
      },
    ],
  }),
  component: HomeRoute,
});

function HomeRoute() {
  return (
    <>
      <Hero />
      <LaunchBand />
      <IntroSection />
      <Testimonials />
      <ConnectSection />
    </>
  );
}