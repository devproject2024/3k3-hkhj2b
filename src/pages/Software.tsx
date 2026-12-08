import { ExploreLinks } from "./Explore";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Btn, Eyebrow, Heading, MaskImage, Marquee, Shape } from "../components/ui";
import { CTA } from "../components/CTA";
import { fine, gsap, reduced, ScrollTrigger, useGsap, whenReady } from "../lib/motion";
import { img } from "../assets";
import { cn } from "../utils/cn";

/* ───────── Variable type: weight & width swell near the cursor ───────── */
function VarText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const chars = Array.from(el.querySelectorAll<HTMLElement>(".vt-c"));
    if (reduced()) return;
    gsap.set(chars, { yPercent: 110 });
    const off = whenReady(() => gsap.to(chars, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.05, delay: 0.1 }));
    let move: ((e: MouseEvent) => void) | undefined;
    if (fine()) {
      move = (e: MouseEvent) => {
        chars.forEach((c) => {
          const r = c.getBoundingClientRect();
          const d = Math.abs(e.clientX - (r.left + r.width / 2));
          const k = Math.max(0, 1 - d / 320);
          c.style.fontWeight = String(Math.round(260 + k * 540));
          c.style.fontStretch = `${Math.round(75 + k * 25)}%`;
        });
      };
      window.addEventListener("mousemove", move);
    }
    // scroll: gently thin out
    return () => {
      off();
      if (move) window.removeEventListener("mousemove", move);
    };
  }, []);
  return (
    <span ref={ref} className={className} aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-top" aria-hidden="true">
          <span className="vt-c inline-block transition-[font-weight,font-stretch] duration-300" style={{ fontWeight: 300, fontStretch: "75%" }}>
            {c}
          </span>
        </span>
      ))}
    </span>
  );
}

