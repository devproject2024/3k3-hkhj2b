import { useEffect, useRef, useState, type ReactNode } from "react";
import { Btn, Eyebrow, Heading } from "./ui";
import { TLink } from "./Transition";
import { BRAND } from "../lib/brand";
import { cn } from "../utils/cn";
import { DrawLine, Reveal } from "./fx";

export type LegalSection = { id: string; h: string; body: ReactNode };

/**
 * Shared three-column legal layout: sticky contents on the left, a readable
 * measure in the middle, and a "last updated" note. Section anchors are stable
 * so links can point at a clause.
 */
export function LegalPage({
  n,
  title,
  accent,
  standfirst,
  updated,
  sections,
  onThisPage,
}: {
  n: string;
  title: string;
  accent: string;
  standfirst: string;
  updated: string;
  sections: LegalSection[];
  onThisPage?: ReactNode;
}) {
  const [active, setActive] = useState(sections[0]?.id);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heads = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-sec]") ?? []);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-14 pt-32 md:px-10 md:pt-36" aria-labelledby="legal-title">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1500px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Eyebrow scramble>
              {n} — {title}
            </Eyebrow>
            <span className="mono hidden opacity-60 md:block">Last updated {updated}</span>
          </div>
          <h1 id="legal-title" className="t-xl mt-8 max-w-4xl">
            <Heading as="span" mode="chars" scroll={false} className="block">
              {title}
            </Heading>
            <Heading as="span" mode="chars" scroll={false} delay={0.12} className="serif block text-accent">
              {accent}
            </Heading>
          </h1>
          <p className="t-lead mt-8 max-w-2xl opacity-80">{standfirst}</p>
          <DrawLine className="mt-8 max-w-[10rem] !bg-accent" />
          {onThisPage}
        </div>
      </section>

      <section className="px-5 pb-24 md:px-10 md:pb-32" ref={root}>
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <h2 className="mono mb-4 opacity-50">On this page</h2>
              <ul className="flex flex-col gap-0.5 border-l hairline">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className={cn(
                        "-ml-px block border-l-2 py-1.5 pl-4 text-[0.92rem] transition-colors",
                        active === s.id
                          ? "border-accent font-[560] text-ink"
                          : "border-transparent text-ink/60 hover:text-ink"
                      )}
                    >
                      {s.h}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-[1rem] border bg-surface p-5 hairline">
                <p className="text-[0.92rem] leading-relaxed opacity-75">
                  Questions about this document can go to{" "}
                  <a href={`mailto:${BRAND.email}`} className="text-accent underline underline-offset-4">
                    {BRAND.email}
                  </a>
                  .
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Btn to="/contact" variant="secondary" size="sm">
                    Contact
                  </Btn>
                </div>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            <article className="copy">
              {sections.map((s, i) => (
                <Reveal key={s.id} as="section" id={s.id} delay={Math.min(i * 0.02, 0.1)} className="scroll-mt-28">
                  <div data-sec id={s.id}>
                    <h2>{s.h}</h2>
                    {s.body}
                  </div>
                </Reveal>
              ))}
              <hr />
              <p className="mono !text-[0.72rem] !normal-case !leading-relaxed !tracking-normal opacity-55">
                This document is provided as a template and must be reviewed by qualified counsel in each jurisdiction where{" "}
                {BRAND.mark} operates before publication. Nothing here creates a contractual obligation beyond the terms
                expressly agreed in a signed engagement letter.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Btn to="/privacy" variant="secondary" size="sm">
                  Privacy policy
                </Btn>
                <Btn to="/terms" variant="secondary" size="sm">
                  Terms of use
                </Btn>
                <Btn to="/cookies" variant="secondary" size="sm">
                  Cookie policy
                </Btn>
                <TLink to="/faq" className="tlink self-center text-[0.9rem]">
                  Questions
                </TLink>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
