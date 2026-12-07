import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Btn, CornerArc, Eyebrow, Fade, Heading, MaskImage, Marquee, RuleList, SectionHead, Shape } from "../components/ui";
import { Dial } from "../components/brand/Dial";
import { ChapterMark, LensImage, MarqueeBand, SectionRail, ShimmerText, Spotlight, WordFade } from "../components/fx";

import { Compass, Code2, Database, Layers, Wrench } from "lucide-react";
import { CTA } from "../components/CTA";
import { fine, gsap, lenis, reduced, ScrollTrigger, useGsap, whenReady } from "../lib/motion";
import { img } from "../assets";
import { cn } from "../utils/cn";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";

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
    gsap.to(".sh-win", { yPercent: -12, rotate: 4, ease: "none", scrollTrigger: { trigger: scope.current, scrub: true, start: "top top", end: "bottom top", invalidateOnRefresh: true } });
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
              <Btn
                variant="secondary"
                size="lg"
                onClick={() =>
                  lenis ? lenis.scrollTo("#capabilities", { duration: 1.5 }) : document.getElementById("capabilities")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Capabilities
              </Btn>
            </div>
          </div>
          <div className="relative lg:col-span-5 lg:col-start-8">
            <div className="sh-win relative aspect-[4/3] w-full overflow-hidden rounded-tl-[30%] rounded-br-[30%] lg:-mt-48 lg:aspect-[5/6]">
              <LensImage
                src={img.paper}
                alt="Folded cream and peach paper forming a small architectural model"
                className="h-full w-full"
                zoom={2}
                size={190}
              />
            </div>
            <Shape k="circle" className="sh-shape absolute -left-5 -top-5 h-16 w-16 bg-accent md:h-24 md:w-24" />
            <Shape k="quarter" className="sh-shape absolute -bottom-4 right-4 h-16 w-16 bg-amber md:h-20 md:w-20" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── CAPABILITIES — asymmetric mosaic with hover-reveal ─────────
   The old hover rotated a single quarter-disc 135°, which swept the arc out of
   the card and revealed seams along the curve. Each card now carries the brand
   dial instead: it resolves in 8 small steps around its true centre, so the
   motion reads as a mechanism rather than a shape falling over. The dial is
   also the card's "progress": strategy → engineering → platform → data → advice. */
const caps = [
  {
    t: "Product strategy & design",
    d: "Turning an idea into something buildable: research, scoping, interface and interaction design.",
    pts: ["Discovery workshops", "UX & interface design", "Prototyping"],
    cls: "blk-peach lg:col-span-7 lg:min-h-[30rem]",
    corner: "tl" as const,
    tone: "var(--accent)",
    load: 0.35,
    icon: Compass,
  },
  {
    t: "Web & mobile engineering",
    d: "Fast, accessible, maintainable front-ends and back-ends for the web and for mobile devices.",
    pts: ["Web applications", "Mobile apps", "APIs & back-ends"],
    cls: "blk-deep lg:col-span-5 lg:min-h-[30rem] lg:mt-20",
    corner: "br" as const,
    tone: "var(--accent)",
    load: 0.5,
    icon: Code2,
  },
  {
    t: "Platforms & integrations",
    d: "Connecting systems so information moves cleanly between teams, partners and providers.",
    pts: ["System integration", "Workflow automation", "Partner APIs"],
    cls: "blk-accent lg:col-span-4 lg:min-h-[26rem]",
    corner: "tr" as const,
    tone: "currentColor",
    load: 0.65,
    icon: Layers,
  },
  {
    t: "Financial & data systems",
    d: "Software for the demands of finance: reconciliation, reporting, analysis tooling and secure data handling.",
    pts: ["Reporting tools", "Data pipelines", "Internal tooling"],
    cls: "bg-surface border hairline lg:col-span-4 lg:min-h-[26rem] lg:-mt-10",
    corner: "bl" as const,
    tone: "var(--accent)",
    load: 0.8,
    icon: Database,
  },
  {
    t: "Technology solutions",
    d: "Practical advice and delivery for modernising legacy systems and choosing the right foundations.",
    pts: ["Modernisation", "Architecture review", "Technical advisory"],
    cls: "blk-peach lg:col-span-4 lg:min-h-[26rem]",
    corner: "tl" as const,
    tone: "var(--accent)",
    load: 1,
    icon: Wrench,
  },
] as const;

function Capabilities() {
  return (
    <section id="capabilities" className="relative px-5 py-28 md:px-10 md:py-40" aria-labelledby="cap-title">
      <ChapterMark n="03" label="Capabilities" className="right-2 top-6 opacity-60 md:right-8" />
      <div className="relative mx-auto max-w-[1500px]">
        <SectionHead
          id="cap-title"
          eyebrow="Capabilities"
          title="What we"
          accent="build & advise on."
          aside={
            <p className="t-lead opacity-80">
              From a first sketch to a production platform — five capabilities, available individually or as one team.
            </p>
          }
        />
        <div className="grid gap-4 lg:grid-cols-12" data-stagger="46">
          {caps.map((c, i) => {
            const Icon = c.icon;
            return (
              <article
                key={c.t}
                tabIndex={0}
                className={cn(
                  "card-spin lift group relative flex flex-col justify-between overflow-hidden rounded-[1.6rem] p-7 outline-none md:p-10",
                  c.cls
                )}
              >
                <CornerArc corner={c.corner} tone={c.tone} size="clamp(5rem,12vw,11rem)" className="opacity-[0.14] transition-transform duration-700 group-hover:scale-110" />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Icon size={20} strokeWidth={1.7} className="shrink-0" aria-hidden="true" />
                    <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <Dial
                    progress={c.load}
                    className={cn(
                      "h-14 w-14 shrink-0 opacity-90 transition-transform duration-[1100ms] [transition-timing-function:cubic-bezier(.65,0,.2,1)] group-hover:rotate-45 group-focus-visible:rotate-45 md:h-[4.5rem] md:w-[4.5rem]",
                      c.cls.includes("blk-accent") && "text-[var(--blk-accent-fg)]"
                    )}
                  />
                </div>
                <div className="relative mt-16">
                  <h3 className="t-lg !text-[clamp(1.9rem,3.4vw,3.4rem)] balance">{c.t}</h3>
                  <p className="t-lead mt-4 max-w-md opacity-85">{c.d}</p>
                  <ul className="mt-6 border-b border-current/15">
                    {c.pts.map((p) => (
                      <li
                        key={p}
                        className="mono flex items-center gap-3 border-t border-current/15 py-3 transition-[padding] duration-500 group-hover:pl-2"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
        <Fade className="mt-14 flex flex-wrap items-center gap-4">
          <Btn to="/contact">Brief us on a project</Btn>
          <span className="mono max-w-sm opacity-60">
            Fixed-scope engagements or an embedded team — we will tell you which fits.
          </span>
        </Fade>
      </div>
    </section>
  );
}

/* ───────── HOW WE SHIP — scroll-synchronised sticky storytelling ─────────
   Why the numbers used to "close early": the phase label was driven by four
   independent ScrollTriggers, each one firing `setActive` from its own
   `onToggle`. With a viewport-sized gap between them the 01→04 counter jumped,
   and because the sticky column had no height relationship with the blocks the
   last phase arrived long before the section ended.

   Now the whole section is one pinned timeline: the counter, the label, the
   progress pips, the big ghost numeral and the copy of each phase are all driven
   by a single scrubbed `progress` value, so they cannot drift apart. */
const phases = [
  {
    t: "Discover",
    d: "We start by understanding the people, the problem and the constraints. The output is a shared brief, a realistic scope and a plan you can challenge.",
    pts: ["Stakeholder interviews", "Scope & priorities", "Technical assessment"],
    days: "Week 1–2",
  },
  {
    t: "Design",
    d: "Structure first, surface second. We design flows, systems and interfaces together so that what looks right also behaves right.",
    pts: ["Information architecture", "Interface design", "Clickable prototypes"],
    days: "Week 2–4",
  },
  {
    t: "Build",
    d: "Small, steady increments that you can see and use. Code is reviewed, tested and documented as we go — not at the end.",
    pts: ["Iterative delivery", "Automated testing", "Regular demos"],
    days: "Week 4–10",
  },
  {
    t: "Evolve",
    d: "Launch is a beginning. We monitor, support and improve — and hand over cleanly if you prefer to take the work in-house.",
    pts: ["Monitoring & support", "Continuous improvement", "Documented hand-over"],
    days: "Ongoing",
  },
];

function Ship() {
  const scope = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [pct, setPct] = useState(0);

  useLayoutEffect(() => {
    if (reduced()) return;
    const el = scope.current!;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        // quantise so we re-render at most ~200 times across the whole section
        // instead of once per scroll frame.
        const q = Math.round(self.progress * 200) / 200;
        setPct((prev) => (Math.abs(prev - q) > 0.004 ? q : prev));
        const i = Math.min(phases.length - 1, Math.floor(self.progress * phases.length + 0.0001));
        setActive((prev) => (prev === i ? prev : i));
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section id="ship" ref={scope} className="blk-bg2 relative px-5 md:px-10" aria-labelledby="ship-title">
      <div className="mx-auto grid max-w-[1500px] lg:grid-cols-12">
        <div className="pt-28 lg:sticky lg:top-0 lg:col-span-6 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:pb-16 lg:pt-32">
          <div>
            <Eyebrow className="mb-6">How we ship</Eyebrow>
            <h2 id="ship-title" className="t-lg">
              A calm process for
              <br />
              <span className="serif text-accent">complicated things.</span>
            </h2>
            <p className="t-lead mt-6 hidden max-w-md opacity-75 xl:block">
              Four phases, one team, no black boxes. You see the work as it is made and you can challenge it at every step.
            </p>
          </div>

          <div className="mt-10 hidden lg:block" aria-live="polite" aria-atomic="true">
            <div className="flex items-end gap-5">
              {/* counter — one film-strip, translated by exactly one slot per phase */}
              <div
                className="overflow-hidden font-display text-[clamp(4.5rem,9vw,10rem)] leading-[0.82] tracking-[-0.05em]"
                style={{ height: "0.86em", fontStretch: "78%" }}
              >
                <div
                  className="transition-transform duration-700 [transition-timing-function:cubic-bezier(.65,0,.2,1)]"
                  style={{ transform: `translateY(-${active * 0.86}em)` }}
                >
                  {phases.map((_, i) => (
                    <div key={i} className="flex h-[0.86em] items-center font-[800]">
                      <span className={i === active ? "text-accent" : "opacity-25"}>0{i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <div className="h-[2.6rem] overflow-hidden">
                  <div
                    className="transition-transform duration-700 [transition-timing-function:cubic-bezier(.65,0,.2,1)]"
                    style={{ transform: `translateY(-${active * 2.6}rem)` }}
                  >
                    {phases.map((p) => (
                      <div key={p.t} className="t-md flex h-[2.6rem] items-center whitespace-nowrap">
                        {p.t}
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mono mt-2 opacity-55">{phases[active].days}</p>
              </div>
            </div>

            {/* pips: filled by real scroll progress, not by a discrete index */}
            <div className="mt-6 flex gap-2" role="presentation">
              {phases.map((p, i) => {
                const local = Math.min(1, Math.max(0, pct * phases.length - i));
                return (
                  <span key={p.t} className="relative h-[3px] flex-1 overflow-hidden bg-line">
                    <span
                      className="absolute inset-y-0 left-0 block bg-accent transition-[width] duration-200"
                      style={{ width: `${local * 100}%` }}
                    />
                  </span>
                );
              })}
            </div>
            <p className="mono mt-3 opacity-45">{Math.round(pct * 100)}% of the process</p>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          {phases.map((p, i) => (
            <div
              key={p.t}
              className={cn(
                "flex min-h-[65vh] flex-col justify-center border-t py-16 hairline transition-opacity duration-700 lg:min-h-screen lg:border-t-0 lg:py-0",
                i === active ? "lg:opacity-100" : "lg:opacity-45"
              )}
            >
              <div className="flex items-center gap-4">
                <span className="mono text-accent">Phase 0{i + 1}</span>
                <span className="h-px flex-1 bg-line" />
                <span className="mono opacity-50">{p.days}</span>
              </div>
              <h3 className="t-xl mt-4 !text-[clamp(2.6rem,5vw,4.6rem)]">{p.t}</h3>
              <p className="t-lead mt-6 opacity-85">{p.d}</p>
              <RuleList className="mt-8 max-w-md" items={p.pts} numbered={false} dot="current" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── REPRESENTATIVE WORK — cards with the dial motif ───────── */
const projects = [
  {
    n: "01",
    tag: "Client portal",
    t: "A reporting portal a family office can actually read",
    d: "Consolidated positions, documents and a monthly letter in one place, replacing a folder of PDFs.",
    impact: ["−70% reporting time", "Mobile-first", "SSO + 2FA"],
    load: 0.5,
  },
  {
    n: "02",
    tag: "Reconciliation",
    t: "A reconciliation engine for a mid-sized lender",
    d: "Statements from eleven counterparties normalised into one ledger, with exceptions routed to a person.",
    impact: ["11 feeds", "Auto-matched 94%", "Audit trail"],
    load: 0.75,
  },
  {
    n: "03",
    tag: "Research tooling",
    t: "An internal library for a research desk",
    d: "Notes, sources and versions linked together so a thesis can be traced from claim to evidence.",
    impact: ["Versioned sources", "Full-text search", "Offline capture"],
    load: 0.9,
  },
];

function Work() {
  return (
    <section id="work" className="blk-bg2 px-5 py-24 md:px-10 md:py-32" aria-labelledby="sw-work-title">
      <div className="mx-auto max-w-[1500px]">
        <SectionHead
          id="sw-work-title"
          eyebrow="Representative work"
          title="Built quietly,"
          accent="running daily."
          aside={
            <p className="t-lead opacity-80">
              A few shapes of engagement. Client names are withheld until we have permission to publish them.
            </p>
          }
        />
        <div className="grid gap-4 md:grid-cols-3" data-stagger="40">
          {projects.map((p) => (
            <Spotlight key={p.n} className="card-spin lift overflow-hidden rounded-[1.4rem] border bg-bg hairline" strength={0.1}>
              <article className="group relative flex flex-col justify-between p-7">
              <div className="flex items-start justify-between">
                <span className="mono opacity-55">{p.n}</span>
                <Dial progress={p.load} className="h-12 w-12 text-[var(--ink)] transition-transform duration-[1100ms] [transition-timing-function:cubic-bezier(.65,0,.2,1)] group-hover:rotate-45" />
              </div>
              <div className="mt-12">
                <span className="mono text-accent">{p.tag}</span>
                <h3 className="t-md mt-3 !text-[clamp(1.2rem,1.9vw,1.55rem)] balance">{p.t}</h3>
                <p className="mt-3 text-[0.96rem] leading-relaxed opacity-75">{p.d}</p>
                <RuleList className="mt-6" items={p.impact} numbered={false} />
              </div>
              </article>
            </Spotlight>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── SPECIMEN — a code panel that types itself in ───────── */
const sample = [
  { ln: "01", t: "export async function reconcile(feed: Feed) {", k: "fn" },
  { ln: "02", t: "  const ledger = await book.open(feed.period);", k: "tx" },
  { ln: "03", t: "  const matched = match(ledger, feed.rows, rules);", k: "tx" },
  { ln: "04", t: "  return matched.exceptions.map(toTask);", k: "tx" },
  { ln: "05", t: "}", k: "fn" },
];

function Specimen() {
  const scope = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".spec-line",
        { opacity: 0, x: -10 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: { trigger: scope.current, start: "top 78%", once: true, invalidateOnRefresh: true },
        }
      );
      gsap.fromTo(
        ".spec-chip",
        { y: 16, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: scope.current, start: "top 74%", once: true, invalidateOnRefresh: true },
        }
      );
      gsap.to(".spec-glow", {
        opacity: 0.55,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, scope);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={scope} className="relative overflow-hidden px-5 py-24 md:px-10 md:py-32" aria-labelledby="spec-title">
      <div className="dotgrid pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1500px] items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-6" scramble>
            Specimen
          </Eyebrow>
          <h2 id="spec-title" className="t-xl">
            <Heading as="span" mode="lines" className="block">
              Readable
            </Heading>
            <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
              by design.
            </Heading>
          </h2>
          <p className="t-lead mt-8 max-w-md opacity-85">
            Code that a new engineer can reason about in an afternoon is cheaper to change for years. We optimise for the
            reader, not the writer.
          </p>
          <RuleList
            className="mt-8 max-w-md"
            numbered={false}
            items={["Typed at the boundaries", "Small, named functions", "Tests as documentation", "Decisions written down"]}
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#160f0f] p-5 shadow-[0_40px_100px_-50px_rgb(0_0_0/0.9)] md:p-7">
            <div className="mb-5 flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="mono ml-3 text-[#f6f0e8] opacity-45">reconcile.ts</span>
            </div>
            <pre className="overflow-x-auto text-[0.78rem] leading-[1.9] md:text-[0.86rem]">
              <code className="font-mono">
                {sample.map((l) => (
                  <span key={l.ln} className="spec-line flex gap-4">
                    <span className="select-none text-[#f6f0e8] opacity-25">{l.ln}</span>
                    <span className={cn("text-[#f6f0e8]", l.k === "fn" && "text-[#ffb397]")}>{l.t}</span>
                  </span>
                ))}
              </code>
            </pre>
            <span
              aria-hidden="true"
              className="spec-glow pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent opacity-25 blur-[60px]"
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {["TypeScript", "PostgreSQL", "Vitest", "CI/CD"].map((t) => (
                <span key={t} className="spec-chip mono rounded-md border border-white/15 px-2.5 py-1 text-[#f6f0e8] opacity-80">
                  {t}
                </span>
              ))}
            </div>
          </div>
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
    <section id="craft" className="overflow-hidden py-28 md:py-40" aria-labelledby="craft-title">
      <div className="mx-auto grid max-w-[1500px] items-center gap-14 px-5 md:px-10 lg:grid-cols-12">
        <MaskImage src={img.stairs} alt="Spiral concrete staircase seen from below" className="aspect-[4/5] rounded-t-full lg:col-span-5" parallax={10} reveal="circle" />
        <div className="lg:col-span-6 lg:col-start-7">
          <Eyebrow className="mb-6">Craft</Eyebrow>
          <h2 id="craft-title" className="t-xl">
            <Heading as="span" mode="lines" className="block">
              Quiet details,
            </Heading>
            <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
              <ShimmerText>loud results.</ShimmerText>
            </Heading>
          </h2>
          <WordFade className="t-lead mt-8 max-w-lg opacity-90">
            Good software is mostly invisible: the page that loads instantly, the report that reconciles, the form that forgives a typo. We sweat those details so your users never have to think about them.
          </WordFade>
          <ul className="mt-8 grid max-w-lg gap-x-8 sm:grid-cols-2">
            {["Accessible by default", "Performance budgets", "Readable, documented code", "Security considered early"].map((x) => (
              <li key={x} className="group/c mono flex items-center gap-3 border-t py-3.5 hairline transition-colors hover:border-accent/60">
                <span className="h-1.5 w-1.5 rounded-full bg-accent transition-all duration-500 group-hover/c:w-4" />
                <span className="transition-transform duration-500 group-hover/c:translate-x-1">{x}</span>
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
  useSeo({
    title: `Software development — ${BRAND.name}`,
    description:
      "Products, platforms and systems engineered like architecture: strategy, design, build and long-term evolution.",
  });
  return (
    <>
      <SectionRail
        targets={[
          { id: "page-title", label: "Overview" },
          { id: "capabilities", label: "Capabilities" },
          { id: "ship", label: "How we ship" },
          { id: "work", label: "Work" },
          { id: "spec-title", label: "Specimen" },
          { id: "craft", label: "Craft" },
        ]}
      />
      <PageHero />
      <Capabilities />
      <Ship />
      <Work />
      <Specimen />
      <Craft />
      <MarqueeBand words={["Strategy", "Design", "Engineering", "Integration", "Support"]} tone="ink" rotate={1} reverse className="py-6" />
      <CTA title={["Build it", "properly."]} kicker="Brief us on a project" />
    </>
  );
}
