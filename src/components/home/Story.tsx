import { useLayoutEffect, useRef } from "react";
import { Btn, Eyebrow, Heading, Shape } from "../ui";
import { Dial } from "../brand/Dial";
import { gsap, reduced, ScrollTrigger } from "../../lib/motion";
import { img } from "../../assets";
import { cn } from "../../utils/cn";

/* ──────────────── CHAPTERS — pinned, clip-wipe storytelling ──────────────── */
const chapters = [
  {
    n: "01",
    kicker: "Investment",
    cls: "blk-peach",
    title: ["Capital, placed", "with patience."],
    body: "We invest with a long view and a clear structure — selecting opportunities carefully, shaping them thoughtfully and staying close once capital is committed.",
    list: ["Direct & private investments", "Long-term portfolio construction", "Structuring & financial planning", "Ongoing stewardship"],
    to: "/investment",
    cta: "Explore investment",
    image: img.arch,
    shape: "rounded-t-full",
    btn: "accent" as const,
  },
  {
    n: "02",
    kicker: "Trading",
    cls: "blk-accent",
    title: ["Markets, met", "with discipline."],
    body: "Our trading practice is built on process: defined risk before every position, rigorous research behind every view and honest review after every session.",
    list: ["Disciplined execution", "Risk framework & limits", "Market research", "Liquidity & market access"],
    to: "/trading",
    cta: "Explore trading",
    image: img.silk,
    shape: "rounded-[50%]",
    btn: "dark" as const,
  },
  {
    n: "03",
    kicker: "Software",
    cls: "blk-deep",
    title: ["Software, built like", "architecture."],
    body: "We design and engineer digital products and platforms — for financial businesses and well beyond — with the same care for structure, materials and longevity.",
    list: ["Product strategy & design", "Web & mobile engineering", "Platforms & integrations", "Technology solutions"],
    to: "/software",
    cta: "Explore software",
    image: img.paper,
    shape: "rounded-tl-[40%] rounded-br-[40%]",
    btn: "accent" as const,
  },
];

