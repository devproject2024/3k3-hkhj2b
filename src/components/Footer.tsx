import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { fine, gsap, lenis, reduced, ScrollTrigger } from "../lib/motion";
import { Logo } from "./ui";
import { TLink } from "./Transition";

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () => setT(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }));
    f();
    const i = setInterval(f, 15000);
    return () => clearInterval(i);
  }, []);
  return <span>{t} local</span>;
}

/** Giant wordmark whose letters swell (variable weight/width) as the cursor approaches. */
function Wordmark() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const chars = Array.from(el.querySelectorAll<HTMLElement>(".wm-c"));
    if (reduced()) return;
    const st = gsap.fromTo(
      chars,
      { yPercent: 105 },
      {
        yPercent: 0,
        duration: 1.3,
        ease: "expo.out",
        stagger: 0.06,
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
      }
    );
    if (!fine()) return () => st.scrollTrigger?.kill();
    const move = (e: MouseEvent) => {
      chars.forEach((c) => {
        const r = c.getBoundingClientRect();
        const d = Math.hypot(e.clientX - (r.left + r.width / 2), (e.clientY - (r.top + r.height / 2)) * 0.6);
        const k = Math.max(0, 1 - d / 380);
        c.style.fontWeight = String(Math.round(300 + k * 500));
        c.style.fontStretch = `${Math.round(75 + k * 25)}%`;
      });
    };
    el.addEventListener("mousemove", move);
    return () => {
      el.removeEventListener("mousemove", move);
      st.scrollTrigger?.kill();
      st.kill();
    };
  }, []);
  return (
    <div ref={ref} className="select-none overflow-hidden pb-[0.04em]" aria-hidden="true">
      <div className="flex justify-between leading-[0.78] text-[clamp(4.5rem,24.5vw,30rem)]" style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontStretch: "75%", letterSpacing: "-0.05em" }}>
        {"Tessera".split("").map((c, i) => (
          <span key={i} className="overflow-hidden pb-[0.08em]">
            <span className="wm-c inline-block transition-[font-weight,font-stretch] duration-300 will-change-transform">{c}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Footer() {
  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);
  const col = "flex flex-col gap-2.5";
  const a = "inline-block opacity-75 transition-all hover:translate-x-1 hover:opacity-100";
  return (
    <footer className="blk-deep relative overflow-hidden px-5 pb-6 pt-24 md:px-10">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-accent opacity-[0.16] blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1500px]">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <Logo size={44} mono />
              <span className="t-md">Tessera</span>
            </div>
            <p className="t-lead mt-6 max-w-md opacity-75">
              Investment, trading, financial services and software — four disciplines, one company, built with the care of a
              well-made object.
            </p>
            <p className="mono mt-8 opacity-60">
              <Clock /> · [Add city / HQ]
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="mono mb-5 opacity-50">Disciplines</h3>
              <ul className={col}>
                <li><TLink to="/investment" className={a}>Investment</TLink></li>
                <li><TLink to="/trading" className={a}>Trading</TLink></li>
                <li><TLink to="/investment" className={a}>Financial services</TLink></li>
                <li><TLink to="/software" className={a}>Software development</TLink></li>
                <li><TLink to="/software" className={a}>Technology solutions</TLink></li>
              </ul>
            </div>
            <div>
              <h3 className="mono mb-5 opacity-50">Company</h3>
              <ul className={col}>
                <li><TLink to="/" className={a}>Home</TLink></li>
                <li><TLink to="/about" className={a}>About</TLink></li>
                <li><TLink to="/contact" className={a}>Contact</TLink></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="mono mb-5 opacity-50">Say hello</h3>
              <ul className={col}>
                <li><a href="mailto:hello@your-domain.com" className={a}>[hello@your-domain.com]</a></li>
                <li><span className="opacity-75">[Add phone number]</span></li>
                <li><span className="opacity-75">[Add office address]</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <Wordmark />
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t hairline pt-6 md:flex-row md:items-start md:justify-between">
          <p className="mono max-w-3xl leading-relaxed opacity-55 normal-case tracking-normal">
            © {new Date().getFullYear()} Tessera [legal entity name]. Registration, licensing and regulatory information:
            [to be added before launch]. Nothing on this website constitutes investment advice or an offer to buy or sell any
            financial product. Capital is at risk.
          </p>
          <button
            type="button"
            onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
            className="group mono flex shrink-0 items-center gap-3 self-start opacity-80 transition-opacity hover:opacity-100"
          >
            Back to top
            <span className="grid h-10 w-10 place-items-center rounded-[0.7rem] bg-accent text-[#2b1414] transition-transform duration-500 group-hover:-translate-y-1">
              <ArrowUp size={18} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
