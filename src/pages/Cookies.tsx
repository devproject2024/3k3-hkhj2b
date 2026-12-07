import { LegalPage } from "../components/LegalPage";
import { TLink } from "../components/Transition";
import { CTA } from "../components/CTA";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";

const rows = [
  {
    name: "arquenox-theme",
    kind: "Local storage",
    purpose: "Remembers whether you chose the light or dark theme.",
    life: "Until you clear it",
  },
  {
    name: "arquenox-dismissed",
    kind: "Local storage",
    purpose: "Remembers that you closed the cookie notice so it does not reappear.",
    life: "12 months",
  },
  {
    name: "session",
    kind: "Cookie · strictly necessary",
    purpose: "Issued only when you sign in, to keep you signed in for that session.",
    life: "Session",
  },
];

export default function Cookies() {
  useSeo({
    title: `Cookie policy — ${BRAND.name}`,
    description: "What cookies this site sets and why.",
  });

  return (
    <>
      <LegalPage
        n="11"
        title="Cookies"
        accent="and storage."
        updated="7 December 2026"
        standfirst="We do not run advertising trackers. This site stores two preferences in your browser and, if you sign in, one session cookie. That is the whole list."
        sections={[
          {
            id: "what",
            h: "What a cookie is",
            body: (
              <p>
                A cookie is a small text file a site can ask your browser to store. This site also uses local storage, which is
                similar but is never sent to a server automatically. Both are treated the same way here.
              </p>
            ),
          },
          {
            id: "list",
            h: "What we set",
            body: (
              <>
                <div className="overflow-x-auto">
                  <table className="my-4 w-full border-collapse text-left text-[0.92rem]">
                    <thead>
                      <tr className="border-b border-line">
                        <th className="py-2 pr-4 font-[620]">Name</th>
                        <th className="py-2 pr-4 font-[620]">Type</th>
                        <th className="py-2 pr-4 font-[620]">Purpose</th>
                        <th className="py-2 font-[620]">Lifetime</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((r) => (
                        <tr key={r.name} className="border-b border-line/60 align-top">
                          <td className="py-3 pr-4">
                            <code>{r.name}</code>
                          </td>
                          <td className="py-3 pr-4 opacity-75">{r.kind}</td>
                          <td className="py-3 pr-4 opacity-75">{r.purpose}</td>
                          <td className="py-3 opacity-75">{r.life}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  That is the complete list. We set nothing else, and we do not use pixels, fingerprinting or third-party
                  analytics.
                </p>
              </>
            ),
          },
          {
            id: "why",
            h: "Why we keep it short",
            body: (
              <>
                <p>
                  A cookie notice is an admission that a site is doing something you did not ask for. Most of what is normally
                  measured tells us nothing we can act on, so we do not collect it.
                </p>
                <p>
                  If we ever add measurement, it will be aggregate, cookieless and disclosed here before it is switched on.
                </p>
              </>
            ),
          },
          {
            id: "control",
            h: "How to control it",
            body: (
              <>
                <p>
                  You can clear or block storage in your browser settings at any time. The only effect here is that the site
                  forgets your theme choice and, if you have an account, you will need to sign in again.
                </p>
                <p>
                  For the full picture of how we handle personal data, see the{" "}
                  <TLink to="/privacy" className="tlink">privacy policy</TLink>
                </p>
              </>
            ),
          },
          {
            id: "contact",
            h: "Contact",
            body: (
              <p>
                If you think something on this page is wrong, tell us:{" "}
                <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
              </p>
            ),
          },
        ]}
      />
      <CTA title={["Less tracking,", "more thinking."]} kicker="Ask us anything" />
    </>
  );
}
