import { useLayoutEffect, useRef, useState } from "react";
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
              <Eyebrow className="ch-in relative" scramble>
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
                  <li
                    key={l}
                    className="group/ch mono flex items-center gap-3 border-t py-3.5 hairline transition-colors duration-300 hover:border-accent/60"
                  >
                    <span className="opacity-60 transition-all duration-500 group-hover/ch:translate-x-1 group-hover/ch:text-accent group-hover/ch:opacity-100">
                      0{j + 1}
                    </span>
                    <span className="transition-transform duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover/ch:translate-x-1">
                      {l}
                    </span>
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
              <span
                aria-hidden="true"
                className="absolute -right-6 -top-6 hidden h-24 w-24 animate-[spin-slow_26s_linear_infinite] rounded-full border border-dashed border-current opacity-25 lg:block"
              />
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
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    if (reduced()) return;
    const mm = gsap.matchMedia();

    /* ── Desktop: the original pinned horizontal journey, done properly ──
       One scrub drives the whole thing: the track translates by exactly its
       overflow, the progress bar reads the same value, and each panel's figure
       is triggered with containerAnimation so it animates in as it slides into
       view. Because every figure is laid out inside its own bounded box, the
       shapes can never collide with the copy the way they used to. */
    mm.add("(min-width: 1024px)", () => {
      const t = track.current!;
      const dist = () => t.scrollWidth - window.innerWidth;
      const tween = gsap.to(t, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(bar.current, { scaleX: self.progress });
            const i = Math.min(principles.length, Math.round(self.progress * principles.length));
            setActive(i);
          },
        },
      });

      // ghost wordmark drifts at a different rate
      gsap.to(".phil-bg", {
        x: () => -dist() * 0.34,
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          end: () => "+=" + dist(),
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".phil-panel").forEach((p) => {
        gsap.fromTo(
          p.querySelector(".phil-fig"),
          { rotate: -8, scale: 0.86, opacity: 0.2 },
          {
            rotate: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: p,
              containerAnimation: tween,
              start: "left 92%",
              end: "left 40%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
        gsap.fromTo(
          p.querySelectorAll(".phil-in"),
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: p,
              containerAnimation: tween,
              start: "left 85%",
              once: true,
              invalidateOnRefresh: true,
            },
          }
        );
        gsap.fromTo(
          p.querySelector(".phil-num"),
          { yPercent: 20 },
          {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
              trigger: p,
              containerAnimation: tween,
              start: "left right",
              end: "right left",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      return () => {
        setActive(0);
      };
    });

    /* ── Mobile / tablet: reveal each principle as it arrives ── */
    mm.add("(max-width: 1023px)", () => {
      gsap.utils.toArray<HTMLElement>(".principle").forEach((row) => {
        gsap.fromTo(
          row.querySelector(".principle-fig"),
          { y: 40, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: row, start: "top 84%", once: true, invalidateOnRefresh: true },
          }
        );
        gsap.fromTo(
          row.querySelectorAll(".principle-line"),
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.09,
            ease: "expo.out",
            scrollTrigger: { trigger: row, start: "top 86%", once: true, invalidateOnRefresh: true },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={scope}
      className="blk-bg2 relative overflow-hidden lg:h-screen lg:overflow-hidden"
      aria-labelledby="phil-title"
    >
      {/* ghost type behind the journey */}
      <div
        className="phil-bg pointer-events-none absolute left-0 top-[46%] hidden select-none whitespace-nowrap font-display text-[24vw] font-[800] leading-none opacity-[0.045] lg:block"
        style={{ fontStretch: "75%" }}
        aria-hidden="true"
      >
        Clarity — Craft — Risk — Horizons
      </div>

      {/* ───────── desktop: horizontal pinned track ───────── */}
      <div ref={track} className="hidden will-change-transform lg:flex lg:h-full lg:w-max">
        {/* intro panel */}
        <div className="flex h-full w-[52vw] flex-col justify-center px-10 xl:px-16">
          <Eyebrow scramble>Our approach</Eyebrow>
          <h2 id="phil-title" className="t-xl mt-6">
            <Heading as="span" mode="lines" className="block">
              How we think
            </Heading>
            <Heading as="span" mode="lines" delay={0.12} className="serif block text-accent">
              before we act.
            </Heading>
          </h2>
          <p className="t-lead mt-8 max-w-md opacity-80">
            Four principles shape every mandate, trade and product we take on. They are simple to state and hard to follow —
            which is the point.
          </p>
          <p className="mono mt-10 flex items-center gap-3 opacity-60">
            Keep scrolling
            <span className="relative block h-px w-16 overflow-hidden bg-line">
              <span className="absolute inset-y-0 left-0 w-6 animate-[phil-slide_2.2s_cubic-bezier(.7,0,.2,1)_infinite] bg-accent" />
            </span>
          </p>
          <style>{`@keyframes phil-slide{0%{transform:translateX(-120%)}100%{transform:translateX(340%)}}`}</style>
        </div>

        {principles.map((p, i) => (
          <article
            key={p.n}
            className="phil-panel relative flex h-full w-[74vw] items-center border-l hairline xl:w-[68vw]"
          >
            <div className="grid w-full grid-cols-12 items-center gap-8 px-12 xl:px-16">
              <div className="col-span-5">
                <div className="phil-num flex items-baseline gap-4">
                  <span
                    className="font-display text-[clamp(4rem,9vw,9rem)] font-[800] leading-[0.8] tracking-[-0.05em] text-accent"
                    style={{ fontStretch: "78%" }}
                  >
                    {p.n}
                  </span>
                  <span className="mono max-w-[8rem] leading-relaxed opacity-50">{p.note}</span>
                </div>
                <h3 className="phil-in t-lg mt-8 !text-[clamp(1.9rem,3.4vw,3.4rem)] balance">{p.title}</h3>
                <p className="phil-in t-lead mt-5 max-w-md opacity-80">{p.body}</p>
                <div className="phil-in mt-8 flex items-center gap-3">
                  <span className="mono opacity-50">
                    0{i + 1} / 04
                  </span>
                  <span className="h-px flex-1 bg-line" />
                </div>
              </div>
              <div className="col-span-6 col-start-7">
                <div className="phil-fig sweep relative aspect-[4/3] w-full overflow-hidden rounded-[1.6rem] border bg-bg/60 p-0.5 hairline">
                  <div className="hatch absolute inset-0 opacity-30" aria-hidden="true" />
                  <div className="relative h-full w-full p-4">
                    <Figure fig={p.fig} />
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}

        <div className="flex h-full w-[26vw] flex-col justify-center px-16">
          <p className="t-md max-w-xs opacity-80">
            That is the whole method. Everything else is craft.
          </p>
          <div className="mt-8">
            <Btn to="/about" variant="outline">
              Read our story
            </Btn>
          </div>
        </div>
      </div>

      {/* ───────── mobile: stacked ───────── */}
      <div className="px-5 py-28 md:px-10 lg:hidden">
        <Eyebrow className="mb-6" scramble>
          Our approach
        </Eyebrow>
        <h2 id="phil-title-m" className="t-xl">
          <Heading as="span" mode="lines" className="block">
            How we think
          </Heading>
          <Heading as="span" mode="lines" delay={0.12} className="serif block text-accent">
            before we act.
          </Heading>
        </h2>
        <p className="t-lead mt-6 max-w-md opacity-80">
          Four principles shape every mandate, trade and product we take on.
        </p>
        <ol className="mt-12 border-b hairline">
          {principles.map((p) => (
            <li key={p.n} className="principle grid items-center gap-6 border-t py-10 hairline">
              <div className="flex items-baseline gap-4">
                <span
                  className="font-display text-[clamp(2.4rem,9vw,3.6rem)] font-[800] leading-none tracking-[-0.05em] text-accent"
                  style={{ fontStretch: "78%" }}
                >
                  {p.n}
                </span>
                <span className="mono opacity-50">{p.note}</span>
              </div>
              <div className="sweep relative aspect-[4/3] w-full overflow-hidden rounded-[1.3rem] border bg-bg/60 p-3 hairline">
                <div className="hatch absolute inset-0 opacity-30" aria-hidden="true" />
                <div className="principle-fig relative h-full w-full">
                  <Figure fig={p.fig} />
                </div>
              </div>
              <div>
                <h3 className="principle-line t-lg !text-[clamp(1.8rem,6vw,2.6rem)] balance">{p.title}</h3>
                <p className="principle-line t-lead mt-4 max-w-xl opacity-80">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* progress bar (desktop) */}
      <div className="absolute bottom-8 left-10 right-10 z-20 hidden h-px bg-line lg:block" aria-hidden="true">
        <div ref={bar} className="h-[3px] origin-left -translate-y-px bg-accent" style={{ transform: "scaleX(0)" }} />
      </div>

      {/* chapter counter (desktop) */}
      <div className="pointer-events-none absolute right-10 top-28 z-20 hidden items-center gap-3 lg:flex" aria-hidden="true">
        <span className="mono opacity-60">
          {String(Math.min(active, principles.length)).padStart(2, "0")} / 0{principles.length}
        </span>
      </div>
    </section>
  );
}

export { ScrollTrigger };
