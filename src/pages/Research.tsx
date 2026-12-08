import { ArrowUpRight } from "lucide-react";
import Markdown from "react-markdown";
import { research } from "../content/research";
import { TLink } from "../components/Transition";
import { Btn, Eyebrow, Fade, Heading } from "../components/ui";

export function ResearchList() {
  return (
    <section className="mx-auto max-w-[1500px] px-5 py-24 md:px-10" aria-labelledby="research-library-title">
      <h2 id="research-library-title" className="t-lg mb-8"><Heading as="span">Research library</Heading></h2>
      <ul className="grid gap-4 md:grid-cols-2">
        {research.map((entry, index) => (
          <Fade as="li" key={entry.slug} delay={Math.min(index, 5) * 0.07} y={20}>
            <TLink to={"/research/" + entry.slug} className="group relative block h-full overflow-hidden rounded-tr-[4rem] border bg-surface p-7 hairline md:p-10">
              <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1 origin-bottom scale-y-0 bg-accent motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-y-100 group-focus-visible:scale-y-100" />
              <Eyebrow>{entry.sample ? "Fictional sample" : "Research"} · {entry.content.kind}</Eyebrow>
              <h3 className="t-md mt-5">{entry.title}</h3>
              <p className="mt-4">{entry.summary}</p>
              <span className="mono mt-6 inline-flex items-center gap-2">Read publication
                <ArrowUpRight aria-hidden="true" size={18} className="text-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
              </span>
            </TLink>
          </Fade>
        ))}
      </ul>
    </section>
  );
}

export function ResearchPage({ entry }: { entry: (typeof research)[number] }) {
  const content = entry.content;
  return (
    <article className="mx-auto max-w-[1250px] px-5 pt-32 pb-24 md:px-10">
      <TLink to="/research" className="tlink">← Research library</TLink>
      <header className="mt-10 mb-10 border-b pb-8 hairline">
        <Eyebrow>{entry.sample ? "Fictional sample · Synthetic data" : "Research publication"}</Eyebrow>
        <h1 className="t-xl mt-5"><Heading as="span" scroll={false}>{entry.title}</Heading></h1>
        <p className="t-lead mt-6 max-w-2xl">{entry.summary}</p>
      </header>
      <Fade y={24} className="research-document max-w-3xl">
        {content.kind === "pdf" ? (
          <a href={content.url} download={content.filename} className="tlink inline-flex gap-2">
            Download PDF <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ) : content.kind === "markdown" ? (
          <Markdown skipHtml>{content.body}</Markdown>
        ) : (
          <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{content.body}</p>
        )}
      </Fade>
      <div className="mt-12"><Btn to="/research" variant="outline">More research</Btn></div>
    </article>
  );
}
