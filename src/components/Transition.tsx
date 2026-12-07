import { createContext, useCallback, useContext, useLayoutEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { gsap, lenis, reduced, ScrollTrigger, setReady } from "../lib/motion";
import { Logo } from "./ui";
import { PAGE_MAP } from "../lib/routes";
import { BRAND } from "../lib/brand";

const Ctx = createContext<{ go: (to: string) => void }>({ go: () => {} });
export const useGo = () => useContext(Ctx).go;

/** Mosaic labels come from the route registry so new pages never fall back. */
const nameFor = (path: string) => PAGE_MAP.get(path)?.label ?? BRAND.name;
const COLORS = ["var(--accent)", "var(--deep)", "var(--peach)", "var(--accent)", "var(--deep)", "var(--peach)"];

/** Mosaic page-transition: six tiles sweep up, route swaps, tiles sweep away. Also plays the intro. */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const path = useRef(pathname);
  path.current = pathname;
  const busy = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const labelText = useRef<HTMLSpanElement>(null);

  // intro
  useLayoutEffect(() => {
    const el = root.current!;
    const bars = el.querySelectorAll(".tbar");
    if (reduced()) {
      gsap.set(el, { display: "none" });
      setReady(true);
      return;
    }
    setReady(false);
    const tl = gsap.timeline();
    tl.fromTo(label.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "expo.out" }, 0.1)
      .to(label.current, { opacity: 0, y: -24, duration: 0.5, ease: "power3.in" }, 1.1)
      .add(() => setReady(true), 1.35)
      .set(bars, { transformOrigin: "top" }, 1.2)
      .to(bars, { scaleY: 0, duration: 1, ease: "expo.inOut", stagger: 0.07 }, 1.2)
      .set(el, { display: "none" });
    return () => {
      tl.kill();
    };
  }, []);

  const go = useCallback(
    (to: string) => {
      if (busy.current) return;
      const clean = to.split("?")[0];
      if (clean === path.current) {
        lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      if (reduced()) {
        navigate(to);
        window.scrollTo(0, 0);
        return;
      }
      busy.current = true;
      setReady(false);
      const el = root.current!;
      const bars = el.querySelectorAll(".tbar");
      if (labelText.current) labelText.current.textContent = nameFor(clean);
      gsap.set(el, { display: "block" });
      lenis?.stop();
      const tl = gsap.timeline();
      tl.set(bars, { transformOrigin: "bottom", scaleY: 0 })
        .to(bars, { scaleY: 1, duration: 0.7, ease: "expo.inOut", stagger: 0.06 })
        .fromTo(label.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "expo.out" }, 0.45)
        .add(() => {
          navigate(to);
          window.scrollTo(0, 0);
          lenis?.scrollTo(0, { immediate: true, force: true });
        })
        .to(label.current, { opacity: 0, y: -20, duration: 0.4, ease: "power3.in" }, "+=0.35")
        .set(bars, { transformOrigin: "top" })
        .add(() => {
          setReady(true);
          ScrollTrigger.refresh();
        })
        .to(bars, { scaleY: 0, duration: 0.9, ease: "expo.inOut", stagger: 0.06 }, "<")
        .add(() => {
          gsap.set(el, { display: "none" });
          lenis?.start();
          busy.current = false;
          ScrollTrigger.refresh();
        });
    },
    [navigate]
  );

  return (
    <Ctx.Provider value={{ go }}>
      {children}
      <div
        ref={root}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[150]"
        style={{ pointerEvents: "none" }}
      >
        <div className="absolute inset-0 flex">
          {COLORS.map((c, i) => (
            <div key={i} className="tbar relative h-full flex-1 overflow-hidden" style={{ background: c, transform: "scaleY(1)" }}>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-24 opacity-20"
                style={{
                  background: "linear-gradient(to bottom, rgb(255 255 255 / 0.9), transparent)",
                }}
              />
            </div>
          ))}
        </div>
        <div ref={label} className="absolute inset-0 grid place-items-center opacity-0">
          <div className="flex flex-col items-center gap-5 text-[#f6f0e8]">
            <Logo size={56} mono />
            <span ref={labelText} className="t-lg uppercase tracking-[-0.02em]">
              {BRAND.mark}
            </span>
          </div>
        </div>
      </div>
    </Ctx.Provider>
  );
}

/** Router link that plays the mosaic transition. */
export function TLink({
  to,
  children,
  className,
  onClick,
  ...rest
}: {
  to: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  [k: string]: unknown;
}) {
  const go = useGo();
  return (
    <Link
      to={to}
      className={className}
      {...rest}
      onClick={(e: MouseEvent) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        onClick?.();
        go(to);
      }}
    >
      {children}
    </Link>
  );
}
