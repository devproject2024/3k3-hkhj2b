import { useLayoutEffect, useRef } from "react";
import { Btn, Eyebrow, Heading, Marquee } from "../components/ui";
import { CTA } from "../components/CTA";
import { fine, gsap, reduced, useGsap, whenReady } from "../lib/motion";
import { img } from "../assets";

/* ───────── HERO: always-dark, full-bleed silk, crossing ribbons ───────── */
function PageHero() {
  const scope = useGsap(() => {
    const tl = gsap.timeline({ paused: true });
    tl.from(".th-img", { scale: 1.4, duration: 2.6, ease: "expo.out" }, 0)
      .from(".th-veil", { opacity: 0, duration: 1.6 }, 0)
      .from(".th-fade", { opacity: 0, y: 30, stagger: 0.1, duration: 1, ease: "expo.out" }, 0.9)
      .from(".th-rib", { yPercent: 120, duration: 1.4, ease: "expo.out", stagger: 0.15 }, 0.8);
    const off = whenReady(() => tl.play());
    gsap.to(".th-img", { yPercent: 18, ease: "none", scrollTrigger: { trigger: scope.current, scrub: true, start: "top top", end: "bottom top" } });
    gsap.to(".th-title", { yPercent: -20, opacity: 0.2, ease: "none", scrollTrigger: { trigger: scope.current, scrub: true, start: "30% top", end: "bottom top" } });
    return off;
  });
  return (
    <section ref={scope} className="blk-deep relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-32" aria-labelledby="trd-title">
      <img
        src={img.silk}
        alt="Orange silk fabric caught in the wind"
        className="th-img absolute inset-0 h-[115%] w-full object-cover"
        style={{ filter: "saturate(1.05)" }}
      />
      <div className="th-veil absolute inset-0 bg-gradient-to-t from-[#120808] via-[#120808]/45 to-[#120808]/30" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-[1500px] px-5 pb-10 md:px-10">
        <Eyebrow className="th-fade mb-8 text-[#f6e9e1]">02 — Trading</Eyebrow>
        <h1 id="trd-title" className="th-title t-mega !text-[clamp(3.6rem,13.4vw,15rem)]">
          <Heading as="span" mode="chars" scroll={false} className="block">
            Markets move.
          </Heading>
          <Heading as="span" mode="chars" scroll={false} delay={0.2} className="serif block pl-[6vw] text-accent !text-[1.1em]">
            Discipline holds.
          </Heading>
        </h1>
        <div className="mt-10 grid items-end gap-8 md:grid-cols-12">
          <p className="th-fade t-lead max-w-lg md:col-span-6">
            Our trading practice is built on process — defined risk before every position, rigorous research behind every view
            and honest review after every session.
          </p>
          <div className="th-fade flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <Btn to="/contact" variant="accent" size="lg">
              Talk to our trading team
            </Btn>
            <Btn to="/software" variant="ghost-light" size="lg">
              See how we build
            </Btn>
          </div>
        </div>
      </div>
      {/* crossing ribbons */}
      <div className="relative z-10 mt-6 h-[9.5rem] overflow-hidden md:h-[12rem]" aria-hidden="true">
        <div className="th-rib absolute inset-x-[-5%] top-[35%] -rotate-[3deg] bg-accent py-2 text-[#2b1414]">
          <Marquee items={["Execution", "Risk", "Research", "Access", "Review"]} itemClass="t-lg !font-bold" speed={36} sepClass="text-current opacity-50" skew={false} />
        </div>
        <div className="th-rib absolute inset-x-[-5%] top-[8%] rotate-[2deg] bg-[#f6f0e8] py-2 text-[#2b1414]">
          <Marquee items={["Process over prediction", "Size to survive", "Define the exit"]} itemClass="t-lg !font-bold" speed={44} direction={-1} sepClass="text-accent" skew={false} />
        </div>
      </div>
    </section>
  );
}

/* ───────── FOUR DISCIPLINES — cursor-origin circular fills ───────── */
const tiles = [
  { n: "01", t: "Execution", d: "Orders are placed against a written plan. Position size is set by risk, never by conviction alone.", tags: ["Plan-led", "Sizing"] },
  { n: "02", t: "Risk", d: "Limits are defined before the first order and respected after the last. Downside is a design input, not an afterthought.", tags: ["Limits", "Exposure"] },
  { n: "03", t: "Research", d: "Views are built from evidence and tested against alternatives. We write down why we believe what we believe.", tags: ["Evidence", "Scenarios"] },
  { n: "04", t: "Access", d: "Reliable market access, clean operational workflows and clear reconciliation behind every session.", tags: ["Liquidity", "Operations"] },
];

