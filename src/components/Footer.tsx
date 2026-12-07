import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { fine, gsap, lenis, reduced, ScrollTrigger } from "../lib/motion";
import { Logo } from "./ui";
import { TLink } from "./Transition";
import { BRAND } from "../lib/brand";
import { Asterisk } from "./brand/Dial";
import { DrawLine, HoverLink } from "./fx";

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }));
    f();
    const i = setInterval(f, 15000);
    return () => clearInterval(i);
  }, []);
  return <span>{t} IST</span>;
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
        stagger: 0.05,
        scrollTrigger: { trigger: el, start: "top 92%", once: true, invalidateOnRefresh: true },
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
      <div
        className="flex justify-between leading-[0.78] text-[clamp(3.2rem,17vw,20rem)]"
        style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontStretch: "75%", letterSpacing: "-0.045em" }}
      >
        {BRAND.mark.split("").map((c, i) => (
          <span key={i} className="overflow-hidden pb-[0.08em]">
            <span className="wm-c inline-block transition-[font-weight,font-stretch] duration-300 will-change-transform">{c}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const COLS: { title: string; links: { to: string; label: string }[] }[] = [
  {
    title: "Disciplines",
    links: [
      { to: "/investment", label: "Investment" },
      { to: "/trading", label: "Trading" },
      { to: "/investment", label: "Financial services" },
      { to: "/software", label: "Software development" },
      { to: "/software", label: "Technology solutions" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About us" },
      { to: "/founders", label: "Founders" },
      { to: "/careers", label: "Careers" },
      { to: "/contact", label: "Contact" },
      { to: "/sitemap", label: "Sitemap" },
    ],
  },
  {
    title: "Thinking",
    links: [
      { to: "/research", label: "Research" },
      { to: "/journal", label: "Journal" },
      { to: "/faq", label: "FAQ" },
      { to: "/security", label: "Security & trust" },
    ],
  },
  {
    title: "Account",
    links: [
      { to: "/login", label: "Sign in" },
      { to: "/signup", label: "Create an account" },
      { to: "/privacy", label: "Privacy policy" },
      { to: "/terms", label: "Terms of use" },
      { to: "/cookies", label: "Cookie policy" },
    ],
  },
];

export function Footer() {
  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);
  const a = "grow-rule inline-block opacity-75 transition-all duration-500 hover:translate-x-1 hover:text-accent hover:opacity-100";
  return (
    <footer className="blk-deep relative overflow-hidden px-5 pb-6 pt-24 md:px-10">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-accent opacity-[0.16] blur-[120px] animate-[float-y_14s_ease-in-out_infinite]" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1500px]">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Logo size={44} mono />
              <span className="font-display text-[1.6rem] font-bold tracking-[-0.035em]">{BRAND.mark}</span>
            </div>
            <p className="t-lead mt-6 max-w-md opacity-75">
              Investment, trading, financial services and software — connected disciplines, one company, built with the care
              of a well-made object.
            </p>
            <p className="mono mt-8 flex flex-wrap items-center gap-3 opacity-60">
              <Clock />
              <Asterisk size={10} className="opacity-60" />
              {BRAND.city}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            {COLS.map((c) => (
              <div key={c.title}>
                <h2 className="mono mb-5 opacity-50">{c.title}</h2>
                <ul className="flex flex-col gap-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <TLink to={l.to} className={a}>
                        {l.label}
                      </TLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-current/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="mono mb-3 opacity-50">Say hello</h2>
            <HoverLink href={`mailto:${BRAND.email}`} className="t-md inline-block border-b border-current/30 pb-1 hover:border-accent">
              {BRAND.email}
            </HoverLink>
          </div>
          <p className="mono max-w-sm opacity-55">
            {BRAND.hours}
            <br />
            {BRAND.etymology} — the arch that holds at night.
          </p>
        </div>

        <div className="mt-16">
          <DrawLine className="!bg-current/25" />
          <div className="pt-6">
            <Wordmark />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-current/15 pt-6 md:flex-row md:items-start md:justify-between">
          <p className="mono max-w-3xl leading-relaxed normal-case tracking-normal opacity-55">
            © {new Date().getFullYear()} {BRAND.mark}. {BRAND.legalNote} Capital is at risk. Registration and regulatory
            information: <span className="opacity-80">[to be added before launch]</span>.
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
