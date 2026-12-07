import { useMemo, useState, type ReactNode } from "react";
import { Accordion, Btn, Eyebrow, Heading, RuleList, Shape } from "../components/ui";
import { PageHero } from "../components/PageHero";
import { CTA } from "../components/CTA";
import { TLink } from "../components/Transition";
import { MarqueeBand, SectionRail } from "../components/fx";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";
import { cn } from "../utils/cn";

type Group = "Working with us" | "Investment & markets" | "Software" | "Legal & privacy" | "Site";

const groups: Group[] = ["Working with us", "Investment & markets", "Software", "Legal & privacy", "Site"];

const faqs: { g: Group; q: string; a: ReactNode }[] = [
  {
    g: "Working with us",
    q: "Who should get in touch?",
    a: "Prospective partners, clients and collaborators across investment, trading, financial services and software — as well as people interested in working with us. A short description of what you are working on is enough to start.",
  },
  {
    g: "Working with us",
    q: "How quickly will you reply?",
    a: "Within two working days, always by a person who has read your message. If a request is outside what we do, we will say so rather than leave you waiting.",
  },
  {
    g: "Working with us",
    q: "What do you need before a first conversation?",
    a: "Nothing formal. A sentence about the mandate, the market or the product is enough for a first call. Documentation comes only when there is a reason to prepare it.",
  },
  {
    g: "Working with us",
    q: "Do you work with clients outside India?",
    a: "Yes, subject to the regulatory requirements of both jurisdictions. Any regulated service is provided only after appropriate onboarding and eligibility checks.",
  },
  {
    g: "Investment & markets",
    q: "Do you provide investment advice through this site?",
    a: "No. Nothing on this website is advice, a recommendation or an offer. Any regulated service is provided only under a written agreement, after onboarding, and by an appropriately authorised entity.",
  },
  {
    g: "Investment & markets",
    q: "What is your minimum mandate size?",
    a: (
      <>
        It depends on the structure rather than a headline number. <span className="opacity-70">[Add your actual minimums and any eligibility criteria here before launch.]</span>
      </>
    ),
  },
  {
    g: "Investment & markets",
    q: "How is risk managed?",
    a: "Risk is defined before capital moves: a stated loss tolerance, a holding horizon and a review point for every position or commitment. Limits are shared in writing and are not advisory.",
  },
  {
    g: "Investment & markets",
    q: "Can I see performance figures?",
    a: "Performance is shared only in the context of a mandate and only where it can be verified and presented with the disclosures required by the relevant regulator. We do not publish selective figures.",
  },
  {
    g: "Software",
    q: "What kind of software work do you take on?",
    a: "Products and platforms for finance and beyond: web and mobile interfaces, back-ends and APIs, integrations, reporting and internal tooling. We also do architecture reviews and technical advisory as standalone engagements.",
  },
  {
    g: "Software",
    q: "How are projects scoped and priced?",
    a: "A short discovery phase produces a written scope, a sequence of increments and a price. Fixed-scope and embedded-team models are both available; we will tell you which fits your situation.",
  },
  {
    g: "Software",
    q: "Do you hand over the code?",
    a: "Always. The repository, the documentation and the deployment instructions are yours, and handing over cleanly is part of the engagement rather than an extra.",
  },
  {
    g: "Software",
    q: "Which technologies do you use?",
    a: "Most often TypeScript and React on the front end, Node or Python on the back end, PostgreSQL for data and mainstream cloud infrastructure. We choose the boring option when the boring option is right.",
  },
  {
    g: "Legal & privacy",
    q: "What data does this site collect?",
    a: "Only what you send us through a form or an email, plus the choice of light or dark theme stored in your browser. There are no advertising trackers. See the privacy policy for the full detail.",
  },
  {
    g: "Legal & privacy",
    q: "Is my enquiry confidential?",
    a: "Yes. Enquiries are read by the relevant partner and are not shared outside the firm except where we are required to by law.",
  },
  {
    g: "Legal & privacy",
    q: "How do I ask for my data to be deleted?",
    a: (
      <>
        Write to <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> with the word “deletion” in the subject. We confirm within
        five working days and complete the request within thirty.
      </>
    ),
  },
  {
    g: "Site",
    q: "Is there a light and a dark theme?",
    a: "Yes. The toggle sits in the navigation bar, and your preference is remembered in this browser. The site is designed to be legible in both.",
  },
  {
    g: "Site",
    q: "Is the site accessible?",
    a: "We aim for WCAG 2.2 AA: real headings, keyboard navigation, visible focus states, sufficient contrast and reduced-motion support. If something gets in your way, please tell us.",
  },
  {
    g: "Site",
    q: "Why is the name Arquenox?",
    a: `${BRAND.etymologyLine} An arch carries weight across a gap without filling it in — which is how we think about capital, risk and software alike. The earlier name for the firm is explained in the Journal.`,
  },
];

