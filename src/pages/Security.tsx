import { Btn, Eyebrow, Fade, Heading, RuleList, SectionHead, Shape, Stats } from "../components/ui";
import { PageHero } from "../components/PageHero";
import { CTA } from "../components/CTA";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";
import { ShieldCheck, Lock, EyeOff, ServerCog, KeyRound, FileCheck2 } from "lucide-react";
import { MarqueeBand } from "../components/fx";

const pillars = [
  {
    icon: Lock,
    t: "Encryption in transit and at rest",
    d: "TLS for everything served, encryption at rest for stored records, and no personal data in URLs or logs.",
  },
  {
    icon: KeyRound,
    t: "Two-factor by default",
    d: "Portal access requires a second factor. Sessions expire after 30 minutes idle and can be revoked centrally.",
  },
  {
    icon: EyeOff,
    t: "Least privilege",
    d: "Access to client records is granted per engagement, reviewed quarterly, and removed the day a person leaves.",
  },
  {
    icon: ServerCog,
    t: "Boring infrastructure",
    d: "Mainstream cloud providers, managed databases, automated backups with tested restores. Novelty is a liability here.",
  },
  {
    icon: FileCheck2,
    t: "Written decisions",
    d: "Architecture and security decisions are documented, including the alternatives we rejected and why.",
  },
  {
    icon: ShieldCheck,
    t: "A tested response",
    d: "An incident runbook, an on-call rotation and a commitment to notify affected parties where the law requires it.",
  },
];

const never = [
  "We will never ask for your password by email or telephone.",
  "We will never ask you to move money based on an email alone.",
  "We will not send you a link asking you to re-enter credentials.",
  "If something feels wrong, call the number on your engagement letter — not the one in the message.",
];

export default function Security() {
  useSeo({
    title: `Security & trust — ${BRAND.name}`,
    description: "How we protect data, and what we will never ask you for.",
  });

  return (
    <>
      <PageHero
        n="12"
        eyebrow="Security & trust"
        title="Boring on purpose"
        accent="when it matters."
        lead="Security is a property of how a company works, not a page on its website. This page describes the practices we actually run, and the things we will never ask you to do."
        actions={
          <>
            <Btn href={`mailto:${BRAND.email}?subject=Security`} size="lg">
              Report a vulnerability
            </Btn>
            <Btn to="/privacy" variant="secondary" size="lg">
              Privacy policy
            </Btn>
          </>
        }
        meta="Reviewed quarterly"
        figure="quarter3"
      />

      <section className="ambient px-5 py-24 md:px-10 md:py-32" aria-labelledby="pillars-title">
        <div className="mx-auto max-w-[1500px]">
          <SectionHead
            id="pillars-title"
            eyebrow="Practices"
            title="Six things we"
            accent="actually do."
            aside={<p className="t-lead opacity-80">No certification badges we have not earned. If a claim here is wrong, tell us and we will correct it.</p>}
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" data-stagger="45">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <article key={p.t} className="lift group relative overflow-hidden rounded-[1.4rem] border bg-surface p-7 hairline">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-[var(--accent-ink)]">
                    <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="t-md mt-6 !text-[1.35rem]">{p.t}</h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed opacity-75">{p.d}</p>
                  <Shape k="quarter" className="absolute -bottom-8 -right-8 h-20 w-20 bg-accent/10 transition-transform duration-700 group-hover:scale-125" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="blk-deep px-5 py-24 md:px-10 md:py-32" aria-labelledby="never-title">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-6">Fraud awareness</Eyebrow>
            <h2 id="never-title" className="t-xl">
              <Heading as="span" mode="lines" className="block">
                What we will
              </Heading>
              <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
                never ask.
              </Heading>
            </h2>
            <p className="t-lead mt-8 max-w-md opacity-75">
              Impersonation is the most common attack on financial businesses, and it usually starts with a small, plausible
              request.
            </p>
            <Stats
              className="mt-12"
              tone="invert"
              items={[
                { n: "0", label: "Password requests" },
                { n: "2FA", label: "Everywhere" },
                { n: "30m", label: "Session expiry" },
                { n: "24h", label: "Incident triage" },
              ]}
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <RuleList className="text-[1.02rem]" items={never} numbered={false} dot="current" />
            <Fade className="mt-10">
              <Btn href={`mailto:${BRAND.email}?subject=Security`} variant="light">
                Tell us about a concern
              </Btn>
            </Fade>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10" aria-labelledby="disclose-title">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow className="mb-6">Responsible disclosure</Eyebrow>
            <h2 id="disclose-title" className="t-lg">
              If you find a flaw, <span className="serif text-accent">we would rather hear it from you.</span>
            </h2>
            <div className="copy mt-8">
              <p>
                Write to <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> with enough detail to reproduce the issue. We will
                acknowledge within two working days, keep you updated, and credit you if you would like.
              </p>
              <p>
                Please give us a reasonable window to fix the problem before publishing, avoid privacy violations or data
                destruction, and do not test against live client accounts.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="rounded-[1.4rem] border bg-surface p-7 hairline">
              <h3 className="mono mb-4 opacity-50">At a glance</h3>
              <RuleList
                numbered={false}
                items={["TLS everywhere", "Encrypted backups", "Quarterly access review", "Documented incident process", "No third-party trackers"]}
              />
              <div className="mt-6">
                <Btn to="/contact" variant="secondary" size="sm">
                  Talk to us
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeBand words={["Encrypted", "Two-factor", "Least privilege", "Reviewed"]} tone="accent" rotate={-0.7} className="py-8" />
      <CTA title={["Trust is a", "practice."]} kicker="Ask us how we work" />
    </>
  );
}