function PageHero() {
  const scope = useGsap(() => {
    const tl = gsap.timeline({ paused: true });
    tl.from(".sh-win", { clipPath: "inset(0 0 100% 0)", duration: 1.8, ease: "expo.inOut" }, 0.2)
      .from(".sh-win img", { scale: 1.5, duration: 2, ease: "expo.out" }, 0.2)
      .from(".sh-fade", { opacity: 0, y: 30, stagger: 0.1, duration: 1, ease: "expo.out" }, 0.9)
      .from(".sh-shape", { scale: 0, rotate: -90, duration: 1.3, ease: "back.out(1.7)", stagger: 0.1 }, 0.8);
    const off = whenReady(() => tl.play());
    gsap.to(".sh-win", { yPercent: -12, rotate: 4, ease: "none", scrollTrigger: { trigger: scope.current, scrub: true, start: "top top", end: "bottom top" } });
    return off;
  });
  return (
    <section ref={scope} className="relative overflow-hidden px-5 pb-16 pt-32 md:px-10 lg:min-h-screen" aria-labelledby="sw-title">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1500px]">
        <div className="sh-fade flex items-center justify-between">
          <Eyebrow>03 — Software development</Eyebrow>
          <span className="mono hidden opacity-60 md:block">Product · Platforms · Integrations · Data</span>
        </div>
        <h1 id="sw-title" className="mt-10 md:mt-16">
          <VarText text="Software" className="t-mega !text-[clamp(5.4rem,19.5vw,22rem)] block" />
          <span className="relative z-10 mt-2 flex flex-wrap items-baseline gap-x-5 md:-mt-2 md:pl-[20vw]">
            <Heading as="span" mode="words" scroll={false} delay={0.4} className="t-lg">
              built like
            </Heading>
            <Heading as="span" mode="words" scroll={false} delay={0.55} className="serif t-lg text-accent !text-[clamp(2.4rem,6.6vw,6.8rem)]">
              architecture.
            </Heading>
          </span>
        </h1>

        <div className="relative mt-14 grid items-end gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <p className="sh-fade t-lead max-w-md opacity-85">
              We design and engineer digital products, platforms and systems — for financial businesses and well beyond. Every
              line of code is treated like a load-bearing wall.
            </p>
            <div className="sh-fade flex flex-wrap gap-3">
              <Btn to="/contact" size="lg">
                Brief us on a project
              </Btn>
              <Btn variant="secondary" size="lg" onClick={() => document.getElementById("capabilities")?.scrollIntoView({ behavior: "smooth" })}>
                Capabilities
              </Btn>
            </div>
          </div>
          <div className="relative lg:col-span-5 lg:col-start-8">
            <div className="sh-win relative aspect-[4/3] w-full overflow-hidden rounded-tl-[30%] rounded-br-[30%] lg:-mt-48 lg:aspect-[5/6]">
              <img src={img.paper} alt="Folded cream and peach paper forming a small architectural model" className="img-tone h-full w-full object-cover" />
            </div>
            <Shape k="circle" className="sh-shape absolute -left-5 -top-5 h-16 w-16 bg-accent md:h-24 md:w-24" />
            <Shape k="quarter" className="sh-shape absolute -bottom-4 right-4 h-16 w-16 bg-amber md:h-20 md:w-20" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── CAPABILITIES — asymmetric mosaic with hover-reveal ───────── */
const caps = [
  { t: "Product strategy & design", d: "Turning an idea into something buildable: research, scoping, interface and interaction design.", pts: ["Discovery workshops", "UX & interface design", "Prototyping"], cls: "blk-peach lg:col-span-7 lg:min-h-[30rem] rounded-tl-[6rem]", shape: "circle" },
  { t: "Web & mobile engineering", d: "Fast, accessible, maintainable front-ends and back-ends for the web and for mobile devices.", pts: ["Web applications", "Mobile apps", "APIs & back-ends"], cls: "blk-deep lg:col-span-5 lg:min-h-[30rem] lg:mt-20 rounded-br-[6rem]", shape: "arch" },
  { t: "Platforms & integrations", d: "Connecting systems so information moves cleanly between teams, partners and providers.", pts: ["System integration", "Workflow automation", "Partner APIs"], cls: "blk-accent lg:col-span-4 lg:min-h-[26rem] rounded-tr-[6rem]", shape: "quarter" },
  { t: "Financial & data systems", d: "Software for the demands of finance: reconciliation, reporting, analysis tooling and secure data handling.", pts: ["Reporting tools", "Data pipelines", "Internal tooling"], cls: "bg-surface border hairline lg:col-span-4 lg:min-h-[26rem] rounded-bl-[6rem]", shape: "pill" },
  { t: "Technology solutions", d: "Practical advice and delivery for modernising legacy systems and choosing the right foundations.", pts: ["Modernisation", "Architecture review", "Technical advisory"], cls: "blk-peach lg:col-span-4 lg:min-h-[26rem] rounded-tl-[6rem]", shape: "quarter2" },
] as const;

function Capabilities() {
  return (
    <section id="capabilities" className="px-5 py-28 md:px-10 md:py-40" aria-labelledby="cap-title">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 grid gap-8 lg:grid-cols-12 md:mb-20">
          <h2 id="cap-title" className="t-xl lg:col-span-8">
            <Heading as="span" mode="lines" className="block">
              What we
            </Heading>
            <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
              build & advise on.
            </Heading>
          </h2>
          <p className="t-lead self-end opacity-80 lg:col-span-4">
            From a first sketch to a production platform — five capabilities, available individually or as one team.
          </p>
        </div>
        <div className="grid items-start gap-4 lg:grid-cols-12">
          {caps.map((c, i) => (
            <article
              key={c.t}
              tabIndex={0}
              className={cn("group relative flex flex-col justify-between overflow-hidden p-7 md:p-10", c.cls)}
            >
              <div className="flex items-start justify-between">
                <span className="mono">0{i + 1}</span>
                <Shape
                  k={c.shape}
                  className="h-16 w-16 bg-current opacity-90 transition-transform duration-[900ms] [transition-timing-function:cubic-bezier(.7,0,.2,1)] motion-safe:group-hover:-translate-x-2 motion-safe:group-hover:scale-90 motion-safe:group-focus-visible:-translate-x-2 motion-safe:group-focus-visible:scale-90 md:h-24 md:w-24"
                />
              </div>
              <div className="mt-16">
                <h3 className="t-lg !text-[clamp(1.9rem,3.6vw,3.6rem)]">{c.t}</h3>
                <p className="t-lead mt-4 max-w-md opacity-85">{c.d}</p>
                <div className="grid grid-rows-[0fr] motion-safe:transition-[grid-template-rows] motion-safe:duration-700 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] pointer-coarse:grid-rows-[1fr] max-lg:grid-rows-[1fr]">
                  <ul className="overflow-hidden">
                    {c.pts.map((p) => (
                      <li key={p} className="mono flex items-center gap-3 border-t py-3 hairline first:mt-6">
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── HOW WE SHIP — scroll-synchronised sticky storytelling ───────── */
const phases = [
  { t: "Discover", d: "We start by understanding the people, the problem and the constraints. The output is a shared brief, a realistic scope and a plan you can challenge.", pts: ["Stakeholder interviews", "Scope & priorities", "Technical assessment"] },
  { t: "Design", d: "Structure first, surface second. We design flows, systems and interfaces together so that what looks right also behaves right.", pts: ["Information architecture", "Interface design", "Clickable prototypes"] },
  { t: "Build", d: "Small, steady increments that you can see and use. Code is reviewed, tested and documented as we go — not at the end.", pts: ["Iterative delivery", "Automated testing", "Regular demos"] },
  { t: "Evolve", d: "Launch is a beginning. We monitor, support and improve — and hand over cleanly if you prefer to take the work in-house.", pts: ["Monitoring & support", "Continuous improvement", "Documented hand-over"] },
];

function Ship() {
  const [active, setActive] = useState(0);
  const scope = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const blocks = Array.from(scope.current!.querySelectorAll<HTMLElement>(".ship-block"));
    const update = () => {
      const middle = window.innerHeight * 0.5;
      const next = blocks.findIndex(block => block.getBoundingClientRect().bottom > middle);
      setActive(next < 0 ? blocks.length - 1 : next);
    };
    const trigger = ScrollTrigger.create({
      trigger: blocks[0],
      endTrigger: blocks[blocks.length - 1],
      start: "top center",
      end: "bottom center",
      onUpdate: update,
      onRefresh: update,
    });
    update();
    return () => trigger.kill();
  }, []);
  return (
    <section ref={scope} className="blk-bg2 px-5 md:px-10" aria-labelledby="ship-title">
      <div className="mx-auto grid max-w-[1500px] lg:grid-cols-12">
        <div className="pt-28 lg:sticky lg:top-0 lg:col-span-6 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:pb-16 lg:pt-32">
          <div>
            <Eyebrow className="mb-6">How we ship</Eyebrow>
            <h2 id="ship-title" className="t-lg">
              A calm process for
              <br />
              <span className="serif text-accent">complicated things.</span>
            </h2>
          </div>
          <div className="hidden lg:block" aria-live="polite">
            <div className="flex items-end gap-6">
              <div className="h-[0.8em] overflow-hidden font-display text-[clamp(8rem,17vw,18rem)] font-[800] leading-[0.8]" style={{ fontStretch: "75%" }}>
                <div className="transition-transform duration-300 motion-reduce:transition-none" style={{ transform: `translateY(-${active * 100 / phases.length}%)` }}>
                  {phases.map((_, i) => (
                    <div key={i} className="h-[0.8em] leading-[0.8]">
                      0{i + 1}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mb-3 h-[2.4rem] overflow-hidden text-accent t-md">
                <div className="transition-transform duration-300 motion-reduce:transition-none" style={{ transform: `translateY(-${active * 100 / phases.length}%)` }}>
                  {phases.map((p) => (
                    <div key={p.t} className="h-[2.4rem] leading-[2.4rem]">
                      {p.t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-2">
              {phases.map((p, i) => (
                <span key={p.t} className={cn("h-[3px] flex-1 transition-colors duration-500", i <= active ? "bg-accent" : "bg-line")} />
              ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          {phases.map((p, i) => (
            <div key={p.t} className="ship-block flex min-h-[60vh] flex-col justify-center border-t py-16 hairline lg:min-h-screen lg:border-t-0 lg:py-0">
              <span className="mono text-accent">Phase 0{i + 1}</span>
              <h3 className="t-xl mt-3 !text-[clamp(2.6rem,5vw,5rem)] lg:hidden">{p.t}</h3>
              <h3 className="t-xl mt-3 hidden !text-[clamp(2.6rem,4vw,4.4rem)] lg:block">{p.t}</h3>
              <p className="t-lead mt-6 opacity-85">{p.d}</p>
              <ul className="mt-8">
                {p.pts.map((x) => (
                  <li key={x} className="mono flex items-center gap-3 border-t py-3 hairline">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── CRAFT + TOOLKIT ───────── */
const toolsA = ["React", "TypeScript", "Node.js", "Python", "PostgreSQL", "Cloud infrastructure"];
const toolsB = ["REST & GraphQL APIs", "Automated testing", "CI/CD", "Design systems", "Observability", "Security reviews"];

function Chips({ items, direction }: { items: string[]; direction: 1 | -1 }) {
  return (
    <Marquee
      items={items}
      direction={direction}
      speed={38}
      skew={false}
      className="py-2"
      itemClass="mx-2 rounded-[0.8rem] border border-line bg-ink/[0.04] px-6 py-3 t-md !text-[clamp(1.2rem,2.2vw,2rem)]"
      separator=""
    />
  );
}

function Craft() {
  return (
    <section className="overflow-hidden py-28 md:py-40" aria-labelledby="craft-title">
      <div className="mx-auto grid max-w-[1500px] items-center gap-14 px-5 md:px-10 lg:grid-cols-12">
        <MaskImage src={img.stairs} alt="Spiral concrete staircase seen from below" className="aspect-[4/5] rounded-t-full lg:col-span-5" parallax={10} reveal="circle" />
        <div className="lg:col-span-6 lg:col-start-7">
          <Eyebrow className="mb-6">Craft</Eyebrow>
          <h2 id="craft-title" className="t-xl">
            <Heading as="span" mode="lines" className="block">
              Quiet details,
            </Heading>
            <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
              loud results.
            </Heading>
          </h2>
          <p className="t-lead mt-8 max-w-lg opacity-85">
            Good software is mostly invisible: the page that loads instantly, the report that reconciles, the form that
            forgives a typo. We sweat those details so your users never have to think about them.
          </p>
          <ul className="mt-8 grid max-w-lg gap-x-8 sm:grid-cols-2">
            {["Accessible by default", "Performance budgets", "Readable, documented code", "Security considered early"].map((x) => (
              <li key={x} className="mono flex items-center gap-3 border-t py-3.5 hairline">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-24 space-y-3">
        <p className="mono mb-6 px-5 opacity-60 md:px-10">Typical toolkit — adapted to each project</p>
        <Chips items={toolsA} direction={1} />
        <Chips items={toolsB} direction={-1} />
      </div>
    </section>
  );
}

export default function Software() {
  return (
    <>
      <PageHero />
      <Capabilities />
      <Ship />
      <Craft />
      <ExploreLinks title="Project reading" links={["blog", "research", "faq"]} />
      <CTA title={["Build it", "properly."]} kicker="Brief us on a project" />
    </>
  );
}
