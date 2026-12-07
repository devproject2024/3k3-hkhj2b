import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Btn, Eyebrow, Fade, Heading, MaskImage, RuleList, SectionHead, Shape, Stats } from "../components/ui";
import { PageHero } from "../components/PageHero";
import { CTA } from "../components/CTA";
import { TLink } from "../components/Transition";
import { MarqueeBand, SectionRail } from "../components/fx";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";
import { img } from "../assets";
import { cn } from "../utils/cn";
import { img as IMG } from "../assets";

/* ───────── Founders: the people who hold the standard ───────── */
const people = [
  {
    n: "01",
    name: "A. Founder",
    role: "Managing Partner — Investment",
    line: "Sets the house view on capital, structure and what we are prepared to carry.",
    bio: "Two decades across private markets and portfolio construction. Believes the mandate should be explainable on a single page before a rupee moves.",
    focus: ["Allocation", "Structuring", "Stewardship"],
    tone: "blk-peach",
    image: IMG.stones,
  },
  {
    n: "02",
    name: "B. Founder",
    role: "Partner — Markets",
    line: "Owns the risk framework, position sizing and the review that follows every session.",
    bio: "Traded through several regimes and treats the loss column as the most honest document in the business. Speaks in probabilities, not certainties.",
    focus: ["Risk framework", "Execution", "Research"],
    tone: "blk-accent",
    image: IMG.silk,
  },
  {
    n: "03",
    name: "C. Founder",
    role: "Partner — Software",
    line: "Leads engineering and design as one practice, because the two are not separable.",
    bio: "Built platforms for regulated finance before founding the studio arm. Reviews architecture the way an editor reads a manuscript.",
    focus: ["Architecture", "Design systems", "Delivery"],
    tone: "blk-deep",
    image: IMG.paper,
  },
];

