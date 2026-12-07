import { ArrowUpRight } from "lucide-react";
import { Accordion, Btn, Eyebrow, Heading, Marquee, RuleList, Shape, Stats } from "../ui";
import { HorizontalGallery, ScrollTextFill } from "../fx";
import { img } from "../../assets";
import { TLink } from "../Transition";
import { Dial } from "../brand/Dial";
import { BRAND } from "../../lib/brand";

/* ──────────────── SIGNALS — the numbers band ──────────────── */
export function Signals() {
  return (
    <section className="relative px-5 py-16 md:px-10 md:py-20" aria-label="The firm at a glance">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" aria-hidden="true" />
      <div className="mx-auto max-w-[1500px]">
        <Stats
          items={[
            { n: "04", label: "Disciplines", sub: "Investment, trading, finance, software" },
            { n: "1", label: "Standard", sub: "Applied to every mandate" },
            { n: "12+", label: "Years at the desk", sub: "Partner experience, combined" },
            { n: "100%", label: "Written decisions", sub: "No verbal-only mandates" },
          ]}
        />
        <p className="mono mt-6 max-w-3xl opacity-45">
          We publish no performance figures on this site. Verified numbers are shared only in the context of a mandate, with the
          disclosures the relevant regulator requires.
        </p>
      </div>
    </section>
  );
}

/* ──────────────── GALLERY — pinned film-strip of the practice ──────────────── */
export function Gallery() {
  const frames = [
    { src: img.arch, cap: "Investment — patient structures", alt: "Curved terracotta architecture" },
    { src: img.silk, cap: "Trading — movement under control", alt: "Orange silk in motion" },
    { src: img.stones, cap: "Research — balanced evidence", alt: "Balanced stones and a sphere" },
    { src: img.paper, cap: "Software — built from models", alt: "Folded paper architecture" },
    { src: img.stairs, cap: "Process — one step at a time", alt: "Spiral staircase" },
  ];
  return (
    <>
      <section className="px-5 pt-24 md:px-10 md:pt-32">
        <div className="mx-auto max-w-[1500px]">
          <Eyebrow className="mb-6" scramble>
            The practice
          </Eyebrow>
          <ScrollTextFill text="Four disciplines, moving together." className="t-mega !text-[clamp(2.4rem,9vw,9rem)]" />
        </div>
      </section>
      <HorizontalGallery className="py-10" startLabel="Encounters" endLabel="Five frames" panelClass="max-lg:pb-2">
        {frames.map((f) => (
          <figure key={f.cap} className="group">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
              <img
                src={f.src}
                alt={f.alt}
                loading="lazy"
                className="img-tone h-full w-full object-cover transition-transform duration-[1400ms] [transition-timing-function:cubic-bezier(.2,.8,.2,1)] group-hover:scale-105"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            </div>
            <figcaption className="mono mt-4 flex items-center gap-3 opacity-60">
              <span className="h-1 w-1 rounded-full bg-accent" />
              {f.cap}
            </figcaption>
          </figure>
        ))}
      </HorizontalGallery>
    </>
  );
}

/* ──────────────── INSIGHTS — what we are writing ──────────────── */
const notes = [
  {
    to: "/research",
    tag: "Research",
    title: "Why we size positions before we choose them",
    meta: "Risk · 6 min",
  },
  {
    to: "/journal",
    tag: "Journal",
    title: "The rename, and why we made it",
    meta: "Studio · 4 min",
  },
  {
    to: "/research",
    tag: "Research",
    title: "Software is a capital allocation decision",
    meta: "Software · 8 min",
  },
];

