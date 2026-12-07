import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Btn, Eyebrow, Fade, Heading, MaskImage, SectionHead, Shape } from "../components/ui";
import { PageHero } from "../components/PageHero";
import { CTA } from "../components/CTA";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";
import { img } from "../assets";
import { HorizontalGallery, MarqueeBand, ScrollTextFill, SectionRail, Tilt, WordFade } from "../components/fx";
import { cn } from "../utils/cn";

/* ───────── Journal: studio notes, short and dated ───────── */
type Entry = {
  n: string;
  date: string;
  title: string;
  tag: "Studio" | "Craft" | "Markets" | "People";
  minutes: string;
  body: string[];
  image?: keyof typeof img;
  kind: "feature" | "note";
};

const entries: Entry[] = [
  {
    n: "021",
    date: "07 Dec 2026",
    title: "The rename, and why we made it",
    tag: "Studio",
    minutes: "4 min",
    kind: "feature",
    image: "heroLight",
    body: [
      "A tessera is a tile: the smallest complete unit of a mosaic. It was the right name for a company that wanted to be understood as connected pieces. Over three years, it stopped describing what we are.",
      "The work moved. We now hold capital, run a book, advise on structures and ship software — and the software half has grown into a studio in its own right. The name needed to carry a structure rather than a fragment.",
      "Arquenox is built from arcus, the arch, and nox, night. An arch is the oldest way of making a load-bearing gap; it is how you carry weight across an emptiness without filling it in. That is closer to the truth of what we do.",
      "Nothing else changes: the same partners, the same disciplines, the same standard. Only the word on the door.",
    ],
  },
  {
    n: "020",
    date: "02 Dec 2026",
    title: "A small note on motion that does not distract",
    tag: "Craft",
    minutes: "3 min",
    kind: "note",
    body: [
      "Every animation on this site has to earn its place. If a movement does not help you understand where something came from or what it belongs to, it is decoration, and decoration ages quickly.",
      "That is why the geometric shapes rotate in place now instead of sliding across a card, and why the process counter is driven by one scroll value rather than four separate stops.",
    ],
  },
  {
    n: "019",
    date: "24 Nov 2026",
    title: "What we read in November",
    tag: "Markets",
    minutes: "6 min",
    kind: "note",
    image: "stones",
    body: [
      "Three things worth passing on: a paper on drawdown behaviour under forced deleveraging, a memo on the true cost of changing a core banking system, and a short essay on why writing is the last design tool nobody teaches.",
      "[ Replace with your actual reading list links. ]",
    ],
  },
  {
    n: "018",
    date: "18 Nov 2026",
    title: "Hiring is a design problem",
    tag: "People",
    minutes: "5 min",
    kind: "note",
    body: [
      "A hiring process is an interface to a company. If it is slow, opaque or arbitrary, candidates reasonably conclude the work will be too.",
      "We removed the panel, capped the exercise at a day's effort, and started giving feedback on every submission. Nothing about the standard changed; the experience did.",
    ],
  },
  {
    n: "017",
    date: "09 Nov 2026",
    title: "Three projects, three sketches",
    tag: "Studio",
    minutes: "2 min",
    kind: "note",
    image: "paper",
    body: [
      "Early sketches from three engagements currently on the boards: a reconciliation tool for a mid-sized lender, a client portal for a family office, and an internal research library.",
      "None of them will look like this in six months. That is the point of a sketch: it is cheap enough to be thrown away.",
    ],
  },
  {
    n: "016",
    date: "01 Nov 2026",
    title: "The quarter in one page",
    tag: "Studio",
    minutes: "3 min",
    kind: "note",
    body: [
      "What shipped, what slipped, and what we learned from the difference. This is the internal format we use every quarter, published here with the numbers removed.",
    ],
  },
];