export default function Founders() {
  useSeo({
    title: `Founders & leadership — ${BRAND.name}`,
    description: "The people behind Arquenox: their backgrounds, their principles and how they work together.",
  });
  const [open, setOpen] = useState(0);

  return (
    <>
      <SectionRail
        targets={[
          { id: "page-title", label: "Overview" },
          { id: "people-title", label: "Leadership" },
          { id: "together-title", label: "Collaboration" },
        ]}
      />
      <PageHero
        n="05"
        eyebrow="Founders"
        title="Three practices,"
        accent="one signature."
        lead="Arquenox is led by its founders — not a management layer above them. Each partner owns a discipline end to end, and each is accountable for the standard it is held to."
        actions={
          <>
            <Btn to="/careers" size="lg">
              Work with us
            </Btn>
            <Btn to="/contact" variant="secondary" size="lg">
              Get in touch
            </Btn>
          </>
        }
        meta="Small by design"
        figure="arch"
        image="wall"
      />

      <section className="ambient px-5 py-24 md:px-10 md:py-32" aria-labelledby="people-title">
        <div className="mx-auto max-w-[1500px]">
          <SectionHead
            id="people-title"
            eyebrow="Leadership"
            title="Accountable,"
            accent="personally."
            aside={
              <p className="t-lead opacity-80">
                No committee decides in the abstract. Every mandate, trade and release has a named owner.
              </p>
            }
          />

          <div className="border-b hairline" data-stagger="30">
            {people.map((p, i) => {
              const on = open === i;
              return (
                <article key={p.n} className="group border-t hairline transition-colors duration-500 hover:border-accent/50">
                  <button
                    type="button"
                    onClick={() => setOpen(on ? -1 : i)}
                    aria-expanded={on}
                    aria-controls={`founder-${i}`}
                    className="flex w-full items-center gap-4 py-6 text-left md:gap-8 md:py-8"
                  >
                    <span className="mono w-8 shrink-0 opacity-55">{p.n}</span>
                    <span
                      className={cn(
                        "t-lg flex-1 !text-[clamp(1.8rem,5vw,4.2rem)] transition-transform duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)]",
                        "group-hover:translate-x-2",
                        on && "text-accent"
                      )}
                    >
                      {p.name}
                    </span>
                    <span className="mono hidden max-w-[16rem] text-right leading-relaxed opacity-60 lg:block">{p.role}</span>
                    <span
                      className={cn(
                        "grid h-12 w-12 shrink-0 place-items-center rounded-full border transition-all duration-500",
                        on ? "rotate-45 border-transparent bg-accent text-[var(--accent-ink)]" : "border-line"
                      )}
                      aria-hidden="true"
                    >
                      <ArrowUpRight size={20} />
                    </span>
                  </button>
                  <div
                    id={`founder-${i}`}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)]",
                      on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-8 pb-10 md:grid-cols-12 md:gap-10">
                        <div className="md:col-span-4 lg:col-span-3">
                          <MaskImage
                            src={p.image}
                            alt=""
                            className="aspect-[4/5] w-full rounded-t-full"
                            parallax={6}
                            reveal="up"
                          />
                        </div>
                        <div className="md:col-span-8 lg:col-span-5">
                          <p className="mono text-accent lg:hidden">{p.role}</p>
                          <p className="t-lead mt-3 max-w-xl opacity-90 md:mt-0">{p.line}</p>
                          <p className="mt-5 max-w-xl opacity-75">{p.bio}</p>
                          <p className="mono mt-6 rounded-md border border-dashed border-accent px-3 py-2 text-accent">
                            [ Replace with the real name, role and biography ]
                          </p>
                        </div>
                        <div className="md:col-span-8 md:col-start-5 lg:col-span-4 lg:col-start-9">
                          <h3 className="mono mb-3 opacity-50">Focus</h3>
                          <RuleList items={p.focus} numbered={false} />
                          <h3 className="mono mb-3 mt-8 opacity-50">Reach</h3>
                          <a href={`mailto:${BRAND.email}`} className="tlink">
                            {BRAND.email}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How we work together */}
      <section className="blk-bg2 px-5 py-24 md:px-10 md:py-32" aria-labelledby="together-title">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-6">The collaboration</Eyebrow>
            <h2 id="together-title" className="t-xl">
              <Heading as="span" mode="lines" className="block">
                One table,
              </Heading>
              <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
                three views.
              </Heading>
            </h2>
            <p className="t-lead mt-8 max-w-md opacity-80">
              The partners meet weekly and review decisions, not headlines. Anything that cannot be defended in plain language
              goes back to the desk that raised it.
            </p>
            <Stats
              className="mt-12"
              items={[
                { n: "3", label: "Partners" },
                { n: "4", label: "Disciplines" },
                { n: "1", label: "Standard" },
                { n: "12+", label: "Years together", sub: "[placeholder]" },
              ]}
            />
          </div>
          <div className="relative lg:col-span-6 lg:col-start-7">
            <MaskImage
              src={img.stairs}
              alt="Spiral staircase seen from below"
              className="aspect-[4/5] w-full rounded-t-full"
              parallax={8}
              reveal="circle"
            />
            <Shape k="circle" className="absolute -left-6 bottom-14 h-24 w-24 bg-accent" />
          </div>
        </div>
      </section>

      {/* Open invitation */}
      <section className="px-5 py-24 md:px-10" aria-labelledby="join-title">
        <div className="mx-auto max-w-[1500px] rounded-[1.6rem] border bg-surface p-8 hairline md:p-14">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 id="join-title" className="t-lg">
                We are always glad to meet people who{" "}
                <span className="serif text-accent">do the work properly.</span>
              </h2>
            </div>
            <Fade className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Btn to="/careers">See open roles</Btn>
              <Btn to="/contact" variant="secondary">
                Say hello
              </Btn>
            </Fade>
          </div>
        </div>
      </section>

      <MarqueeBand words={["Investment", "Markets", "Software"]} tone="ink" rotate={-1} className="py-8" />
      <CTA title={["Built by", "people, not layers."]} kicker="Speak to a partner" />
      <div className="sr-only">
        <TLink to="/about">About {BRAND.name}</TLink>
      </div>
    </>
  );
}
