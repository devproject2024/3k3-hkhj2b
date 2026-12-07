import { ArrowUpRight } from "lucide-react";
import { Heading, Magnetic, Shape } from "./ui";
import { MarqueeBand } from "./fx";
import { TLink } from "./Transition";
import { useGsap } from "../lib/motion";
import { gsap } from "../lib/motion";

/** Closing call-to-action: colour-blocked, giant type, magnetic round button, drifting shapes.
 *  Shapes are transform-only so the arcs stay crisp; the block also exposes
 *  secondary destinations so no page dead-ends at the contact form. */
export function CTA({
  title = ["Let's build", "what lasts."],
  kicker = "Start a conversation",
  secondary,
}: {
  title?: [string, string];
  kicker?: string;
  secondary?: { to: string; label: string }[];
}) {
  const more =
    secondary ??
    [
      { to: "/research", label: "Research" },
      { to: "/careers", label: "Careers" },
      { to: "/faq", label: "FAQ" },
      { to: "/sitemap", label: "Sitemap" },
    ];
  const scope = useGsap(() => {
    gsap.to(".cta-a", { yPercent: -70, rotate: 25, ease: "none", scrollTrigger: { trigger: scope.current, scrub: 1, start: "top bottom", end: "bottom top", invalidateOnRefresh: true } });
    gsap.to(".cta-b", { yPercent: 60, xPercent: -34, scale: 1.1, ease: "none", scrollTrigger: { trigger: scope.current, scrub: 1, start: "top bottom", end: "bottom top", invalidateOnRefresh: true } });
    gsap.to(".cta-c", { yPercent: -34, xPercent: 44, rotate: -40, ease: "none", scrollTrigger: { trigger: scope.current, scrub: 1, start: "top bottom", end: "bottom top", invalidateOnRefresh: true } });
    // the headline lifts as it leaves, giving the closing block some momentum
    gsap.to(".cta-head", { yPercent: -14, ease: "none", scrollTrigger: { trigger: scope.current, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
  });
  return (
    <section ref={scope} className="blk-accent relative overflow-hidden py-24 md:py-36" aria-labelledby="cta-title">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Shape k="arch" className="cta-a absolute -left-10 top-10 h-56 w-28 bg-[#2b1414]/20 md:left-[6%] md:h-80 md:w-40" />
        <Shape k="circle" className="cta-b absolute right-[8%] top-24 h-24 w-24 bg-[#ffb397]/40 md:h-40 md:w-40" />
        <Shape k="quarter" className="cta-c absolute bottom-24 right-[26%] h-28 w-28 bg-[#2b1414]/10 md:h-44 md:w-44" />
      </div>

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <p className="mono mb-8 flex items-center gap-3">
          <span className="h-[7px] w-[7px] rounded-full bg-current" /> {kicker}
        </p>
        <h2 id="cta-title" className="cta-head t-mega">
          <Heading as="span" mode="chars" className="block">
            {title[0]}
          </Heading>
          <Heading as="span" mode="chars" className="serif block pl-[8vw] !text-[1.12em]" delay={0.15}>
            {title[1]}
          </Heading>
        </h2>
        <div className="mt-14 flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="t-lead max-w-md opacity-85">
              Tell us what you're working on — a mandate, a market, or a product. We'll reply with clarity, not a sales script.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {more.map((m) => (
                <li key={m.to + m.label}>
                  <TLink to={m.to} className="mono border-b border-current/30 pb-0.5 transition-colors hover:border-current">
                    {m.label}
                  </TLink>
                </li>
              ))}
            </ul>
          </div>
          <Magnetic strength={0.4}>
            <TLink
              to="/contact"
              data-cursor="Go"
              className="group relative grid h-44 w-44 place-items-center overflow-hidden rounded-full bg-[#2b1414] text-[#f6f0e8] transition-transform duration-500 hover:scale-105 active:scale-95 md:h-56 md:w-56"
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-[#f6f0e8] transition-transform duration-700 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0" />
              <span className="relative flex flex-col items-center gap-2 text-center transition-colors duration-500 group-hover:text-[#2b1414]">
                <span className="t-md">Get in touch</span>
                <ArrowUpRight size={30} className="transition-transform duration-500 group-hover:rotate-45" />
              </span>
            </TLink>
          </Magnetic>
        </div>
      </div>
      <div className="relative z-10 mt-24 text-[#f6f0e8]">
        <MarqueeBand
          words={["Investment", "Trading", "Financial services", "Software development", "Technology solutions"]}
          tone="ink"
          rotate={0}
          className="py-0"
          itemClass="t-md !font-semibold"
        />
      </div>
    </section>
  );
}
