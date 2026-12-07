import { Btn, Eyebrow, Heading, Shape } from "../components/ui";
import { KineticText } from "../components/fx";
import { TLink } from "../components/Transition";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";
import { PAGES } from "../lib/routes";

export default function NotFound() {
  useSeo({ title: `Page not found — ${BRAND.name}`, description: "That page does not exist." });

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden px-5 py-32 md:px-10">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <Shape k="quarter" className="pointer-events-none absolute -right-20 top-24 h-72 w-72 bg-accent/15" />
      <Shape k="circle" className="pointer-events-none absolute -left-16 bottom-10 h-48 w-48 bg-peach/40" />
      <div className="relative mx-auto grid w-full max-w-[1500px] gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <Eyebrow className="mb-6" scramble>
        Error 404
      </Eyebrow>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 hidden select-none text-[26vw] font-[800] leading-none tracking-[-0.06em] opacity-[0.05] lg:block"
        style={{ fontStretch: "72%" }}
      >
        404
      </span>
          <h1 className="t-xl">
            <Heading as="span" mode="lines" scroll={false} className="block">
              This page is
            </Heading>
            <Heading as="span" mode="lines" scroll={false} delay={0.1} className="serif block text-accent">
              somewhere else.
            </Heading>
          </h1>
          <KineticText className="t-lead mt-8 max-w-md opacity-80" text="The address is wrong, or the page has moved. Nothing is lost — here are the doors that do open." />
          <div className="mt-10 flex flex-wrap gap-3">
            <Btn to="/">Back to the beginning</Btn>
            <Btn to="/sitemap" variant="secondary">
              See the sitemap
            </Btn>
          </div>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <h2 className="mono mb-4 opacity-50">Popular</h2>
          <ul className="border-b hairline">
            {["/investment", "/trading", "/software", "/research", "/contact"].map((p) => {
              const page = PAGES.find((x) => x.path === p);
              if (!page) return null;
              return (
                <li key={p} className="border-t hairline">
                  <TLink to={p} className="group grow-rule flex items-baseline gap-3 py-3.5">
                    <span className="t-md !text-[1.2rem] transition-colors group-hover:text-accent">{page.label}</span>
                    <span className="mono ml-auto opacity-40">→</span>
                  </TLink>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
