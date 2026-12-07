import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider } from "./lib/theme";
import { initSmooth, lenis, ScrollTrigger } from "./lib/motion";
import { TransitionProvider } from "./components/Transition";
import { Cursor, ScrollProgress } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import Investment from "./pages/Investment";
import Trading from "./pages/Trading";
import Software from "./pages/Software";
import About from "./pages/About";
import Contact from "./pages/Contact";

const TITLES: Record<string, string> = {
  "/": "Tessera — Investment, Trading & Software",
  "/investment": "Investment — Tessera",
  "/trading": "Trading — Tessera",
  "/software": "Software Development — Tessera",
  "/about": "About — Tessera",
  "/contact": "Contact — Tessera",
};

function Shell() {
  const { pathname } = useLocation();
  useEffect(() => initSmooth(), []);
  useEffect(() => {
    document.title = TITLES[pathname] ?? TITLES["/"];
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
      <Cursor />
      <ScrollProgress routeKey={pathname} />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/investment" element={<Investment />} />
          <Route path="/trading" element={<Trading />} />
          <Route path="/software" element={<Software />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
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
