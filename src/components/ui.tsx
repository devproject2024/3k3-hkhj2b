import { createElement, useEffect, useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../utils/cn";
import { fine, gsap, reduced, ScrollTrigger, useFadeUp, useReveal } from "../lib/motion";
import { TLink } from "./Transition";

/* ───────── Logo: four tiles — quarter, arch, sphere, quarter ───────── */
export function Logo({ size = 36, mono = false }: { size?: number; mono?: boolean }) {
  const a = mono ? "#f6f0e8" : "var(--accent)";
  const b = mono ? "#f6f0e8" : "var(--ink)";
  const c = mono ? "#f6f0e8" : "var(--peach)";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
      <path className="logo-t1" d="M0 18A18 18 0 0 1 18 0V18Z" fill={a} />
      <path className="logo-t2" d="M22 18V9A9 9 0 0 1 40 9V18Z" fill={b} />
      <circle className="logo-t3" cx="9" cy="31" r="9" fill={b} />
      <path className="logo-t4" d="M22 22H40A18 18 0 0 1 22 40Z" fill={c} />
    </svg>
  );
}

/* ───────── Magnetic wrapper ───────── */
export function Magnetic({
  children,
  strength = 0.35,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !fine() || reduced()) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.8, ease: "elastic.out(1,0.45)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.8, ease: "elastic.out(1,0.45)" });
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [strength]);
  return (
    <span ref={ref} className={cn("inline-block", className)}>
      {children}
    </span>
  );
}

/* ───────── Buttons ───────── */
type Variant = "primary" | "secondary" | "outline" | "accent" | "light" | "dark" | "ghost-light";
type BtnProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  arrow?: boolean;
  magnetic?: boolean;
  className?: string;
  disabled?: boolean;
  label?: string;
};
export function Btn({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  arrow = true,
  magnetic = true,
  className,
  disabled,
  label,
}: BtnProps) {
  const cls = cn(
    "btn",
    variant !== "primary" && `btn--${variant}`,
    size !== "md" && `btn--${size}`,
    !arrow && "btn--noicon",
    className
  );
  const inner = (
    <>
      <span className="btn__fill" />
      <span className="btn__label">
        <span className="btn__t">{children}</span>
        <span className="btn__t" aria-hidden="true">
          {children}
        </span>
      </span>
      {arrow && (
        <span className="btn__chip" aria-hidden="true">
          <ArrowUpRight size={size === "lg" ? 22 : 18} strokeWidth={2} />
          <ArrowUpRight size={size === "lg" ? 22 : 18} strokeWidth={2} />
        </span>
      )}
    </>
  );
  let el: ReactNode;
  if (to) {
    el = (
      <TLink to={to} className={cls} aria-label={label} onClick={onClick}>
        {inner}
      </TLink>
    );
  } else if (href) {
    el = (
      <a href={href} className={cls} aria-label={label}>
        {inner}
      </a>
    );
  } else {
    el = (
      <button type={type} onClick={onClick} className={cls} disabled={disabled} aria-label={label}>
        {inner}
      </button>
    );
  }
  return magnetic ? <Magnetic strength={0.28}>{el}</Magnetic> : <>{el}</>;
}

export function TextLink({
  children,
  to,
  href,
  className,
}: {
  children: ReactNode;
  to?: string;
  href?: string;
  className?: string;
}) {
  const inner = (
    <>
      {children}
      <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
    </>
  );
  return to ? (
    <TLink to={to} className={cn("tlink", className)}>
      {inner}
    </TLink>
  ) : (
    <a href={href} className={cn("tlink", className)}>
      {inner}
    </a>
  );
}

/* ───────── Eyebrow label ───────── */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("mono flex items-center gap-3", className)}>
      <span className="inline-block h-[7px] w-[7px] rounded-full bg-accent" aria-hidden="true" />
      {children}
    </p>
  );
}

/* ───────── Headline with SplitText reveal ───────── */
export function Heading({
  as = "h2",
  mode = "words",
  scroll = true,
  delay = 0,
  className,
  children,
  stagger,
}: {
  as?: ElementType;
  mode?: "chars" | "words" | "lines";
  scroll?: boolean;
  delay?: number;
  className?: string;
  children: ReactNode;
  stagger?: number;
}) {
  const ref = useReveal<HTMLElement>({ mode, scroll, delay, stagger });
  return createElement(as, { ref, className }, children);
}

export function Fade({
  children,
  className,
  delay = 0,
  y = 40,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: ElementType;
}) {
  const ref = useFadeUp<HTMLElement>(delay, y);
  return createElement(as, { ref, className }, children);
}