export function Insights() {
  return (
    <section className="px-5 py-28 md:px-10 md:py-40" aria-labelledby="insights-title">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow className="mb-6">Thinking</Eyebrow>
            <h2 id="insights-title" className="t-xl">
              <Heading as="span" mode="lines" className="block">
                We write down
              </Heading>
              <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
                what we think.
              </Heading>
            </h2>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
            <p className="t-lead opacity-80">Notes on markets, capital and the systems that carry both — published as we learn.</p>
            <Btn to="/research" variant="secondary">
              All research
            </Btn>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {notes.map((n, i) => (
            <TLink
              key={n.title}
              to={n.to}
              className="lift group relative flex min-h-[16rem] flex-col justify-between overflow-hidden rounded-[1.4rem] border bg-surface p-7 hairline"
            >
              <div className="flex items-start justify-between">
                <span className="mono rounded-md border border-line px-2 py-1 opacity-70">{n.tag}</span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-bg transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={17} />
                </span>
              </div>
              <div>
                <h3 className="t-md !text-[clamp(1.2rem,2vw,1.65rem)] balance">{n.title}</h3>
                <p className="mono mt-4 opacity-50">{n.meta}</p>
              </div>
              <span
                className="pointer-events-none absolute -bottom-16 -right-10 h-32 w-32 rounded-full bg-accent/10 transition-transform duration-700 group-hover:scale-125"
                aria-hidden="true"
              />
              <span className="sr-only">{i + 1}</span>
            </TLink>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────── HOW WE WORK — three-step band ──────────────── */
export function Method() {
  const steps = [
    { n: "01", t: "Frame the question", d: "We start with what could go wrong and what you actually need, not with the product we would like to sell you." },
    { n: "02", t: "Put it in writing", d: "Scope, terms, risk limits and timelines are documented in plain language before any work begins." },
    { n: "03", t: "Stay accountable", d: "A named partner owns the outcome. Reviews are scheduled, honest and open to challenge." },
  ];
  return (
    <section className="blk-deep relative overflow-hidden px-5 py-28 md:px-10 md:py-36" aria-labelledby="method-title">
      <div className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-accent opacity-[0.12] blur-[110px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <Eyebrow className="mb-6">How we work</Eyebrow>
            <h2 id="method-title" className="t-xl">
              <Heading as="span" mode="lines" className="block">
                No theatre,
              </Heading>
              <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
                no surprises.
              </Heading>
            </h2>
          </div>
          <p className="t-lead max-w-sm opacity-75">
            The same three moves whether the work is a mandate, a market position or a release.
          </p>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="sweep relative overflow-hidden rounded-[1.4rem] border border-current/15 p-7 transition-colors duration-500 hover:border-accent/40 md:p-9">
              <div className="flex items-center justify-between">
                <span className="mono opacity-60">{s.n}</span>
                <Dial progress={Number(s.n) / 3} className="h-10 w-10 opacity-70" />
              </div>
              <h3 className="t-md mt-12 !text-[clamp(1.35rem,2.4vw,2rem)]">{s.t}</h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed opacity-70">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Btn to="/about" variant="light">
            How the company works
          </Btn>
          <Btn to="/founders" variant="ghost-light">
            Meet the founders
          </Btn>
        </div>
      </div>
    </section>
  );
}

/* ──────────────── FAQ TEASER ──────────────── */
export function FaqTeaser() {
  return (
    <section className="px-5 py-28 md:px-10 md:py-36" aria-labelledby="home-faq-title">
      <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Eyebrow className="mb-6">Questions</Eyebrow>
            <h2 id="home-faq-title" className="t-xl">
              <Heading as="span" mode="lines" className="block">
                Asked
              </Heading>
              <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
                often.
              </Heading>
            </h2>
            <p className="t-lead mt-8 max-w-sm opacity-80">
              The honest answers to the things people ask before they get in touch.
            </p>
            <div className="mt-8">
              <Btn to="/faq" variant="outline">
                The full FAQ
              </Btn>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <Accordion
            items={[
              {
                q: "Do you provide investment advice through this site?",
                a: "No. Nothing here is advice or an offer. Any regulated service is provided only under a signed agreement, after onboarding.",
              },
              {
                q: "How is risk managed?",
                a: "Risk is defined before capital moves: a stated loss tolerance, a holding horizon and a review point for every position or commitment.",
              },
              {
                q: "What kind of software work do you take on?",
                a: "Products and platforms for finance and beyond — plus architecture reviews and technical advisory as standalone engagements.",
              },
              {
                q: "How quickly will you reply?",
                a: `Within two working days, by a person who has read your message. Write to ${BRAND.email}.`,
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/* ──────────────── CAREERS TEASER + WORDMARK BAND ──────────────── */
export function Join() {
  return (
    <>
      <section className="px-5 pb-6 md:px-10" aria-labelledby="join-title">
        <div className="mx-auto max-w-[1500px]">
          <div className="relative overflow-hidden rounded-[1.6rem] border bg-surface p-8 hairline md:p-14">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <Eyebrow className="mb-6">Careers</Eyebrow>
                <h2 id="join-title" className="t-lg">
                  We hire slowly, for people who{" "}
                  <span className="serif text-accent">do the work properly.</span>
                </h2>
                <p className="t-lead mt-6 max-w-lg opacity-80">
                  Four-day weeks, one-to-one access to a partner, and a written standard you can hold us to. Six roles are open
                  right now.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Btn to="/careers">See open roles</Btn>
                  <Btn to="/contact" variant="secondary">
                    Say hello
                  </Btn>
                </div>
              </div>
              <div className="lg:col-span-4 lg:col-start-9">
                <RuleList
                  numbered={false}
                  items={["Every application gets a reply", "Paid exercises only", "Salary bands shared early", "No panel interviews"]}
                />
              </div>
            </div>
            <Shape k="quarter" className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 bg-accent/10" />
          </div>
        </div>
      </section>

      <div className="relative overflow-hidden py-14" aria-hidden="true">
        <Marquee
          items={["Clarity", "Craft", "Care", "Candour", "Patience"]}
          speed={55}
          direction={-1}
          skew={false}
          className="border-y hairline py-5"
          itemClass="t-lg !font-semibold opacity-70"
          sepClass="text-accent"
        />
      </div>
    </>
  );
}
