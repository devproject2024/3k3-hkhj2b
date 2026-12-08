import { ArrowUpRight, Plus } from "lucide-react";
import { Eyebrow, Fade, Heading, MaskImage } from "../components/ui";
import { TLink } from "../components/Transition";
import { PeopleSection } from "./People";
import { ResearchList } from "./Research";
import { CTA } from "../components/CTA";
import { jobPath } from "./Job";
import { pages, type PageKey } from "./publications";

export function ExploreLinks({ title, links }: { title: string; links: PageKey[] }) {
  return (
    <section className="border-t hairline px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1500px] gap-10 md:grid-cols-2">
        <h2 className="t-lg"><Heading as="span">{title}</Heading></h2>
        <ul>{links.map(key => (
          <li key={key} className="border-t hairline last:border-b">
            <TLink to={'/' + key} className="group flex items-center justify-between py-5">
              <span className="t-md motion-safe:transition-transform group-hover:translate-x-1">{pages[key].label}</span>
              <ArrowUpRight aria-hidden="true" className="text-accent motion-safe:transition-transform group-hover:rotate-45" />
            </TLink>
          </li>
        ))}</ul>
      </div>
    </section>
  );
}

export function ExplorePage({ page }: { page: PageKey }) {
  const data = pages[page];
  return (
    <>
      <header className="mx-auto grid max-w-[1500px] items-end gap-10 px-5 pb-16 pt-32 md:grid-cols-[3fr_2fr] md:px-10 md:pt-44">
        <div>
          <Eyebrow>{data.label}</Eyebrow>
          <h1 className="t-xl my-8">
            <Heading as="span" scroll={false} className="block">{data.opening}</Heading>
            <Heading as="span" scroll={false} delay={0.12} className="serif block text-accent">{data.emphasis}</Heading>
          </h1>
          <p className="t-lead max-w-xl">{data.intro}</p>
        </div>
        <MaskImage eager src={data.image} alt={data.alt} reveal="left" className="aspect-[3/2] rounded-tr-[28%] md:aspect-[4/3]" />
      </header>
      <section className="blk-bg2 px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[2fr_3fr]">
          <h2 className="t-lg max-w-md"><Heading as="span">{data.section}</Heading></h2>
          <div>{data.entries.map(([title, body]) =>
            page === "faq" ? (
              <details key={title} className="group border-t hairline last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 font-semibold">{title}
                  <Plus aria-hidden="true" className="shrink-0 text-accent motion-safe:transition-transform group-open:rotate-45" />
                </summary>
                <p className="t-lead max-w-2xl pb-7">{body}</p>
              </details>
            ) : (
              <Fade as="article" key={title} className="border-t py-7 hairline">
                <h3 className="t-md">{title}</h3><p className="t-lead mt-4 max-w-2xl">{body}</p>
              </Fade>
            )
          )}</div>
        </div>
      </section>
      {page === "founders" && <PeopleSection founders />}
      {page === "research" && <ResearchList />}
      {page === "careers" && (
        <section className="mx-auto max-w-[1500px] px-5 py-16 md:px-10">
          <h2 className="t-lg mb-6">Sample job listing</h2>
          <TLink to={jobPath} className="group flex items-center justify-between border-y py-6 hairline">
            <span><span className="t-md block">Product Designer</span><span className="mono">Fictional role · Remote · Full-time</span></span>
            <ArrowUpRight aria-hidden="true" className="text-accent motion-safe:transition-transform motion-safe:group-hover:rotate-45" />
          </TLink>
        </section>
      )}
      <CTA />
    </>
  );
}
