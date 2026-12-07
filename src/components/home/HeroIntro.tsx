import { useRef, useState } from "react";
import { Btn, Eyebrow, Heading, ScrollWords, Shape, ThemedImage } from "../ui";
import { KineticText, MarqueeBand, Tilt } from "../fx";
import { TLink } from "../Transition";
import { ArrowUpRight } from "lucide-react";
import { fine, gsap, lenis, useGsap, whenReady } from "../../lib/motion";
import { img } from "../../assets";

/* ──────────────── HERO ──────────────── */
export function Hero() {
  const scope = useGsap(() => {
    const root = scope.current as HTMLElement;
    const tl = gsap.timeline({ paused: true, delay: 0.1 });
    tl.from(".h-img", { clipPath: "inset(100% 0% 0% 0%)", duration: 1.8, ease: "expo.inOut" }, 0)
      .from(".h-img img", { scale: 1.5, duration: 2.2, ease: "expo.out" }, 0)
      .from(".h-shape", { scale: 0, rotate: -40, duration: 1.4, ease: "elastic.out(1,0.6)", stagger: 0.12 }, 0.5)
      .from(".h-fade", { opacity: 0, y: 30, duration: 1, ease: "expo.out", stagger: 0.1 }, 0.9)
      .from(".h-badge", { scale: 0, rotate: 120, duration: 1.3, ease: "expo.out" }, 1.1);
    const off = whenReady(() => tl.play());

    // scroll choreography — headline lines drift in opposite directions
    gsap.to(".h-l1", { xPercent: -7, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
    gsap.to(".h-l2", { xPercent: 9, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
    gsap.to(".h-l3", { xPercent: -4, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
    gsap.to(".h-imgwrap", { yPercent: 14, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true } });

    // ribbon that slides with scroll (the band lives in <MarqueeBand>, outside
    // this section's DOM scope, so target it in the document)
    const ribbon = document.querySelector(".hero-ribbon");
    if (ribbon) {
      gsap.to(ribbon, { xPercent: -18, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
    }

    // mouse-reactive depth layers
    let cleanMouse = () => {};
    if (fine()) {
      const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", root).map((el) => ({
        x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
        d: parseFloat(el.dataset.depth || "0"),
      }));
      const move = (e: MouseEvent) => {
        const nx = e.clientX / innerWidth - 0.5;
        const ny = e.clientY / innerHeight - 0.5;
        layers.forEach((l) => {
          l.x(nx * l.d);
          l.y(ny * l.d);
        });
      };
      root.addEventListener("mousemove", move);
      cleanMouse = () => root.removeEventListener("mousemove", move);
    }
    return () => {
      off();
      cleanMouse();
    };
  });

  return (
    <section
      ref={scope}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-8 pt-28 md:px-10 md:pt-32"
      aria-labelledby="hero-title"
    >
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          data-depth="-60"
          className="absolute -right-[10%] -top-[20%] h-[75vw] w-[75vw] rounded-full blur-3xl"
          style={{ background: "radial-gradient(closest-side, var(--glow-a), transparent)" }}
        />
        <div
          data-depth="50"
          className="absolute -bottom-[25%] left-[-10%] h-[60vw] w-[60vw] rounded-full blur-3xl"
          style={{ background: "radial-gradient(closest-side, var(--glow-b), transparent)" }}
        />
        <div className="grid-lines absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col">
        <div className="h-fade flex items-center justify-between">
          <Eyebrow>Investment · Trading · Financial services · Software</Eyebrow>
          <span className="mono hidden opacity-60 md:block">[ Est. year — add ]</span>
        </div>

        <div className="relative mt-6 flex flex-1 flex-col md:mt-10 md:block">
          {/* art-directed visual: arch window */}
          <div className="h-imgwrap relative z-0 order-2 ml-auto mt-8 w-[58vw] max-w-[24rem] md:absolute md:right-[2vw] md:top-[-2%] md:mt-0 md:w-[26vw] md:max-w-none">
            <Tilt max={6} className="relative">
              <ThemedImage
                light={img.heroLight}
                dark={img.heroDark}
                alt="Abstract sculptural composition of an arch, a sphere, a column and a block"
                className="h-img aspect-[2/3] w-full rounded-t-full"
              />
              <Shape k="circle" className="h-shape absolute -left-6 top-[18%] h-16 w-16 bg-accent md:-left-10 md:h-24 md:w-24" />
              <Shape k="quarter" className="h-shape absolute -right-3 bottom-[10%] h-14 w-14 bg-amber md:-right-8 md:h-24 md:w-24" />
              <div className="h-badge absolute -bottom-8 -left-10 hidden md:block md:block" data-depth="-40">
                <svg viewBox="0 0 120 120" className="h-36 w-36 animate-[spin-slow_22s_linear_infinite]" aria-hidden="true">
                  <defs>
                    <path id="badge-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                  </defs>
                  <circle cx="60" cy="60" r="58" fill="var(--ink)" />
                  <text fill="var(--bg)" fontSize="9.4" fontFamily="var(--font-mono)" letterSpacing="2.2">
                    <textPath href="#badge-circle">INVEST • TRADE • BUILD • ADVISE • </textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 grid place-items-center">
                  <ArrowUpRight className="rotate-[135deg] text-accent" size={30} strokeWidth={2.2} />
                </span>
              </div>
            </Tilt>
          </div>

          <h1 id="hero-title" className="t-mega relative z-10 pt-2 md:pt-4">
            <span className="h-l1 block">
              <Heading as="span" mode="chars" scroll={false} className="block">
                We invest,
              </Heading>
            </span>
            <span className="h-l2 block pl-[7vw] md:pl-[11vw]">
              <Heading as="span" mode="chars" scroll={false} delay={0.15} className="serif block text-accent !text-[1.1em]">
                we trade,
              </Heading>
            </span>
            <span className="h-l3 block">
              <Heading as="span" mode="chars" scroll={false} delay={0.3} className="block">
                we build.
              </Heading>
            </span>
          </h1>
        </div>

        <div className="relative z-10 mt-10 grid items-end gap-8 md:mt-6 md:grid-cols-12">
          <p className="h-fade t-lead max-w-lg md:col-span-5">
            Arquenox invests capital, trades markets, advises on finance and builds software — one company of specialists, held
            together by design and discipline.
          </p>
          <div className="h-fade flex flex-wrap gap-3 md:col-span-5 md:col-start-6">
            <Btn
              size="lg"
              onClick={() => (lenis ? lenis.scrollTo("#disciplines", { duration: 1.6 }) : document.getElementById("disciplines")?.scrollIntoView({ behavior: "smooth" }))}
            >
              Explore the disciplines
            </Btn>
            <Btn size="lg" variant="secondary" to="/contact">
              Talk to us
            </Btn>
          </div>
          <div className="h-fade mono hidden items-center justify-end gap-3 opacity-70 md:col-span-2 md:flex">
            Scroll
            <span className="relative block h-12 w-px overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-5 animate-[scroll-line_1.8s_cubic-bezier(.7,0,.2,1)_infinite] bg-accent" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────── TICKER ──────────────── */
export function Ticker() {
  return (
    <div className="relative z-10" aria-label="Disciplines">
      <MarqueeBand
        words={["Investment", "Trading", "Financial services", "Software development", "Technology solutions"]}
        rotate={-1.2}
        className="hero-ribbon py-4"
      />
    </div>
  );
}

/* ──────────────── MANIFESTO ──────────────── */
export function Manifesto() {
  return (
    <section className="relative px-5 py-28 md:px-10 md:py-48" aria-labelledby="manifesto-title">
      <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-12">
        <div className="lg:col-span-2">
          <Eyebrow scramble>Who we are</Eyebrow>
        </div>
        <div className="lg:col-span-10">
          <h2 id="manifesto-title" className="sr-only">
            About Arquenox
          </h2>
          <ScrollWords
            className="font-display text-[clamp(2rem,5.3vw,5.6rem)] font-[600] leading-[1.04] tracking-[-0.035em]"
            tokens={[
              "Arquenox is a company of connected disciplines under one roof — investing capital,",
              { img: img.stones, alt: "Stacked stones and a red sphere on a plinth" },
              "trading markets, delivering financial services and building software.",
              "Each practice works on its own terms.",
              { img: img.shadow, alt: "Palm shadows on a peach wall" },
              "Together they make us a company that understands both money and the machinery behind it.",
            ]}
          />
          <div className="mt-14 flex flex-wrap items-center gap-6">
            <Btn to="/about" variant="outline">
              About Arquenox
            </Btn>
            <span className="mono max-w-xs opacity-60">The name: an arch (arcus) that holds through the night (nox).</span>
          </div>
          <p className="mt-10 font-display text-[clamp(1.4rem,2.6vw,2.2rem)] font-[600] tracking-[-0.03em]">
            <KineticText text="One company of specialists." className="text-accent" />
          </p>
          <div className="mt-10 grid gap-6 border-t pt-8 hairline sm:grid-cols-3">
            {[
              ["Four", "disciplines, one standard"],
              ["One", "written risk framework"],
              ["Zero", "verbal-only mandates"],
            ].map(([n, d]) => (
              <div key={d} className="group">
                <p className="t-md !text-[clamp(1.5rem,2.6vw,2.2rem)] transition-colors duration-500 group-hover:text-accent">{n}</p>
                <p className="mono mt-2 opacity-60">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ──────────────── DISCIPLINES INDEX with image-following preview ──────────────── */
const rows = [
  {
    n: "01",
    name: "Investment",
    to: "/investment",
    img: img.arch,
    desc: "Long-horizon capital, placed with structure and patience.",
  },
  {
    n: "02",
    name: "Trading",
    to: "/trading",
    img: img.silk,
    desc: "Disciplined, risk-first participation in liquid markets.",
  },
  {
    n: "03",
    name: "Financial services",
    to: "/investment",
    img: img.stones,
    desc: "Advisory and structuring support for clients and partners.",
  },
  {
    n: "04",
    name: "Software development",
    to: "/software",
    img: img.paper,
    desc: "Products and platforms engineered like architecture.",
  },
  {
    n: "05",
    name: "Technology solutions",
    to: "/software",
    img: img.stairs,
    desc: "Systems, integrations and modernisation for finance and beyond.",
  },
];

export function Disciplines() {
  const [active, setActive] = useState(0);
  const preview = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const scope = useGsap(() => {
    if (!fine()) return;
    const p = preview.current!;
    const px = gsap.quickTo(p, "x", { duration: 0.6, ease: "power3.out" });
    const py = gsap.quickTo(p, "y", { duration: 0.6, ease: "power3.out" });
    const pr = gsap.quickTo(p, "rotation", { duration: 0.8, ease: "power3.out" });
    gsap.set(p, { xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 });
    let lastX = 0;
    const move = (e: MouseEvent) => {
      px(e.clientX + 40);
      py(e.clientY);
      pr(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
    };
    const enter = () => gsap.to(p, { scale: 1, autoAlpha: 1, duration: 0.6, ease: "expo.out" });
    const leave = () => gsap.to(p, { scale: 0, autoAlpha: 0, duration: 0.5, ease: "expo.in" });
    const l = list.current!;
    l.addEventListener("mousemove", move);
    l.addEventListener("mouseenter", enter);
    l.addEventListener("mouseleave", leave);
    return () => {
      l.removeEventListener("mousemove", move);
      l.removeEventListener("mouseenter", enter);
      l.removeEventListener("mouseleave", leave);
    };
  });

  return (
    <section id="disciplines" ref={scope} className="relative px-5 pb-28 pt-10 md:px-10 md:pb-44" aria-labelledby="disc-title">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <Eyebrow className="mb-6" scramble>
            Index — five disciplines
          </Eyebrow>
          <h2 id="disc-title" className="t-xl">
            <Heading as="span" mode="lines" className="block">
              Five disciplines.
            </Heading>
            <Heading as="span" mode="lines" delay={0.12} className="serif block text-accent">
              One standard.
            </Heading>
          </h2>
          <p className="t-lead max-w-sm opacity-80">
            Hover to preview, click to step inside. Each discipline has its own page, its own approach and its own people.
          </p>
        </div>

        <ul ref={list} className="border-b hairline" onMouseLeave={() => setActive(-1)}>
          {rows.map((r, i) => (
            <li key={r.n} className="border-t hairline">
              <TLink
                to={r.to}
                data-cursor="Open"
                onMouseEnter={() => setActive(i)}
                className="group relative flex items-center gap-4 overflow-hidden py-6 transition-opacity duration-500 md:gap-8 md:py-9 lg:[ul:hover_&]:opacity-35 lg:[ul:hover_&:hover]:opacity-100"
              >
                <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-accent transition-transform duration-[600ms] [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                <span className="mono w-8 shrink-0 transition-colors group-hover:text-[var(--accent-ink)] md:w-14">{r.n}</span>
                <span className="t-xl !text-[clamp(2.1rem,6.8vw,7.2rem)] transition-all duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-hover:translate-x-3 group-hover:text-[var(--accent-ink)] md:group-hover:translate-x-8">
                  {r.name}
                </span>
                <img
                  src={r.img}
                  alt=""
                  className="img-tone ml-auto h-14 w-20 shrink-0 rounded-full object-cover md:h-16 md:w-28 lg:hidden"
                />
                <span className="ml-auto hidden max-w-[17rem] text-[0.98rem] leading-snug opacity-70 transition-colors group-hover:text-[var(--accent-ink)] group-hover:opacity-100 xl:block">
                  {r.desc}
                </span>
                <span className="mr-2 hidden h-12 w-12 shrink-0 place-items-center rounded-full border border-current transition-all duration-500 group-hover:rotate-45 group-hover:border-[var(--accent-ink)] group-hover:text-[var(--accent-ink)] md:grid">
                  <ArrowUpRight size={20} />
                </span>
              </TLink>
            </li>
          ))}
        </ul>
      </div>

      {/* floating preview (desktop pointer only) */}
      <div
        ref={preview}
        className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-[26rem] w-[19rem] overflow-hidden rounded-t-full shadow-[0_40px_90px_-40px_rgb(0_0_0/0.6)] ring-1 ring-white/10 lg:block"
        aria-hidden="true"
        style={{ visibility: "hidden" }}
      >
        {rows.map((r, i) => (
          <img
            key={r.n}
            src={r.img}
            alt=""
            className="img-tone absolute inset-0 h-full w-full object-cover transition-[clip-path,transform] duration-[700ms] [transition-timing-function:cubic-bezier(.7,0,.2,1)]"
            style={{
              clipPath: active === i ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
              transform: active === i ? "scale(1)" : "scale(1.3)",
            }}
          />
        ))}
      </div>
    </section>
  );
}
