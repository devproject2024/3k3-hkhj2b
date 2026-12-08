import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ThemeProvider } from "./lib/theme";
import { initSmooth, lenis, ScrollTrigger } from "./lib/motion";
import { TransitionProvider } from "./components/Transition";
import { Cursor, ScrollProgress } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { CookieBanner } from "./components/CookieBanner";
import { LegalPage, legalPages } from "./pages/Legal";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import Investment from "./pages/Investment";
import Trading from "./pages/Trading";
import Software from "./pages/Software";
import About from "./pages/About";
import Contact from "./pages/Contact";

import { Projects, ProjectCaseStudy, sampleProject } from "./pages/Projects";
import { people, PersonPage } from "./pages/People";
import { ResearchPage } from "./pages/Research";
import { research } from "./content/research";
import { Job, jobPath } from "./pages/Job";
import { ExplorePage } from "./pages/Explore";
import { AccountPage } from "./pages/Account";
import { pages, type PageKey } from "./pages/publications";

const policyPaths = Object.keys(legalPages) as (keyof typeof legalPages)[];
const publicPages = Object.keys(pages) as PageKey[];
const TITLES: Record<string, string> = {
  ...Object.fromEntries(publicPages.map(key => ["/" + key, pages[key].label + " — ARQUENOX"])),
  ...Object.fromEntries(policyPaths.map(key => ["/" + key, legalPages[key].title + " — ARQUENOX"])),
  ...Object.fromEntries(people.map(person => ["/people/" + person.slug, person.name + " — ARQUENOX"])),
  ...Object.fromEntries(research.map(entry => ["/research/" + entry.slug, entry.title + " — ARQUENOX"])),
  "/projects": "Projects — ARQUENOX",
  [sampleProject.path]: "Ledgerline — ARQUENOX",
  [jobPath]: "Product Designer · Sample role — ARQUENOX",
  "/account": "Your account — ARQUENOX",
  "/login": "Log in — ARQUENOX",
  "/signup": "Sign up — ARQUENOX",
  "/": "ARQUENOX — Investment, Trading & Software",
  "/investment": "Investment — ARQUENOX",
  "/trading": "Trading — ARQUENOX",
  "/software": "Software Development — ARQUENOX",
  "/about": "About — ARQUENOX",
  "/contact": "Contact — ARQUENOX",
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
          {publicPages.map(page => <Route key={page} path={"/" + page} element={<ExplorePage key={page} page={page} />} />)}
          {policyPaths.map(page => <Route key={page} path={"/" + page} element={<LegalPage key={page} page={page} />} />)}
          {people.map(person => <Route key={person.slug} path={"/people/" + person.slug} element={<PersonPage key={person.slug} person={person} />} />)}
          {research.map(entry => <Route key={entry.slug} path={"/research/" + entry.slug} element={<ResearchPage key={entry.slug} entry={entry} />} />)}
          <Route path="/projects" element={<Projects />} />
          <Route path={sampleProject.path} element={<ProjectCaseStudy />} />
          <Route path={jobPath} element={<Job />} />
          <Route path="/login" element={<AccountPage key="login" mode="login" />} />
          <Route path="/signup" element={<AccountPage key="signup" mode="signup" />} />
          <Route path="/account" element={<AccountPage key="account" mode="account" />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <CookieBanner />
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
