import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { TLink } from "./Transition";
import { BRAND } from "../lib/brand";

const KEY = "arquenox-dismissed";

/**
 * A one-line notice rather than a consent wall. This site sets no advertising or
 * analytics cookies, so there is nothing to obtain consent for — only a
 * preference to remember and a link to the detail.
 */
export function CookieNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setShow(true);
    } catch {
      /* storage blocked — stay silent */
    }
  }, []);

  const dismiss = () => {
    setShow(false);
    try {
      localStorage.setItem(KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
  };

  if (!show) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="no-print fixed inset-x-3 bottom-20 z-[60] md:inset-x-auto md:bottom-8 md:left-8 md:max-w-sm"
    >
      <div className="flex items-start gap-4 rounded-[1rem] border bg-bg/90 p-4 pr-3 shadow-[0_18px_50px_-24px_rgb(0_0_0/0.5)] backdrop-blur-xl hairline">
        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
        <p className="text-[0.88rem] leading-relaxed opacity-80">
          We set no advertising or analytics cookies. This site stores your theme choice and a session cookie only if you sign
          in.{" "}
          <TLink to="/cookies" className="underline decoration-1 underline-offset-4 hover:text-accent">
            Details
          </TLink>
          .
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss cookie notice"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg opacity-60 transition-opacity hover:opacity-100"
        >
          <X size={15} />
        </button>
      </div>
      <span className="sr-only">{BRAND.name}</span>
    </div>
  );
}
