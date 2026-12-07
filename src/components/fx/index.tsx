import {
  createElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "../../utils/cn";
import { fine, gsap, reduced, ScrollTrigger } from "../../lib/motion";

/* ════════════════════════════════════════════════════════════════════
   ARQUENOX — effects layer

   Every effect here is transform/opacity based (or clip-path), opt-out via
   prefers-reduced-motion, and cleans up after itself. The goal is a page that
   feels engineered: things arrive, respond, and settle — never wobble.
   ════════════════════════════════════════════════════════════════════ */

/* ───────── Reveal: clip-path + translate + optional blur ───────── */
type RevealFrom = "up" | "down" | "left" | "right" | "scale" | "clip-up" | "clip-left" | "none";

export function Reveal({
  children,
  className,
  as = "div",
  from = "up",
  delay = 0,
  duration = 1.05,
  distance = 46,
  once = true,
  start = "top 88%",
  style,
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  from?: RevealFrom;
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
  start?: string;
  style?: CSSProperties;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) return;

    const clipFrom =
      from === "clip-up" ? "inset(100% 0% 0% 0%)" : from === "clip-left" ? "inset(0% 100% 0% 0%)" : null;

    const state: gsap.TweenVars = { opacity: 0 };
    if (clipFrom) state.clipPath = clipFrom;
    if (from === "up") state.y = distance;
    if (from === "down") state.y = -distance;
    if (from === "left") state.x = -distance;
    if (from === "right") state.x = distance;
    if (from === "scale") state.scale = 0.92;
    if (from === "clip-up" || from === "clip-left") state.opacity = 1;

    gsap.set(el, state);

    const to: gsap.TweenVars = {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      duration,
      ease: "expo.out",
      delay,
      overwrite: "auto",
    };
    if (clipFrom) to.clipPath = "inset(0% 0% 0% 0%)";

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once,
      onEnter: () => gsap.to(el, to),
      onEnterBack: () => !once && gsap.to(el, to),
    });

    // if it is already on screen, play immediately rather than waiting
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
      st.kill();
      gsap.to(el, to);
      return () => gsap.set(el, { clearProps: "opacity,transform,clipPath" });
    }

    return () => {
      st.kill();
      gsap.set(el, { clearProps: "opacity,transform,clipPath" });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return createElement(as, { ref, className, style, id }, children);
}

/* ───────── Stagger: reveal a group of children in sequence ───────── */
export function Stagger({
  children,
  className,
  as = "div",
  y = 44,
  stagger = 0.09,
  start = "top 85%",
  scale,
  style,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  y?: number;
  stagger?: number;
  start?: string;
  scale?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const kids = Array.from(el.children) as HTMLElement[];
    if (!kids.length) return;
    gsap.set(kids, { opacity: 0, y, scale: scale ?? 1 });

    const st = ScrollTrigger.create({
      trigger: el,
      start,
      once: true,
      onEnter: () =>
        gsap.to(kids, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "expo.out",
          stagger,
          overwrite: "auto",
        }),
    });

    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) st.kill(), gsap.to(kids, { opacity: 1, y: 0, scale: 1, duration: 1, ease: "expo.out", stagger });

    return () => {
      st.kill();
      gsap.killTweensOf(kids);
      gsap.set(kids, { clearProps: "opacity,transform" });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return createElement(as, { ref, className, style }, children);
}

