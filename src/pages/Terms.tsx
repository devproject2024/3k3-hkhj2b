import { LegalPage } from "../components/LegalPage";
import { CTA } from "../components/CTA";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";

export default function Terms() {
  useSeo({
    title: `Terms of use — ${BRAND.name}`,
    description: "The terms on which this website is provided.",
  });

  return (
    <>
      <LegalPage
        n="10"
        title="Terms"
        accent="of use."
        updated="7 December 2026"
        standfirst="These are the rules that apply when you visit this site. They are deliberately short. They do not govern any engagement with us — that is done under a signed agreement."
        sections={[
          {
            id: "acceptance",
            h: "Acceptance",
            body: (
              <p>
                By browsing this site you agree to these terms. If you do not agree, please stop using the site. We may update
                these terms; the version published here at the time of your visit applies.
              </p>
            ),
          },
          {
            id: "not-advice",
            h: "Nothing here is advice",
            body: (
              <>
                <p>
                  Information on this site is general commentary about our business. It is not investment, legal, tax or
                  accounting advice, a personal recommendation, a solicitation, or an offer to buy or sell any financial
                  product or service.
                </p>
                <p>
                  Any regulated service we provide is offered only after appropriate onboarding, under a written engagement
                  letter, and by an entity holding the required permissions. <strong>Capital is at risk.</strong>
                </p>
              </>
            ),
          },
          {
            id: "content",
            h: "Accuracy and availability",
            body: (
              <>
                <p>
                  We take care with what we publish but make no warranty that it is complete, current or accurate. Market and
                  regulatory conditions change; figures and examples are illustrative unless stated otherwise.
                </p>
                <p>
                  We may change, suspend or withdraw any part of the site at any time, and do not guarantee uninterrupted
                  availability.
                </p>
              </>
            ),
          },
          {
            id: "ip",
            h: "Intellectual property",
            body: (
              <>
                <p>
                  The design, text, marks and code of this site belong to {BRAND.mark} or its licensors. You may read, print and
                  share links freely. You may not republish the content commercially, or present it as your own, without
                  written permission.
                </p>
              </>
            ),
          },
          {
            id: "acceptable",
            h: "Acceptable use",
            body: (
              <>
                <p>You agree not to:</p>
                <ul>
                  <li>attempt to gain unauthorised access to the site or its systems;</li>
                  <li>scrape or republish content at scale without permission;</li>
                  <li>introduce malicious code, or interfere with the site's operation;</li>
                  <li>use the site to break any law or regulation.</li>
                </ul>
              </>
            ),
          },
          {
            id: "liability",
            h: "Liability",
            body: (
              <>
                <p>
                  To the fullest extent permitted by law, we exclude liability for indirect or consequential loss arising from
                  use of this site, and for any trading or investment decision taken in reliance on its content.
                </p>
                <p>Nothing in these terms limits liability for fraud or for anything that cannot lawfully be excluded.</p>
              </>
            ),
          },
          {
            id: "links",
            h: "Third-party links",
            body: (
              <p>
                Where we link elsewhere, we do not control those sites and are not responsible for their content, terms or
                privacy practices.
              </p>
            ),
          },
          {
            id: "law",
            h: "Governing law",
            body: (
              <>
                <p>
                  These terms are governed by the laws of India, and the courts of Jodhpur, Rajasthan have exclusive jurisdiction
                  over any dispute arising from them.
                </p>
                <p className="opacity-70 [&]:text-[0.95em]">
                  [ Placeholder — confirm the jurisdiction and entity with counsel before launch. ]
                </p>
              </>
            ),
          },
          {
            id: "contact",
            h: "Contact",
            body: (
              <p>
                Questions about these terms: <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
              </p>
            ),
          },
        ]}
      />
      <CTA title={["Questions about", "the fine print?"]} kicker="We will answer directly" />
    </>
  );
}
