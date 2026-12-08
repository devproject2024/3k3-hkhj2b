import { ArrowUp } from "lucide-react";
import { fine, gsap, lenis, reduced, useGsap } from "../lib/motion";
import { pages } from "../pages/publications";
import { CookieSettingsButton } from "./CookieBanner";
import { Logo } from "./ui";
import { TLink } from "./Transition";

function Wordmark() {
  const scope = useGsap(() => {
    const wordmark = scope.current as HTMLDivElement;
    gsap.timeline({
      scrollTrigger: { trigger: wordmark, start: "top 87%", once: true },
    })
      .from(".footer-fragment-top", {
        xPercent: 55, yPercent: -82, rotate: -14, opacity: 0,
        duration: 1.05, ease: "expo.out", stagger: { each: 0.069, from: "center" },
      }, 0)
      .from(".footer-fragment-bottom", {
        xPercent: -55, yPercent: 95, rotate: 14, opacity: 0,
        duration: 1.15, ease: "expo.out", stagger: { each: 0.069, from: "center" },
      }, 0.08)
      .fromTo(".footer-beam", { xPercent: -200, opacity: 0 }, { xPercent: 525, opacity: 1, duration: 1.22, ease: "power2.inOut" }, 0.25)
      .to(".footer-beam", { opacity: 0, duration: 0.3 }, 1.22)
      .fromTo(".footer-afterimage", { xPercent: -7, opacity: 0.85 }, { xPercent: 3, opacity: 0, duration: 0.7, stagger: 0.035, ease: "power2.out" }, 0.52)
      .from(".footer-fragment", {
        backgroundPosition: "100% 50%", duration: 1.05, ease: "power2.out", stagger: 0.045,
      }, 0.4);

    if (!fine()) return;
    const letters = Array.from(wordmark.querySelectorAll<HTMLElement>(".footer-glyph"));
    const lift = letters.map(letter => gsap.quickTo(letter, "yPercent", { duration: 0.45, ease: "power3.out" }));
    const tilt = letters.map(letter => gsap.quickTo(letter, "rotation", { duration: 0.45, ease: "power3.out" }));
    const spotlight = wordmark.querySelector<HTMLElement>(".footer-spotlight")!;
    const lightX = gsap.quickTo(spotlight, "x", { duration: 0.38, ease: "power3.out" });
    const lightY = gsap.quickTo(spotlight, "y", { duration: 0.38, ease: "power3.out" });
    function move(event: PointerEvent) {
      const { left, top, width } = wordmark.getBoundingClientRect();
      const position = ((event.clientX - left) / width) * letters.length - 0.5;
      lightX(event.clientX - left);
      lightY(event.clientY - top);
      wordmark.dataset.lit = "";
      letters.forEach((letter, index) => {
        const proximity = Math.max(0, 1 - Math.abs(index - position) / 1.7);
        lift[index](-9 * proximity);
        tilt[index]((index - position) * proximity * 9);
        letter.style.setProperty("--wordmark-warmth", `${Math.round(proximity * 85)}%`);
      });
    }
    function reset() {
      delete wordmark.dataset.lit;
      letters.forEach((letter, index) => {
        lift[index](0);
        tilt[index](0);
        letter.style.removeProperty("--wordmark-warmth");
      });
    }
    wordmark.addEventListener("pointermove", move);
    wordmark.addEventListener("pointerleave", reset);
    return () => {
      wordmark.removeEventListener("pointermove", move);
      wordmark.removeEventListener("pointerleave", reset);
    };
  });
  return (
    <div ref={scope} className="footer-wordmark" aria-hidden="true">
      {Array.from("ARQUENOX", (letter, index) => (
        <span key={index} className="footer-letter">
          <span className="footer-glyph">
            <span className="footer-afterimage">{letter}</span>
            <span className="footer-fragment footer-fragment-top">{letter}</span>
            <span className="footer-fragment footer-fragment-bottom">{letter}</span>
          </span>
        </span>
      ))}
      <span className="footer-beam" />
      <span className="footer-spotlight" />
    </div>
  );
}

const disciplines = [
  ["/investment", "Investment"],
  ["/trading", "Trading"],
  ["/investment", "Financial services"],
  ["/software", "Software development"],
  ["/software", "Technology solutions"],
];
const company = [["/", "Home"], ["/about", "About"], ["/contact", "Contact"], ["/login", "Log in"], ["/signup", "Sign up"]];
const resources = [["/projects", "Projects"], ...Object.entries(pages).map(([path, page]) => ["/" + path, page.label])];

function FooterLinks({ title, links }: { title: string; links: string[][] }) {
  return (
    <nav aria-label={title}>
      <h2 className="mono mb-4">{title}</h2>
      <ul className="space-y-2">
        {links.map(([path, label]) => <li key={label}><TLink className="footer-link" to={path}>{label}</TLink></li>)}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="footer-mosaic blk-deep px-5 pb-6 pt-16 md:px-10">
      <div className="mx-auto max-w-[1500px]">
        <div className="footer-grid">
          <div className="footer-panel footer-directory">
            <FooterLinks title="Disciplines" links={disciplines} />
            <FooterLinks title="Company" links={company} />
            <FooterLinks title="Resources" links={resources} />
          </div>
          <div className="footer-panel footer-brand">
            <TLink to="/" className="inline-flex items-center gap-3">
              <Logo size={34} />
              <span className="t-md">ARQUENOX</span>
            </TLink>
          </div>
          <div className="footer-panel footer-policies">
            <FooterLinks title="Site policies" links={[["/privacy", "Privacy Policy"], ["/terms", "Terms & Conditions"], ["/cookies", "Cookie Policy"]]} />
            <CookieSettingsButton className="tlink mt-4 text-sm" />
          </div>
        </div>
        <Wordmark />
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-current/25 pt-5">
          <p className="max-w-2xl text-sm opacity-75">
            © {new Date().getFullYear()} ARQUENOX. Website content is for general information. Capital is at risk.
          </p>
          <button type="button" className="group mono inline-flex items-center gap-3" onClick={() => {
            if (lenis) lenis.scrollTo(0, { duration: 1.6 });
            else window.scrollTo({ top: 0, behavior: reduced() ? "instant" : "smooth" });
          }}>
            Back to top
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-[var(--accent-ink)] motion-safe:transition-transform motion-safe:group-hover:-translate-y-1"><ArrowUp size={18} aria-hidden="true" /></span>
          </button>
        </div>
      </div>
    </footer>
  );
}
