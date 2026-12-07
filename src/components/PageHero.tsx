import type { ReactNode, RefObject } from "react";
import { Eyebrow, Heading, Shape, type ShapeKind } from "./ui";
import { DrawLine, Parallax, Tilt } from "./fx";
import { gsap, useGsap, whenReady } from "../lib/motion";
import { cn } from "../utils/cn";
import { img } from "../assets";

/**
 * Shared hero for every inner page: eyebrow, an oversized two-part headline,
 * an optional lead paragraph and a geometric figure. Keeping this in one place
 * is what stops new pages from drifting visually.
 */
export function PageHero({
  n,
  eyebrow,
  title,
  accent,
  lead,
  actions,
  meta,
  figure = "arch",
  image,
  tone = "plain",
  titleClass,
  children,
}: {
  n?: string;
  eyebrow: string;
  title: string;
  accent?: string;
  lead?: string;
  actions?: ReactNode;
  meta?: ReactNode;
  figure?: ShapeKind | "dial" | "none";
  image?: keyof typeof img;
  tone?: "plain" | "peach" | "deep" | "accent";
  titleClass?: string;
  children?: ReactNode;
}) {
  const scope = useGsap(() => {
    const tl = gsap.timeline({ paused: true });
    tl.from(".ih-fade", { opacity: 0, y: 28, stagger: 0.1, duration: 1, ease: "expo.out" }, 0.1).from(
      ".ih-shape",
      { scale: 0, rotate: -60, duration: 1.3, ease: "back.out(1.5)", stagger: 0.12 },
      0.25
    );
    const off = whenReady(() => tl.play());
    gsap.to(".ih-shape", {
      yPercent: (i: number) => (i % 2 ? -26 : 18),
      ease: "none",
      scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
    });
    // the headline drifts up slightly faster than the page — a parallax on type
    gsap.to(".ih-drift", {
      yPercent: -14,
      opacity: 0.35,
      ease: "none",
      scrollTrigger: { trigger: scope.current, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
    });
    // slow rotation of the decorative asterisks
    gsap.to(".ih-spin", { rotate: 360, duration: 40, repeat: -1, ease: "none" });
    return off;
  });

  const toneCls =
    tone === "peach" ? "blk-peach" : tone === "deep" ? "blk-deep" : tone === "accent" ? "blk-accent" : "";

  return (
    <section
      ref={scope as RefObject<HTMLElement>}
      className={cn("relative overflow-hidden px-5 pb-16 pt-32 md:px-10 md:pb-24 md:pt-36", toneCls)}
      aria-labelledby="page-title"
    >
      {tone === "plain" && <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />}
      <div className="relative mx-auto max-w-[1500px]">
        <div className="ih-fade flex flex-wrap items-center justify-between gap-4">
          <Eyebrow scramble>
            {n ? `${n} — ` : ""}
            {eyebrow}
          </Eyebrow>
          {meta && (
            <div className="mono hidden items-center gap-3 opacity-60 md:flex">
              <span className="ih-spin inline-block text-accent">✳</span>
              {meta}
            </div>
          )}
        </div>

        <h1 id="page-title" className={cn("ih-drift mt-8 md:mt-12", titleClass ?? "t-xl")}>
          <Heading as="span" mode="chars" scroll={false} className="block">
            {title}
          </Heading>
          {accent && (
            <Heading as="span" mode="chars" scroll={false} delay={0.15} className="serif block text-accent !text-[1.08em]">
              {accent}
            </Heading>
          )}
        </h1>

        <DrawLine className="mt-10 !bg-accent/60" />
        <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            {lead && <p className="t-lead max-w-xl opacity-85">{lead}</p>}
            {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
            {children}
          </div>
          {figure !== "none" && (
            <div className="relative hidden lg:col-span-5 lg:col-start-8 lg:block" aria-hidden="true">
              <div className="relative mx-auto aspect-[5/4] w-full max-w-md">
                {image ? (
                  <Tilt max={8} className="absolute inset-0">
                    <Parallax className="h-full w-full overflow-hidden rounded-t-full" speed={0.1}>
                      <img src={img[image]} alt="" className="img-tone h-full w-full scale-110 object-cover" />
                    </Parallax>
                  </Tilt>
                ) : (
                  <div className="absolute inset-0 grid place-items-center">
                    <Shape
                      k={figure === "dial" ? "circle" : figure}
                      className="ih-shape h-[78%] w-[78%]"
                      style={{ background: "color-mix(in srgb, var(--ink) 86%, transparent)" }}
                    />
                    <Shape k="circle" className="ih-shape absolute right-[2%] top-[4%] h-24 w-24 bg-peach" />
                    <Shape k="quarter2" className="ih-shape absolute bottom-[2%] left-[6%] h-20 w-20 bg-[var(--ink)]" />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
