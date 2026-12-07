import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { useLayoutEffect, useRef, type RefObject } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText };

/** Resolves once webfonts are measurable. Never rejects, and tolerates
 *  environments without the Font Loading API (older Safari, SSR, some
 *  embedded webviews) so a missing `document.fonts` can never break a heading. */
export const fontsReady = (): Promise<void> => {
  const f = typeof document !== "undefined" ? (document as Document & { fonts?: FontFaceSet }).fonts : undefined;
  return f && f.ready ? Promise.resolve(f.ready).then(() => undefined).catch(() => undefined) : Promise.resolve();
};

export const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const fine = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
export const isDesktop = () => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;

/* ── page readiness (intro / route transitions) ── */
let ready = false;
export const setReady = (v: boolean) => {
  ready = v;
  if (v) window.dispatchEvent(new Event("arquenox:ready"));
};
export function whenReady(cb: () => void) {
  if (ready) {
    cb();
    return () => {};
  }
  const h = () => cb();
  window.addEventListener("arquenox:ready", h, { once: true });
  return () => window.removeEventListener("arquenox:ready", h);
}

/* ── Lenis smooth scrolling synced with ScrollTrigger ── */
export let lenis: Lenis | null = null;
export function initSmooth() {
  if (reduced()) return () => {};
  const l = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis = l;
  l.on("scroll", ScrollTrigger.update);
  const tick = (t: number) => l.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    l.destroy();
    lenis = null;
  };
}

/* ── in-page anchors (hash routing makes plain href="#" unreliable) ── */
export function scrollToId(id: string) {
  const el = document.getElementById(id.replace(/^#/, ""));
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.4, offset: -80 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ── GSAP context hook: scoped, auto-cleaned (ScrollTrigger included) ── */
export function useGsap(fn: (self: gsap.Context) => void | (() => void), deps: unknown[] = []): RefObject<any> {
  const scope = useRef<any>(null);
  useLayoutEffect(() => {
    if (reduced()) return;
    const ctx = gsap.context((self) => fn(self), scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return scope;
}

/* ── Text reveal hook: chars / words / lines via SplitText ── */
type RevealOpts = {
  mode?: "chars" | "words" | "lines";
  scroll?: boolean;
  delay?: number;
  stagger?: number;
  start?: string;
  duration?: number;
};
export function useReveal<T extends HTMLElement>({
  mode = "words",
  scroll = true,
  delay = 0,
  stagger,
  start = "top 88%",
  duration = 1.1,
}: RevealOpts = {}) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    el.style.visibility = "hidden";
    let split: SplitText | undefined;
    let tween: gsap.core.Tween | undefined;
    let st: ScrollTrigger | undefined;
    let off = () => {};
    let dead = false;
    fontsReady().then(() => {
      if (dead) return;
      split = new SplitText(el, {
        type: mode === "chars" ? "chars,words" : mode === "words" ? "words" : "lines",
        mask: mode === "chars" ? "words" : mode === "words" ? "words" : "lines",
        wordsClass: "s-w",
        linesClass: "s-l",
        charsClass: "s-c",
      });
      const targets = mode === "chars" ? split.chars : mode === "words" ? split.words : split.lines;
      gsap.set(targets, { yPercent: mode === "chars" ? 115 : 110, rotate: mode === "lines" ? 0 : 4 });
      el.style.visibility = "visible";
      const play = () => {
        tween = gsap.to(targets, {
          yPercent: 0,
          rotate: 0,
          duration,
          ease: "expo.out",
          stagger: stagger ?? (mode === "chars" ? 0.025 : mode === "words" ? 0.06 : 0.1),
          delay,
        });
      };
      if (scroll) st = ScrollTrigger.create({ trigger: el, start, once: true, onEnter: play });
      else off = whenReady(() => gsap.delayedCall(0.1, play));
    });
    return () => {
      dead = true;
      off();
      st?.kill();
      tween?.kill();
      split?.revert();
      el.style.visibility = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

/* ── simple fade-up on scroll for any element ── */
export function useFadeUp<T extends HTMLElement>(delay = 0, y = 40) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    gsap.set(el, { opacity: 0, y });
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", delay }),
    });
    return () => {
      st.kill();
      gsap.set(el, { clearProps: "all" });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}
