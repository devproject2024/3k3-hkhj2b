import { useLayoutEffect, useRef, useState } from "react";
import { Accordion, Btn, Eyebrow, Fade, Heading, MaskImage, Marquee, ScrollWords, SectionHead, Shape, Stats } from "../components/ui";

import { CTA } from "../components/CTA";
import { gsap, reduced, useGsap, whenReady } from "../lib/motion";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";
import { img } from "../assets";
import { cn } from "../utils/cn";
import { ChapterMark, LensImage, MarqueeBand, Tilt, WordFade } from "../components/fx";

/* ───────── HERO: split-screen, arch window ───────── */
function PageHero() {
  const scope = useGsap(() => {
    const tl = gsap.timeline({ paused: true });
    tl.from(".ph-win", { clipPath: "inset(100% 0 0 0)", duration: 1.8, ease: "expo.inOut" }, 0)
      .from(".ph-win img", { scale: 1.5, duration: 2.2, ease: "expo.out" }, 0)
      .from(".ph-shape", { scale: 0, duration: 1.2, ease: "elastic.out(1,0.6)", stagger: 0.1 }, 0.7)
      .from(".ph-fade", { opacity: 0, y: 30, stagger: 0.1, duration: 1, ease: "expo.out" }, 0.8);
    const off = whenReady(() => tl.play());
    gsap.to(".ph-win img", { yPercent: 12, ease: "none", scrollTrigger: { trigger: scope.current, scrub: true, start: "top top", end: "bottom top", invalidateOnRefresh: true } });
    return off;
  });
  return (
    <section ref={scope} className="relative overflow-hidden px-5 pb-16 pt-32 md:px-10 lg:min-h-screen lg:pb-10" aria-labelledby="inv-title">
      <div className="mx-auto grid max-w-[1500px] items-center gap-12 lg:min-h-[calc(100vh-10rem)] lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-7">
          <Eyebrow className="ph-fade mb-8" scramble>
            01 — Investment
          </Eyebrow>
          <h1 id="inv-title" className="t-xl !text-[clamp(3rem,8.6vw,9.4rem)]">
            <Heading as="span" mode="chars" scroll={false} className="block">
              Patient capital,
            </Heading>
            <Heading as="span" mode="chars" scroll={false} delay={0.15} className="block">
              placed with
            </Heading>
            <Heading as="span" mode="chars" scroll={false} delay={0.3} className="serif block text-accent !text-[1.12em]">
              intent.
            </Heading>
          </h1>
          <p className="ph-fade t-lead mt-10 max-w-xl opacity-85">
            Arquenox invests with structure and a long view — in businesses, in portfolios and in the long-term financial plans
            of the people we work with.
          </p>
          <div className="ph-fade mt-10 flex flex-wrap gap-3">
            <Btn to="/contact" size="lg">
              Discuss an opportunity
            </Btn>
            <Btn to="/about" variant="secondary" size="lg">
              How we think
            </Btn>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <Tilt max={7}>
            <div className="ph-win relative aspect-[2/3] w-full overflow-hidden rounded-t-full lg:max-h-[78vh] lg:w-auto lg:ml-auto">
              <LensImage
                src={img.arch}
                alt="Curved terracotta architecture lit by golden-hour sun"
                className="h-full w-full"
                zoom={2}
                size={190}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
              />
            </div>
          </Tilt>
          <Shape k="circle" className="ph-shape absolute -left-6 bottom-[22%] h-20 w-20 bg-accent md:h-28 md:w-28" />
          <Shape k="quarter2" className="ph-shape absolute -right-3 top-[30%] h-16 w-16 bg-amber md:h-24 md:w-24" />
          <span
            aria-hidden="true"
            className="ph-shape absolute -left-10 top-10 hidden h-24 w-24 animate-[spin-slow_30s_linear_infinite] rounded-full border border-dashed border-current opacity-20 lg:block"
          />
        </div>
      </div>
      <div className="relative mx-auto mt-16 hidden max-w-[1500px] items-center justify-between border-t pt-6 hairline md:flex">
        <span className="mono opacity-50">Patient capital · Placed with intent</span>
        <span className="mono flex items-center gap-3 opacity-60">
          Scroll
          <span className="relative block h-10 w-px overflow-hidden bg-line">
            <span className="absolute inset-x-0 top-0 h-4 animate-[scroll-line_1.9s_cubic-bezier(.7,0,.2,1)_infinite] bg-accent" />
          </span>
        </span>
      </div>
      <style>{`@keyframes scroll-line{0%{transform:translateY(-100%)}100%{transform:translateY(280%)}}`}</style>
    </section>
  );
}

