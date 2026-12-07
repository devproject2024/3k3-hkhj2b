import { Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider } from "./lib/theme";
import { initSmooth, lenis, ScrollTrigger } from "./lib/motion";
import { TransitionProvider } from "./components/Transition";
import { BackToTop, Cursor, ScrollProgress } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { CookieNotice } from "./components/CookieNotice";
import { AutoReveal, ClickRipple, PointerGlow } from "./components/fx";
import { PAGE_MAP, PAGES } from "./lib/routes";
import NotFound from "./pages/NotFound";
import { useSeo } from "./lib/seo";
import { BRAND } from "./lib/brand";

function PageFallback() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center" role="status" aria-live="polite">
      <span className="mono animate-pulse opacity-50">Loading…</span>
    </div>
  );
}

function Shell() {
  const { pathname } = useLocation();
  const page = PAGE_MAP.get(pathname);
  useEffect(() => initSmooth(), []);

  useSeo({ title: page?.title ?? `${BRAND.name}`, description: page?.description });

  useEffect(() => {
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1600);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, [pathname]);

  return (
    <>
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
        className="fixed left-4 top-4 z-[300] -translate-y-24 rounded-lg bg-accent px-4 py-2 text-[var(--accent-ink)] focus:translate-y-0"
      >
        Skip to content
      </a>
      <PointerGlow />
      <ClickRipple />
      <AutoReveal routeKey={pathname} />
      <Cursor />
      <ScrollProgress routeKey={pathname} />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageFallback />}>
          <Routes>
            {PAGES.map((p) => (
              <Route
                key={p.path}
                path={p.path}
                element={
                  <Suspense fallback={<PageFallback />}>
                    <p.Component />
                  </Suspense>
                }
              />
            ))}
            <Route
              path="*"
              element={
                <Suspense fallback={<PageFallback />}>
                  <NotFound />
                </Suspense>
              }
            />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      <CookieNotice />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <TransitionProvider>
        <Shell />
      </TransitionProvider>
    </ThemeProvider>
  );
}