export function Chapters() {
  const scope = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (reduced()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const cs = gsap.utils.toArray<HTMLElement>(".chapter", scope.current);
      gsap.set(cs.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
      cs.forEach((c, i) => {
        if (i > 0) gsap.set(c.querySelector(".ch-img"), { scale: 1.35 });
        if (i > 0) gsap.set(c.querySelectorAll(".ch-in"), { y: 80, opacity: 0 });
      });
      const dots = progress.current!.querySelectorAll<HTMLElement>("[data-dot]");
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          end: "+=270%",
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(cs.length - 1, Math.round(self.progress * (cs.length - 1)));
            dots.forEach((d, i) => d.classList.toggle("is-on", i === idx));
          },
        },
      });
      cs.slice(1).forEach((c, i) => {
        const prev = cs[i];
        tl.to(c, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2 }, i * 1.6)
          .to(prev.querySelector(".ch-content"), { yPercent: -8, opacity: 0.4, duration: 1.2 }, i * 1.6)
          .to(c.querySelector(".ch-img"), { scale: 1, duration: 1.4, ease: "power2.out" }, i * 1.6 + 0.2)
          .to(c.querySelectorAll(".ch-in"), { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out" }, i * 1.6 + 0.55);
      });
      tl.to({}, { duration: 0.5 });
      dots[0]?.classList.add("is-on");
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={scope} className="relative lg:h-screen lg:overflow-hidden" aria-label="Our disciplines in depth">
      {chapters.map((c, idx) => (
        <article
          key={c.n}
          className={cn("chapter relative overflow-hidden px-5 py-24 md:px-10 lg:absolute lg:inset-0 lg:py-0", c.cls)}
        >
          <div className="ch-content mx-auto grid h-full max-w-[1500px] items-center gap-12 lg:grid-cols-12 lg:pb-8 lg:pt-28">
            <div className="relative z-10 lg:col-span-7">
              <span
                className="outline-text pointer-events-none absolute -left-2 -top-24 select-none font-display text-[clamp(8rem,22vw,20rem)] font-[800] leading-none opacity-[0.16] lg:-top-36"
                aria-hidden="true"
                style={{ fontStretch: "75%" }}
              >
                {c.n}
              </span>
              <Eyebrow className="ch-in relative">
                Chapter {c.n} — {c.kicker}
              </Eyebrow>
              <h2 className="t-xl ch-in relative mt-6 !text-[clamp(2.6rem,6.6vw,7rem)]">
                {c.title[0]}
                <br />
                <span className="serif">{c.title[1]}</span>
              </h2>
              <p className="ch-in t-lead relative mt-7 max-w-xl opacity-85">{c.body}</p>
              <ul className="ch-in relative mt-8 grid max-w-2xl gap-x-8 sm:grid-cols-2">
                {c.list.map((l, j) => (
                  <li key={l} className="mono flex items-center gap-3 border-t hairline py-3.5">
                    <span className="opacity-60">0{j + 1}</span>
                    {l}
                  </li>
                ))}
              </ul>
              <div className="ch-in relative mt-9">
                <Btn to={c.to} variant={c.btn} size="lg">
                  {c.cta}
                </Btn>
              </div>
            </div>
            <div className="relative lg:col-span-5">
              <div
                className={cn(
                  "relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden lg:aspect-auto lg:h-[68vh] lg:max-w-none",
                  c.shape
                )}
              >
                <img
                  src={c.image}
                  alt={
                    idx === 0
                      ? "Curved terracotta architecture in golden light"
                      : idx === 1
                        ? "Orange silk caught in the wind"
                        : "Folded paper architecture model"
                  }
                  loading="lazy"
                  className="ch-img img-tone h-full w-full object-cover"
                />
              </div>
              <Shape k="circle" className="absolute -bottom-5 -left-4 h-20 w-20 bg-[var(--bg)] mix-blend-normal md:h-28 md:w-28" />
            </div>
          </div>
        </article>
      ))}
      {/* progress indicator (desktop) */}
      <div ref={progress} className="pointer-events-none absolute bottom-8 right-10 z-20 hidden items-center gap-2 lg:flex" aria-hidden="true">
        {chapters.map((c) => (
          <span key={c.n} data-dot className="mono flex items-center gap-2 text-current opacity-50 transition-opacity [&.is-on]:opacity-100">
            {c.n}
            <span className="block h-[2px] w-6 bg-current transition-all duration-500 [.is-on_&]:w-14" />
          </span>
        ))}
      </div>
    </section>
  );
}
/* ──────────────── PRINCIPLES — "Four principles", one composed motif each ────────────────
   Previously this was a pinned horizontal journey whose graphics were a handful
   of absolutely-positioned blocks with guessed percentages: the shapes collided,
   the arcs sat half-outside the panel and the parallax made the numbers collide
   with the copy. Each principle now gets its own *designed* figure, laid out on a
   grid inside a fixed square so nothing can overlap, and the motion is a single
   scrubbed reveal instead of four competing tweens.                             */

type Fig = "quarter" | "arch" | "notch" | "dial";

const principles: {
  n: string;
  title: string;
  body: string;
  fig: Fig;
  note: string;
}[] = [
  {
    n: "01",
    title: "Clarity before cleverness.",
    body: "If a strategy, a product or a position cannot be explained plainly, it is not ready. We simplify until the idea can stand on its own.",
    fig: "quarter",
    note: "Say it in one line",
  },
  {
    n: "02",
    title: "Craft over speed.",
    body: "We would rather deliver one well-made thing than three hurried ones. Quality is cheaper than repair — in markets and in code.",
    fig: "arch",
    note: "Built to be kept",
  },
  {
    n: "03",
    title: "Risk is a design material.",
    body: "Every decision begins with what could go wrong and what we are prepared to carry. Respecting risk is how ambition stays sustainable.",
    fig: "notch",
    note: "Downside first",
  },
  {
    n: "04",
    title: "Long horizons.",
    body: "Capital, code and reputations all compound. We build for the third year, not the third week — and we say so plainly.",
    fig: "dial",
    note: "Third year, not third week",
  },
];

