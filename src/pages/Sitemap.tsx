import { Btn, Eyebrow, Fade, Heading, Shape } from "../components/ui";
import { TLink } from "../components/Transition";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";
import { PAGES } from "../lib/routes";
import { img } from "../assets";

const GROUPS: { title: string; paths: string[] }[] = [
  { title: "Disciplines", paths: ["/investment", "/trading", "/software"] },
  { title: "Company", paths: ["/about", "/founders", "/careers", "/contact"] },
  { title: "Thinking", paths: ["/research", "/journal", "/faq", "/security"] },
  { title: "Account", paths: ["/login", "/signup"] },
  { title: "Legal", paths: ["/privacy", "/terms", "/cookies"] },
];

export default function Sitemap() {
  useSeo({ title: `Sitemap — ${BRAND.name}`, description: "Every page on arquenox.com." });
  const byPath = new Map(PAGES.map((p) => [p.path, p]));

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-14 pt-32 md:px-10 md:pt-36" aria-labelledby="map-title">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1500px]">
          <Eyebrow className="mb-6">Index</Eyebrow>
          <h1 id="map-title" className="t-xl">
            <Heading as="span" mode="chars" scroll={false} className="block">
              Every page,
            </Heading>
            <Heading as="span" mode="chars" scroll={false} delay={0.12} className="serif block text-accent">
              one list.
            </Heading>
          </h1>
          <p className="t-lead mt-8 max-w-xl opacity-80">
            {PAGES.length} destinations. Nothing hidden behind a menu you cannot find again.
          </p>
        </div>
      </section>

      <section className="px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto grid max-w-[1500px] gap-12 md:grid-cols-2 xl:grid-cols-3">
          {[{ title: "Start", paths: ["/"] }, ...GROUPS].map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2 className="mono mb-5 border-b pb-3 opacity-50 hairline">{g.title}</h2>
              <ul className="flex flex-col">
                {g.paths.map((path) => {
                  const p = byPath.get(path);
                  if (!p) return null;
                  return (
                    <li key={path} className="border-b border-line/60">
                      <TLink to={path} className="group flex items-baseline gap-3 py-3">
                        <span className="t-md !text-[1.15rem] transition-colors group-hover:text-accent">{p.label}</span>
                        <span className="mono ml-auto opacity-40">{path}</span>
                      </TLink>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mx-auto mt-16 max-w-[1500px]">
          <div className="relative overflow-hidden rounded-[1.6rem] border bg-surface p-8 hairline md:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <h2 className="t-lg">
                  Cannot find what you need? <span className="serif text-accent">Ask a person.</span>
                </h2>
                <p className="t-lead mt-4 max-w-lg opacity-75">
                  Every message is read by someone who can answer it — usually within two working days.
                </p>
              </div>
              <Fade className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Btn to="/contact">Contact us</Btn>
                <Btn to="/faq" variant="secondary">
                  FAQ
                </Btn>
              </Fade>
            </div>
            <Shape k="circle" className="absolute -bottom-10 -right-10 h-32 w-32 bg-accent/10" />
            <img src={img.stones} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0" />
          </div>
        </div>
      </section>
    </>
  );
}
