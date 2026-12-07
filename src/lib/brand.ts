/**
 * Single source of truth for the brand. Change it here and it changes everywhere.
 */
export const BRAND = {
  /** Display name, used in prose. */
  name: "Arquenox",
  /** Uppercase wordmark, used in the nav, footer and transitions. */
  mark: "ARQUENOX",
  /** Short positioning line. */
  tagline: "Investment, trading, financial services & software",
  /** One sentence used in meta descriptions. */
  description:
    "Arquenox is a company of connected disciplines — patient capital, disciplined trading, financial services and software built like architecture.",
  email: "hello@arquenox.com",
  careersEmail: "careers@arquenox.com",
  city: "Jodhpur, India",
  hours: "Mon – Fri · 09:30 – 18:00 IST",
  legalNote:
    "Arquenox is an independent company. Nothing on this website constitutes investment advice, a personal recommendation, or an offer to buy or sell any financial product or service.",
  /** Short etymology used in the About page and footer. */
  etymology: "arcus (arch) + nox (night)",
  etymologyLine:
    "From the Latin arcus — the arch, the oldest load-bearing curve — and nox, night. A structure that still holds when the light goes.",
} as const;

export const CONTACT = {
  email: BRAND.email,
  careers: BRAND.careersEmail,
  city: BRAND.city,
  hours: BRAND.hours,
};
