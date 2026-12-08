import { ExploreLinks } from "./Explore";
import { Hero, Ticker, Manifesto, Disciplines } from "../components/home/HeroIntro";
import { Chapters, Philosophy } from "../components/home/Story";
import { Work, Why } from "../components/home/Proof";
import { CTA } from "../components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Manifesto />
      <Disciplines />
      <Chapters />
      <Philosophy />
      <Work />
      <Why />
      <ExploreLinks title="Explore ARQUENOX" links={["research", "blog", "careers"]} />
      <CTA />
    </>
  );
}
