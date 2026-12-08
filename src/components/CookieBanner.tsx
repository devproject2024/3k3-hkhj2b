import { useEffect, useRef, useState } from "react";
import { Check, SlidersHorizontal } from "lucide-react";
import { readStorageChoice, saveStorageChoice } from "../lib/storagePreferences";
import { TLink } from "./Transition";

export function CookieSettingsButton({ className }: { className?: string }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event("arquenox:cookie-settings"))}>Cookie settings</button>;
}

export function CookieBanner() {
  const [choice, setChoice] = useState(readStorageChoice);
  const [managing, setManaging] = useState(false);
  const [remember, setRemember] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    function open() {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setRemember(choice === "allow");
      setManaging(true);
    }
    window.addEventListener("arquenox:cookie-settings", open);
    return () => window.removeEventListener("arquenox:cookie-settings", open);
  }, [choice]);

  useEffect(() => {
    if (managing) title.current?.focus();
  }, [managing]);

  function close() {
    setManaging(false);
    opener.current?.focus();
    opener.current = null;
  }

  function save(next: "allow" | "reject") {
    saveStorageChoice(next, document.documentElement.dataset.theme || "light");
    setChoice(next);
    close();
  }

  if (choice && !managing) return null;
  const action = "cookie-action";
  return (
    <aside className="cookie-banner" aria-labelledby="cookie-heading" onKeyDown={event => {
      if (event.key === "Escape" && managing) close();
    }}>
      <h2 id="cookie-heading" ref={title} tabIndex={-1} className="t-md">{managing ? "Cookie settings" : "Cookies and storage"}</h2>
      <p className="mt-3 text-sm">We use a session cookie when you sign in. You can also let this browser remember your light or dark theme.</p>
      <TLink to="/cookies" className="tlink mt-3 inline-block text-sm">Read the Cookie Policy</TLink>
      {managing ? (
        <>
          <label className="mt-4 flex items-center gap-3 border-t pt-4 hairline text-sm">
            <input className="h-5 w-5 accent-[var(--accent)]" type="checkbox" checked={remember} onChange={event => setRemember(event.target.checked)} />
            Remember my theme
          </label>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" className={action} onClick={close}>Cancel</button>
            <button type="button" className={action} onClick={() => save(remember ? "allow" : "reject")}><Check size={16} aria-hidden="true" /> Save settings</button>
          </div>
        </>
      ) : (
        <>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" className={action} onClick={() => save("reject")}>Reject optional</button>
            <button type="button" className={action} onClick={() => save("allow")}>Accept optional</button>
          </div>
          <button type="button" className="tlink mt-4 inline-flex items-center gap-2 text-sm" onClick={event => {
            opener.current = event.currentTarget;
            setManaging(true);
          }}><SlidersHorizontal size={15} aria-hidden="true" /> Manage settings</button>
        </>
      )}
    </aside>
  );
}