function Tile({ n, t, d, tags }: (typeof tiles)[number]) {
  const el = useRef<HTMLElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const place = (e: React.MouseEvent) => {
    const r = el.current!.getBoundingClientRect();
    gsap.set(fill.current, { left: e.clientX - r.left, top: e.clientY - r.top });
  };
  const enter = (e: React.MouseEvent) => {
    if (!fine() || reduced()) return;
    place(e);
    el.current!.dataset.on = "1";
    gsap.to(fill.current, { scale: 1, duration: 0.9, ease: "expo.out", overwrite: true });
  };
  const leave = (e: React.MouseEvent) => {
    if (!fine() || reduced()) return;
    place(e);
    delete el.current!.dataset.on;
    gsap.to(fill.current, { scale: 0, duration: 0.7, ease: "expo.inOut", overwrite: true });
  };
  return (
    <article
      ref={el}
      onMouseEnter={enter}
      onMouseLeave={leave}
      className="group relative flex min-h-[22rem] flex-col justify-between overflow-hidden border-b border-r p-7 transition-colors duration-500 hairline data-[on]:text-[var(--accent-ink)] md:min-h-[27rem] md:p-10"
    >
      <span
        ref={fill}
        aria-hidden="true"
        className="pointer-events-none absolute h-[240%] w-[240%] -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-accent"
        style={{ aspectRatio: "1" }}
      />
      <div className="relative flex items-start justify-between">
        <span className="mono">{n}</span>
        <ul className="flex gap-2">
          {tags.map((x) => (
            <li key={x} className="mono rounded-md border border-current/30 px-2.5 py-1">
              {x}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative">
        <h3 className="t-xl !text-[clamp(2.6rem,5.6vw,5.8rem)]">{t}</h3>
        <p className="t-lead mt-5 max-w-md opacity-85">{d}</p>
      </div>
    </article>
  );
}

function Disciplines() {
  return (
    <section className="px-5 pt-28 md:px-10 md:pt-40" aria-labelledby="desk-title">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 grid gap-8 lg:grid-cols-12">
          <h2 id="desk-title" className="t-xl lg:col-span-8">
            <Heading as="span" mode="lines" className="block">
              Four disciplines,
            </Heading>
            <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
              one routine.
            </Heading>
          </h2>
          <p className="t-lead self-end opacity-80 lg:col-span-4">
            Trading is repetition done well. These four disciplines are what we return to — every session, in every market.
          </p>
        </div>
        <div className="grid border-l border-t hairline md:grid-cols-2">
          {tiles.map((t) => (
            <Tile key={t.n} {...t} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── A SESSION, IN FOUR MOVEMENTS — scroll-drawn path ───────── */
const moves = [
  { t: "Preparation", d: "Research is refreshed, scenarios are written and risk limits are set — before the market opens, not during it." },
  { t: "Execution", d: "Orders are placed against the plan. Size follows risk; hesitation and excitement are both treated as signals to slow down." },
  { t: "Management", d: "Positions are monitored against defined limits. Exits are decided in advance and followed without negotiation." },
  { t: "Review", d: "Every session closes with review — wins included. What was learned flows straight back into tomorrow's plan." },
];

function Session() {
  const scope = useRef<HTMLElement>(null);
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      const p = path.current!;
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      const place = (prog: number) => {
        const pt = p.getPointAtLength(len * prog);
        gsap.set(dot.current, { left: `${pt.x}%`, top: `${(pt.y / 400) * 100}%` });
      };
      place(0);
      gsap.to(p, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".sess-wrap",
          start: "top 60%",
          end: "bottom 60%",
          scrub: true,
          onUpdate: (s) => place(s.progress),
        },
      });
      gsap.utils.toArray<HTMLElement>(".sess-step").forEach((s) => {
        gsap.from(s, {
          opacity: 0.15,
          y: 50,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: s, start: "top 75%", toggleActions: "play none none reverse" },
        });
      });
    }, scope);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={scope} className="blk-bg2 mt-28 px-5 py-28 md:mt-40 md:px-10 md:py-40" aria-labelledby="sess-title">
      <div className="mx-auto max-w-[1500px]">
        <Eyebrow className="mb-6">The rhythm</Eyebrow>
        <h2 id="sess-title" className="t-xl mb-20 md:mb-28">
          <Heading as="span" mode="lines" className="block">
            A session, in four
          </Heading>
          <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
            movements.
          </Heading>
        </h2>
        <div className="sess-wrap relative">
          <svg className="absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true">
            <path d="M50 0 C62 40 62 60 50 100 S38 160 50 200 S62 260 50 300 S38 360 50 400" fill="none" stroke="var(--line)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <path ref={path} d="M50 0 C62 40 62 60 50 100 S38 160 50 200 S62 260 50 300 S38 360 50 400" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span ref={dot} className="absolute z-10 hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent ring-8 ring-accent/20 lg:block" style={{ left: "50%", top: 0 }} aria-hidden="true" />
          <ol className="relative">
            {moves.map((m, i) => (
              <li key={m.t} className="sess-step grid min-h-[17rem] items-center border-t py-10 hairline lg:min-h-[24rem] lg:grid-cols-2 lg:border-t-0 lg:py-0">
                <div className={i % 2 ? "lg:col-start-2 lg:pl-28" : "lg:pr-28 lg:text-right"}>
                  <span className="mono text-accent">Movement 0{i + 1}</span>
                  <h3 className="t-xl mt-3 !text-[clamp(2.4rem,5.4vw,5.6rem)]">{m.t}</h3>
                  <p className={`t-lead mt-5 max-w-md opacity-80 ${i % 2 ? "" : "lg:ml-auto"}`}>{m.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────── RISK FIRST — typographic scroll lines ───────── */
const rules = ["Define the loss before the trade.", "Size every position to survive being wrong.", "Review everything — especially the wins."];

function Risk() {
  const scope = useGsap(() => {
    gsap.utils.toArray<HTMLElement>(".rule").forEach((r, i) => {
      gsap.fromTo(
        r,
        { xPercent: i % 2 ? -14 : 14 },
        { xPercent: i % 2 ? 6 : -6, ease: "none", scrollTrigger: { trigger: r, start: "top bottom", end: "bottom top", scrub: true } }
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
            <span className={`t-xl !text-[clamp(2.6rem,8.4vw,9rem)] ${i === 1 ? "serif" : ""}`}>{r}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function Trading() {
  return (
    <>
      <PageHero />
      <Disciplines />
      <Session />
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