/* ───────── Image with clip-path mask reveal + scrubbed parallax ───────── */
export function MaskImage({
  src,
  alt,
  className,
  imgClass,
  parallax = 8,
  reveal = "up",
  eager,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClass?: string;
  parallax?: number;
  reveal?: "up" | "left" | "circle" | "none";
  eager?: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      if (reveal !== "none") {
        const from =
          reveal === "up"
            ? "inset(100% 0% 0% 0%)"
            : reveal === "left"
              ? "inset(0% 100% 0% 0%)"
              : "circle(0% at 50% 50%)";
        const to = reveal === "circle" ? "circle(75% at 50% 50%)" : "inset(0% 0% 0% 0%)";
        gsap.fromTo(
          inner.current,
          { clipPath: from },
          {
            clipPath: to,
            duration: 1.5,
            ease: "expo.inOut",
            scrollTrigger: { trigger: wrap.current, start: "top 88%", once: true },
          }
        );
        gsap.fromTo(
          image.current,
          { scale: 1.45 },
          {
            scale: 1,
            duration: 1.9,
            ease: "expo.out",
            scrollTrigger: { trigger: wrap.current, start: "top 88%", once: true },
          }
        );
      }
      if (parallax) {
        gsap.fromTo(
          wrap.current!.querySelector(".mi-par"),
          { yPercent: -parallax },
          {
            yPercent: parallax,
            ease: "none",
            scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      }
    }, wrap);
    return () => ctx.revert();
  }, [reveal, parallax]);
  return (
    <div ref={wrap} className={cn("relative overflow-hidden", className)}>
      <div ref={inner} className="absolute inset-0 overflow-hidden" style={{ borderRadius: "inherit" }}>
        <div className="mi-par absolute left-0 right-0" style={{ top: `-${parallax}%`, bottom: `-${parallax}%` }}>
          <img
            ref={image}
            src={src}
            alt={alt}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className={cn("img-tone h-full w-full object-cover", imgClass)}
          />
        </div>
      </div>
    </div>
  );
}

/* ───────── Light / dark art-directed image pair ───────── */
export function ThemedImage({
  light,
  dark,
  alt,
  className,
}: {
  light: string;
  dark: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <img src={light} alt={alt} className="themed-l absolute inset-0 h-full w-full object-cover" />
      <img src={dark} alt="" aria-hidden="true" className="themed-d absolute inset-0 h-full w-full object-cover" />
      <style>{`
        .themed-d{opacity:0;transition:opacity .9s ease}
        :root[data-theme="dark"] .themed-d{opacity:1}
      `}</style>
    </div>
  );
}

/* ───────── Marquee reactive to scroll velocity ───────── */
export function Marquee({
  items,
  speed = 40,
  direction = 1,
  className,
  itemClass,
  separator = "✺",
  skew = true,
  sepClass,
}: {
  sepClass?: string;
  items: string[];
  speed?: number;
  direction?: 1 | -1;
  className?: string;
  itemClass?: string;
  separator?: string;
  skew?: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      const tween = gsap.fromTo(
        track.current,
        { xPercent: direction === 1 ? 0 : -50 },
        { xPercent: direction === 1 ? -50 : 0, duration: speed, ease: "none", repeat: -1 }
      );
      ScrollTrigger.create({
        trigger: wrap.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const v = self.getVelocity();
          gsap.to(tween, {
            timeScale: 1 + Math.min(Math.abs(v) / 260, 5) * (self.direction === 1 ? 1 : -1) * 1,
            duration: 0.25,
            overwrite: true,
            onComplete: () => {
              gsap.to(tween, { timeScale: 1, duration: 1.2 });
            },
          });
          if (skew)
            gsap.to(wrap.current, {
              skewX: gsap.utils.clamp(-9, 9, v / -140),
              duration: 0.3,
              overwrite: "auto",
              onComplete: () => {
                gsap.to(wrap.current, { skewX: 0, duration: 0.8, ease: "power3.out" });
              },
            });
        },
      });
    }, wrap);
    return () => ctx.revert();
  }, [speed, direction, skew]);
  const row = (k: string) => (
    <div key={k} className="flex shrink-0 items-center" aria-hidden={k === "b"}>
      {items.map((t, i) => (
        <span key={i} className={cn("flex items-center whitespace-nowrap", itemClass)}>
          {t}
          <span className={cn("mx-[0.6em] inline-block text-[0.7em]", sepClass ?? "text-accent")}>{separator}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div ref={wrap} className={cn("overflow-hidden", className)} role="presentation">
      <div ref={track} className="flex w-max will-change-transform">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}

/* ───────── Scroll-scrubbed word illumination (with inline image pills) ───────── */
export type Token = string | { img: string; alt: string };
export function ScrollWords({ tokens, className }: { tokens: Token[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".scw",
        { opacity: 0.13 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.12,
          scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 50%", scrub: 0.6 },
        }
      );
      gsap.fromTo(
        ".scw-img",
        { scaleX: 0.25 },
        {
          scaleX: 1,
          ease: "none",
          stagger: 0.5,
          scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 50%", scrub: 0.6 },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <p ref={ref} className={className}>
      {tokens.map((t, i) =>
        typeof t === "string" ? (
          t.split(" ").map((w, j) =>
            w ? (
              <span key={`${i}-${j}`} className="scw inline-block">
                {w}&nbsp;
              </span>
            ) : null
          )
        ) : (
          <span
            key={i}
            className="scw scw-img mx-[0.1em] inline-block h-[0.82em] w-[1.9em] origin-left overflow-hidden rounded-full align-[-0.06em]"
          >
            <img src={t.img} alt={t.alt} className="img-tone h-full w-full object-cover" />
          </span>
        )
      )}
    </p>
  );
}

/* ───────── Geometric shapes (the brand's visual alphabet) ───────── */
export function Shape({ k, className }: { k: "arch" | "circle" | "quarter" | "quarter2" | "pill" | "block"; className?: string }) {
  const r = {
    arch: "rounded-t-full",
    circle: "rounded-full",
    quarter: "rounded-tr-full",
    quarter2: "rounded-bl-full",
    pill: "rounded-full",
    block: "",
  }[k];
  return <div aria-hidden="true" className={cn(r, className)} />;
}
