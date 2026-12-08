import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Pause, Play } from "lucide-react";
import { fine, gsap, useGsap, whenReady } from "../lib/motion";
import "./account.css";
import { img } from "../assets";
import { Btn, Eyebrow, Heading, MaskImage } from "../components/ui";
import { TLink } from "../components/Transition";

type Mode = "login" | "signup" | "account";

async function request(action: string, fields?: object): Promise<string | null> {
  const response = await fetch("/api/" + action, fields ? {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(fields),
  } : { cache: "no-store" });
  if (!response.headers.get("content-type")?.includes("application/json")) throw new Error("The account service is unavailable. Please try again later.");
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Please try again later.");
  return data.handle;
}

const archPaths = [
  "M10 230V120a110 110 0 0 1 220 0v110Z",
  "M35 218v-85a85 85 0 0 1 170 0v85Z",
  "M60 205v-58a60 60 0 0 1 120 0v58Z",
];

export function AccountPage({ mode }: { mode: Mode }) {
  const navigate = useNavigate();
  const [motionPaused, setMotionPaused] = useState(false);
  const [handle, setHandle] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const signup = mode === "signup";
  const account = mode === "account";
  useEffect(() => {
    let current = true;
    if (account) request("session").then(user => {
      if (!current) return;
      if (user) setHandle(user);
      else navigate("/login", { replace: true });
    }).catch(() => current && setError("Unable to load your account. Please refresh to try again."));
    return () => { current = false; };
  }, [account, navigate]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await request(account ? "logout" : mode, account ? {} : { handle, password });
      setPassword("");
      navigate(account ? "/login" : "/account", { replace: true });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please try again later.");
    } finally { setBusy(false); }
  }
  const scope = useGsap(() => {
    if (account) return;
    const art = scope.current.querySelector(".access-art") as HTMLElement;
    const composition = art.querySelector(".access-composition")!;
    const intro = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } })
      .from(".access-photo", { clipPath: "inset(0 100% 0 0 round 1.5rem)", duration: 1.05 }, 0)
      .from(".access-photo img", { scale: 1.15, duration: 1.45 }, 0)
      .from(".access-sweep", { xPercent: 375, duration: 0.95, ease: "power2.inOut" }, 0)
      .from(".access-title-word", { yPercent: 115, duration: 0.85, stagger: 0.1 }, 0.23)
      .from(".access-arc", { opacity: 0, y: 40, stagger: 0.09, duration: 0.9 }, 0.35)
      .from(".access-row", { y: 14, opacity: 0, stagger: 0.065, duration: 0.55 }, 0.33);
    const off = whenReady(() => intro.play());
    if (!fine()) return off;
    const x = gsap.quickTo(composition, "x", { duration: 0.65, ease: "power3.out" });
    const y = gsap.quickTo(composition, "y", { duration: 0.65, ease: "power3.out" });
    const move = (event: PointerEvent) => {
      const rect = art.getBoundingClientRect();
      x(((event.clientX - rect.left) / rect.width - 0.5) * 16);
      y(((event.clientY - rect.top) / rect.height - 0.5) * 12);
    };
    const reset = () => { x(0); y(0); };
    art.addEventListener("pointermove", move);
    art.addEventListener("pointerleave", reset);
    return () => {
      off();
      art.removeEventListener("pointermove", move);
      art.removeEventListener("pointerleave", reset);
    };
  }, [mode]);

  if (account) return (
    <section className="mx-auto grid min-h-[85vh] max-w-[1500px] items-center gap-12 px-5 pb-20 pt-32 md:grid-cols-2 md:px-10">
      <div className="max-w-lg">
        <Eyebrow>ARQUENOX accounts</Eyebrow>
        <h1 className="t-xl my-8"><Heading as="span" scroll={false}>Your account.</Heading></h1>
        <form onSubmit={submit} className="space-y-5">
          <p className="t-lead" role="status">{handle ? "Signed in as " + handle : error ? "" : "Loading your account…"}</p>
          {error && <p role="alert">{error}</p>}
          <Btn type="submit" disabled={busy || !handle}>{busy ? "Please wait…" : "Sign out"}</Btn>
        </form>
        <div className="mt-10 flex flex-wrap gap-6">
          <TLink to="/research" className="tlink">Explore research</TLink>
          <TLink to="/privacy" className="tlink">Privacy</TLink>
        </div>
      </div>
      <MaskImage eager src={img.arch} alt="Warm light across an arched doorway" reveal="left" className="aspect-[4/3] rounded-t-full md:aspect-[4/5]" />
    </section>
  );

  return (
    <section ref={scope} className="access-page" data-mode={mode}>
      <div className="access-layout">
        <div className="access-cover" data-motion-paused={motionPaused}>
          <div className="access-art" aria-hidden="true">
            <div className="access-composition">
              <div className="access-photo"><img src={signup ? img.paper : img.arch} alt="" /></div>
              <div className="access-sweep" />
              <svg className="access-arcs" viewBox="0 0 240 240" aria-hidden="true" focusable="false">
                {archPaths.map((path) => (
                  <g key={path} className="access-arc">
                    <path className="access-arc-outline" d={path} />
                    <path className="access-arc-signal" d={path} pathLength="1" />
                  </g>
                ))}
              </svg>
            </div>
          </div>
          <button
            type="button"
            className="access-motion-button"
            aria-label={motionPaused ? "Resume arch animation" : "Pause arch animation"}
            onClick={() => setMotionPaused(paused => !paused)}
          >
            {motionPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
          <div className="access-caption">
            <Eyebrow>ARQUENOX accounts</Eyebrow>
            <h1 id="access-title" className="access-title" aria-label={signup ? "Sign up." : "Log in."}>
              <span aria-hidden="true"><span className="access-title-word">{signup ? "Sign" : "Log"}</span></span>{" "}
              <span aria-hidden="true"><i className="access-title-word serif">{signup ? "up." : "in."}</i></span>
            </h1>
          </div>
        </div>
        <form className="access-form" onSubmit={submit} aria-labelledby="access-title">
          <nav className="access-row access-switch" aria-label="Account access">
            <TLink to="/login" aria-current={!signup ? "page" : undefined}>Log in</TLink>
            <TLink to="/signup" aria-current={signup ? "page" : undefined}>Sign up</TLink>
          </nav>
          <div className="access-row access-field">
            <label htmlFor="access-handle">Username</label>
            <div className="access-input"><input id="access-handle" autoComplete="username" autoCapitalize="none" spellCheck={false} value={handle} onChange={e => setHandle(e.target.value)} pattern="[a-zA-Z0-9_\-]{3,32}" required minLength={3} maxLength={32} aria-describedby={signup ? "handle-help" : undefined} /></div>
            {signup && <small id="handle-help">3–32 letters, numbers, hyphens or underscores.</small>}
          </div>
          <div className="access-row access-field">
            <label htmlFor="access-password">Password</label>
            <div className="access-input">
              <input id="access-password" type={visible ? "text" : "password"} autoComplete={signup ? "new-password" : "current-password"} value={password} onChange={e => setPassword(e.target.value)} minLength={15} maxLength={128} required aria-describedby={signup ? "password-help" : undefined} />
              <button type="button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={19} /> : <Eye size={19} />}</button>
            </div>
            {signup && <small id="password-help">15–128 characters.</small>}
          </div>
          {error && <p role="alert">{error}</p>}
          <div className="access-row"><Btn type="submit" size="lg" className="w-full justify-between" magnetic={false} disabled={busy}>{busy ? "Please wait…" : signup ? "Create account" : "Log in"}</Btn></div>
          <div className="access-row access-links">
            <TLink to="/privacy" className="tlink">Privacy</TLink>
          </div>
        </form>
      </div>
    </section>
  );
}
