import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Accordion, Btn, Eyebrow, Heading, Marquee, RuleList, ScrollWords, SectionHead, Shape, Stats } from "../components/ui";
import { CTA } from "../components/CTA";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";
import { gsap, reduced, useGsap, whenReady } from "../lib/motion";
import { Dial } from "../components/brand/Dial";
import { ChapterMark, LensImage, MarqueeBand, SectionRail, WordFade } from "../components/fx";
import { img } from "../assets";
import { cn } from "../utils/cn";

/* ───────── HERO ───────── */
function PageHero() {
  const scope = useGsap(() => {
    const tl = gsap.timeline({ paused: true });
    tl.from(".th-win", { clipPath: "inset(0 0 100% 0)", duration: 1.6, ease: "expo.inOut" }, 0.15)
      .from(".th-win img", { scale: 1.5, duration: 2, ease: "expo.out" }, 0.15)
      .from(".th-rib", { yPercent: 140, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.12 }, 0.6)
      .from(".th-fade", { opacity: 0, y: 28, stagger: 0.1, duration: 1, ease: "expo.out" }, 0.8);
    const off = whenReady(() => tl.play());
    gsap.to(".th-win img", {
      yPercent: 10,
      ease: "none",
      scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
    });
    return off;
  });

  return (
    <section ref={scope} className="blk-deep relative overflow-hidden pb-8 pt-32 md:pt-36" aria-labelledby="trd-title">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="th-fade flex flex-wrap items-center justify-between gap-4">
          <Eyebrow>02 — Trading</Eyebrow>
          <span className="mono hidden opacity-60 md:block">Process · Risk · Execution · Review</span>
        </div>
        <div className="mt-8 grid items-end gap-10 lg:mt-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 id="trd-title" className="t-xl !text-[clamp(3rem,8.6vw,9rem)]">
              <Heading as="span" mode="chars" scroll={false} className="block">
                Markets, met
              </Heading>
              <Heading as="span" mode="chars" scroll={false} delay={0.15} className="serif block text-accent !text-[1.1em]">
                with discipline.
              </Heading>
            </h1>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <p className="th-fade t-lead opacity-85">
                Our trading practice is built on process — defined risk before every position, rigorous research behind every
                view and honest review after every session.
              </p>
              <div className="th-fade flex flex-wrap gap-3">
                <Btn to="/contact" variant="light" size="lg">
                  Talk to the desk
                </Btn>
                <Btn to="/research" variant="ghost-light" size="lg">
                  Read research
                </Btn>
              </div>
            </div>
          </div>
          <div className="relative lg:col-span-4 lg:col-start-9">
            <div className="th-win relative aspect-[5/6] w-full overflow-hidden rounded-t-full">
              <LensImage src={img.silk} alt="Orange silk caught in the wind" className="h-full w-full" zoom={2.2} size={170} />
            </div>
            <Shape k="circle" className="absolute -left-5 bottom-16 h-16 w-16 bg-accent md:h-20 md:w-20" />
          </div>
        </div>
      </div>

      {/* crossing ribbons */}
      <div className="relative z-10 mt-14 h-[8.5rem] overflow-hidden md:h-[11rem]" aria-hidden="true">
        <div className="th-rib absolute inset-x-[-5%] top-[38%] -rotate-[3deg] bg-accent py-2 text-[#2b1414]">
          <Marquee items={["Execution", "Risk", "Research", "Access", "Review"]} itemClass="t-lg !font-bold" speed={36} sepClass="text-current opacity-50" skew={false} />
        </div>
        <div className="th-rib absolute inset-x-[-5%] top-[10%] rotate-[2deg] bg-[#f6f0e8] py-2 text-[#2b1414]">
          <Marquee items={["Process over prediction", "Size to survive", "Define the exit"]} itemClass="t-lg !font-bold" speed={44} direction={-1} sepClass="text-accent" skew={false} />
        </div>
      </div>
    </section>
  );
}