export default function Faq() {
  useSeo({
    title: `FAQ — ${BRAND.name}`,
    description: "Answers to the questions we are asked most often — about working with us, markets and software.",
  });
  const [group, setGroup] = useState<Group | "All">("All");
  const shown = useMemo(() => (group === "All" ? faqs : faqs.filter((f) => f.g === group)), [group]);

  return (
    <>
      <SectionRail
        targets={[
          { id: "page-title", label: "Overview" },
          { id: "faq-list-title", label: "Answers" },
          { id: "still-title", label: "Contact" },
        ]}
      />
      <PageHero
        n="07"
        eyebrow="Questions"
        title="Asked often,"
        accent="answered plainly."
        lead="If the answer you need is not here, write to us — we will add it to the list and reply to you directly in the meantime."
        actions={
          <>
            <Btn to="/contact" size="lg">
              Ask us anything
            </Btn>
            <Btn to="/privacy" variant="secondary" size="lg">
              Privacy policy
            </Btn>
          </>
        }
        meta={`${faqs.length} answers`}
        figure="notch"
      />

      <section className="px-5 py-16 md:px-10 md:py-24" aria-labelledby="faq-list-title">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <h2 className="mono mb-4 opacity-50">Topics</h2>
              <ul className="flex flex-col gap-1">
                {(["All", ...groups] as const).map((g) => (
                  <li key={g}>
                    <button
                      type="button"
                      aria-pressed={group === g}
                      onClick={() => setGroup(g as Group | "All")}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[0.95rem] transition-colors",
                        group === g ? "bg-ink text-bg" : "hover:bg-ink/[0.06]"
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", group === g ? "bg-accent" : "bg-current opacity-30")} />
                      {g}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-[1rem] border bg-surface p-5 hairline">
                <Shape k="circle" className="mb-4 h-9 w-9 bg-accent" />
                <p className="text-[0.95rem] leading-relaxed opacity-80">
                  Still stuck? A real person reads every message.
                </p>
                <a href={`mailto:${BRAND.email}`} className="tlink mono mt-4">
                  {BRAND.email}
                </a>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            <h2 id="faq-list-title" className="sr-only">
              Answers
            </h2>
            <div className="space-y-10" data-stagger="30">
              {(group === "All" ? groups : [group as Group]).map((g) => {
                const items = shown.filter((f) => f.g === g);
                if (!items.length) return null;
                return (
                  <div key={g}>
                    <h3 className="t-md mb-5 !text-[1.3rem] text-accent">{g}</h3>
                    <Accordion items={items.map(({ q, a }) => ({ q, a }))} defaultOpen={-1} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="blk-bg2 px-5 py-24 md:px-10 md:py-28" aria-labelledby="still-title">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-6">Still curious</Eyebrow>
            <h2 id="still-title" className="t-xl">
              <Heading as="span" mode="lines" className="block">
                The best answer
              </Heading>
              <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
                is a conversation.
              </Heading>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <RuleList
              items={[
                <span key="e">
                  Email — <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </span>,
                <span key="c">Careers — {BRAND.careersEmail}</span>,
                <span key="s">Studio — {BRAND.city}</span>,
                <span key="h">Hours — {BRAND.hours}</span>,
              ]}
              numbered={false}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn to="/contact">Start a conversation</Btn>
              <Btn to="/security" variant="secondary">
                Security & trust
              </Btn>
              <TLink to="/sitemap" className="tlink self-center">
                Sitemap
              </TLink>
            </div>
          </div>
        </div>
      </section>

      <MarqueeBand words={["Answers", "Process", "Markets", "Software", "Privacy"]} tone="peach" rotate={1} className="py-8" />
      <CTA title={["Ask, and we", "will answer."]} kicker="No sales script" />
    </>
  );
}
