# ARQUENOX — website

A single-page React application for **ARQUENOX** (investment, trading, financial services and
software development). Built with Vite, React 19, TypeScript, Tailwind CSS v4 and GSAP.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # single-file bundle in dist/index.html
npm run preview
```

The build uses `vite-plugin-singlefile`, so the whole site ships as one self-contained
`dist/index.html` — it can be dropped on any static host. Routing is hash-based
(`#/software`), which is why it works from a file path as well as a server.

---

## Where things live

| Path | What it is |
| --- | --- |
| `src/lib/brand.ts` | **Single source of truth for the brand.** Name, wordmark, email, city, legal line, etymology. Change it here and it changes everywhere. |
| `src/lib/routes.ts` | The route registry: path → lazy component, page title, description, transition label. **Add a page here and nowhere else.** |
| `src/lib/seo.ts` | `useSeo()` — keeps `<title>`, description, social cards and canonical in sync per route. |
| `src/lib/motion.ts` | GSAP + ScrollTrigger + Lenis setup, reveal hooks, `scrollToId()`. |
| `src/lib/theme.tsx` | Light/dark theme with a circular view transition. |
| `src/components/ui.tsx` | Design system: `Btn`, `Heading`, `Fade`, `MaskImage`, `Marquee`, `ScrollWords`, `Shape`, `CornerArc`, `SectionHead`, `Stats`, `RuleList`, `Accordion`, `Logo`… |
| `src/components/brand/Dial.tsx` | The eight-wedge "dial" motif and the asterisk separator. |
| `src/components/PageHero.tsx` | Shared hero for inner pages. |
| `src/components/LegalPage.tsx` | Shared long-form layout with a sticky table of contents. |
| `src/pages/*` | One file per page. |
| `src/index.css` | Tokens, type scale, buttons, shapes, long-form copy, field styles, print styles. |

## Pages

`/` · `/investment` · `/trading` · `/software` · `/research` · `/journal` · `/about` ·
`/founders` · `/careers` · `/faq` · `/contact` · `/login` · `/signup` · `/security` ·
`/privacy` · `/terms` · `/cookies` · `/sitemap` · 404

## Editing content

All copy is inline in the page files so it can be changed without hunting through a CMS.
Search for `[` to find every placeholder that still needs real content (legal entity, phone
number, office address, performance figures, biographies, case studies). Placeholders are
rendered in the accent colour so they are impossible to miss.

## Motion notes

Everything animated is transform- or opacity-based, and every hook respects
`prefers-reduced-motion`. Two rules worth keeping:

1. **Shapes never rotate around a bounding-box centre.** The brand's quarter-discs are drawn
   with corner radii and moved with `translate`/`scale` only — that is what keeps the arcs
   crisp. Use `<Dial>` when something needs to spin.
2. **One scroll value per story.** Pinned sequences (Chapters, How we ship) drive every
   counter, label and pip from a single `ScrollTrigger` progress value so the parts cannot
   drift apart.

## Accessibility

Skip link, real heading order, visible focus rings, `aria-expanded` accordions and tabs,
keyboard-operable cards, labelled forms with inline errors, and a reduced-motion path for
every animation. Aiming at WCAG 2.2 AA.

## Before launch

- [ ] Replace `hello@arquenox.com` / `careers@arquenox.com` in `src/lib/brand.ts`
- [ ] Add legal entity name, registration and regulatory disclosures (footer + legal pages)
- [ ] Review `/privacy`, `/terms`, `/cookies` with counsel
- [ ] Add a real social share image and a 1200×630 `og:image`
- [ ] Wire the contact, careers, digest and auth forms to a backend
- [ ] Replace the founder names, roles and biographies
