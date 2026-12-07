import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Btn, Eyebrow, Fade, Heading, RuleList, SectionHead, Shape } from "../components/ui";
import { PageHero } from "../components/PageHero";
import { CTA } from "../components/CTA";
import { TLink } from "../components/Transition";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";
import { img } from "../assets";
import { cn } from "../utils/cn";
import { scrollToId } from "../lib/motion";
import { MarqueeBand, ProgressRail, SectionRail, WordFade } from "../components/fx";

/* ───────── Research index: filterable notes ───────── */
const topics = ["All", "Markets", "Capital", "Software", "Risk"] as const;
type Topic = (typeof topics)[number];

type Note = {
  n: string;
  title: string;
  topic: Exclude<Topic, "All">;
  date: string;
  read: string;
  standfirst: string;
  body: string[];
};

const notes: Note[] = [
  {
    n: "017",
    title: "Why we size positions before we choose them",
    topic: "Risk",
    date: "Nov 2026",
    read: "6 min",
    standfirst:
      "Most desks pick a view and then work out how much to put behind it. We invert the order, and it changes which views we are willing to hold at all.",
    body: [
      "A view is only as useful as the size you can carry it at. If a position is right but sized so large that a normal drawdown forces you out, the analysis was never the binding constraint — the sizing was.",
      "We therefore start every idea with the loss: what a plausible adverse move costs, how long we can hold it while wrong, and what else in the book it correlates with. Ideas that fail that test are not debated further. It sounds austere; in practice it removes a great deal of noise.",
      "The second-order benefit is behavioural. When the size is decided in advance, the decision to exit becomes mechanical rather than emotional, and reviews can focus on process instead of defending a number.",
    ],
  },
  {
    n: "016",
    title: "Software is a capital allocation decision",
    topic: "Software",
    date: "Oct 2026",
    read: "8 min",
    standfirst:
      "A system that cannot be changed cheaply is a liability on the balance sheet, whether or not it appears there.",
    body: [
      "Every platform has a running cost and a change cost. Most organisations measure the first and ignore the second, which is why a system that looked efficient at launch becomes expensive the moment the business moves.",
      "We treat architecture as a series of bets on future change. Clear boundaries, boring dependencies and documented decisions are not aesthetic preferences — they are ways of keeping the option to change alive.",
      "The test we apply is simple: could a competent engineer who has never seen this codebase make a small, safe change within a day? If not, the organisation is paying a tax it is not measuring.",
    ],
  },
  {
    n: "015",
    title: "The quiet compounding of reputation",
    topic: "Capital",
    date: "Sep 2026",
    read: "5 min",
    standfirst:
      "Returns are reported quarterly. Trust is built in the conversations between the reports, and it is the more durable asset.",
    body: [
      "Capital can be replaced. The willingness of a partner to bring you a difficult situation early cannot. That willingness is earned by how you behave when the numbers are unattractive.",
      "We try to make bad news travel faster than good news internally, and to make sure the first version of it is accurate. It is a small discipline with a long half-life.",
    ],
  },
  {
    n: "014",
    title: "Reading liquidity as a schedule, not a number",
    topic: "Markets",
    date: "Aug 2026",
    read: "7 min",
    standfirst:
      "Depth on a screen describes a moment. What matters for a mandate is how that depth behaves on the day everyone needs it at once.",
    body: [
      "Liquidity is usually quoted as an average — a spread, a volume, a depth profile. Averages describe quiet days, and quiet days are not when the constraint binds.",
      "For portfolio work we model liquidity as a schedule: what could be exited in a day, in a week, in a month, under stressed conditions and at what discount. That schedule is what we hold against the liabilities and obligations of the mandate.",
      "The practical effect is that we hold more cash than a naive optimisation would suggest, and we sleep better for it.",
    ],
  },
  {
    n: "013",
    title: "Interfaces are contracts",
    topic: "Software",
    date: "Jul 2026",
    read: "4 min",
    standfirst: "A UI is a promise about what the system will do. Breaking it is a broken contract, not a design tweak.",
    body: [
      "When a button says save, it must save. When a progress bar says 40%, it should be 40%. Small lies in an interface compound into a user who no longer trusts anything the system says.",
      "This is why we treat copy as part of the engineering deliverable: labels, empty states and error messages are the moments where the contract is either honoured or broken.",
    ],
  },
  {
    n: "012",
    title: "Concentration is a form of conviction — and of error",
    topic: "Capital",
    date: "Jun 2026",
    read: "9 min",
    standfirst:
      "A portfolio that looks diversified by count can be concentrated by driver. We map exposures to causes before we map them to names.",
    body: [
      "Two holdings in different sectors can share a single driver — a rate path, a currency, a supply chain. Counting names tells you nothing about how many independent bets you actually hold.",
      "We decompose exposures into drivers first, then check whether the portfolio's largest risk is the thesis we are most confident in. If it is not, something needs to change.",
    ],
  },
];

