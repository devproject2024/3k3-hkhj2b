import { useState } from "react";
import { Plus } from "lucide-react";
import { Btn, Eyebrow, Fade, Heading } from "../ui";
import { img } from "../../assets";
import { cn } from "../../utils/cn";

/* ──────────────── SELECTED WORK — expanding slices ──────────────── */
const works = [
  { n: "01", tag: "Investment", title: "[Project name]", image: img.stairs, alt: "Spiral concrete staircase seen from below" },
  { n: "02", tag: "Software", title: "[Project name]", image: img.paper, alt: "Folded paper architecture model" },
  { n: "03", tag: "Financial services", title: "[Project name]", image: img.wall, alt: "Rose plaster wall with an arched doorway" },
  { n: "04", tag: "Technology solutions", title: "[Project name]", image: img.shadow, alt: "Palm shadows on a warm wall" },
];

export function Work({ heading = true }: { heading?: boolean }) {
  const [active, setActive] = useState(0);
  return (
    <section className="px-5 py-28 md:px-10 md:py-40" aria-labelledby="work-title">
      <div className="mx-auto max-w-[1500px]">
        {heading && (
          <div className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <Eyebrow className="mb-6">Selected work</Eyebrow>
              <h2 id="work-title" className="t-xl">
                <Heading as="span" mode="lines" className="block">
                  Work we are
                </Heading>
                <Heading as="span" mode="lines" delay={0.12} className="serif block text-accent">
                  proud to show.
                </Heading>
              </h2>
            </div>
            <div className="flex flex-col justify-end gap-4 lg:col-span-4">
              <p className="t-lead opacity-80">
                A preview of how case studies will appear. Each slice expands to reveal the brief, our role and the outcome.
              </p>
              <p className="mono text-accent">[ Placeholder content — replace with real engagements ]</p>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-2 lg:h-[72vh] lg:min-h-[34rem] lg:flex-row" data-cursor="Explore">
          {works.map((w, i) => {
            const on = active === i;
            return (
              <div
                key={w.n}
                role="button"
                tabIndex={0}
                aria-expanded={on}
                aria-label={`${w.tag} — ${w.title}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setActive(i))}
                className={cn(
                  "group relative cursor-pointer overflow-hidden text-[#f6f0e8] transition-[flex-grow,height] duration-[900ms] [transition-timing-function:cubic-bezier(.7,0,.2,1)] lg:h-auto lg:min-w-0 lg:basis-0",
                  on ? "h-[26rem] lg:grow-[5]" : "h-[5.5rem] lg:grow-[1]",
                  i === 0 && "rounded-t-[2rem] lg:rounded-tl-[40vw] lg:rounded-tr-none",
                  i === works.length - 1 && "rounded-b-[2rem] lg:rounded-br-[40vw] lg:rounded-bl-none"
                )}
              >
                <img
                  src={w.image}
                  alt={w.alt}
                  loading="lazy"
                  className={cn(
                    "img-tone absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] [transition-timing-function:cubic-bezier(.2,.8,.2,1)]",
                    on ? "scale-100" : "scale-[1.25]"
                  )}
                />
                <div
                  className={cn(
                    "absolute inset-0 transition-opacity duration-700",
                    on ? "bg-gradient-to-t from-black/75 via-black/10 to-transparent" : "bg-[#2b1414]/60"
                  )}
                />
                {/* collapsed label */}
                <div
                  className={cn(
                    "absolute inset-0 flex items-center gap-4 p-5 transition-opacity duration-500 lg:flex-col lg:justify-end lg:p-6",
                    on ? "pointer-events-none opacity-0" : "opacity-100"
                  )}
                >
                  <span className="mono">{w.n}</span>
                  <span className="t-md ml-2 lg:ml-0 lg:[writing-mode:vertical-rl] lg:rotate-180">{w.tag}</span>
                </div>
                {/* expanded content */}
                <div
                  className={cn(
                    "absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 transition-all duration-700 md:p-8 lg:min-w-[26rem]",
                    on ? "translate-y-0 opacity-100 delay-300" : "pointer-events-none translate-y-6 opacity-0"
                  )}
                >
                  <div className="mono flex items-center gap-3">
                    <span className="rounded-md bg-accent px-2 py-1 text-[#2b1414]">{w.tag}</span>
                    <span className="opacity-80">Case study {w.n}</span>
                  </div>
                  <h3 className="t-lg !text-[clamp(2rem,4vw,4rem)]">{w.title}</h3>
                  <p className="max-w-md opacity-85">
                    Replace with a short summary: the brief, what we did and what changed. Add client name, scope and outcomes
                    only when they can be verified.
                  </p>
                </div>
                <span
                  className={cn(
                    "absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-[#f6f0e8]/90 text-[#2b1414] transition-transform duration-700",
                    on ? "rotate-45" : "rotate-0"
                  )}
                  aria-hidden="true"
                >
                  <Plus size={20} />
                </span>
              </div>
            );
          })}
        </div>

        <Fade className="mt-12 flex justify-center">
          <Btn to="/contact" variant="secondary">
            Start your project
          </Btn>
        </Fade>
      </div>
    </section>
  );
}

/* ──────────────── WHY TESSERA — sticky heading + accordion ──────────────── */
const reasons = [
  {
    t: "One company, connected disciplines",
    d: "Strategy, capital, markets and software sit under one roof rather than being outsourced to each other. That means fewer hand-offs, shorter feedback loops and shared accountability.",
  },
  {
    t: "Design-led engineering",
    d: "We treat software as a designed object. Interfaces, architecture and documentation are considered together, so what we build is understandable to the people who use it and the people who maintain it.",
  },
  {
    t: "Risk-aware by default",
    d: "Whether we are allocating capital, sizing a position or releasing a product, we begin with downside. It makes our decisions slower to make and easier to trust.",
  },
  {
    t: "Plain-spoken communication",
    d: "Regular updates, direct answers and no jargon for its own sake. If something is uncertain, we say so; if something is not our expertise, we say that too.",
  },
  {
    t: "A long-term outlook",
    d: "We choose relationships, investments and technologies we expect to still be proud of in five years — and we build accordingly.",
  },
];

export function Why() {
  const [open, setOpen] = useState(0);
  return (
    <section className="blk-bg2 px-5 py-28 md:px-10 md:py-44" aria-labelledby="why-title">
      <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Eyebrow className="mb-6">Why work with us</Eyebrow>
            <h2 id="why-title" className="t-xl">
              <Heading as="span" mode="lines" className="block">
                Why
              </Heading>
              <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
                ARQUENOX.
              </Heading>
            </h2>
            <p className="t-lead mt-8 max-w-sm opacity-80">
              Five working principles you can hold us to — in every conversation, mandate and project.
            </p>
            <div className="mt-10">
              <Btn to="/about" variant="outline">
                Read our story
              </Btn>
            </div>
          </div>
        </div>
        <ul className="border-b hairline lg:col-span-7">
          {reasons.map((r, i) => {
            const on = open === i;
            return (
              <li key={r.t} className="border-t hairline">
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`why-${i}`}
                    onClick={() => setOpen(on ? -1 : i)}
                    className="group flex w-full items-center gap-5 py-7 text-left md:gap-8 md:py-9"
                  >
                    <span className={cn("mono w-8 transition-colors", on && "text-accent")}>0{i + 1}</span>
                    <span
                      className={cn(
                        "t-md flex-1 transition-transform duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:translate-x-2",
                        on && "translate-x-2"
                      )}
                    >
                      {r.t}
                    </span>
                    <span
                      className={cn(
                        "grid h-11 w-11 shrink-0 place-items-center rounded-[0.7rem] border border-line transition-all duration-500",
                        on ? "rotate-45 border-transparent bg-accent text-[var(--accent-ink)]" : "group-hover:bg-ink group-hover:text-bg"
                      )}
                    >
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`why-${i}`}
                  role="region"
                  className={cn(
                    "grid transition-[grid-template-rows] duration-700 [transition-timing-function:cubic-bezier(.7,0,.2,1)]",
                    on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className={cn("t-lead max-w-xl pb-9 pl-[3.25rem] opacity-80 transition-all duration-700 md:pl-[4.5rem]", on ? "translate-y-0 opacity-80" : "translate-y-4 opacity-0")}>
                      {r.d}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
