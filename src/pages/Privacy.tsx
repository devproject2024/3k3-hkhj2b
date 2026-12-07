import { LegalPage } from "../components/LegalPage";
import { TLink } from "../components/Transition";
import { CTA } from "../components/CTA";
import { SectionHead } from "../components/ui";
import { useSeo } from "../lib/seo";
import { BRAND } from "../lib/brand";

export default function Privacy() {
  useSeo({
    title: `Privacy policy — ${BRAND.name}`,
    description: "How Arquenox collects, uses and protects personal data.",
  });

  return (
    <>
      <LegalPage
        n="09"
        title="Privacy"
        accent="policy."
        updated="7 December 2026"
        standfirst="We collect as little as we can, keep it for as short a time as we can justify, and never sell it. This page explains what that means in practice."
        sections={[
          {
            id: "who",
            h: "Who we are",
            body: (
              <>
                <p>
                  {BRAND.mark} (“we”, “us”) is the data controller for the personal information described in this policy. Our
                  registered correspondence address and company registration number appear in the footer of this site and in
                  any engagement letter you receive from us.
                </p>
                <p>
                  Questions, requests and complaints should go to{" "}
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>. We aim to acknowledge every privacy enquiry within five
                  working days.
                </p>
              </>
            ),
          },
          {
            id: "what",
            h: "What we collect",
            body: (
              <>
                <p>We collect only what is needed to answer you, deliver a service, or keep a lawful record:</p>
                <ul>
                  <li>
                    <strong>Information you send us</strong> — your name, email address, company and the content of your
                    message when you use a contact, careers or access-request form.
                  </li>
                  <li>
                    <strong>Technical information</strong> — the time of a request and standard server logs kept by our hosting
                    provider for security and reliability. We do not run advertising or behavioural analytics.
                  </li>
                  <li>
                    <strong>Preferences</strong> — your choice of light or dark theme, stored in your browser's local storage.
                    This never leaves your device.
                  </li>
                  <li>
                    <strong>Client records</strong> — where you are a client, the information necessary to perform the
                    engagement and meet our regulatory obligations.
                  </li>
                </ul>
              </>
            ),
          },
          {
            id: "why",
            h: "Why we use it",
            body: (
              <>
                <p>We rely on the following legal bases:</p>
                <ul>
                  <li>
                    <strong>Contract</strong> — to deliver services you have engaged us for.
                  </li>
                  <li>
                    <strong>Legitimate interests</strong> — to reply to enquiries, protect the site and improve our work, where
                    your rights are not overridden.
                  </li>
                  <li>
                    <strong>Legal obligation</strong> — to keep records required by financial, tax and company law.
                  </li>
                  <li>
                    <strong>Consent</strong> — where we ask for it explicitly, for example before adding you to a mailing list.
                    You can withdraw consent at any time.
                  </li>
                </ul>
              </>
            ),
          },
          {
            id: "sharing",
            h: "Who we share it with",
            body: (
              <>
                <p>
                  We do not sell personal information. We share it only with service providers who help us operate — hosting,
                  email, identity and document storage — under contracts that restrict them to processing on our instructions.
                </p>
                <p>
                  We may also disclose information where required by law, by a regulator, or to establish or defend a legal
                  claim. Where a transfer leaves your jurisdiction, we use appropriate safeguards such as standard contractual
                  clauses.
                </p>
              </>
            ),
          },
          {
            id: "retention",
            h: "How long we keep it",
            body: (
              <>
                <p>
                  Enquiries that do not become engagements are deleted within 24 months. Client records are kept for the period
                  required by the applicable financial regulation, and in any event no longer than seven years after the
                  engagement ends. Mailing list subscriptions are kept until you unsubscribe.
                </p>
              </>
            ),
          },
          {
            id: "rights",
            h: "Your rights",
            body: (
              <>
                <p>Subject to local law, you may:</p>
                <ul>
                  <li>ask for a copy of the personal information we hold about you;</li>
                  <li>ask us to correct anything inaccurate;</li>
                  <li>ask us to delete information we no longer need;</li>
                  <li>object to, or ask us to restrict, certain processing;</li>
                  <li>ask for your information in a portable format;</li>
                  <li>withdraw consent where processing is based on it.</li>
                </ul>
                <p>
                  Write to <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> and we will respond within one month. You also
                  have the right to complain to your local data protection authority.
                </p>
              </>
            ),
          },
          {
            id: "security",
            h: "Security",
            body: (
              <>
                <p>
                  The site is served over TLS. Access to client records is limited to the people who need it, protected by
                  two-factor authentication, and reviewed quarterly. We keep an incident process and will notify affected
                  parties and regulators where the law requires it.
                </p>
                <p>
                  No system is perfect. If you believe you have found a vulnerability, please tell us at{" "}
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> before disclosing it publicly.
                </p>
              </>
            ),
          },
          {
            id: "cookies",
            h: "Cookies and local storage",
            body: (
              <>
                <p>
                  We set no advertising cookies and use no third-party trackers. The only persistent state is your theme
                  preference and, where applicable, a session cookie issued by our identity provider when you sign in. See the{" "}
                  <TLink to="/cookies" className="tlink">cookie policy</TLink> for detail.
                </p>
              </>
            ),
          },
          {
            id: "changes",
            h: "Changes to this policy",
            body: (
              <>
                <p>
                  When we change this policy we update the date at the top of the page. Material changes are notified to clients
                  by email. Previous versions are available on request.
                </p>
              </>
            ),
          },
        ]}
      />

      <section className="px-5 pb-24 md:px-10">
        <div className="mx-auto max-w-[1500px]">
          <SectionHead
            eyebrow="Related"
            title="The rest of the"
            accent="small print."
            aside={<p className="t-lead opacity-80">Plain-language versions of the documents most sites bury.</p>}
          />
        </div>
      </section>

      <CTA title={["Your data,", "your call."]} kicker="Ask us about privacy" />
    </>
  );
}
