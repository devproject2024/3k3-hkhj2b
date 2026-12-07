import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { gsap, lenis, reduced, ScrollTrigger } from "../lib/motion";
import { useTheme } from "../lib/theme";
import { Btn, Logo } from "./ui";
import { TLink } from "./Transition";
import { BRAND } from "../lib/brand";
import { img } from "../assets";
import { cn } from "../utils/cn";

/** Headline destinations — kept short so the bar never wraps. */
export const LINKS = [
  { to: "/investment", label: "Investment", n: "01", img: img.arch },
  { to: "/trading", label: "Trading", n: "02", img: img.silk },
  { to: "/software", label: "Software", n: "03", img: img.paper },
  { to: "/research", label: "Research", n: "04", img: img.stones },
  { to: "/about", label: "About", n: "05", img: img.wall },
];

/** Everything else, grouped for the menu and the footer. */
export const MORE = [
  {
    title: "Company",
    links: [
      { to: "/about", label: "About us" },
      { to: "/founders", label: "Founders" },
      { to: "/careers", label: "Careers" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Thinking",
    links: [
      { to: "/research", label: "Research" },
      { to: "/journal", label: "Journal" },
      { to: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Account",
    links: [
      { to: "/login", label: "Sign in" },
      { to: "/signup", label: "Create an account" },
      { to: "/security", label: "Security & trust" },
    ],
  },
  {
    title: "Legal",
    links: [
      { to: "/privacy", label: "Privacy policy" },
      { to: "/terms", label: "Terms of use" },
      { to: "/cookies", label: "Cookies" },
    ],
  },
];

function ThemeSwitch() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={(e) => toggle({ clientX: e.clientX, clientY: e.clientY })}
      className="group relative h-[2.55rem] w-[4.6rem] shrink-0 rounded-[0.8rem] border border-line bg-ink/[0.07] transition-colors hover:bg-ink/[0.12]"
    >
      <span
        className="absolute top-[3px] grid h-[calc(2.55rem-8px)] w-[calc(2.55rem-8px)] place-items-center rounded-[0.55rem] bg-accent text-[var(--accent-ink)] transition-all duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-active:scale-90"
        style={{ left: dark ? "calc(100% - (2.55rem - 8px) - 3px)" : "3px" }}
      >
        {dark ? <Moon size={16} strokeWidth={2.2} /> : <Sun size={16} strokeWidth={2.2} />}
      </span>
    </button>
  );
}

export function Nav() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // close the menu whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // hide on scroll down, show on scroll up
  useEffect(() => {
    if (reduced()) return;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const hide = self.direction === 1 && self.scroll() > 240;
        gsap.to(bar.current, { yPercent: hide ? -140 : 0, duration: 0.6, ease: "power3.out", overwrite: "auto" });
        gsap.to(bar.current!.firstElementChild, {
          width: self.scroll() > 64 ? "calc(100% - 2rem)" : "100%",
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
        });
      },
    });
    return () => st.kill();
  }, [pathname]);

  // entrance
  useEffect(() => {
    if (reduced()) return;
    gsap.fromTo(bar.current, { yPercent: -150 }, { yPercent: 0, duration: 1.2, ease: "expo.out", delay: 1.6 });
  }, []);

  // mobile / tablet menu animation
  useEffect(() => {
    const m = menu.current!;
    if (reduced()) {
      m.style.visibility = open ? "visible" : "hidden";
      return;
    }
    if (open) {
      lenis?.stop();
      const r = menuBtn.current!.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      gsap.set(m, { visibility: "visible" });
      gsap.fromTo(
        m,
        { clipPath: `circle(0px at ${cx}px ${cy}px)` },
        { clipPath: `circle(150vmax at ${cx}px ${cy}px)`, duration: 1, ease: "expo.inOut" }
      );
      gsap.fromTo(m.querySelectorAll("[data-m]"), { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.05, delay: 0.3 });
      gsap.fromTo(m.querySelectorAll("[data-f]"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.6, stagger: 0.08 });
    } else {
      lenis?.start();
      const r = menuBtn.current!.getBoundingClientRect();
      gsap.to(m, {
        clipPath: `circle(0px at ${r.left + r.width / 2}px ${r.top + r.height / 2}px)`,
        duration: 0.8,
        ease: "expo.inOut",
        onComplete: () => gsap.set(m, { visibility: "hidden" }),
      });
    }
  }, [open]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  // lock body scroll while the sheet is open (in case Lenis is disabled)
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header ref={bar} className="fixed left-0 right-0 top-0 z-[100] px-3 pt-3 md:px-6 md:pt-5">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 rounded-[1.1rem] border border-line bg-bg/70 p-2 pl-4 backdrop-blur-xl"
        >
          <TLink to="/" className="logo-hover group flex items-center gap-2.5" aria-label={`${BRAND.name} — home`}>
            <Logo size={30} />
            <span className="font-display text-[1.2rem] font-bold tracking-[-0.03em]">{BRAND.mark}</span>
          </TLink>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {LINKS.map((l) => (
              <li key={l.to}>
                <TLink to={l.to} className="navlink grow-rule" aria-current={pathname === l.to ? "page" : undefined}>
                  {l.label}
                </TLink>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="navlink flex items-center gap-1.5"
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                More
                <span className="relative block h-[7px] w-[7px]">
                  <span className="absolute inset-0 rounded-full bg-accent" />
                </span>
              </button>
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <span className="mono hidden items-center gap-2 rounded-full border border-line px-2.5 py-1 text-[0.62rem] opacity-70 md:flex">
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              {BRAND.city.split(",")[0]}
            </span>
            <ThemeSwitch />
            <div className="hidden xl:block">
              <Btn to="/contact" size="sm" variant="primary">
                Start a conversation
              </Btn>
            </div>
            <button
              ref={menuBtn}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="grid h-[2.55rem] w-[2.55rem] place-items-center rounded-[0.8rem] bg-ink text-bg lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* full-screen menu */}
      <div
        ref={menu}
        id="mobile-menu"
        className="blk-deep fixed inset-0 z-[99] overflow-y-auto overscroll-contain lg:z-[101]"
        style={{ visibility: "hidden" }}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="fixed right-6 top-6 z-[2] hidden h-12 w-12 place-items-center rounded-full border border-current/30 text-current transition-colors hover:bg-current/10 lg:grid"
        >
          <X size={20} />
        </button>
        <div className="mx-auto flex min-h-full max-w-[1500px] flex-col justify-between gap-12 px-5 pb-10 pt-28 md:px-10 lg:pt-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ul className="flex flex-col">
                <li className="overflow-hidden border-b hairline">
                  <div data-m>
                    <TLink to="/" onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-2.5">
                      <span className="mono w-7 opacity-60">00</span>
                      <span className="t-lg">Home</span>
                    </TLink>
                  </div>
                </li>
                {LINKS.map((l) => (
                  <li key={l.to} className="overflow-hidden border-b hairline">
                    <div data-m>
                      <TLink
                        to={l.to}
                        onClick={() => setOpen(false)}
                        className="group flex items-center gap-4 py-2.5"
                        aria-current={pathname === l.to ? "page" : undefined}
                      >
                        <span className="mono w-7 opacity-60">{l.n}</span>
                        <span className={cn("t-lg", pathname === l.to && "text-accent")}>{l.label}</span>
                        <img src={l.img} alt="" className="ml-auto hidden h-14 w-24 rounded-full object-cover opacity-80 sm:block" />
                      </TLink>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-8 lg:col-span-5 lg:grid-cols-2 lg:pt-6" data-f>
              {MORE.map((g) => (
                <div key={g.title}>
                  <h2 className="mono mb-4 opacity-50">{g.title}</h2>
                  <ul className="flex flex-col gap-2.5">
                    {g.links.map((l) => (
                      <li key={l.to}>
                        <TLink
                          to={l.to}
                          onClick={() => setOpen(false)}
                          className="group inline-flex items-center gap-2 text-[1.02rem] opacity-80 transition-opacity hover:opacity-100"
                        >
                          <span className="h-1 w-1 rounded-full bg-accent opacity-0 transition-all duration-300 group-hover:w-3 group-hover:opacity-100" />
                          <span className="transition-transform duration-500 group-hover:translate-x-1">{l.label}</span>
                        </TLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div data-f className="flex flex-col gap-6 border-t pt-6 hairline sm:flex-row sm:items-end sm:justify-between">
            <div className="mono flex flex-col gap-1 opacity-70">
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              <span>{BRAND.city}</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Btn to="/login" variant="ghost-light" onClick={() => setOpen(false)}>
                Sign in
              </Btn>
              <Btn to="/contact" variant="accent" onClick={() => setOpen(false)}>
                Start a conversation
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
