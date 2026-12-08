import { useLayoutEffect, useRef } from "react";
import { Btn, Eyebrow, Heading, Shape } from "../ui";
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

/* ──────────────── PHILOSOPHY — horizontal pinned journey ──────────────── */
const principles = [
  {
    n: "01",
    title: "Clarity before cleverness.",
    body: "If a strategy, a product or a position cannot be explained plainly, it is not ready. We simplify until the idea can stand on its own.",
  },
  {
    n: "02",
    title: "Craft over speed.",
    body: "We would rather deliver one well-made thing than three hurried ones. Quality is cheaper than repair — in markets and in code.",
  },
  {
    n: "03",
    title: "Risk is a design material.",
    body: "Every decision begins with what could go wrong and what we are prepared to carry. Respecting risk is how ambition stays sustainable.",
  },
  {
    n: "04",
    title: "Long horizons.",
    body: "Capital, code and reputations all compound. We build for the third year, not the third week — and we say so plainly.",
  },
];

function PrincipleArt({ number }: { number: string }) {
  const accent = "var(--accent)", ink = "var(--ink)", peach = "var(--peach)";
  const compositions: Record<string, React.ReactNode> = {
    "01": <><circle cx="85" cy="88" r="48" fill={accent} /><path d="M142 245V120a42 42 0 0 1 84 0v125Z" fill={ink} /><path d="M38 245v-94a94 94 0 0 1 94 94Z" fill={peach} /></>,
    "02": <><path d="M30 245v-44h137v44Z" fill={peach} /><path d="M57 195v-44h137v44Z" fill={accent} /><path d="M84 145v-44h137v44Z" fill={ink} /><circle cx="191" cy="69" r="25" fill="var(--amber)" /></>,
    "03": <><rect x="28" y="49" width="198" height="57" rx="28.5" fill={ink} /><path d="M232 119v117H115a117 117 0 0 1 117-117Z" fill={accent} /><circle cx="66" cy="204" r="32" fill="var(--amber)" /></>,
    "04": <><path d="M24 244V81a34 34 0 0 1 68 0v163Z" fill={accent} /><path d="M99 244V126a34 34 0 0 1 68 0v118Z" fill={peach} /><path d="M174 244v-71a34 34 0 0 1 68 0v71Z" fill={ink} /></>,
  };
  return <svg viewBox="0 0 266 280" className="h-full w-full" aria-hidden="true">{compositions[number]}</svg>;
}

export function Philosophy() {
  const scope = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (reduced()) return;
    const mm = gsap.matchMedia();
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
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => gsap.set(bar.current, { scaleX: self.progress }),
        },
      });
      gsap.to(".phil-bg", {
        x: () => -dist() * 0.35,
        ease: "none",
        scrollTrigger: { trigger: scope.current, start: "top top", end: () => "+=" + dist(), scrub: true, invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>(".phil-panel").forEach((p) => {
        gsap.fromTo(
          p.querySelectorAll(".phil-shapes svg > *"),
          { y: 16, opacity: 0.65 },
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: { trigger: p, containerAnimation: tween, start: "left 85%", end: "left 35%", scrub: true },
          }
        );
        gsap.fromTo(
          p.querySelector(".phil-title"),
          { x: 160 },
          { x: -60, ease: "none", scrollTrigger: { trigger: p, containerAnimation: tween, start: "left right", end: "right left", scrub: true } }
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={scope} className="philosophy blk-bg2 relative overflow-hidden lg:h-screen" aria-labelledby="phil-title">
      <div
        className="phil-bg pointer-events-none absolute left-0 top-[48%] hidden select-none whitespace-nowrap font-display text-[26vw] font-[800] leading-none opacity-[0.045] lg:block"
        style={{ fontStretch: "75%" }}
        aria-hidden="true"
      >
        Philosophy — Approach — Principles
      </div>

      <div ref={track} className="flex flex-col will-change-transform lg:h-full lg:w-max lg:flex-row">
        {/* intro panel */}
        <div className="flex flex-col justify-end px-5 pb-12 pt-28 md:px-10 lg:h-full lg:w-[62vw] lg:justify-center lg:pt-24">
          <Eyebrow>Our approach</Eyebrow>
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
          <p className="mono mt-10 hidden items-center gap-3 opacity-70 lg:flex">
            Keep scrolling <span className="inline-block h-px w-16 bg-current" />
          </p>
        </div>

        {principles.map((p) => (
          <div
            key={p.n}
            className="phil-panel relative flex flex-col justify-between gap-10 border-t px-5 py-14 hairline md:px-10 lg:h-full lg:w-[66vw] lg:flex-row lg:border-l lg:border-t-0 lg:px-14 lg:py-28"
          >
            <div className="flex flex-col justify-between lg:w-[52%]">
              <span className="mono text-accent">Principle {p.n}</span>
              <div>
                <h3 className="phil-title t-xl relative z-10 !text-[clamp(2.4rem,5.2vw,5.8rem)]">{p.title}</h3>
                <p className="t-lead mt-6 max-w-sm opacity-80">{p.body}</p>
              </div>
            </div>
            <div className="phil-shapes mx-auto h-64 w-full max-w-sm self-center lg:h-full lg:w-[44%]">
              <PrincipleArt number={p.n} />
            </div>
          </div>
        ))}
        <div className="hidden w-[10vw] lg:block" />
      </div>

      {/* progress bar */}
      <div className="absolute bottom-8 left-10 right-10 hidden h-px bg-line lg:block" aria-hidden="true">
        <div ref={bar} className="h-[3px] origin-left -translate-y-px bg-accent" style={{ transform: "scaleX(0)" }} />
      </div>
    </section>
  );
}

export { ScrollTrigger };
