import { useLayoutEffect, useMemo, useRef } from "react";
import { Btn, Eyebrow, Fade, Heading, SectionHead, Shape } from "../components/ui";
import { CTA } from "../components/CTA";
import { gsap, reduced, useGsap, whenReady } from "../lib/motion";
import { img } from "../assets";

import { BRAND } from "../lib/brand";
import { HorizontalGallery, KineticText, LensImage, MarqueeBand, ScrollTextFill, SectionRail, Tilt } from "../components/fx";
import { useSeo } from "../lib/seo";
import { cn } from "../utils/cn";

/* ───────── HERO: wordmark filled with photography ───────── */
function PageHero() {
  const scope = useGsap(() => {
    const tl = gsap.timeline({ paused: true });
    tl.from(".ah-word", { yPercent: 100, duration: 1.8, ease: "expo.out" }, 0)
      .from(".ah-fade", { opacity: 0, y: 30, stagger: 0.12, duration: 1, ease: "expo.out" }, 0.7);
    const off = whenReady(() => tl.play());
    gsap.to(".ah-word", {
      backgroundPositionY: "100%",
      ease: "none",
      scrollTrigger: { trigger: scope.current, scrub: true, start: "top top", end: "bottom top", invalidateOnRefresh: true },
    });
    gsap.to(".ah-word", {
      yPercent: -12,
      ease: "none",
      scrollTrigger: { trigger: scope.current, scrub: true, start: "top top", end: "bottom top", invalidateOnRefresh: true },
    });
    return off;
  });
  return (
    <section ref={scope} className="relative overflow-hidden px-5 pb-20 pt-32 md:px-10" aria-labelledby="about-title">
      <style>{`
        .ah-word{background-image:url(${img.heroLight});background-size:cover;background-position:50% 0%;-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 1.2px var(--ink)) drop-shadow(0 0 .6px var(--ink))}
        :root[data-theme="dark"] .ah-word{background-image:url(${img.heroDark});filter:drop-shadow(0 0 1.5px #f4ebe4) drop-shadow(0 0 .8px #f4ebe4)}
      `}</style>
      <div className="mx-auto max-w-[1500px]">
        <div className="ah-fade flex items-center justify-between">
          <Eyebrow scramble>04 — About us</Eyebrow>
          <span className="mono hidden opacity-60 md:block">arquenox · ark-en-ox — from arcus (arch) + nox (night)</span>
        </div>
        <h1 id="about-title" className="mt-8 overflow-hidden pb-[0.06em] md:mt-12">
          <span
            className="ah-word block text-center font-display font-[800] leading-[0.82] tracking-[-0.05em]"
            style={{ fontSize: "clamp(2.6rem,15.5vw,19rem)", fontStretch: "75%" }}
          >
            {BRAND.mark}
          </span>
        </h1>
        <div className="relative mt-12 grid gap-10 md:mt-16 lg:grid-cols-12">
          <div className="ah-fade lg:col-span-8">
            <p className="t-lg !text-[clamp(1.8rem,3.6vw,3.6rem)]">
              <KineticText text="One arch holds" /> <span className="serif text-accent">through the night.</span>
            </p>
            <p className="mono mt-6 max-w-lg leading-relaxed opacity-60">{BRAND.etymologyLine}</p>
          </div>
          <div className="ah-fade flex flex-col gap-6 lg:col-span-4">
            <p className="t-lead opacity-80">
              We named the company after the smallest piece of a mosaic because that is how we work: specialist disciplines,
              each complete in itself, arranged to make something larger.
            </p>
            <div>
              <Btn to="/contact" variant="outline">
                Get in touch
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── MOSAIC: tiles assemble into a photograph on scroll ───────── */
const N = 6;
function Mosaic() {
  const scope = useRef<HTMLElement>(null);
  const tiles = useMemo(
    () =>
      Array.from({ length: N * N }, (_, i) => ({
        col: i % N,
        row: Math.floor(i / N),
      })),
    []
  );
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      const els = gsap.utils.toArray<HTMLElement>(".tile");
      gsap.set(els, {
        x: () => gsap.utils.random(-500, 500),
        y: () => gsap.utils.random(-400, 500),
        rotate: () => gsap.utils.random(-120, 120),
        scale: () => gsap.utils.random(0.2, 0.7),
        opacity: 0,
      });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: scope.current, start: "top top", end: "+=170%", pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true },
      });
      tl.to(els, { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, duration: 1, ease: "power3.out", stagger: { amount: 1.2, from: "random" } })
        .to(".mosaic-grid", { gap: 0, duration: 0.5, ease: "power2.inOut" })
        .fromTo(".mosaic-copy > *", { opacity: 0.1, y: 30 }, { opacity: 1, y: 0, stagger: 0.15, duration: 0.6 }, 0.2);
    }, scope);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={scope} className="blk-peach relative overflow-hidden" aria-labelledby="mosaic-title">
      <div className="mx-auto grid min-h-screen max-w-[1500px] items-center gap-10 px-5 py-24 md:px-10 lg:grid-cols-12">
        <div className="mosaic-copy lg:col-span-5">
          <Eyebrow className="mb-6">Why one company</Eyebrow>
          <h2 id="mosaic-title" className="t-xl !text-[clamp(2.6rem,6vw,6.4rem)]">
            Many pieces.
            <br />
            <span className="serif">One picture.</span>
          </h2>
          <p className="t-lead mt-8 max-w-md opacity-85">
            Investing, trading, financial services and software all depend on the same things: judgement, process and trust.
            Under one roof they sharpen one another.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div
            className="mosaic-grid mx-auto grid aspect-square w-full max-w-[34rem] gap-[3px] lg:max-w-none lg:w-[min(70vh,100%)]"
            style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }}
            role="img"
            aria-label="A photograph of stacked stones and a red sphere, assembled from small square tiles"
          >
            {tiles.map((t, i) => (
              <div
                key={i}
                className="tile img-tone"
                style={{
                  backgroundImage: `url(${img.stones})`,
                  backgroundSize: `${N * 100}% ${N * 100}%`,
                  backgroundPosition: `${(t.col / (N - 1)) * 100}% ${(t.row / (N - 1)) * 100}%`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── STORY ───────── */
function Story() {
  return (
    <section className="px-5 py-28 md:px-10 md:py-44" aria-labelledby="story-title">
      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Tilt max={5}>
              <LensImage
                src={img.wall}
                alt="Rose plaster wall with an arched doorway and a wooden stool"
                className="aspect-[4/5] w-full rounded-t-full"
                zoom={1.9}
                size={180}
              />
            </Tilt>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Eyebrow className="mb-6">Our story</Eyebrow>
          <h2 id="story-title" className="t-xl">
            <Heading as="span" mode="lines" className="block">
              Money and
            </Heading>
            <Heading as="span" mode="lines" delay={0.1} className="block">
              technology are
            </Heading>
            <Heading as="span" mode="lines" delay={0.2} className="serif block text-accent">
              no longer apart.
            </Heading>
          </h2>
          <div className="mt-12 space-y-8">
            <Fade>
              <p className="t-lead opacity-90">
                Arquenox was built on a simple observation: finance runs on software, and good software is shaped by an
                understanding of finance. Rather than treat them as separate worlds, we brought the disciplines together.
              </p>
            </Fade>
            <Fade>
              <p className="t-lead opacity-90">
                Our investment and trading practices apply the same patient, process-led thinking as our engineering teams.
                Our engineers, in turn, build with the realities of risk, reconciliation and regulation in mind.
              </p>
            </Fade>
            <Fade>
              <p className="rounded-lg border border-dashed border-accent p-5 text-accent">
                <span className="mono mb-2 block">[ Editable placeholder ]</span>
                Add your founding story here: when and why the company was started, who started it and what you want it to be
                known for. Only include facts you can stand behind.
              </p>
            </Fade>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── TIMELINE ───────── */
const timeline = [
  { y: "Year 1", t: "One desk, two disciplines", d: "The investment and trading practices begin under a single risk framework, sharing one research process." },
  { y: "Year 2", t: "The studio opens", d: "Clients keep asking who builds the tools we describe. We stop recommending and start shipping." },
  { y: "Year 3", t: "Financial services formalised", d: "Advisory and structuring become a discipline in their own right, with its own documentation standard." },
  { y: "Today", t: "Four practices, one standard", d: "Connected disciplines, a single written standard, and a name that describes the structure rather than the pieces." },
];

function Timeline() {
  return (
    <section className="ambient px-5 py-24 md:px-10 md:py-32" aria-labelledby="time-title">
      <div className="mx-auto max-w-[1500px]">
        <SectionHead
          id="time-title"
          eyebrow="How we got here"
          title="Built one"
          accent="practice at a time."
          aside={<p className="t-lead opacity-80">[ Dates to be confirmed — replace with the real milestones before launch. ]</p>}
        />
        <ol className="border-b hairline" data-stagger="26">
          {timeline.map((t, i) => (
            <li key={t.y} className="group grid gap-4 border-t py-8 hairline md:grid-cols-12 md:items-baseline md:gap-8">
              <span className="mono text-accent md:col-span-2">{t.y}</span>
              <h3 className="t-md !text-[clamp(1.3rem,2.4vw,2.1rem)] md:col-span-4">{t.t}</h3>
              <p className="max-w-xl text-[1rem] leading-relaxed opacity-75 md:col-span-5">{t.d}</p>
              <span className="mono hidden justify-self-end opacity-35 md:col-span-1 md:block">0{i + 1}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── VALUES ───────── */
const values = [
  { w: "Clarity", d: "We explain things plainly — strategies, risks, timelines and prices." },
  { w: "Craft", d: "We care about the details nobody asked for, because they are what last." },
  { w: "Care", d: "We respect risk and we respect the people who trust us with it." },
  { w: "Candour", d: "We say what we know, what we don't and what we would do differently." },
];

function Values() {
  return (
    <section className="blk-deep px-5 py-28 md:px-10 md:py-40" aria-labelledby="val-title">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 flex items-end justify-between">
          <h2 id="val-title" className="t-lg">
            <Heading as="span" mode="lines" className="block">
              What we hold <span className="serif text-accent">to.</span>
            </Heading>
          </h2>
          <span className="mono hidden opacity-60 md:block">Four values</span>
        </div>
        <ul className="border-b hairline">
          {values.map((v, i) => (
            <li key={v.w} className="group relative overflow-hidden border-t hairline">
              <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-[700ms] [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:scale-x-100" />
              <div className="relative flex flex-col gap-3 py-6 transition-colors duration-500 group-hover:text-[#2b1414] md:flex-row md:items-center md:justify-between md:gap-10 md:py-8">
                <div className="flex items-baseline gap-5 md:gap-8">
                  <span className="mono">0{i + 1}</span>
                  <span className="t-mega !text-[clamp(3.4rem,12vw,12rem)] transition-transform duration-700 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:translate-x-6">{v.w}</span>
                </div>
                <p className="t-lead max-w-xs opacity-80 transition-all duration-500 group-hover:opacity-100 md:mr-6">{v.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── FACTS & PEOPLE (clearly editable placeholders) ───────── */
const facts = [
  ["Founded", "[Year]"],
  ["Headquarters", "[City, Country]"],
  ["Legal entity", "[Registered company name]"],
  ["Regulatory status", "[Add details / licences]"],
  ["Team", "[Number & disciplines]"],
  ["Partners", "[Add where applicable]"],
];
const people = [
  { shape: "arch" as const, c: "bg-accent" },
  { shape: "circle" as const, c: "bg-peach" },
  { shape: "quarter" as const, c: "bg-[var(--ink)]" },
  { shape: "pill" as const, c: "bg-amber" },
];

function Facts() {
  return (
    <section className="px-5 py-28 md:px-10 md:py-40" aria-labelledby="facts-title">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 grid gap-6 lg:grid-cols-12">
          <h2 id="facts-title" className="t-xl lg:col-span-8">
            <Heading as="span" mode="lines" className="block">
              The facts,
            </Heading>
            <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
              when you're ready.
            </Heading>
          </h2>
          <p className="t-lead self-end opacity-80 lg:col-span-4">
            We have deliberately left company specifics blank. Replace these placeholders with verified information.
          </p>
        </div>
        <dl className="grid border-l border-t hairline sm:grid-cols-2 lg:grid-cols-3">
          {facts.map(([k, v]) => (
            <div key={k} className="group border-b border-r p-7 transition-colors duration-500 hairline hover:bg-ink hover:text-bg md:p-10">
              <dt className="mono opacity-60">{k}</dt>
              <dd className="t-md mt-10 text-accent !text-[clamp(1.4rem,2.4vw,2.2rem)]">{v}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mono mb-8 mt-24 opacity-60">People — add portraits, names and roles</h3>
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {people.map((p, i) => (
            <li key={i}>
              <div className="relative flex aspect-[3/4] items-end justify-center overflow-hidden rounded-t-full bg-bg2">
                <Shape k={p.shape} className={cn("mb-[18%] h-[42%] w-[56%] transition-transform duration-700 hover:scale-110", p.c)} />
              </div>
              <p className="mt-4 font-semibold">[Name]</p>
              <p className="mono opacity-60">[Role]</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function About() {
  useSeo({
    title: `About — ${BRAND.name}`,
    description: `Who ${BRAND.name} is, how the company works and what it holds itself to.`,
  });
  return (
    <>
      <SectionRail
        targets={[
          { id: "about-title", label: "Overview" },
          { id: "mosaic-title", label: "One company" },
          { id: "story-title", label: "Our story" },
          { id: "time-title", label: "Timeline" },
          { id: "val-title", label: "Values" },
        ]}
      />
      <PageHero />
      <Mosaic />
      <Story />
      <section className="px-5 pt-16 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <ScrollTextFill text="Every piece, load-bearing." className="t-mega !text-[clamp(2.4rem,9.5vw,9.5rem)]" />
        </div>
      </section>
      <HorizontalGallery className="blk-peach py-10" startLabel="The mosaic" endLabel="Four frames" panelClass="max-lg:pb-2">
        {[
          { src: img.stones, cap: "Judgement — balanced deliberately", alt: "Balanced stones" },
          { src: img.wall, cap: "Process — a doorway, not a wall", alt: "Arched doorway in plaster" },
          { src: img.paper, cap: "Craft — models before code", alt: "Folded paper model" },
          { src: img.shadow, cap: "Trust — clear, in plain light", alt: "Palm shadows on a wall" },
        ].map((f) => (
          <figure key={f.cap} className="group">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
              <img
                src={f.src}
                alt={f.alt}
                loading="lazy"
                className="img-tone h-full w-full object-cover transition-transform duration-[1400ms] [transition-timing-function:cubic-bezier(.2,.8,.2,1)] group-hover:scale-105"
              />
            </div>
            <figcaption className="mono mt-4 flex items-center gap-3 opacity-70">
              <span className="h-1 w-1 rounded-full bg-current" />
              {f.cap}
            </figcaption>
          </figure>
        ))}
      </HorizontalGallery>
      <Timeline />
      <Values />
      <MarqueeBand words={["Clarity", "Craft", "Care", "Candour"]} tone="peach" rotate={-1.1} className="py-8" />
      <Facts />
      <CTA title={["Work with", "us."]} kicker="Say hello" />
    </>
  );
}