export default function Journal() {
  useSeo({
    title: `Journal — ${BRAND.name}`,
    description: "Field notes from the studio: what we are building, reading and learning.",
  });
  const [tag, setTag] = useState<"All" | Entry["tag"]>("All");
  const shown = useMemo(() => (tag === "All" ? entries : entries.filter((e) => e.tag === tag)), [tag]);
  const feature = shown.find((e) => e.kind === "feature") ?? shown[0];
  const rest = shown.filter((e) => e !== feature);

  return (
    <>
      <SectionRail
        targets={[
          { id: "page-title", label: "Overview" },
          { id: "journal-title", label: "Entries" },
          { id: "archive-title", label: "Archive" },
        ]}
      />
      <PageHero
        n="08"
        eyebrow="Journal"
        title="Field notes"
        accent="from the studio."
        lead="Short, dated and written by the people doing the work. Not a newsletter, not a content strategy — a record."
        meta={`${entries.length} entries`}
        figure="leaf"
        image="shadow"
      />

      <section id="journal-title" className="scroll-mt-28 px-5 pb-16 md:px-10" aria-label="Journal entries">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-10 flex flex-wrap items-center gap-2 border-b pb-4 hairline">
            <span className="mono mr-2 opacity-50">Filter</span>
            {(["All", "Studio", "Craft", "Markets", "People"] as const).map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tag === t}
                onClick={() => setTag(t)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-[0.9rem] font-[540] transition-colors duration-300",
                  tag === t ? "border-transparent bg-ink text-bg" : "border-line hover:border-ink"
                )}
              >
                {t}
              </button>
            ))}
          </div>

          {feature && (
            <article className="grid gap-10 border-b pb-14 hairline lg:grid-cols-12" aria-labelledby="feature-title">
              <div className="lg:col-span-6">
                <Tilt max={5}>
                  <MaskImage
                    src={img[feature.image ?? "heroLight"]}
                    alt=""
                    className="aspect-[4/3] w-full rounded-tl-[30%] rounded-br-[30%]"
                    parallax={6}
                    reveal="up"
                  />
                </Tilt>
              </div>
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="mono flex flex-wrap items-center gap-3 opacity-60">
                  <span className="text-accent opacity-100">Latest</span>
                  <span aria-hidden="true">·</span>
                  <span>{feature.tag}</span>
                  <span aria-hidden="true">·</span>
                  <span>{feature.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{feature.minutes}</span>
                </p>
                <h2 id="feature-title" className="t-lg mt-4 !text-[clamp(2rem,4.6vw,4.2rem)]">
                  <Heading as="span" mode="lines" className="block">
                    {feature.title}
                  </Heading>
                </h2>
                <div className="copy mt-6 max-w-xl">
                  {feature.body.slice(0, 2).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <details className="group mt-6">
                  <summary className="mono flex cursor-pointer list-none items-center gap-3 text-accent">
                    Read the entry
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-accent transition-transform duration-500 group-open:rotate-45">
                      <ArrowUpRight size={15} />
                    </span>
                  </summary>
                  <div className="copy mt-6 max-w-xl">
                    {feature.body.slice(2).map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </details>
              </div>
            </article>
          )}

          <div className="mt-14">
            <h2 className="sr-only">All entries</h2>
            <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 xl:grid-cols-3" data-stagger="46">
              {rest.map((e) => (
                <article key={e.n} className="group flex flex-col">
                  {e.image && (
                    <div className="mb-6 overflow-hidden rounded-t-full">
                      <img
                        src={img[e.image]}
                        alt=""
                        loading="lazy"
                        className="img-tone aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] [transition-timing-function:cubic-bezier(.2,.8,.2,1)] group-hover:scale-105"
                      />
                    </div>
                  )}
                  <p className="mono flex items-center gap-3 opacity-55">
                    <span className="text-accent opacity-100">{e.tag}</span>
                    <span aria-hidden="true">·</span>
                    <span>{e.date}</span>
                  </p>
                  <h3 className="t-md mt-3 !text-[clamp(1.35rem,2.2vw,1.9rem)]">{e.title}</h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed opacity-75">{e.body[0]}</p>
                  <details className="mt-4">
                    <summary className="mono flex cursor-pointer list-none items-center gap-2 opacity-70 transition-opacity hover:opacity-100">
                      Open <ArrowUpRight size={14} />
                    </summary>
                    <div className="copy mt-4 !text-[0.98rem]">
                      {e.body.slice(1).map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </details>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1500px]">
          <ScrollTextFill
            text="A studio, in pieces."
            className="t-mega !text-[clamp(3rem,11vw,11rem)]"
          />
        </div>
      </section>
      <HorizontalGallery
        className="blk-bg2"
        startLabel="The studio"
        endLabel="Five frames"
        panelClass="max-lg:pb-2"
      >
        {[
          { src: img.wall, cap: "The room the work happens in", alt: "Warm plaster wall with an arched doorway" },
          { src: img.paper, cap: "Paper models before pixel models", alt: "Folded paper architecture model" },
          { src: img.stones, cap: "Field notes from a research trip", alt: "Balanced stones and a red sphere" },
          { src: img.stairs, cap: "The long way up", alt: "Spiral concrete staircase" },
          { src: img.shadow, cap: "Late afternoon, every afternoon", alt: "Palm shadows on a wall" },
        ].map((f) => (
          <figure key={f.cap} className="group">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
              <img
                src={f.src}
                alt={f.alt}
                loading="lazy"
                className="img-tone h-full w-full object-cover transition-transform duration-[1400ms] [transition-timing-function:cubic-bezier(.2,.8,.2,1)] group-hover:scale-105"
              />
            </div>
            <figcaption className="mono mt-4 flex items-center gap-3 opacity-60">
              <span className="h-1 w-1 rounded-full bg-accent" />
              {f.cap}
            </figcaption>
          </figure>
        ))}
      </HorizontalGallery>
      <MarqueeBand words={["Field notes", "Studio", "Craft", "Markets", "People"]} tone="accent" rotate={1} className="py-8" />
      <section className="blk-deep px-5 py-24 md:px-10" aria-labelledby="archive-title">
        <div className="mx-auto grid max-w-[1500px] items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow className="mb-6">The archive</Eyebrow>
            <h2 id="archive-title" className="t-lg">
              Everything we have written,{" "}
              <span className="serif text-accent">in one place.</span>
            </h2>
            <WordFade className="t-lead mt-6 max-w-md opacity-80">
              The longer essays live in Research. The Journal is where the small observations go the ones too short to argue.
            </WordFade>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <Btn to="/research" variant="light" size="lg">
              Read the research
            </Btn>
            <Btn to="/contact" variant="ghost-light" size="lg">
              Suggest a topic
            </Btn>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <SectionHead
            eyebrow="Keep in touch"
            title="A short letter,"
            accent="once a month."
            aside={
              <p className="t-lead opacity-80">
                One email, written by a partner: what we published, and the one thing that changed our mind.
              </p>
            }
          />
          <Fade className="flex flex-wrap items-center gap-4">
            <Btn href={`mailto:${BRAND.email}?subject=Digest`}>Request the digest</Btn>
            <span className="mono opacity-55">No promotions. Unsubscribe in one click.</span>
          </Fade>
          <Shape k="circle" className="mt-16 h-14 w-14 bg-accent opacity-30" />
        </div>
      </section>

      <CTA title={["Notes, not", "noise."]} kicker="Subscribe by email" />
    </>
  );
}
