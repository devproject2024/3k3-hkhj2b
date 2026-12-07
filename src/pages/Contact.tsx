import { useRef, useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { Btn, Eyebrow, Heading, MaskImage, Shape, TextLink } from "../components/ui";
import { TLink } from "../components/Transition";
import { gsap, reduced, useGsap, whenReady } from "../lib/motion";
import { img } from "../assets";
import { cn } from "../utils/cn";
import { BRAND } from "../lib/brand";
import { DrawLine, Tilt, MarqueeBand } from "../components/fx";
import { useSeo } from "../lib/seo";

const interests = ["Investment", "Trading", "Financial services", "Software development", "Technology solutions", "Something else"];

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  width = "sm:w-[17rem]",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  placeholder: string;
  width?: string;
}) {
  return (
    <span className={cn("group relative mx-1 inline-block w-full align-baseline", width)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "w-full border-0 border-b-2 bg-transparent px-0 pb-1 font-display font-[600] tracking-[-0.03em] text-accent outline-none transition-colors placeholder:font-[450] placeholder:text-ink/30 focus:border-transparent",
          error ? "border-[#cf3428]" : "border-line"
        )}
      />
      <span className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-accent transition-transform duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)] group-focus-within:scale-x-100" />
      {error && (
        <span id={`${id}-err`} role="alert" className="mono absolute -bottom-6 left-0 whitespace-nowrap text-[#cf3428]">
          {error}
        </span>
      )}
    </span>
  );
}

function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [msg, setMsg] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!name.trim()) er.name = "Your name, please";
    if (!/^\S+@\S+\.\S+$/.test(email)) er.email = "A valid email, please";
    if (!topic) er.topic = "Pick one";
    setErrors(er);
    if (Object.keys(er).length) {
      if (!reduced()) gsap.fromTo(form.current, { x: -10 }, { x: 0, duration: 0.7, ease: "elastic.out(1,0.3)" });
      form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    // Demo only: wire this to your email service / API endpoint.
    setDone(true);
  };

  if (done)
    return (
      <div className="flex min-h-[28rem] flex-col items-start justify-center gap-6" role="status">
        <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
          <circle cx="48" cy="48" r="44" fill="none" stroke="var(--accent)" strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset="1" style={{ animation: "draw .9s .1s cubic-bezier(.7,0,.2,1) forwards" }} />
          <path d="M28 50 L43 65 L69 34" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" style={{ animation: "draw .6s .8s cubic-bezier(.7,0,.2,1) forwards" }} />
        </svg>
        <h2 className="t-xl !text-[clamp(2.4rem,5vw,5rem)]">
          Thank you, <span className="serif text-accent">{name.split(" ")[0]}.</span>
        </h2>
        <p className="t-lead max-w-md opacity-85">
          Your message about <strong>{topic.toLowerCase()}</strong> is on its way. We'll reply to {email}.
        </p>
        <p className="mono rounded-md border border-dashed border-accent px-3 py-2 text-accent">
          [ Demo — connect this form to your email service or API endpoint ]
        </p>
        <button type="button" className="tlink" onClick={() => { setDone(false); setMsg(""); }}>
          Send another message
        </button>
      </div>
    );

  return (
    <form ref={form} onSubmit={submit} noValidate aria-label="Contact form">
      <div className="t-md !text-[clamp(1.7rem,3.3vw,3.2rem)] !leading-[1.45]">
        Hello, my name is
        <Field id="name" label="Your name" value={name} onChange={setName} error={errors.name} placeholder="Your name" />
        and I work at
        <Field id="company" label="Company (optional)" value={company} onChange={setCompany} placeholder="Company (optional)" />
        . I'm interested in
        <span className="my-3 flex flex-wrap gap-2 py-1" role="radiogroup" aria-label="Area of interest">
          {interests.map((t) => (
            <button
              key={t}
              type="button"
              role="radio"
              aria-checked={topic === t}
              onClick={(e) => {
                setTopic(t);
                if (!reduced()) gsap.fromTo(e.currentTarget, { scale: 0.9 }, { scale: 1, duration: 0.7, ease: "elastic.out(1,0.4)" });
              }}
              className={cn(
                "rounded-[0.8rem] border px-4 py-2 text-[0.95rem] font-[560] tracking-normal transition-colors duration-300",
                topic === t ? "border-accent bg-accent text-[var(--accent-ink)]" : "border-line hover:border-ink"
              )}
            >
              {t}
            </button>
          ))}
        </span>
        {errors.topic && (
          <span role="alert" className="mono block text-[#cf3428]">
            {errors.topic}
          </span>
        )}
        You can reach me at
        <Field id="email" type="email" label="Email" value={email} onChange={setEmail} error={errors.email} placeholder="you@email.com" width="sm:w-[20rem]" />
        .
      </div>
      <div className="mt-8">
        <label htmlFor="msg" className="mono mb-3 block opacity-70">
          A little more (optional)
        </label>
        <textarea
          id="msg"
          rows={4}
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="What are you working on? Timelines, context, anything useful."
          className="w-full resize-none rounded-[0.8rem] border border-line bg-ink/[0.04] p-4 outline-none transition-all placeholder:text-ink/35 focus:border-accent focus:bg-transparent focus:ring-4 focus:ring-accent/20"
        />
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <Btn type="submit" size="lg" variant="accent">
          Send message
        </Btn>
        <span className="mono max-w-[16rem] normal-case tracking-normal opacity-60">
          We reply personally. No newsletters, no spam.
        </span>
      </div>
    </form>
  );
}