/** One figure per principle. Pure CSS shapes on a 2-column grid. */
function Figure({ fig }: { fig: Fig }) {
  if (fig === "dial") {
    return (
      <div className="principle-fig grid h-full w-full place-items-center p-6">
        <div className="relative aspect-square w-[86%] max-w-[18rem]">
          <Dial progress={0.85} className="absolute inset-0 h-full w-full text-[var(--ink)]" />
          <span className="absolute inset-[31%] block rounded-full bg-accent" />
        </div>
      </div>
    );
  }
  if (fig === "quarter") {
    return (
      <div className="principle-fig relative h-full w-full">
        <div className="absolute inset-[8%] overflow-hidden rounded-[1.1rem]">
          <Shape k="quarter3" className="absolute left-0 top-0 h-[86%] w-[86%] bg-accent" />
          <Shape k="quarter4" className="absolute bottom-0 right-0 h-[52%] w-[52%] bg-peach" />
          <Shape k="circle" className="absolute bottom-[6%] left-[6%] h-[22%] w-[22%] bg-[var(--ink)]" />
        </div>
      </div>
    );
  }
  if (fig === "arch") {
    return (
      <div className="principle-fig relative flex h-full w-full items-end justify-center gap-[6%] px-[10%] pb-[8%]">
        <Shape k="arch" className="h-[62%] w-[26%] bg-peach" />
        <Shape k="arch" className="h-[88%] w-[30%] bg-accent" />
        <Shape k="arch" className="h-[44%] w-[22%] bg-[var(--ink)]" />
      </div>
    );
  }
  return (
    <div className="principle-fig relative h-full w-full">
      <div className="absolute inset-[8%] grid grid-cols-2 gap-[6%]">
        <div className="overflow-hidden rounded-tl-[100%] bg-[var(--ink)]" />
        <div className="overflow-hidden rounded-tr-[100%] bg-accent" />
        <div className="overflow-hidden rounded-bl-[100%] bg-accent/70" />
        <div className="overflow-hidden rounded-br-[100%] bg-peach" />
      </div>
    </div>
  );
}

export function Philosophy() {
  const scope = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".principle").forEach((row) => {
        const fig = row.querySelector(".principle-fig");
        const num = row.querySelector(".principle-num");
        const copy = row.querySelectorAll(".principle-line");
        gsap.fromTo(
          fig,
          { yPercent: 12, opacity: 0, scale: 0.94 },
          {
            yPercent: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: row, start: "top 82%", once: true, invalidateOnRefresh: true },
          }
        );
        gsap.fromTo(
          num,
          { xPercent: -12, opacity: 0 },
          {
            xPercent: 0,
            opacity: 1,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: row, start: "top 85%", once: true, invalidateOnRefresh: true },
          }
        );
        gsap.fromTo(
          copy,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "expo.out",
            stagger: 0.1,
            scrollTrigger: { trigger: row, start: "top 80%", once: true, invalidateOnRefresh: true },
          }
        );
      });
    }, scope);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={scope} className="blk-bg2 relative overflow-hidden px-5 py-28 md:px-10 md:py-40" aria-labelledby="phil-title">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 grid gap-8 md:mb-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow className="mb-6">Our approach</Eyebrow>
            <h2 id="phil-title" className="t-xl">
              <Heading as="span" mode="lines" className="block">
                How we think
              </Heading>
              <Heading as="span" mode="lines" delay={0.12} className="serif block text-accent">
                before we act.
              </Heading>
            </h2>
          </div>
          <p className="t-lead opacity-80 lg:col-span-4">
            Four principles shape every mandate, trade and product we take on. They are simple to state and hard to follow —
            which is the point.
          </p>
        </div>

        <ol className="border-b hairline">
          {principles.map((p) => (
            <li key={p.n} className="principle group grid items-center gap-8 border-t py-10 hairline md:py-12 lg:grid-cols-12 lg:gap-10">
              <div className="flex items-baseline gap-4 lg:col-span-1 lg:flex-col lg:items-start lg:gap-1">
                <span className="principle-num font-display text-[clamp(2.6rem,5vw,4.4rem)] font-[800] leading-none tracking-[-0.05em] text-accent" style={{ fontStretch: "78%" }}>
                  {p.n}
                </span>
                <span className="mono whitespace-nowrap opacity-50">{p.note}</span>
              </div>

              <div className="order-last lg:order-none lg:col-span-5">
                <div className="relative aspect-[4/3] w-full max-w-[26rem] overflow-hidden rounded-[1.4rem] border bg-bg/50 p-3 hairline transition-colors duration-500 group-hover:border-accent/60 lg:max-w-none">
                  <Figure fig={p.fig} />
                </div>
              </div>

              <div className="lg:col-span-6">
                <h3 className="principle-line t-lg !text-[clamp(1.9rem,4.4vw,4rem)] balance">{p.title}</h3>
                <p className="principle-line t-lead mt-5 max-w-xl opacity-80">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export { ScrollTrigger };