/* ───────── MORPHING FOCUS AREAS ───────── */
const SHAPES = [
  "M200 40 C288 40 360 112 360 200 C360 288 288 360 200 360 C112 360 40 288 40 200 C40 112 112 40 200 40 Z",
  "M200 30 C290 30 360 80 360 200 C360 370 330 370 200 370 C70 370 40 370 40 200 C40 80 110 30 200 30 Z",
  "M200 20 C300 70 350 130 350 200 C350 290 290 340 200 380 C110 340 50 290 50 200 C50 130 100 70 200 20 Z",
  "M200 30 C330 30 370 70 370 200 C370 330 330 370 200 370 C70 370 30 330 30 200 C30 70 70 30 200 30 Z",
];
const areas = [
  {
    t: "Direct & private investments",
    d: "Selective investments in businesses and assets where we can contribute judgement as well as capital. We look for clear structures, aligned partners and transparent terms.",
    image: img.arch,
    tags: ["Opportunity selection", "Structuring", "Partner alignment"],
  },
  {
    t: "Portfolio strategy",
    d: "Long-term portfolio construction guided by objectives, time horizon and tolerance for risk — documented in plain language and reviewed on a regular rhythm.",
    image: img.stones,
    tags: ["Objectives", "Allocation", "Regular review"],
  },
  {
    t: "Financial services",
    d: "Advisory, structuring and financial planning support for clients and partners. [Describe your service scope here and add regulatory status once confirmed.]",
    image: img.wall,
    tags: ["Advisory", "Planning", "Structuring"],
  },
  {
    t: "Stewardship",
    d: "Once capital is committed the work continues — monitoring, honest reporting and constructive engagement with the people we have backed.",
    image: img.stairs,
    tags: ["Monitoring", "Reporting", "Engagement"],
  },
];