/* ───────── THE BOOK — what we trade ───────── */
const books = [
  { t: "Listed equities", d: "Liquid, researched single names and index exposure with defined invalidation levels.", risk: "Medium" },
  { t: "Futures & options", d: "Structured exposure where the payoff can be stated in advance and the tail is bounded.", risk: "Medium–high" },
  { t: "Currencies", d: "Macro-driven positions, sized small and reviewed daily against the underlying thesis.", risk: "Medium" },
  { t: "Rates & credit", d: "Carry and curve positions taken only where the liability profile of the book allows.", risk: "Low–medium" },
];

function Book() {
  return (
    <section className="relative px-5 py-24 md:px-10 md:py-32" aria-labelledby="book-title">
      <ChapterMark n="02" label="The book" className="right-2 top-4 md:right-8" />
      <div className="relative mx-auto max-w-[1500px]">
        <SectionHead
          id="book-title"
          eyebrow="The book"
          title="What we"
          accent="actually trade."
          aside={
            <p className="t-lead opacity-80">
              Four books, one risk framework. Nothing is added to the book that cannot be explained in a paragraph and closed in
              a day if it has to be.
            </p>
          }
        />
        <div className="grid gap-4 md:grid-cols-2" data-stagger="40">
          {books.map((b, i) => (
            <article key={b.t} className="lift group relative overflow-hidden rounded-[1.4rem] border bg-surface p-7 hairline md:p-9">
              <div className="flex items-start justify-between gap-4">
                <span className="mono opacity-55">0{i + 1}</span>
                <span className="mono rounded-md border border-line px-2 py-1 opacity-70">{b.risk} risk</span>
              </div>
              <h3 className="t-md mt-8 !text-[clamp(1.35rem,2.4vw,2rem)]">{b.t}</h3>
              <p className="mt-3 max-w-md text-[0.98rem] leading-relaxed opacity-75">{b.d}</p>
              <Shape k={(["quarter", "quarter2", "quarter3", "quarter4"] as const)[i]} className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 bg-accent/10 transition-transform duration-700 group-hover:scale-125" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── RISK LADDER — how a position is sized ───────── */
function Ladder() {
  const scope = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".lad-row").forEach((row, i) => {
        gsap.fromTo(
          row.querySelector(".lad-bar"),
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.3,
            ease: "expo.out",
            delay: i * 0.08,
            scrollTrigger: { trigger: row, start: "top 88%", once: true, invalidateOnRefresh: true },
          }
        );
        gsap.fromTo(
          row.querySelectorAll(".lad-txt"),
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: row, start: "top 90%", once: true, invalidateOnRefresh: true } }
        );
      });
    }, scope);
    return () => ctx.revert();
  }, []);

  const rows = [
    { k: "Maximum loss per idea", v: "1.0% of book", w: 100 },
    { k: "Daily stop", v: "0.6% of book", w: 60 },
    { k: "Correlated exposure cap", v: "4.0% of book", w: 85 },
    { k: "Holding horizon", v: "Days, not months", w: 35 },
    { k: "Review cadence", v: "Every session", w: 100 },
  ];

  return (
    <section id="ladder" ref={scope} className="blk-bg2 px-5 py-24 md:px-10 md:py-32" aria-labelledby="ladder-title">
      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-6">Risk ladder</Eyebrow>
          <h2 id="ladder-title" className="t-xl">
            <Heading as="span" mode="lines" className="block">
              The size is
            </Heading>
            <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
              the decision.
            </Heading>
          </h2>
          <WordFade className="t-lead mt-8 max-w-md opacity-90">
            Before a single instrument is chosen, the loss is fixed. These are the limits the desk works to they are shared, written down and not negotiable mid-session.
          </WordFade>
          <div className="mt-10">
            <Btn to="/contact" variant="outline">
              Ask about the framework
            </Btn>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <ul>
            {rows.map((r) => (
              <li key={r.k} className="lad-row border-t border-line py-5">
                <div className="lad-txt flex items-baseline justify-between gap-4">
                  <span className="t-md !text-[clamp(1.05rem,1.7vw,1.35rem)]">{r.k}</span>
                  <span className="mono whitespace-nowrap text-accent">{r.v}</span>
                </div>
                <div className="mt-4 h-[3px] w-full overflow-hidden bg-line">
                  <div className="lad-bar h-full origin-left bg-accent" style={{ width: `${r.w}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mono mt-6 leading-relaxed opacity-50">
            Illustrative limits for this website. [Replace with your actual framework before launch.]
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────── SESSION CLOCK — a pinned, scrubbed trading day ───────── */
const PHASES = [
  { t: "05:30", h: "Pre-open review", d: "Positions, overnight news, gap risk and the day's permitted exposures." },
  { t: "09:15", h: "Open", d: "The first hour belongs to observation. No size into an unclear print." },
  { t: "12:00", h: "Midday", d: "Liquidity thins. We reduce participation and protect what is working." },
  { t: "15:15", h: "Close", d: "Reconcile, flatten what should not carry, and write the day down." },
  { t: "17:00", h: "Review", d: "Every fill explained. Every deviation from plan given a reason." },
];

function SessionClock() {
  const scope = useRef<HTMLElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const [step, setStep] = useState(0);

  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: scope.current,
        start: "top top",
        end: "+=220%",
        pin: ".clock-pin",
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setStep(Math.min(PHASES.length - 1, Math.floor(self.progress * PHASES.length)));
          if (dot.current) gsap.set(dot.current, { left: `${self.progress * 100}%` });
        },
      });
    }, scope);
    return () => ctx.revert();
  }, []);

  const now = PHASES[step];

  return (
    <section ref={scope} id="clock" className="blk-ink relative overflow-hidden text-[#f6f0e8]" aria-labelledby="clock-title">
      <div className="clock-pin flex min-h-screen flex-col justify-center px-5 py-24 md:px-10">
        <div className="mx-auto w-full max-w-[1500px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow className="mb-5">The session</Eyebrow>
              <h2 id="clock-title" className="t-xl max-w-3xl">
                One day, <span className="serif text-[#ffb397]">five movements.</span>
              </h2>
            </div>
            <p className="mono max-w-xs text-[0.68rem] uppercase leading-relaxed opacity-55">
              Scroll to walk the trading day
            </p>
          </div>

          <div className="relative mt-16 h-px w-full bg-white/15">
            <span className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent to-accent/20 transition-[width] duration-500" style={{ width: `${((step + 0.5) / PHASES.length) * 100}%` }} />
            <span
              ref={dot}
              className="absolute -top-[7px] h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#f6f0e8] bg-accent shadow-[0_0_0_6px_rgb(234_95_34/0.18)]"
              style={{ left: "10%" }}
            />
          </div>

          <div className="mt-6 grid grid-cols-5">
            {PHASES.map((p, i) => (
              <button
                key={p.t}
                type="button"
                onClick={() => setStep(i)}
                className={cn(
                  "mono text-left text-[0.62rem] uppercase tracking-[0.16em] transition-opacity duration-500 md:text-[0.72rem]",
                  i === step ? "opacity-100" : "opacity-40 hover:opacity-70"
                )}
              >
                {p.t}
              </button>
            ))}
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-12 md:items-start">
            <div key={now.t} className="md:col-span-7">
              <p className="mono text-[0.68rem] uppercase tracking-[0.2em] text-[#ffb397]">{now.t} — IST</p>
              <h3 className="mt-4 text-4xl leading-[0.98] tracking-tight md:text-6xl">{now.h}</h3>
              <p className="t-lead mt-6 max-w-lg opacity-80">{now.d}</p>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <div className="grid grid-cols-5 gap-1" aria-hidden="true">
                {PHASES.map((p, i) => (
                  <span
                    key={p.t}
                    className={cn("h-24 rounded-sm transition-all duration-700", i <= step ? "bg-accent/80" : "bg-white/10")}
                  />
                ))}
              </div>
              <p className="mono mt-4 text-[0.62rem] uppercase tracking-[0.16em] opacity-50">
                Movement {step + 1} of {PHASES.length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── DISCIPLINES — the old four-block section, tightened ───────── */
const disciplines = [
  {
    n: "01",
    t: "Execution",
    d: "Orders are worked with a plan: size, limit, invalidation. No discretionary additions after the fact.",
    pts: ["Pre-trade checklist", "Measured slippage", "Post-trade note"],
  },
  {
    n: "02",
    t: "Risk",
    d: "A single framework governs every book. Limits are set in the morning and hold until the close.",
    pts: ["Loss tolerance", "Correlation caps", "Daily review"],
  },
  {
    n: "03",
    t: "Research",
    d: "Views are written before they are sized. A thesis that cannot be falsified is not a thesis.",
    pts: ["Written theses", "Falsification points", "Weekly review"],
  },
  {
    n: "04",
    t: "Access",
    d: "We choose venues and counterparties for reliability, not for rebates.",
    pts: ["Diversified venues", "Counterparty review", "Best execution"],
  },
];

function Disciplines() {
  return (
    <section id="disciplines" className="px-5 py-24 md:px-10 md:py-32" aria-labelledby="disc-title">
      <div className="mx-auto max-w-[1500px]">
        <SectionHead
          id="disc-title"
          eyebrow="Four disciplines"
          title="How the desk"
          accent="actually runs."
          aside={<p className="t-lead opacity-80">Repeatable steps, in the same order, every session. The order is the edge.</p>}
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" data-stagger="55">
          {disciplines.map((d, i) => (
            <article key={d.n} className="lift group relative flex flex-col overflow-hidden rounded-[1.4rem] border bg-surface p-7 hairline">
              <div className="flex items-center justify-between">
                <span className="font-display text-[3rem] font-[800] leading-none tracking-[-0.05em] text-accent opacity-30" style={{ fontStretch: "78%" }}>
                  {d.n}
                </span>
                <Dial progress={(i + 1) / 4} className="h-10 w-10 text-[var(--ink)] opacity-80 transition-transform duration-700 group-hover:rotate-45" />
              </div>
              <h3 className="t-md mt-10 !text-[1.4rem]">{d.t}</h3>
              <p className="mt-3 text-[0.96rem] leading-relaxed opacity-75">{d.d}</p>
              <RuleList className="mt-6" items={d.pts} numbered={false} dot="current" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── SESSION — typographic scroll lines ───────── */
const rules = ["Define the loss before the trade.", "Size every position to survive being wrong.", "Review everything — especially the wins."];

function Risk() {
  const scope = useGsap(() => {
    gsap.utils.toArray<HTMLElement>(".rule").forEach((r, i) => {
      gsap.fromTo(
        r,
        { xPercent: i % 2 ? -12 : 12 },
        { xPercent: i % 2 ? 5 : -5, ease: "none", scrollTrigger: { trigger: r, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } }
      );
    });
  });
  return (
    <section ref={scope} className="blk-accent overflow-hidden py-28 md:py-44" aria-labelledby="risk-title">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <Eyebrow className="mb-4">Risk first</Eyebrow>
        <h2 id="risk-title" className="sr-only">
          Three rules of risk
        </h2>
      </div>
      <ol className="mt-10 flex flex-col gap-4 md:gap-8">
        {rules.map((r, i) => (
          <li key={r} className="rule whitespace-nowrap pl-5 md:pl-10">
            <span className="mono mr-6 align-top">0{i + 1}</span>
            <span className={cn("t-xl !text-[clamp(2.6rem,8.4vw,9rem)]", i === 1 && "serif")}>{r}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ───────── SESSION RHYTHM ───────── */
const moves = [
  { t: "Open", d: "Positions and overnight risk are reviewed before anything is added. The day starts from the book, not from the news." },
  { t: "Research", d: "Written notes only. A view that cannot be expressed in a paragraph with a falsification point is not traded." },
  { t: "Execute", d: "Orders are worked according to the plan made at the open, with slippage measured rather than assumed." },
  { t: "Review", d: "Every session ends with a written review — including the wins, which are the easiest place to learn the wrong lesson." },
];

function Session() {
  return (
    <section id="session" className="px-5 py-24 md:px-10 md:py-32" aria-labelledby="sess-title">
      <div className="mx-auto max-w-[1500px]">
        <SectionHead
          id="sess-title"
          eyebrow="The rhythm"
          title="A session, in four"
          accent="movements."
          aside={<p className="t-lead opacity-80">The same shape every day. Repeatability is what makes the exceptions visible.</p>}
        />
        <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" data-stagger="55">
          {moves.map((m, i) => (
            <li key={m.t} className="lift relative overflow-hidden rounded-[1.4rem] border bg-surface p-7 hairline">
              <div className="flex items-center gap-3">
                <span className="mono text-accent">0{i + 1}</span>
                <span className="h-px flex-1 bg-line" />
                <ArrowRight size={16} className="opacity-50" aria-hidden="true" />
              </div>
              <h3 className="t-md mt-6 !text-[1.5rem]">{m.t}</h3>
              <p className="mt-3 text-[0.96rem] leading-relaxed opacity-75">{m.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function Trading() {
  useSeo({
    title: `Trading — ${BRAND.name}`,
    description:
      "Disciplined, risk-first participation in liquid markets — defined risk before every position and an honest review after every session.",
  });

  return (
    <>
      <SectionRail
        targets={[
          { id: "trd-title", label: "Overview" },
          { id: "book-title", label: "The book" },
          { id: "ladder", label: "Risk ladder" },
          { id: "disciplines", label: "Disciplines" },
          { id: "clock", label: "The day" },
          { id: "session", label: "The session" },
        ]}
      />
      <PageHero />
      <section className="px-5 py-16 md:px-10" aria-label="The desk at a glance">
        <div className="mx-auto max-w-[1500px]">
          <Stats
            items={[
              { n: "04", label: "Books", sub: "Equities, derivatives, FX, rates" },
              { n: "1.0%", label: "Max loss / idea", sub: "Of book, before entry" },
              { n: "Daily", label: "Review", sub: "Written, including wins" },
              { n: "0", label: "Verbal mandates", sub: "Everything documented" },
            ]}
          />
        </div>
      </section>
      <Book />
      <Ladder />
      <SessionClock />
      <Disciplines />
      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1500px]">
          <ScrollWords
            className="font-display text-[clamp(1.9rem,4.6vw,4.6rem)] font-[600] leading-[1.06] tracking-[-0.035em]"
            tokens={[
              "Prediction is not the job. The job is to be",
              { img: img.silk, alt: "Orange silk in motion" },
              "roughly right, sized to survive being wrong, and honest in the review.",
            ]}
          />
        </div>
      </section>
      <MarqueeBand words={["Process", "Risk", "Execution", "Research", "Review"]} tone="peach" rotate={-0.8} className="py-6" />
      <Session />
      <section className="blk-bg2 px-5 py-24 md:px-10" aria-labelledby="trd-faq-title">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHead id="trd-faq-title" eyebrow="Questions" title="Before you" accent="bring a market." />
          </div>
          <div className="lg:col-span-7">
            <Accordion
              items={[
                {
                  q: "Do you take client orders?",
                  a: "No. Our trading practice manages the firm's own book. Client mandates sit with the investment practice and are governed by a separate agreement.",
                },
                {
                  q: "Can I see positions or performance?",
                  a: "Not publicly. Selective disclosure of a live book is neither useful nor fair; we discuss process rather than positions.",
                },
                {
                  q: "How do you handle a losing run?",
                  a: "Sizes come down automatically as drawdown increases. The review is written the same day, and the framework is not changed mid-run.",
                },
                {
                  q: "Where does research go?",
                  a: "Into the research notes published on this site, minus anything that would disclose a live position.",
                },
              ]}
            />
          </div>
        </div>
      </section>
      <Risk />
      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1500px] border-t hairline pt-8">
          <p className="mono max-w-4xl normal-case leading-relaxed tracking-normal opacity-60">
            Important: trading financial instruments carries a high level of risk and can result in the loss of capital. Nothing
            on this page is advice, a solicitation or a representation of past or future performance. [Add legal entity,
            regulatory status and jurisdiction-specific disclosures before launch.]
          </p>
        </div>
      </section>
      <CTA title={["Trade with", "discipline."]} kicker="Speak with our trading team" />
    </>
  );
}
