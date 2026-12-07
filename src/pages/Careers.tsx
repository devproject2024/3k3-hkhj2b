import { useMemo, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Accordion, Btn, Eyebrow, Fade, Heading, RuleList, SectionHead, Shape, Stats } from "../components/ui";
import { PageHero } from "../components/PageHero";
import { CTA } from "../components/CTA";
import { TLink } from "../components/Transition";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";
import { img } from "../assets";
import { scrollToId } from "../lib/motion";
import { MarqueeBand, SectionRail, WordFade } from "../components/fx";

import { cn } from "../utils/cn";

/* ───────── Careers: roles, process, and the honest small print ───────── */
const teams = ["All", "Investment", "Trading", "Software", "Operations"] as const;
type Team = (typeof teams)[number];

type Role = {
  title: string;
  team: Exclude<Team, "All">;
  place: string;
  type: string;
  level: string;
  summary: string;
  wants: string[];
};

const roles: Role[] = [
  {
    title: "Investment Analyst",
    team: "Investment",
    place: "Jodhpur / Hybrid",
    type: "Full-time",
    level: "2–4 yrs",
    summary:
      "Work directly with the investment partner on sourcing, diligence and the written case for every commitment we make.",
    wants: ["Structured thinking on paper", "Comfort with financial models", "Ability to disagree politely"],
  },
  {
    title: "Quantitative Trader",
    team: "Trading",
    place: "Jodhpur / Hybrid",
    type: "Full-time",
    level: "3–6 yrs",
    summary: "Own a strategy sleeve: research, sizing, execution and the review that follows. Risk limits are shared, not advisory.",
    wants: ["Probability over prediction", "Python and a real trade record", "Discipline under drawdown"],
  },
  {
    title: "Senior Front-end Engineer",
    team: "Software",
    place: "Remote (IST ± 3)",
    type: "Full-time",
    level: "5+ yrs",
    summary:
      "Build interfaces for financial products where a mis-stated number is a real loss. React, TypeScript and an eye for motion.",
    wants: ["TypeScript and React at depth", "Care about accessibility", "Taste in interaction detail"],
  },
  {
    title: "Product Designer",
    team: "Software",
    place: "Remote (IST ± 3)",
    type: "Full-time",
    level: "4+ yrs",
    summary: "Design flows, systems and interfaces for platforms that carry money. You will write as much as you draw.",
    wants: ["Systems thinking", "Prototyping in code is a plus", "Plain-language copy instincts"],
  },
  {
    title: "Risk & Operations Associate",
    team: "Operations",
    place: "Jodhpur",
    type: "Full-time",
    level: "1–3 yrs",
    summary: "Keep the operational spine of the firm honest: reconciliations, limits, documentation and reporting.",
    wants: ["Obsessive accuracy", "Spreadsheet fluency", "Calm under a deadline"],
  },
  {
    title: "Research Intern",
    team: "Investment",
    place: "Jodhpur",
    type: "6 months",
    level: "Student",
    summary: "Six months of reading, writing and being wrong in public. You will produce three publishable notes.",
    wants: ["Genuine curiosity", "Clear writing", "Willingness to be edited"],
  },
];

const process = [
  { n: "01", t: "A written introduction", d: "No cover-letter theatre. Tell us what you have made, and what you would want to work on here." },
  { n: "02", t: "A conversation", d: "45 minutes with the partner who owns the discipline. Mostly questions about your work." },
  { n: "03", t: "A paid exercise", d: "A real, scoped piece of work — a day's effort at most — reviewed with you afterwards." },
  { n: "04", t: "Meet the team", d: "Two more people, no panel. You should be interviewing us at this point too." },
];

function ApplyForm() {
  const [sent, setSent] = useState(false);
  const [role, setRole] = useState(roles[0].title);

  if (sent)
    return (
      <div className="rounded-[1.4rem] border border-accent/40 bg-accent/[0.06] p-8 md:p-10" role="status">
        <p className="mono mb-3 text-accent">Application noted</p>
        <h3 className="t-md">Thank you — we will read it properly.</h3>
        <p className="t-lead mt-4 max-w-md opacity-80">
          We reply to every application, even when the answer is no. Expect a note within ten working days.
        </p>
        <p className="mono mt-6 rounded-md border border-dashed border-accent px-3 py-2 text-accent">
          [ Demo only — connect this form to your ATS or inbox ]
        </p>
        <button type="button" className="tlink mono mt-6" onClick={() => setSent(false)}>
          Submit another
        </button>
      </div>
    );

  return (
    <form
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor="c-name">
            Name
          </label>
          <input id="c-name" required className="field" placeholder="Your name" autoComplete="name" />
        </div>
        <div>
          <label className="field-label" htmlFor="c-email">
            Email
          </label>
          <input id="c-email" type="email" required className="field" placeholder="you@email.com" autoComplete="email" />
        </div>
      </div>
      <div>
        <label className="field-label" htmlFor="c-role">
          Role
        </label>
        <select id="c-role" className="field" value={role} onChange={(e) => setRole(e.target.value)}>
          {roles.map((r) => (
            <option key={r.title} value={r.title}>
              {r.title} — {r.team}
            </option>
          ))}
          <option value="Open application">Open application</option>
        </select>
      </div>
      <div>
        <label className="field-label" htmlFor="c-link">
          Portfolio / GitHub / writing
        </label>
        <input id="c-link" className="field" placeholder="https://" />
      </div>
      <div>
        <label className="field-label" htmlFor="c-note">
          Anything we should know
        </label>
        <textarea id="c-note" rows={4} className="field resize-none" placeholder="A short note is enough — we will ask the rest." />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Btn type="submit" size="lg">
          Send application
        </Btn>
        <span className="mono max-w-[18rem] normal-case leading-relaxed tracking-normal opacity-55">
          We keep applications on file for 12 months unless you ask us not to.
        </span>
      </div>
    </form>
  );
}

