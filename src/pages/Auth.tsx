import { useState, type FormEvent, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, Check, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Btn, Eyebrow, Heading, RuleList, Shape } from "../components/ui";
import { TLink } from "../components/Transition";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";
import { gsap, reduced } from "../lib/motion";
import { img } from "../assets";
import { MarqueeBand } from "../components/fx";
import { cn } from "../utils/cn";

/* ───────── Portal access: sign in / create an account ─────────
   A single component serves both routes so the two forms stay symmetrical.
   This is a front-end demonstration: no credentials are transmitted anywhere. */

function strength(pw: string) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
  autoComplete,
  value,
  onChange,
  error,
  hint,
  trailing,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
  trailing?: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
          onChange={(e) => onChange(e.target.value)}
          className={cn("field", trailing && "pr-12")}
        />
        {trailing && <div className="absolute right-2 top-1/2 -translate-y-1/2">{trailing}</div>}
      </div>
      {error ? (
        <p id={`${id}-err`} role="alert" className="mono mt-2 text-[#cf3428] normal-case tracking-normal">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mono mt-2 opacity-50 normal-case tracking-normal">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export default function Auth() {
  const { pathname } = useLocation();
  const isSignup = pathname === "/signup";

  useSeo({
    title: `${isSignup ? "Create an account" : "Sign in"} — ${BRAND.name}`,
    description: isSignup ? "Request access to the Arquenox client portal." : "Client and partner portal access.",
  });

  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [name, setName] = useState("");
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const score = strength(pw);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (isSignup && !name.trim()) er.name = "Your name, please";
    if (!/^\S+@\S+\.\S+$/.test(email)) er.email = "A valid email address, please";
    if (pw.length < 8) er.pw = "At least 8 characters";
    else if (isSignup && score < 2) er.pw = "Add a capital letter or a number";
    setErrors(er);
    if (Object.keys(er).length) {
      if (!reduced()) gsap.fromTo(e.currentTarget, { x: -9 }, { x: 0, duration: 0.7, ease: "elastic.out(1,0.3)" });
      return;
    }
    setDone(true);
  };

  if (done)
    return (
      <section className="relative flex min-h-[100svh] items-center overflow-hidden px-5 py-32 md:px-10">
        <div className="mx-auto w-full max-w-lg" role="status">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-accent text-[var(--accent-ink)]">
            <Check size={28} strokeWidth={2.4} />
          </span>
          <h1 className="t-lg mt-8">
            {isSignup ? "Request received." : "You're signed in."}
          </h1>
          <p className="t-lead mt-5 opacity-80">
            {isSignup
              ? "Access is granted manually, usually within one working day. We will write to the address you gave us."
              : "This is a demonstration portal — there is no dashboard to show you yet. In production, this is where client reporting would live."}
          </p>
          <p className="mono mt-6 rounded-md border border-dashed border-accent px-3 py-2 text-accent">
            [ Demo only — connect to your identity provider ]
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn to="/">Back to the site</Btn>
            <Btn to="/contact" variant="secondary">
              Talk to a person
            </Btn>
          </div>
        </div>
      </section>
    );

  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-32 md:px-10 md:pt-36" aria-labelledby="auth-title">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <Shape k="quarter" className="pointer-events-none absolute -right-24 top-16 hidden h-72 w-72 bg-accent/15 lg:block" />
      <Shape k="circle" className="pointer-events-none absolute -left-16 bottom-0 hidden h-56 w-56 bg-peach/40 lg:block" />

      <div className="relative mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-12 lg:items-center">
        {/* form */}
        <div className="lg:col-span-5">
          <Eyebrow className="mb-6" scramble>
            {isSignup ? "Request access" : "Portal access"}
          </Eyebrow>
          <h1 id="auth-title" className="t-lg">
            <Heading as="span" mode="lines" className="block">
              {isSignup ? "Create your" : "Welcome"}
            </Heading>
            <Heading as="span" mode="lines" delay={0.1} className="serif block text-accent">
              {isSignup ? "account." : "back."}
            </Heading>
          </h1>
          <p className="t-lead mt-6 max-w-md opacity-80">
            {isSignup
              ? "Client and partner access is reviewed by hand. Tell us who you are and we will take it from there."
              : "Sign in to client reporting, mandates and project workspaces."}
          </p>

          <form className="mt-10 grid gap-5" onSubmit={submit} noValidate>
            {isSignup && (
              <Field
                id="name"
                label="Full name"
                placeholder="Your name"
                autoComplete="name"
                value={name}
                onChange={setName}
                error={errors.name}
              />
            )}
            <Field
              id="email"
              label="Email"
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              value={email}
              onChange={setEmail}
              error={errors.email}
            />
            <Field
              id="pw"
              label="Password"
              type={show ? "text" : "password"}
              placeholder="••••••••"
              autoComplete={isSignup ? "new-password" : "current-password"}
              value={pw}
              onChange={setPw}
              error={errors.pw}
              hint={isSignup ? "At least 8 characters, with a number." : undefined}
              trailing={
                <button
                  type="button"
                  onClick={() => setShow((s) => !s)}
                  aria-label={show ? "Hide password" : "Show password"}
                  className="grid h-9 w-9 place-items-center rounded-lg opacity-60 transition-opacity hover:opacity-100"
                >
                  {show ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              }
            />

            {isSignup && (
              <div aria-hidden="true" className="flex gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-[3px] flex-1 transition-colors duration-300",
                      i < score ? (score < 2 ? "bg-amber" : "bg-accent") : "bg-line"
                    )}
                  />
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4">
              <label className="flex cursor-pointer items-center gap-2.5 text-[0.92rem]">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 rounded border-line accent-[var(--accent)]"
                />
                {isSignup ? "Email me product updates" : "Keep me signed in"}
              </label>
              {!isSignup && (
                <a href={`mailto:${BRAND.email}?subject=Password reset`} className="text-[0.92rem] underline decoration-1 underline-offset-4 opacity-70 hover:opacity-100">
                  Forgot password?
                </a>
              )}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-4">
              <Btn type="submit" size="lg">
                {isSignup ? "Request access" : "Sign in"}
              </Btn>
              <TLink to={isSignup ? "/login" : "/signup"} className="tlink">
                {isSignup ? "I already have an account" : "Create an account"}
                <ArrowRight size={16} />
              </TLink>
            </div>
          </form>

          <p className="mono mt-8 max-w-md normal-case leading-relaxed tracking-normal opacity-55">
            {BRAND.mark} will never ask for your password by email or telephone. If someone does, it is not us — see{" "}
            <TLink to="/security" className="underline underline-offset-4">
              security &amp; trust
            </TLink>
            .
          </p>
        </div>

        {/* aside */}
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="relative overflow-hidden rounded-[1.6rem] border bg-surface hairline">
            <div className="relative aspect-[5/3] overflow-hidden">
              <img
                src={img.arch}
                alt="Curved terracotta architecture"
                className="img-tone h-full w-full scale-105 object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <span
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 animate-[spin-slow_28s_linear_infinite] rounded-full border border-dashed border-white/30"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-[#f6f0e8] md:p-8">
                <p className="mono flex items-center gap-2 opacity-90">
                  <ShieldCheck size={14} /> Client portal
                </p>
                <p className="t-md mt-2 !text-[clamp(1.3rem,2.2vw,1.9rem)]">Reporting, mandates and workspaces in one place.</p>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <RuleList
                numbered={false}
                items={[
                  "Two-factor authentication by default",
                  "Session expiry after 30 minutes idle",
                  "No third-party advertising trackers",
                  "Access reviewed quarterly by the partners",
                ]}
              />
              <div className="mt-6 flex flex-wrap gap-3">
                <Btn to="/security" variant="secondary" size="sm">
                  Security & trust
                </Btn>
                <Btn to="/contact" variant="secondary" size="sm">
                  Need an account?
                </Btn>
              </div>
            </div>
          </div>
        </div>
      </div>
      <MarqueeBand words={["Reporting", "Mandates", "Workspaces", "Security"]} tone="ink" rotate={-0.8} className="relative z-10 mt-20 py-6" />
    </section>
  );
}
