import { Hero, Ticker, Manifesto, Disciplines } from "../components/home/HeroIntro";
import { Chapters, Philosophy } from "../components/home/Story";
import { Work, Why } from "../components/home/Proof";
import { Signals, Insights, Method, FaqTeaser, Join, Gallery } from "../components/home/More";
import { CTA } from "../components/CTA";
import { SectionRail } from "../components/fx";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";

export default function Home() {
  useSeo({
    title: `${BRAND.name} — Investment, Trading, Financial services & Software`,
    description: BRAND.description,
  });
  return (
    <>
      <SectionRail
        targets={[
          { id: "hero-title", label: "Home" },
          { id: "manifesto-title", label: "Manifesto" },
          { id: "disciplines", label: "Disciplines" },
          { id: "work-title", label: "Work" },
          { id: "why-title", label: "Why us" },
          { id: "insights-title", label: "Thinking" },
          { id: "home-faq-title", label: "Questions" },
        ]}
      />
      <Hero />
      <Ticker />
      <Manifesto />
      <Signals />
      <Disciplines />
      <Chapters />
      <Philosophy />
      <Work />
      <Gallery />
      <Why />
      <Insights />
      <Method />
      <FaqTeaser />
      <Join />
      <CTA />
    </>
  );
}