/* ───────── Parallax: scrubbed drift, wrapper stays in flow ───────── */
export function Parallax({
  children,
  className,
  speed = 0.12,
  scale = 1,
  style,
}: {
  children: ReactNode;
  className?: string;
  /** 0.12 = subtle, 0.4 = dramatic */
  speed?: number;
  scale?: number;
  style?: CSSProperties;
}) {
  const inner = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el || reduced()) return;
    const t = gsap.fromTo(
      el,
      { yPercent: -speed * 100, scale },
      {
        yPercent: speed * 100,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      }
    );
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, [speed, scale]);
  return (
    <div className={cn("relative overflow-hidden", className)} style={style}>
      <div ref={inner} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

/* ───────── Tilt: 3D pointer tilt with a moving glare ───────── */
export function Tilt({
  children,
  className,
  max = 7,
  scale = 1.015,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  scale?: number;
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine() || reduced()) return;
    gsap.set(el, { transformPerspective: 900, transformStyle: "preserve-3d" });
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.7, ease: "power3.out" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.7, ease: "power3.out" });
    const gx = glareRef.current ? gsap.quickTo(glareRef.current, "x", { duration: 0.6, ease: "power3.out" }) : null;
    const gy = glareRef.current ? gsap.quickTo(glareRef.current, "y", { duration: 0.6, ease: "power3.out" }) : null;

    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      rx((0.5 - py) * max * 2);
      ry((px - 0.5) * max * 2);
      gx?.(e.clientX - r.left - 200);
      gy?.(e.clientY - r.top - 200);
    };
    const enter = () => gsap.to(el, { scale, duration: 0.6, ease: "expo.out" });
    const leave = () => {
      rx(0);
      ry(0);
      gsap.to(el, { scale: 1, duration: 0.7, ease: "expo.out" });
    };

    el.addEventListener("mousemove", move);
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
      gsap.killTweensOf(el);
      if (glareRef.current) gsap.killTweensOf(glareRef.current);
    };
  }, [max, scale]);

  return (
    <div ref={ref} className={cn("relative will-change-transform", className)}>
      {children}
      {glare && (
        <span
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-[400px] w-[400px] rounded-full opacity-0 transition-opacity duration-500 [background:radial-gradient(closest-side,rgb(255_255_255/0.16),transparent)] group-hover:opacity-100"
        />
      )}
    </div>
  );
}

