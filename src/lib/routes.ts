import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import { BRAND } from "./brand";

export type PageDef = {
  path: string;
  title: string;
  /** Short label shown inside the mosaic page transition. */
  label: string;
  description: string;
  /** Lazy component — keeps the initial bundle small. */
  Component: LazyExoticComponent<ComponentType>;
  /** Hide from the sitemap page. */
  noindex?: boolean;
};

const lazyPage = (loader: () => Promise<{ default: ComponentType }>) => lazy(loader);

export const PAGES: PageDef[] = [
  {
    path: "/",
    title: `${BRAND.name} — Investment, Trading, Financial services & Software`,
    label: BRAND.name,
    description: BRAND.description,
    Component: lazyPage(() => import("../pages/Home")),
  },
  {
    path: "/investment",
    title: `Investment — ${BRAND.name}`,
    label: "Investment",
    description:
      "Patient, structured capital: direct and private investments, long-horizon portfolio strategy and ongoing stewardship.",
    Component: lazyPage(() => import("../pages/Investment")),
  },
  {
    path: "/trading",
    title: `Trading — ${BRAND.name}`,
    label: "Trading",
    description:
      "Disciplined, risk-first participation in liquid markets — defined risk before every position and an honest review after every session.",
    Component: lazyPage(() => import("../pages/Trading")),
  },
  {
    path: "/software",
    title: `Software development — ${BRAND.name}`,
    label: "Software",
    description:
      "Products, platforms and systems engineered like architecture: strategy, design, build and long-term evolution.",
    Component: lazyPage(() => import("../pages/Software")),
  },
  {
    path: "/about",
    title: `About — ${BRAND.name}`,
    label: "About",
    description: `Who ${BRAND.name} is, how the company works and what it holds itself to.`,
    Component: lazyPage(() => import("../pages/About")),
  },
  {
    path: "/founders",
    title: `Founders & leadership — ${BRAND.name}`,
    label: "Founders",
    description: "The people behind Arquenox: their backgrounds, their principles and how they work together.",
    Component: lazyPage(() => import("../pages/Founders")),
  },
  {
    path: "/research",
    title: `Research — ${BRAND.name}`,
    label: "Research",
    description: "Notes on markets, capital and software — the thinking that shapes our decisions.",
    Component: lazyPage(() => import("../pages/Research")),
  },
  {
    path: "/journal",
    title: `Journal — ${BRAND.name}`,
    label: "Journal",
    description: "Field notes from the studio: what we are building, reading and learning.",
    Component: lazyPage(() => import("../pages/Journal")),
  },
  {
    path: "/careers",
    title: `Careers — ${BRAND.name}`,
    label: "Careers",
    description: "Open roles and how we hire. Small teams, high standards, long horizons.",
    Component: lazyPage(() => import("../pages/Careers")),
  },
  {
    path: "/faq",
    title: `FAQ — ${BRAND.name}`,
    label: "FAQ",
    description: "Answers to the questions we are asked most often — about working with us, markets and software.",
    Component: lazyPage(() => import("../pages/Faq")),
  },
  {
    path: "/contact",
    title: `Contact — ${BRAND.name}`,
    label: "Contact",
    description: "Tell us about a mandate, a market or a product. A real person will read it and reply.",
    Component: lazyPage(() => import("../pages/Contact")),
  },
  {
    path: "/login",
    title: `Sign in — ${BRAND.name}`,
    label: "Sign in",
    description: "Client and partner portal access.",
    Component: lazyPage(() => import("../pages/Auth")),
    noindex: true,
  },
  {
    path: "/signup",
    title: `Create an account — ${BRAND.name}`,
    label: "Sign up",
    description: "Request access to the Arquenox client portal.",
    Component: lazyPage(() => import("../pages/Auth")),
    noindex: true,
  },
  {
    path: "/privacy",
    title: `Privacy policy — ${BRAND.name}`,
    label: "Privacy",
    description: "How Arquenox collects, uses and protects personal data.",
    Component: lazyPage(() => import("../pages/Privacy")),
  },
  {
    path: "/terms",
    title: `Terms of use — ${BRAND.name}`,
    label: "Terms",
    description: "The terms on which this website is provided.",
    Component: lazyPage(() => import("../pages/Terms")),
  },
  {
    path: "/cookies",
    title: `Cookie policy — ${BRAND.name}`,
    label: "Cookies",
    description: "What cookies this site sets and why.",
    Component: lazyPage(() => import("../pages/Cookies")),
  },
  {
    path: "/security",
    title: `Security & trust — ${BRAND.name}`,
    label: "Security",
    description: "How we protect data, and what we will never ask you for.",
    Component: lazyPage(() => import("../pages/Security")),
  },
  {
    path: "/sitemap",
    title: `Sitemap — ${BRAND.name}`,
    label: "Sitemap",
    description: "Every page on arquenox.com.",
    Component: lazyPage(() => import("../pages/Sitemap")),
    noindex: true,
  },
];

export const PAGE_MAP = new Map(PAGES.map((p) => [p.path, p]));