export default function Careers() {
  useSeo({
    title: `Careers — ${BRAND.name}`,
    description: "Open roles and how we hire. Small teams, high standards, long horizons.",
  });
  const [team, setTeam] = useState<Team>("All");
  const [openRole, setOpenRole] = useState<string | null>(null);
  const shown = useMemo(() => (team === "All" ? roles : roles.filter((r) => r.team === team)), [team]);

  return (
    <>
      <SectionRail
        targets={[
          { id: "page-title", label: "Overview" },
          { id: "culture-title", label: "Working here" },
          { id: "roles", label: "Open roles" },
          { id: "process-title", label: "Hiring" },
          { id: "apply", label: "Apply" },
        ]}
      />
      <PageHero
        n="06"
        eyebrow="Careers"
        title="Small teams,"
        accent="high standards."
        lead="We hire slowly and keep teams deliberately small. If you want to own a discipline rather than a ticket queue, this is the right place to look."
        actions={
          <>
            <Btn href="#roles" size="lg" onClick={() => scrollToId("roles")}>
              Open roles
            </Btn>
            <Btn to="/founders" variant="secondary" size="lg">
              Meet the founders
            </Btn>
          </>
        }
        meta="Hiring · 6 roles"
        figure="quarter2"
        image="paper"
      />

      {/* What it is like */}
      <section className="px-5 py-24 md:px-10 md:py-32" aria-labelledby="culture-title">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-6">Working here</Eyebrow>
            <h2 id="culture-title" className="t-xl">
              <Heading as="span" mode="lines" className="block">
                Fewer people,
              </Heading>
              <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
                longer attention.
              </Heading>
            </h2>
            <WordFade className="t-lead mt-8 max-w-md opacity-90">
              Our teams are three to five people. That means less coordination, more ownership, and a shorter distance between a decision and the person who made it.
            </WordFade>
            <Stats
              className="mt-12"
              items={[
                { n: "4", label: "Day week", sub: "Fridays are for learning" },
                { n: "1:1", label: "Partner access", sub: "No layers between" },
                { n: "6", label: "Month reviews", sub: "Honest, both ways" },
                { n: "0", label: "Ticket queues", sub: "You own outcomes" },
              ]}
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-full">
                <img src={img.wall} alt="A warm plaster wall with an arched doorway" className="img-tone h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="mt-10 aspect-[3/4] overflow-hidden rounded-b-full">
                <img src={img.stairs} alt="A spiral staircase" className="img-tone h-full w-full object-cover" loading="lazy" />
              </div>
            </div>
            <div className="mt-8 rounded-[1.2rem] border bg-surface p-6 hairline">
              <h3 className="mono mb-4 opacity-50">The honest version</h3>
              <ul className="grid gap-3 text-[0.98rem] opacity-85">
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  It is demanding. Standards are stated up front and held to.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  It is quiet. We would rather ship well than ship loudly.
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  It is long-term. Nobody here is optimising for a nine-month tenure.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="blk-bg2 px-5 py-24 md:px-10 md:py-32" aria-labelledby="roles-title">
        <div className="mx-auto max-w-[1500px]">
          <SectionHead
            id="roles-title"
            eyebrow="Open roles"
            title="Six ways"
            accent="in."
            aside={<p className="t-lead opacity-80">Roles are listed until filled. If nothing fits but you think you should be here, write anyway.</p>}
          />

          <div className="mb-8 flex flex-wrap items-center gap-2">
            {teams.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={team === t}
                onClick={() => setTeam(t)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-[0.9rem] font-[540] transition-colors duration-300",
                  team === t ? "border-transparent bg-ink text-bg" : "border-line hover:border-ink"
                )}
              >
                {t}
              </button>
            ))}
            <span className="mono ml-auto opacity-50">{shown.length} open</span>
          </div>

          <div className="border-b hairline">
            {shown.map((r) => {
              const on = openRole === r.title;
              return (
                <article key={r.title} className="group border-t hairline transition-colors duration-500 hover:border-accent/40">
                  <button
                    type="button"
                    onClick={() => setOpenRole(on ? null : r.title)}
                    aria-expanded={on}
                    aria-controls={`role-${r.title.replace(/\s/g, "-")}`}
                    className="flex w-full flex-wrap items-center gap-x-6 gap-y-2 py-6 text-left md:py-8"
                  >
                    <span
                      className={cn(
                        "t-lg flex-1 !text-[clamp(1.5rem,3.4vw,2.9rem)] transition-transform duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:translate-x-1.5",
                        on && "text-accent"
                      )}
                    >
                      {r.title}
                    </span>
                    <span className="mono flex items-center gap-2 opacity-60">
                      <MapPin size={13} aria-hidden="true" /> {r.place}
                    </span>
                    <span className="mono hidden w-24 opacity-60 md:block">{r.type}</span>
                    <span className="mono hidden w-20 opacity-60 md:block">{r.level}</span>
                    <span
                      className={cn(
                        "grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-500",
                        on ? "rotate-45 border-transparent bg-accent text-[var(--accent-ink)]" : "border-current/30"
                      )}
                      aria-hidden="true"
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </button>
                  <div
                    id={`role-${r.title.replace(/\s/g, "-")}`}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)]",
                      on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-8 pb-10 md:grid-cols-12">
                        <div className="md:col-span-7">
                          <p className="t-lead max-w-xl opacity-90">{r.summary}</p>
                          <h3 className="mono mb-3 mt-6 opacity-50">What we look for</h3>
                          <RuleList className="max-w-md" items={r.wants} numbered={false} />
                        </div>
                        <div className="flex items-end md:col-span-5 md:justify-end">
                          <Btn href="#apply" variant="dark" onClick={() => scrollToId("apply")}>
                            Apply for this role
                          </Btn>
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

      {/* Process */}
      <section className="ambient px-5 py-24 md:px-10 md:py-32" aria-labelledby="process-title">
        <div className="mx-auto max-w-[1500px]">
          <SectionHead id="process-title" eyebrow="Hiring" title="Four steps," accent="no games." />
          <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4" data-stagger="55">
            {process.map((p) => (
              <li key={p.n} className="lift relative overflow-hidden rounded-[1.4rem] border bg-surface p-7 hairline">
                <span className="mono text-accent">{p.n}</span>
                <h3 className="t-md mt-4 !text-[1.45rem]">{p.t}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed opacity-75">{p.d}</p>
                <Shape k="quarter" className="absolute -bottom-6 -right-6 h-16 w-16 bg-accent/15" />
              </li>
            ))}
          </ol>
          <p className="mono mt-8 max-w-2xl opacity-55">
            We never ask for unpaid work beyond the scoped exercise, and we always give feedback on it.
          </p>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="blk-peach px-5 py-24 md:px-10 md:py-32" aria-labelledby="apply-title">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-6">Apply</Eyebrow>
            <h2 id="apply-title" className="t-xl">
              <Heading as="span" mode="lines" className="block">
                Start with
              </Heading>
              <Heading as="span" mode="lines" delay={0.1} className="serif block">
                a sentence.
              </Heading>
            </h2>
            <p className="t-lead mt-8 max-w-md opacity-85">
              Or write directly to{" "}
              <a href={`mailto:${BRAND.careersEmail}`} className="underline decoration-1 underline-offset-4">
                {BRAND.careersEmail}
              </a>
              . Please do not send a PDF of a Word document.
            </p>
            <Fade className="mt-10">
              <RuleList
                numbered={false}
                items={["Every application gets a reply", "No unpaid projects", "Salary band shared before the second call"]}
              />
            </Fade>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-[1.4rem] border border-current/15 bg-white/45 p-6 backdrop-blur-sm md:p-8">
              <ApplyForm />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <SectionHead eyebrow="Questions" title="Before you apply," accent="these are fair." />
          <Accordion
            items={[
              {
                q: "Do you hire remotely?",
                a: "Engineering and design roles are remote within IST ± 3 hours. Investment, trading and operations roles are based in Jodhpur with hybrid flexibility.",
              },
              {
                q: "Do you take interns?",
                a: "Yes — one research intern per cycle, paid, for six months. It is a real seat on the desk, not an observation post.",
              },
              {
                q: "What does the exercise involve?",
                a: "A scoped problem close to the actual work, capped at one day of effort. We review it with you afterwards whether or not we proceed.",
              },
              {
                q: "I do not see my role.",
                a: "Write to us anyway. We have created roles for the right person more than once.",
              },
            ]}
          />
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Btn to="/contact" variant="secondary">
              Ask a question
            </Btn>
            <TLink to="/faq" className="tlink">
              General FAQ
            </TLink>
          </div>
        </div>
      </section>

      <MarqueeBand words={["Investment", "Trading", "Software", "Operations"]} tone="accent" rotate={-0.9} className="py-8" />
      <CTA title={["Do the work", "properly."]} kicker="Join the company" />
    </>
  );
}
