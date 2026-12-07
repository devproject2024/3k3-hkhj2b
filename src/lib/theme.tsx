import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { reduced } from "./motion";

type Theme = "light" | "dark";
const Ctx = createContext<{ theme: Theme; toggle: (e?: { clientX: number; clientY: number }) => void }>({
  theme: "light",
  toggle: () => {},
});
export const useTheme = () => useContext(Ctx);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === "dark" ? "dark" : "light"
  );

  const toggle = useCallback(
    (pt?: { clientX: number; clientY: number }) => {
      const next: Theme = theme === "light" ? "dark" : "light";
      const apply = () => {
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem("arquenox-theme", next);
        } catch {
          /* ignore */
        }
        flushSync(() => setTheme(next));
      };
      const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
      if (doc.startViewTransition && !reduced() && pt) {
        const x = pt.clientX;
        const y = pt.clientY;
        const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        let t: { ready: Promise<void>; finished?: Promise<void> };
        try {
          t = doc.startViewTransition(apply);
        } catch {
          document.documentElement.classList.add("theme-anim");
          apply();
          setTimeout(() => document.documentElement.classList.remove("theme-anim"), 700);
          return;
        }
        Promise.resolve(t?.ready)
          .catch(() => {})
          .then(() => {
            document.documentElement.animate(
              { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
              { duration: 950, easing: "cubic-bezier(.7,0,.2,1)", pseudoElement: "::view-transition-new(root)" }
            );
          });
      } else {
        document.documentElement.classList.add("theme-anim");
        apply();
        setTimeout(() => document.documentElement.classList.remove("theme-anim"), 700);
      }
    },
    [theme]
  );

  return <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>;
}
