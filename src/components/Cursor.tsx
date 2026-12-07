import { useEffect, useRef } from "react";
import { fine, gsap } from "../lib/motion";

/** Custom cursor: dot + trailing ring that morphs over links and [data-cursor] labelled areas. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!fine()) return;
    const d = dot.current!;
    const r = ring.current!;
    const dx = gsap.quickTo(d, "x", { duration: 0.08, ease: "none" });
    const dy = gsap.quickTo(d, "y", { duration: 0.08, ease: "none" });
    const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3.out" });
    let shown = false;
    const move = (e: MouseEvent) => {
      if (!shown) {
        shown = true;
        document.documentElement.classList.add("has-cursor");
        gsap.set([d, r], { x: e.clientX, y: e.clientY });
        gsap.to([d, r], { opacity: 1, duration: 0.4 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const labelled = t.closest?.("[data-cursor]") as HTMLElement | null;
      const link = t.closest?.("a,button,[role=button],summary,label");
      if (labelled && labelled.dataset.cursor) {
        r.dataset.state = "label";
        if (text.current) text.current.textContent = labelled.dataset.cursor;
      } else if (link) r.dataset.state = "link";
      else r.dataset.state = "";
    };
    const down = () => (r.dataset.state = r.dataset.state || "down");
    const up = () => {
      if (r.dataset.state === "down") r.dataset.state = "";
    };
    const out = () => gsap.to([d, r], { opacity: 0, duration: 0.3 });
    const enter = () => shown && gsap.to([d, r], { opacity: 1, duration: 0.3 });
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", out);
    document.addEventListener("mouseenter", enter);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", out);
      document.removeEventListener("mouseenter", enter);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span ref={text} />
      </div>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}

/** Thin scroll progress bar. */
export function ScrollProgress({ routeKey }: { routeKey: string }) {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = gsap.to(bar.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3, invalidateOnRefresh: true },
    });
    return () => {
      t.scrollTrigger?.kill();
      t.kill();
    };
  }, [routeKey]);
  return (
    <div className="pointer-events-none fixed left-0 right-0 top-0 z-[120] h-[3px]" aria-hidden="true">
      <div ref={bar} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