/* ───────── Spotlight: cursor-following light inside a card ───────── */
export function Spotlight({
  children,
  className,
  tone = "var(--accent)",
  strength = 0.16,
}: {
  children: ReactNode;
  className?: string;
  tone?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine()) return;
    let raf = 0;
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    el.addEventListener("mousemove", move);
    return () => {
      el.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={cn("fx-spot group relative", className)}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(320px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, ${tone} ${Math.round(
            strength * 100
          )}%, transparent), transparent 70%)`,
        }}
      />
      <div className="relative z-[1] flex h-full flex-col">{children}</div>
    </div>
  );
}

/* ───────── Counter: numbers that count up on entry ───────── */
export function Counter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const m = value.match(/^([^\d-]*)(-?[\d.,]+)(.*)$/);
    if (!m) return;
    const pre = m[1];
    const raw = m[2];
    const post = m[3];
    const target = parseFloat(raw.replace(/,/g, ""));
    if (!isFinite(target)) return;
    const decimals = (raw.split(".")[1] || "").length;
    const grouped = raw.includes(",");
    const obj = { v: 0 };

    const write = () => {
      let out = obj.v.toFixed(decimals);
      if (grouped) out = out.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      el.textContent = pre + out + post;
    };

    const t = gsap.to(obj, {
      v: target,
      duration: 1.7,
      ease: "expo.out",
      paused: true,
      onUpdate: write,
    });
    const st = ScrollTrigger.create({ trigger: el, start: "top 94%", once: true, onEnter: () => t.play() });
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight) st.kill(), t.play();

    return () => {
      st.kill();
      t.kill();
      el.textContent = value;
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}

/* ───────── Scramble: label decodes itself when it enters ───────── */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/\\*+·—";

export function Scramble({
  text,
  className,
  as = "span",
  once = true,
}: {
  text: string;
  className?: string;
  as?: ElementType;
  once?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let id: ReturnType<typeof setInterval> | undefined;

    const play = () => {
      const total = 18;
      let frame = 0;
      clearInterval(id);
      id = setInterval(() => {
        frame++;
        const p = frame / total;
        el.textContent = text
          .split("")
          .map((c, i) => (c === " " || !c ? c : i / text.length < p ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("");
        if (frame >= total) {
          clearInterval(id);
          el.textContent = text;
        }
      }, 26);
    };

    const st = ScrollTrigger.create({ trigger: el, start: "top 95%", once, onEnter: play });
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight) st.kill(), play();

    return () => {
      st.kill();
      clearInterval(id);
      el.textContent = text;
    };
  }, [text, once]);

  return createElement(as, { ref, className, "aria-label": text, children: text });
}

/* ───────── DrawLine: a hairline that draws itself ───────── */
export function DrawLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const t = gsap.fromTo(
      el,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.3,
        delay,
        ease: "expo.inOut",
        scrollTrigger: { trigger: el, start: "top 94%", once: true, invalidateOnRefresh: true },
      }
    );
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, [delay]);
  return <span ref={ref} aria-hidden="true" className={cn("block h-px w-full origin-left bg-line", className)} />;
}

/* ───────── ShimmerText: accent sweep across a heading ───────── */
export function ShimmerText({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("fx-shimmer", className)}>{children}</span>;
}

/* ───────── Page-level: pointer light that follows the cursor ───────── */
export function PointerGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine() || reduced()) return;
    const xTo = gsap.quickTo(el, "x", { duration: 1.1, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 1.1, ease: "power3.out" });
    let shown = false;
    const move = (e: MouseEvent) => {
      if (!shown) {
        shown = true;
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { opacity: 1, duration: 0.8 });
      }
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const out = () => gsap.to(el, { opacity: 0, duration: 0.4 });
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", out);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", out);
      gsap.killTweensOf(el);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[42rem] w-[42rem] rounded-full opacity-0 [background:radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_9%,transparent),transparent)] [transform:translate(-50%,-50%)]"
      style={{ marginLeft: "-21rem", marginTop: "-21rem" }}
    />
  );
}

/* ───────── Page-level: click ripple on buttons and links ───────── */
export function ClickRipple() {
  useEffect(() => {
    if (reduced()) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      const host = t?.closest?.(".btn, [data-ripple], .ripple-host") as HTMLElement | null;
      if (!host) return;
      const r = host.getBoundingClientRect();
      const span = document.createElement("span");
      span.className = "fx-ripple";
      span.style.left = `${e.clientX - r.left}px`;
      span.style.top = `${e.clientY - r.top}px`;
      span.style.width = span.style.height = `${Math.max(r.width, r.height) * 1.6}px`;
      host.appendChild(span);
      window.setTimeout(() => span.remove(), 700);
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);
  return null;
}

/* ───────── Page-level: auto-reveal for data-* attributes ─────────
   Lets any page opt into scroll choreography without another hook:
     data-reveal="60"   → fade + rise 60px
     data-stagger       → children arrive in sequence
     data-parallax=".2" → scrubbed drift
*/
export function AutoReveal({ routeKey }: { routeKey: string }) {
  useEffect(() => {
    if (reduced()) return;
    const seen = new WeakSet<Element>();
    const triggers: ScrollTrigger[] = [];

    const show = (el: HTMLElement, from: gsap.TweenVars, over: gsap.TweenVars) => {
      gsap.set(el, from);
      const play = () => gsap.to(el, { ...over, overwrite: "auto" });
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
        play();
        return;
      }
      triggers.push(ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: play }));
    };

    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        const y = parseFloat(el.dataset.reveal || "44") || 44;
        const d = parseFloat(el.dataset.delay || "0") || 0;
        show(el, { opacity: 0, y }, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", delay: d });
      });

      document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((wrap) => {
        if (seen.has(wrap)) return;
        seen.add(wrap);
        const kids = Array.from(wrap.children) as HTMLElement[];
        if (!kids.length) return;
        const y = parseFloat(wrap.dataset.stagger || "40") || 40;
        gsap.set(kids, { opacity: 0, y });
        const play = () =>
          gsap.to(kids, { opacity: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.085, overwrite: "auto" });
        const r = wrap.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.9) play();
        else triggers.push(ScrollTrigger.create({ trigger: wrap, start: "top 88%", once: true, onEnter: play }));
      });

      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        const amt = parseFloat(el.dataset.parallax || "0.14") || 0.14;
        const t = gsap.fromTo(
          el,
          { yPercent: -amt * 100 },
          {
            yPercent: amt * 100,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
        if (t.scrollTrigger) triggers.push(t.scrollTrigger);
      });

      ScrollTrigger.refresh();
    };

    const t1 = window.setTimeout(scan, 60);
    const t2 = window.setTimeout(scan, 650);
    const t3 = window.setTimeout(scan, 1500);
    const mo = new MutationObserver(() => scan());
    const main = document.getElementById("main");
    if (main) mo.observe(main, { childList: true, subtree: true });

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      mo.disconnect();
      triggers.forEach((tr) => tr.kill());
    };
  }, [routeKey]);

  return null;
}

/* ───────── Sticky split: sticky copy + scrolling figure ───────── */
export function StickySplit({
  copy,
  media,
  className,
  reverse = false,
  stickyClass = "lg:sticky lg:top-28",
}: {
  copy: ReactNode;
  media: ReactNode;
  className?: string;
  reverse?: boolean;
  stickyClass?: string;
}) {
  return (
    <div className={cn("grid gap-12 lg:grid-cols-12 lg:gap-16", className)}>
      <div className={cn("lg:col-span-5", reverse ? "lg:order-2 lg:col-start-8" : "lg:col-start-1")}>
        <div className={stickyClass}>{copy}</div>
      </div>
      <div className={cn("lg:col-span-6", reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-7")}>{media}</div>
    </div>
  );
}

/* ───────── HoverLink: magnetic link with a drawn underline ───────── */
export function HoverLink({
  children,
  href,
  className,
  onClick,
}: {
  children: ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !fine() || reduced()) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.22);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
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
      gsap.killTweensOf(el);
    };
  }, []);
  return (
    <a ref={ref} href={href} onClick={onClick} className={cn("tlink inline-flex", className)}>
      {children}
    </a>
  );
}

/* ───────── Marquee ticker driven by scroll velocity ───────── */
export function VelocityTicker({
  words,
  className,
  itemClass,
  reverse = false,
}: {
  words: string[];
  className?: string;
  itemClass?: string;
  reverse?: boolean;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const w = wrap.current;
    const t = track.current;
    if (!w || !t || reduced()) return;
    const tween = gsap.fromTo(
      t,
      { xPercent: reverse ? -50 : 0 },
      { xPercent: reverse ? 0 : -50, duration: 42, ease: "none", repeat: -1 }
    );
    const st = ScrollTrigger.create({
      trigger: w,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const v = self.getVelocity();
        gsap.to(tween, { timeScale: 1 + Math.min(Math.abs(v) / 320, 4), duration: 0.3, overwrite: true });
        gsap.to(w, { skewX: gsap.utils.clamp(-6, 6, v / -220), duration: 0.4, overwrite: "auto" });
      },
    });
    return () => {
      st.kill();
      tween.kill();
    };
  }, [reverse]);

  const row = (k: string) => (
    <div key={k} className="flex shrink-0 items-center" aria-hidden={k === "b"}>
      {words.map((word, i) => (
        <span key={i} className={cn("flex items-center whitespace-nowrap", itemClass)}>
          {word}
          <span className="mx-[0.5em] inline-block text-accent">✳</span>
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

/* ───────── ProgressRail: section progress pinned to an edge ───────── */
export function ProgressRail({ target, className }: { target?: string; className?: string }) {
  const fill = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = fill.current;
    if (!el || reduced()) return;
    const trigger = target ? document.querySelector(target) : el.closest("section") ?? el;
    const t = gsap.fromTo(
      el,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: trigger as Element, start: "top 80%", end: "bottom 20%", scrub: 0.4, invalidateOnRefresh: true },
      }
    );
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, [target]);
  return (
    <div className={cn("pointer-events-none absolute left-2 top-0 hidden h-full w-px bg-line lg:block", className)} aria-hidden="true">
      <span ref={fill} className="block h-full w-px origin-top bg-accent" />
    </div>
  );
}

/* ───────── useScrollSkew: list items lean with scroll velocity ───────── */
export function useVelocitySkew<T extends HTMLElement>(strength = 4) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        gsap.to(el, { skewY: gsap.utils.clamp(-strength, strength, self.getVelocity() / -900), duration: 0.4, overwrite: "auto" });
      },
    });
    return () => {
      st.kill();
      gsap.killTweensOf(el);
    };
  }, [strength]);
  return ref;
}

/* ════════════════════════════════════════════════════════════════════
   Second set — signature effects
   ════════════════════════════════════════════════════════════════════ */

/* ───────── KineticText: every character lifts toward the cursor ─────────
   A headline that responds letter by letter. Weight and offset change with
   the distance from the pointer, so the type feels physical rather than
   decorative. Falls back to plain text on touch and reduced motion. */
export function KineticText({
  text,
  className,
  lift = 14,
  weightFrom = 420,
  weightTo = 760,
}: {
  text: string;
  className?: string;
  lift?: number;
  weightFrom?: number;
  weightTo?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine() || reduced()) return;
    const chars = Array.from(el.querySelectorAll<HTMLElement>(".kt-c"));
    let raf = 0;
    const move = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        chars.forEach((c) => {
          const r = c.getBoundingClientRect();
          const d = Math.abs(e.clientX - (r.left + r.width / 2));
          const k = Math.max(0, 1 - d / 300);
          c.style.transform = `translateY(${-k * lift}px)`;
          c.style.fontWeight = String(Math.round(weightFrom + k * (weightTo - weightFrom)));
        });
      });
    };
    const leave = () => {
      chars.forEach((c) => {
        c.style.transform = "";
        c.style.fontWeight = "";
      });
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(raf);
    };
  }, [lift, weightFrom, weightTo]);

  const words = text.split(" ");
  return (
    <span ref={ref} className={cn("inline", className)} aria-label={text}>
      {words.map((word, w) => (
        <span key={w} aria-hidden="true" className="inline-block whitespace-nowrap">
          {Array.from(word).map((c, i) => (
            <span
              key={i}
              className="kt-c inline-block will-change-transform transition-[transform,font-weight] duration-300 [transition-timing-function:cubic-bezier(.2,.8,.2,1)]"
            >
              {c}
            </span>
          ))}
          {w < words.length - 1 && <span className="inline-block">{"\u00A0"}</span>}
        </span>
      ))}
    </span>
  );
}

/* ───────── WordFade: a paragraph that resolves word by word on scroll ───────── */
export function WordFade({
  children,
  className,
  start = "top 84%",
  end = "bottom 55%",
}: {
  children: string;
  className?: string;
  start?: string;
  end?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".wf-w",
        { opacity: 0.14, y: 6 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          stagger: 0.06,
          scrollTrigger: { trigger: el, start, end, scrub: 0.5, invalidateOnRefresh: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [start, end]);

  return (
    <p ref={ref} className={className}>
      {children.split(" ").map((w, i) => (
        <span key={i} className="wf-w inline-block">
          {w}&nbsp;
        </span>
      ))}
    </p>
  );
}

/* ───────── LensImage: a magnified disc that follows the pointer ───────── */
export function LensImage({
  src,
  alt,
  className,
  imgClass,
  zoom = 2.1,
  size = 160,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClass?: string;
  zoom?: number;
  size?: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const l = lens.current;
    if (!w || !l || !fine() || reduced()) return;
    const xTo = gsap.quickTo(l, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(l, "y", { duration: 0.35, ease: "power3.out" });
    let shown = false;

    const move = (e: MouseEvent) => {
      const r = w.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (!shown) {
        shown = true;
        gsap.set(l, { x, y });
        gsap.to(l, { opacity: 1, scale: 1, duration: 0.4, ease: "expo.out" });
      }
      xTo(x);
      yTo(y);
      l.style.backgroundPosition = `${(x / r.width) * 100}% ${(y / r.height) * 100}%`;
    };
    const enter = () => gsap.to(w, { scale: 0.995, duration: 0.5 });
    const leave = () => {
      gsap.to(l, { opacity: 0, scale: 0.85, duration: 0.3 });
      gsap.to(w, { scale: 1, duration: 0.5 });
      shown = false;
    };
    w.addEventListener("mousemove", move);
    w.addEventListener("mouseleave", leave);
    w.addEventListener("mouseenter", enter);
    return () => {
      w.removeEventListener("mousemove", move);
      w.removeEventListener("mouseleave", leave);
      w.removeEventListener("mouseenter", enter);
      gsap.killTweensOf([w, l]);
    };
  }, []);

  return (
    <div ref={wrap} className={cn("relative overflow-hidden", className)}>
      <img src={src} alt={alt} loading="lazy" className={cn("img-tone h-full w-full object-cover", imgClass)} />
      <div
        ref={lens}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-10 hidden rounded-full border border-white/60 opacity-0 shadow-[0_18px_50px_-12px_rgb(0_0_0/0.6)] lg:block"
        style={{
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
          backgroundImage: `url(${src})`,
          backgroundSize: `${zoom * 100}%`,
          backgroundRepeat: "no-repeat",
        }}
      />
    </div>
  );
}

/* ───────── ChapterMark: oversized ghost numeral + hairline, per section ───────── */
export function ChapterMark({
  n,
  label,
  className,
  tone = "currentColor",
}: {
  n: string;
  label?: string;
  className?: string;
  tone?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const t = gsap.fromTo(
      el.querySelector(".cm-num"),
      { yPercent: 30, opacity: 0 },
      {
        yPercent: -18,
        opacity: 0.12,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
      }
    );
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, []);
  return (
    <div ref={ref} className={cn("pointer-events-none absolute right-0 top-0 select-none", className)} aria-hidden="true">
      <span
        className="cm-num block font-display text-[clamp(6rem,16vw,17rem)] font-[800] leading-none tracking-[-0.05em] opacity-0"
        style={{ fontStretch: "75%", color: tone }}
      >
        {n}
      </span>
      {label && <span className="mono absolute right-2 top-2 opacity-40">{label}</span>}
    </div>
  );
}

/* ───────── MarqueeBand: a tilted, scroll-aware ribbon ───────── */
export function MarqueeBand({
  words,
  className,
  tone = "accent",
  rotate = -1.2,
  reverse = false,
  itemClass = "t-lg !font-semibold",
}: {
  words: string[];
  className?: string;
  tone?: "accent" | "ink" | "peach";
  rotate?: number;
  reverse?: boolean;
  itemClass?: string;
}) {
  const toneCls =
    tone === "accent"
      ? "bg-accent text-[var(--accent-ink)]"
      : tone === "peach"
        ? "bg-peach text-[var(--ink)]"
        : "bg-ink text-bg";
  return (
    <div className={cn("relative overflow-hidden py-4", className)} aria-hidden="true">
      <div
        className={cn("band-fade scale-[1.05] py-3 md:py-4", toneCls)}
        style={{ transform: `rotate(${rotate}deg) scale(1.05)` }}
      >
        <VelocityTicker words={words} itemClass={itemClass} reverse={reverse} />
      </div>
    </div>
  );
}

/* ───────── HorizontalGallery: a pinned, scrubbed film-strip ─────────
   The same mechanic as the Principles journey, reusable on any page: the
   section pins, the track translates sideways with scroll, and each panel
   fades/scales as it comes into view. On touch it becomes a native snap
   scroller so the page never traps the user's thumb. */
export function HorizontalGallery({
  children,
  className,
  panelClass,
  startLabel,
  endLabel,
}: {
  children: ReactNode[];
  className?: string;
  panelClass?: string;
  startLabel?: string;
  endLabel?: string;
}) {
  const scope = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [armed, setArmed] = useState(false);

  useLayoutEffect(() => {
    if (reduced()) return;
    setArmed(true);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const t = track.current!;
      const dist = () => t.scrollWidth - window.innerWidth;
      const tween = gsap.to(t, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top top",
          end: () => "+=" + dist(),
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => bar.current && gsap.set(bar.current, { scaleX: self.progress }),
        },
      });
      gsap.utils.toArray<HTMLElement>(".hg-panel", t).forEach((p) => {
        gsap.fromTo(
          p,
          { opacity: 0.3, scale: 0.94 },
          {
            opacity: 1,
            scale: 1,
            ease: "power1.out",
            scrollTrigger: {
              trigger: p,
              containerAnimation: tween,
              start: "left 95%",
              end: "left 45%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={scope} className={cn("relative overflow-hidden lg:flex lg:h-screen lg:flex-col lg:justify-center", className)}>
      <div
        ref={track}
        className={cn(
          "flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 md:px-10 lg:items-center lg:gap-8",
          armed ? "lg:min-h-0 lg:w-max lg:flex-1 lg:snap-none lg:overflow-visible lg:pb-0" : "lg:gap-6 lg:pb-6"
        )}
      >
        {children.map((child, i) => (
          <div
            key={i}
            className={cn(
              "hg-panel w-[82vw] shrink-0 snap-center will-change-transform md:w-[56vw] lg:w-[36vw] xl:w-[32vw] lg:[&_figure>div]:max-h-[58vh]",
              panelClass
            )}
          >
            {child}
          </div>
        ))}
        <div className="hidden w-[6vw] shrink-0 lg:block" />
      </div>
      <div className="mx-auto hidden max-w-[1500px] items-center gap-4 px-10 pb-8 lg:flex">
        {startLabel && <span className="mono whitespace-nowrap opacity-50">{startLabel}</span>}
        <span className="relative block h-px flex-1 overflow-hidden bg-line">
          <span ref={bar} className="absolute inset-0 origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
        </span>
        <span className="mono whitespace-nowrap opacity-50">{endLabel ?? "Scroll"}</span>
      </div>
    </section>
  );
}

/* ───────── ScrollTextFill: an outline heading that fills with ink ───────── */
export function ScrollTextFill({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const t = gsap.fromTo(
      el,
      { backgroundSize: "0% 100%" },
      {
        backgroundSize: "100% 100%",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6, invalidateOnRefresh: true },
      }
    );
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, []);
  return (
    <h2
      ref={ref}
      className={cn(
        "bg-clip-text font-display font-[800] leading-[0.9] tracking-[-0.04em] text-transparent",
        className
      )}
      style={{
        fontStretch: "78%",
        backgroundImage: "linear-gradient(to right, var(--ink), var(--ink))",
        backgroundRepeat: "no-repeat",
        backgroundSize: "0% 100%",
        WebkitTextStroke: "1px color-mix(in srgb, var(--ink) 45%, transparent)",
      }}
    >
      {text}
    </h2>
  );
}

/* ───────── SectionRail: right-edge dots that track the page's chapters ─────────
   Gives long pages a sense of place without a table of contents. Each dot is a
   real button, so it is also a navigation aid — not just decoration. */
export function SectionRail({
  targets,
  className,
}: {
  targets: { id: string; label: string }[];
  className?: string;
}) {
  const [active, setActive] = useState(targets[0]?.id ?? "");
  const [visible, setVisible] = useState(false);
  // deps must be stable: callers pass a fresh array literal on every render
  const key = targets.map((t) => t.id).join("|");

  useEffect(() => {
    if (reduced()) {
      setVisible(true);
      return;
    }
    const els = targets.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const triggers: ScrollTrigger[] = [];
    els.forEach((el) => {
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 45%",
          onToggle: (s) => s.isActive && setActive(el.id),
          invalidateOnRefresh: true,
        })
      );
    });
    const first = ScrollTrigger.create({
      start: 200,
      end: "max",
      onToggle: (s) => setVisible(s.isActive),
      invalidateOnRefresh: true,
    });
    triggers.push(first);
    return () => triggers.forEach((t) => t.kill());
  }, [key]);

  return (
    <nav
      aria-label="Page sections"
      className={cn(
        "no-print pointer-events-none fixed right-5 top-1/2 z-[55] hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex",
        className
      )}
      style={{
        opacity: visible ? 1 : 0,
        transform: `translateY(-50%) translateX(${visible ? 0 : 12}px)`,
        transition: "opacity .5s ease, transform .5s cubic-bezier(.7,0,.2,1)",
      }}
    >
      {targets.map((t) => {
        const on = active === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => document.getElementById(t.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
            className="group pointer-events-auto flex items-center gap-3"
            aria-current={on ? "true" : undefined}
          >
            <span className="mono whitespace-nowrap rounded-md bg-bg/80 px-2 py-1 text-[0.62rem] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-90">
              {t.label}
            </span>
            <span
              className={cn(
                "block h-[6px] rounded-full transition-all duration-500",
                on ? "w-6 bg-accent" : "w-[6px] bg-ink/25 group-hover:bg-ink/50"
              )}
            />
          </button>
        );
      })}
    </nav>
  );
}