function Focus() {
  const [i, setI] = useState(0);
  const pathRef = useRef<SVGPathElement>(null);
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduced()) {
      pathRef.current?.setAttribute("d", SHAPES[i]);
      return;
    }
    gsap.to(pathRef.current, { attr: { d: SHAPES[i] }, duration: 1.1, ease: "elastic.out(1,0.7)" });
    gsap.fromTo(".focus-copy", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "expo.out" });
  }, [i]);
  return (
    <section className="blk-bg2 relative px-5 py-28 md:px-10 md:py-40" aria-labelledby="focus-title">
      <ChapterMark n="01" label="Focus" className="right-2 top-4 md:right-8" />
      <div className="relative mx-auto max-w-[1500px]">
        <Eyebrow className="mb-6">What we do</Eyebrow>
        <h2 id="focus-title" className="t-xl mb-16 md:mb-24">
          <Heading as="span" mode="lines" className="block">
            Four ways we
          </Heading>
          <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
            put capital to work.
          </Heading>
        </h2>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div role="tablist" aria-label="Investment focus areas" className="lg:col-span-6">
            {areas.map((a, n) => (
              <button
                key={a.t}
                role="tab"
                id={`tab-${n}`}
                aria-selected={i === n}
                aria-controls="focus-panel"
                onClick={() => setI(n)}
                onMouseEnter={() => setI(n)}
                className={cn(
                  "group relative flex w-full items-baseline gap-5 border-t py-5 text-left transition-all duration-500 hairline last:border-b md:py-7",
                  i === n ? "pl-4 opacity-100" : "opacity-45 hover:pl-2 hover:opacity-80"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-0 h-full w-[2px] origin-top bg-accent transition-transform duration-500",
                    i === n ? "scale-y-100" : "scale-y-0"
                  )}
                />
                <span className={cn("mono w-8 transition-colors duration-300", i === n ? "text-accent" : "group-hover:text-accent")}>
                  0{n + 1}
                </span>
                <span className="t-md !text-[clamp(1.5rem,3vw,2.8rem)] transition-transform duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:translate-x-1">
                  {a.t}
                </span>
              </button>
            ))}
          </div>
          <div id="focus-panel" role="tabpanel" aria-labelledby={`tab-${i}`} className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[28rem]">
              <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible" role="img" aria-label={areas[i].t}>
                <defs>
                  <clipPath id="focus-clip">
                    <path ref={pathRef} d={SHAPES[0]} />
                  </clipPath>
                </defs>
                <g clipPath="url(#focus-clip)">
                  {areas.map((a, n) => (
                    <image
                      key={a.t}
                      href={a.image}
                      x="-40"
                      y="-40"
                      width="480"
                      height="480"
                      preserveAspectRatio="xMidYMid slice"
                      style={{ opacity: i === n ? 1 : 0, transition: "opacity .8s ease" }}
                    />
                  ))}
                </g>
              </svg>
            </div>
            <div className="focus-copy mt-8 max-w-lg lg:ml-8">
              <p className="t-lead">{areas[i].d}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {areas[i].tags.map((t) => (
                  <li key={t} className="mono rounded-md border border-line px-3 py-1.5">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── ALLOCATION DONUT — interactive, no chart library ───────── */
const ALLOC = [
  { k: "Operating businesses", v: 34, c: "var(--accent)" },
  { k: "Public markets", v: 26, c: "var(--ink)" },
  { k: "Real assets", v: 22, c: "var(--peach)" },
  { k: "Reserve", v: 18, c: "color-mix(in srgb, var(--ink) 40%, transparent)" },
];

function Allocation() {
  const [hover, setHover] = useState<number | null>(null);
  const R = 54;
  const C = 2 * Math.PI * R;
  let acc = 0;
  const segs = ALLOC.map((a, i) => {
    const len = (a.v / 100) * C;
    const seg = { ...a, len, off: acc, i };
    acc += len;
    return seg;
  });
  const shown = hover == null ? null : ALLOC[hover];

  return (
    <section id="allocation" className="blk-peach relative overflow-hidden px-5 py-24 md:px-10 md:py-32" aria-labelledby="alloc-title">
      <div className="relative mx-auto grid max-w-[1500px] items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-6" scramble>
            Shape of the book
          </Eyebrow>
          <h2 id="alloc-title" className="t-xl">
            <Heading as="span" mode="lines" className="block">
              Balanced on
            </Heading>
            <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
              purpose, not fashion.
            </Heading>
          </h2>
          <p className="t-lead mt-8 max-w-md opacity-85">
            Illustrative allocation across four sleeves. Point at a sleeve to see its share. Each band has a written reason for
            existing and a defined job to do.
          </p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="flex flex-col items-center gap-10 sm:flex-row sm:justify-center">
            <div className="relative shrink-0">
              <svg viewBox="0 0 140 140" className="h-56 w-56 -rotate-90" role="img" aria-label="Illustrative allocation donut chart">
                <circle cx="70" cy="70" r={R} fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 6" opacity="0.25" />
                {segs.map((sg) => (
                  <circle
                    key={sg.k}
                    cx="70"
                    cy="70"
                    r={R}
                    fill="none"
                    stroke={sg.c}
                    strokeWidth={hover === sg.i ? 22 : 16}
                    strokeDasharray={`${sg.len} ${C - sg.len}`}
                    strokeDashoffset={-sg.off}
                    className="cursor-pointer transition-all duration-500 outline-none"
                    style={{ opacity: hover == null || hover === sg.i ? 1 : 0.3 }}
                    onMouseEnter={() => setHover(sg.i)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(sg.i)}
                    onBlur={() => setHover(null)}
                    tabIndex={0}
                  />
                ))}
              </svg>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl leading-none tracking-tight">{shown ? `${shown.v}%` : "100%"}</span>
                <span className="mono mt-2 max-w-[7rem] text-center text-[0.6rem] leading-snug opacity-60">
                  {shown ? shown.k : "Four sleeves"}
                </span>
              </div>
            </div>
            <ul className="w-full max-w-xs">
              {ALLOC.map((a, i) => (
                <li
                  key={a.k}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(null)}
                  className={cn(
                    "group flex items-center justify-between gap-4 border-b border-current/15 py-3 transition-all duration-500",
                    hover === i ? "translate-x-1 opacity-100" : "opacity-80"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-500 group-hover:scale-125"
                      style={{ background: a.c }}
                    />
                    <span className="text-[0.95rem]">{a.k}</span>
                  </span>
                  <span className="mono opacity-70">{a.v}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── STACKING PROCESS CARDS ───────── */
const steps = [
  { n: "01", t: "Understand", cls: "blk-peach", d: "We begin by listening — to your objectives, your constraints and your appetite for risk. Nothing is proposed until the question is clearly framed.", pts: ["Objectives & horizon", "Constraints", "Risk appetite"] },
  { n: "02", t: "Structure", cls: "blk-accent", d: "We design the route: how capital will be deployed, under what terms and with which safeguards. Every structure is written down in plain language.", pts: ["Terms & safeguards", "Documentation", "Review points"] },
  { n: "03", t: "Deploy", cls: "blk-deep", d: "Capital is committed deliberately and in stages where appropriate. We favour clear decisions over rushed ones.", pts: ["Staged commitment", "Clear decision rights", "Aligned partners"] },
  { n: "04", t: "Steward", cls: "blk-bg2 border hairline", d: "We stay close after the decision: monitoring, reporting and being available when circumstances change.", pts: ["Monitoring", "Honest reporting", "Course corrections"] },
];

function Process() {
  const scope = useGsap(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".proc-card");
    cards.forEach((c, i) => {
      if (i === cards.length - 1) return;
      gsap.to(c, {
        scale: 0.93,
        filter: "brightness(0.8)",
        ease: "none",
        scrollTrigger: { trigger: cards[i + 1], start: "top 90%", end: "top 15%", scrub: true, invalidateOnRefresh: true },
      });
    });
  });
  return (
    <section ref={scope} className="px-5 py-28 md:px-10 md:py-40" aria-labelledby="proc-title">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <h2 id="proc-title" className="t-xl">
            <Heading as="span" mode="lines" className="block">
              A deliberate
            </Heading>
            <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
              four-step process.
            </Heading>
          </h2>
          <div className="flex flex-col items-start gap-4">
            <p className="t-lead max-w-sm opacity-80">The same rhythm whether the mandate is a single opportunity or a lifetime plan.</p>
            <span className="mono flex items-center gap-2 opacity-50">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              Four stages, stacked
            </span>
          </div>
        </div>
        <div className="relative">
          {steps.map((s, i) => (
            <article
              key={s.n}
              className={cn(
                "proc-card sweep sticky mb-6 grid min-h-[26rem] origin-top gap-8 overflow-hidden rounded-[1.6rem] p-7 md:min-h-[32rem] md:p-12 lg:grid-cols-12 lg:rounded-[2.4rem]",
                s.cls
              )}
              style={{ top: `${6 + i * 1.6}rem` }}
            >
              <div className="flex flex-col justify-between lg:col-span-7">
                <span className="outline-text font-display text-[clamp(5rem,13vw,13rem)] font-[800] leading-[0.8]" style={{ fontStretch: "75%" }}>
                  {s.n}
                </span>
                <h3 className="t-xl !text-[clamp(2.4rem,6vw,6rem)]">{s.t}</h3>
              </div>
              <div className="flex flex-col justify-end gap-8 lg:col-span-5">
                <p className="t-lead opacity-90">{s.d}</p>
                <ul>
                  {s.pts.map((p, j) => (
                    <li key={p} className="mono flex gap-4 border-t hairline py-3">
                      <span className="opacity-60">0{j + 1}</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Investment() {
  useSeo({
    title: `Investment — ${BRAND.name}`,
    description: "Patient, structured capital: direct and private investments, long-horizon portfolio strategy and ongoing stewardship.",
  });
  return (
    <>
      <PageHero />
      <section className="px-5 py-14 md:px-10" aria-label="Investment at a glance">
        <div className="mx-auto max-w-[1500px]">
          <Stats
            items={[
              { n: "Long", label: "Horizon", sub: "Third year, not third week" },
              { n: "1", label: "Written mandate", sub: "Before capital moves" },
              { n: "4", label: "Focus areas", sub: "Each with its own terms" },
              { n: "Quarterly", label: "Reporting", sub: "Plus material updates" },
            ]}
          />
        </div>
      </section>
      <Marquee
        className="border-y hairline py-5"
        items={["Direct investments", "Portfolio strategy", "Financial services", "Stewardship"]}
        itemClass="t-lg !font-semibold"
        speed={55}
        direction={-1}
      />
      <section className="px-5 py-28 md:px-10 md:py-44">
        <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-12">
          <Eyebrow className="lg:col-span-3">Our view</Eyebrow>
          <div className="lg:col-span-9">
            <ScrollWords
              className="font-display text-[clamp(2rem,5vw,5.2rem)] font-[600] leading-[1.05] tracking-[-0.035em]"
              tokens={[
                "We invest the way architects build: foundations first,",
                { img: img.paper, alt: "Folded paper structures" },
                "materials chosen with care, and a clear view of how the structure will age.",
              ]}
            />
          </div>
        </div>
        <div className="mx-auto mt-24 grid max-w-[1500px] items-end gap-8 md:grid-cols-12">
          <MaskImage src={img.stones} alt="Balanced stones and a red sphere on a travertine plinth" className="aspect-[4/5] rounded-t-full md:col-span-4 md:col-start-2" parallax={10} reveal="up" />
          <MaskImage src={img.shadow} alt="Palm shadows across a peach wall" className="aspect-square md:col-span-3 md:col-start-7 md:-mb-16" parallax={14} reveal="left" />
          <Fade className="md:col-span-3 md:col-start-10" delay={0.2}>
            <p className="mono mb-3 text-accent">Our promise</p>
            <WordFade className="t-lead">
              We will always explain what we are doing, why we are doing it and what could go wrong before capital moves.
            </WordFade>
          </Fade>
        </div>
      </section>
      <Focus />
      <Allocation />
      <MarqueeBand words={["Understand", "Structure", "Deploy", "Steward"]} tone="accent" rotate={-1} className="py-8" />
      <Process />
      <section className="px-5 pb-24 md:px-10">
        <div className="mx-auto max-w-[1500px] border-t hairline pt-8">
          <p className="mono max-w-4xl normal-case leading-relaxed tracking-normal opacity-60">
            Important: investing involves risk, including the possible loss of capital. Past performance is not a guide to
            future results. Nothing on this page is investment advice or an offer. [Add firm name, regulatory status and
            required disclosures before launch.]
          </p>
        </div>
      </section>
      <section className="blk-bg2 px-5 py-24 md:px-10" aria-labelledby="inv-faq-title">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead id="inv-faq-title" title="Before you" accent="commit." eyebrow="Questions" />
          </div>
          <div className="lg:col-span-7">
            <Accordion
              items={[
                {
                  q: "How is a mandate structured?",
                  a: "Every mandate begins with a written document: objectives, horizon, loss tolerance, reporting cadence and fees. Nothing moves until that is agreed.",
                },
                {
                  q: "How often will I hear from you?",
                  a: "At least quarterly, in writing, plus immediately when something material changes. You also have a direct line to the partner who owns your mandate.",
                },
                {
                  q: "Is there a lock-in?",
                  a: "Where the underlying asset requires one, we say so up front and show it in the terms. We would rather explain a constraint than discover it later.",
                },
                {
                  q: "What is the minimum?",
                  a: "It depends on structure rather than a headline figure. Tell us what you are considering and we will be straight about whether it fits.",
                },
              ]}
            />
          </div>
        </div>
      </section>
      <CTA title={["Invest with", "intention."]} kicker="Begin an investment conversation" />
    </>
  );
}
