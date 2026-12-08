import { ArrowUpRight } from "lucide-react";
import { img } from "../assets";
import { CTA } from "../components/CTA";
import { TLink } from "../components/Transition";
import { Eyebrow, Fade, Heading, MaskImage } from "../components/ui";

export const sampleProject = {
  path: "/projects/ledgerline",
  title: "Ledgerline",
  category: "Software",
  summary: "A reconciliation workspace that helps finance teams trace report discrepancies back to the source.",
  image: img.paper,
  alt: "Folded paper architectural forms and intersecting staircases",
};

export function Projects() {
  return (
    <>
      <section className="mx-auto max-w-[1500px] px-5 pb-24 pt-32 md:px-10 md:pt-40">
        <h1 className="t-xl"><Heading as="span" scroll={false}>Projects.</Heading></h1>
        <p className="t-lead mt-6 max-w-xl">Explore the decisions behind the systems we design and build.</p>
        <Fade y={24} className="mt-12">
          <TLink to={sampleProject.path} className="group grid overflow-hidden rounded-[1.5rem] rounded-br-[4rem] blk-peach md:grid-cols-[3fr_2fr]">
            <div className="overflow-hidden">
              <img src={sampleProject.image} alt={sampleProject.alt} className="aspect-[16/10] size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105" />
            </div>
            <div className="flex flex-col items-start justify-center p-7 md:p-12">
              <Eyebrow>Fictional case study · {sampleProject.category}</Eyebrow>
              <h2 className="t-lg mt-5">{sampleProject.title}</h2>
              <p className="t-lead mt-4">{sampleProject.summary}</p>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold">
                Read case study <ArrowUpRight size={18} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
              </span>
            </div>
          </TLink>
        </Fade>
      </section>
      <CTA />
    </>
  );
}

export function ProjectCaseStudy() {
  return (
    <>
      <article className="mx-auto max-w-[1500px] px-5 pb-24 pt-32 md:px-10 md:pt-40">
        <TLink to="/projects" className="tlink">← All projects</TLink>
        <header className="mt-10 grid items-end gap-8 md:grid-cols-2">
          <div>
            <Eyebrow>Fictional case study · {sampleProject.category}</Eyebrow>
            <h1 className="t-xl my-6"><Heading as="span" scroll={false}>{sampleProject.title}</Heading></h1>
            <p className="t-lead max-w-lg">{sampleProject.summary}</p>
          </div>
          <MaskImage eager src={sampleProject.image} alt={sampleProject.alt} reveal="left" className="aspect-[16/9] rounded-tr-[4rem]" />
        </header>
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {[
            ["The brief", "A finance analyst spots a mismatch during the daily close. The team needs to see which records differ, who owns the next action, and how earlier discrepancies were resolved."],
            ["The prototype", "We designed a review queue, a side-by-side record comparison, and a timeline for each discrepancy. The timeline records source updates, review decisions, and handoffs."],
            ["What we’d test", "With synthetic transactions, we would observe whether an analyst can find a mismatch, explain its source, and hand it off without opening a second tool. This example contains no client data or measured results."],
          ].map(([title, body], index) => (
            <Fade as="section" key={title} delay={index * 0.08} y={24} className="rounded-xl bg-bg2 p-7">
              <h2 className="t-md">{title}</h2>
              <p className="mt-4">{body}</p>
            </Fade>
          ))}
        </div>
      </article>
      <CTA />
    </>
  );
}
