import { ArrowUpRight } from "lucide-react";
import { Heading, Magnetic, Marquee, Shape } from "./ui";
import { TLink } from "./Transition";
import { useGsap } from "../lib/motion";
import { gsap } from "../lib/motion";

/** Closing call-to-action: colour-blocked, giant type, magnetic round button, drifting shapes. */
export function CTA({
  title = ["Let's build", "what lasts."],
  kicker = "Start a conversation",
}: {
  title?: [string, string];
  kicker?: string;
}) {
  const scope = useGsap(() => {
    gsap.to(".cta-a", { yPercent: -60, rotate: 25, ease: "none", scrollTrigger: { trigger: scope.current, scrub: 1, start: "top bottom", end: "bottom top" } });
    gsap.to(".cta-b", { yPercent: 50, xPercent: -30, ease: "none", scrollTrigger: { trigger: scope.current, scrub: 1, start: "top bottom", end: "bottom top" } });
    gsap.to(".cta-c", { yPercent: -30, xPercent: 40, rotate: -40, ease: "none", scrollTrigger: { trigger: scope.current, scrub: 1, start: "top bottom", end: "bottom top" } });
  });
  return (
    <section ref={scope} className="blk-accent relative overflow-hidden py-24 md:py-36" aria-labelledby="cta-title">
      <Shape k="arch" className="cta-a absolute -left-10 top-10 h-56 w-28 bg-[var(--cta-dome)] md:left-[6%] md:h-80 md:w-40" />
      <Shape k="circle" className="cta-b absolute right-[8%] top-24 h-24 w-24 bg-[#ffb397] md:h-40 md:w-40" />
      <Shape k="quarter" className="cta-c absolute bottom-24 right-[26%] h-28 w-28 bg-[var(--bg)] md:h-44 md:w-44" />

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <p className="mono mb-8 flex items-center gap-3">
          <span className="h-[7px] w-[7px] rounded-full bg-current" /> {kicker}
        </p>
        <h2 id="cta-title" className="t-mega">
          <Heading as="span" mode="chars" className="block">
            {title[0]}
          </Heading>
          <Heading as="span" mode="chars" className="serif block pl-[8vw] !text-[1.12em]" delay={0.15}>
            {title[1]}
          </Heading>
        </h2>
        <div className="mt-14 flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <p className="t-lead max-w-md opacity-85">
            Tell us what you're working on — a mandate, a market, or a product. We'll reply with clarity, not a sales script.
          </p>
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
      <Marquee
        className="relative mt-24 border-y border-current/25 py-4"
        sepClass="text-current opacity-60"
        items={["Investment", "Trading", "Financial services", "Software development", "Technology solutions"]}
        itemClass="t-md !font-semibold"
        speed={50}
      />
    </section>
  );
}