const faqs = [
  { q: "Who should get in touch?", a: "Prospective partners, clients and collaborators across investment, trading, financial services and software — as well as people interested in working with us." },
  { q: "How quickly will you reply?", a: "Within two working days, always by a person who has read your message. If a request is outside what we do, we will say so rather than leave you waiting." },
  { q: "Do you provide investment advice through this site?", a: "No. Nothing on this website is advice. Any regulated service is provided only after appropriate onboarding. [Add regulatory details.]" },
];

function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <ul className="border-b hairline">
      {faqs.map((f, i) => {
        const on = open === i;
        return (
          <li key={f.q} className="border-t hairline">
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => setOpen(on ? -1 : i)} className="group flex w-full items-center justify-between gap-6 py-5 text-left font-[560]">
                {f.q}
                <Plus size={18} className={cn("shrink-0 transition-transform duration-500", on && "rotate-[135deg] text-accent")} />
              </button>
            </h3>
            <div id={`faq-${i}`} className={cn("grid transition-[grid-template-rows] duration-500 [transition-timing-function:cubic-bezier(.7,0,.2,1)]", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <p className="overflow-hidden pr-8 opacity-75">
                <span className="block pb-5">{f.a}</span>
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function Contact() {
  useSeo({
    title: `Contact — ${BRAND.name}`,
    description: "Tell us about a mandate, a market or a product. A real person will read it and reply.",
  });
  const scope = useGsap(() => {
    const tl = gsap.timeline({ paused: true });
    tl.from(".ch-fade", { opacity: 0, y: 30, stagger: 0.1, duration: 1, ease: "expo.out" }, 0.6).from(".ch-shape", { scale: 0, rotate: -80, duration: 1.2, ease: "back.out(1.6)", stagger: 0.1 }, 0.4);
    const off = whenReady(() => tl.play());
    gsap.to(".ch-shape", { yPercent: (i) => (i % 2 ? -40 : 30), ease: "none", scrollTrigger: { trigger: scope.current, scrub: 1, start: "top top", end: "bottom top", invalidateOnRefresh: true } });
    return off;
  });
  return (
    <div ref={scope}>
      <section className="relative overflow-hidden px-5 pb-10 pt-32 md:px-10" aria-labelledby="contact-title">
        <Shape k="circle" className="ch-shape absolute right-[12%] top-36 h-20 w-20 bg-accent md:h-36 md:w-36" />
        <Shape k="arch" className="ch-shape absolute right-[3%] top-64 h-28 w-16 bg-peach md:h-52 md:w-28" />
        <Shape k="quarter" className="ch-shape absolute right-[32%] top-72 hidden h-20 w-20 bg-amber md:block" />
        <div className="relative mx-auto max-w-[1500px]">
          <Eyebrow className="ch-fade mb-8" scramble>
            05 — Contact
          </Eyebrow>
          <h1 id="contact-title" className="t-mega">
            <Heading as="span" mode="chars" scroll={false} className="block">
              Let's talk.
            </Heading>
          </h1>
          <p className="ch-fade t-lead mt-8 max-w-lg opacity-85">
            Tell us about a mandate, a market or a product. A real person will read it and reply.
          </p>
        </div>
      </section>

      <section className="px-5 pb-28 pt-14 md:px-10 md:pb-40">
        <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9" aria-label="Contact details">
            <Tilt max={6} className="mb-10">
              <MaskImage src={img.shadow} alt="Palm shadows on a warm peach wall" className="aspect-[4/5] rounded-t-full" parallax={8} reveal="up" />
            </Tilt>
            <dl className="space-y-6">
              {[
                ["Email", BRAND.email, `mailto:${BRAND.email}`],
                ["Careers", BRAND.careersEmail, `mailto:${BRAND.careersEmail}`],
                ["Studio", BRAND.city, ""],
                ["Hours", BRAND.hours, ""],
              ].map(([k, v, h]) => (
                <div key={k} className="border-t pt-4 hairline">
                  <dt className="mono opacity-60">{k}</dt>
                  <dd className="t-md mt-1 !text-[1.5rem]">{h ? <TextLink href={h}>{v}</TextLink> : v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10 rounded-[1.2rem] border bg-surface p-6 hairline">
              <h2 className="mono mb-3 opacity-50">What happens next</h2>
              <ol className="flex flex-col gap-3 text-[0.95rem]" data-stagger="22">
                {[
                  "We read it — the same day where we can.",
                  "A partner replies with a straight answer, or a question.",
                  "If it is a fit, we suggest a 30-minute call.",
                ].map((t, i) => (
                  <li key={t} className="flex gap-3">
                    <span className="mono shrink-0 text-accent">0{i + 1}</span>
                    <span className="opacity-80">{t}</span>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>

      <MarqueeBand words={["Write to us", "A real reply", "Same day where we can"]} tone="peach" rotate={-0.9} className="py-8" />
      <section className="blk-bg2 px-5 py-24 md:px-10" aria-labelledby="faq-title">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="faq-title" className="t-lg">
              Before <span className="serif text-accent">you write.</span>
            </h2>
            <DrawLine className="mt-6 max-w-[7rem] !bg-accent" />
          </div>
          <div className="lg:col-span-7">
            <Faq />
            <div className="mt-8 flex flex-wrap gap-4">
              <TLink to="/faq" className="tlink">
                Read the full FAQ
              </TLink>
              <TLink to="/security" className="tlink">
                Security &amp; trust
              </TLink>
              <TLink to="/careers" className="tlink">
                Careers
              </TLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