export default function Research() {
  useSeo({
    title: `Research — ${BRAND.name}`,
    description: "Notes on markets, capital and software — the thinking that shapes our decisions.",
  });
  const [topic, setTopic] = useState<Topic>("All");
  const [openNote, setOpenNote] = useState<string | null>(notes[0].n);

  const shown = useMemo(() => (topic === "All" ? notes : notes.filter((n) => n.topic === topic)), [topic]);

  return (
    <>
      <SectionRail
        targets={[
          { id: "page-title", label: "Overview" },
          { id: "notes", label: "Notes" },
          { id: "digest-title", label: "Digest" },
        ]}
      />
      <PageHero
        n="04"
        eyebrow="Research"
        title="Thinking,"
        accent="in public."
        lead="Notes we write for ourselves and share anyway: what we are learning about markets, capital and the systems that carry both."
        actions={
          <>
            <Btn href="#notes" size="lg" onClick={() => scrollToId("notes")}>
              Read the notes
            </Btn>
            <Btn to="/contact" variant="secondary" size="lg">
              Discuss a theme
            </Btn>
          </>
        }
        meta="Updated monthly"
        figure="quarter"
        image="stones"
      />

      {/* Filters */}
      <section className="px-5 pt-6 md:px-10" aria-label="Filter research">
        <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-2 border-y py-4 hairline">
          <span className="mono mr-2 opacity-50">Topic</span>
          {topics.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={topic === t}
              onClick={() => setTopic(t)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-[0.9rem] font-[540] transition-colors duration-300",
                topic === t ? "border-transparent bg-ink text-bg" : "border-line hover:border-ink"
              )}
            >
              {t}
            </button>
          ))}
          <span className="mono ml-auto opacity-50">
            {shown.length} {shown.length === 1 ? "note" : "notes"}
          </span>
        </div>
      </section>

      {/* Notes */}
      <section id="notes" className="ambient relative px-5 py-16 md:px-10 md:py-24" aria-labelledby="notes-title">
        <ProgressRail className="left-1 md:left-4" />
        <div className="mx-auto max-w-[1500px]">
          <h2 id="notes-title" className="sr-only">
            Research notes
          </h2>
          <div className="border-b hairline" data-stagger="26">
            {shown.map((note) => {
              const on = openNote === note.n;
              return (
                <article key={note.n} className="group border-t hairline transition-colors duration-500 hover:border-accent/40">
                  <button
                    type="button"
                    onClick={() => setOpenNote(on ? null : note.n)}
                    aria-expanded={on}
                    aria-controls={`note-${note.n}`}
                    className="flex w-full items-start gap-4 py-6 text-left md:gap-8 md:py-8"
                  >
                    <span className="mono mt-1 w-10 shrink-0 opacity-50">{note.n}</span>
                    <span className="flex-1">
                      <span className="mono mb-2 flex flex-wrap items-center gap-3 opacity-60">
                        <span className="text-accent opacity-100">{note.topic}</span>
                        <span aria-hidden="true">·</span>
                        <span>{note.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{note.read}</span>
                      </span>
                      <span
                        className={cn(
                          "t-lg block !text-[clamp(1.5rem,3.6vw,3.2rem)] transition-all duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:translate-x-1",
                          on && "text-accent"
                        )}
                      >
                        {note.title}
                      </span>
                      <span className="t-lead mt-3 block max-w-3xl opacity-75">{note.standfirst}</span>
                    </span>
                    <span
                      className={cn(
                        "mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-500",
                        on ? "rotate-45 border-transparent bg-accent text-[var(--accent-ink)]" : "border-line"
                      )}
                      aria-hidden="true"
                    >
                      <ArrowUpRight size={19} />
                    </span>
                  </button>
                  <div
                    id={`note-${note.n}`}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)]",
                      on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="copy px-0 pb-10 md:pl-[4.5rem]">
                        {note.body.map((p, j) => (
                          <p key={j}>{p}</p>
                        ))}
                        <p className="mono !text-[0.7rem] !normal-case !tracking-normal opacity-45">
                          This note is general commentary, not investment advice. [Replace with authored content and a byline
                          before publication.]
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Subscribe / cadence */}
      <section className="blk-peach px-5 py-24 md:px-10 md:py-32" aria-labelledby="digest-title">
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full">
              <img src={img.shadow} alt="Palm shadows across a warm wall" className="img-tone h-full w-full object-cover" loading="lazy" />
            </div>
            <Shape k="circle" className="absolute -right-4 top-10 h-20 w-20 bg-accent" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow className="mb-6">The digest</Eyebrow>
            <h2 id="digest-title" className="t-xl">
              <Heading as="span" mode="lines" className="block">
                One letter,
              </Heading>
              <Heading as="span" mode="lines" delay={0.1} className="serif block">
                once a month.
              </Heading>
            </h2>
            <WordFade className="t-lead mt-8 max-w-md opacity-90">
              A short summary of what we have published and what changed our mind. No promotions, no tracking pixels.
            </WordFade>
            <form
              className="mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                (e.currentTarget.querySelector("input") as HTMLInputElement).value = "";
                alert("[ Demo ] Connect this form to your email provider.");
              }}
            >
              <label htmlFor="digest-email" className="sr-only">
                Email address
              </label>
              <input
                id="digest-email"
                type="email"
                required
                placeholder="you@company.com"
                className="field bg-white/40"
              />
              <Btn type="submit" variant="dark" arrow={false}>
                Subscribe
              </Btn>
            </form>
            <div className="mt-10">
              <RuleList
                numbered={false}
                items={["Written by the partners, not a marketing desk", "Archived in full on this page", "Unsubscribe in one click"]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <SectionHead
            eyebrow="Elsewhere"
            title="If you want the shorter version,"
            accent="start a conversation."
            aside={
              <p className="t-lead opacity-80">
                We are happy to talk through any of these notes — including the parts we are still unsure about.
              </p>
            }
          />
          <Fade className="flex flex-wrap gap-3">
            <Btn to="/contact">Talk to us</Btn>
            <Btn to="/journal" variant="secondary">
              Read the journal
            </Btn>
            <TLink to="/faq" className="tlink self-center">
              Common questions
            </TLink>
          </Fade>
        </div>
      </section>

      <MarqueeBand words={["Markets", "Capital", "Software", "Risk"]} tone="peach" rotate={-1} className="py-8" />
      <CTA title={["Read less,", "think more."]} kicker="Discuss our research" />
    </>
  );
}
