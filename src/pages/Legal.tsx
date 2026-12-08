import { CookieSettingsButton } from "../components/CookieBanner";
import { TLink } from "../components/Transition";
import { Eyebrow, Heading } from "../components/ui";

export const legalPages = {
  privacy: {
    title: "Privacy Policy",
    intro: "How ARQUENOX handles information when you browse this website or use an account.",
    sections: [
      ["Scope", "This notice covers the public website and its account system. Separate notices and agreements may apply to investment, trading, or software engagements."],
      ["Information we use", "The account system stores your username, a salted password hash, and a hashed session identifier with an expiry time. It temporarily uses network addresses and usernames to limit repeated sign-in attempts. If you enable optional storage, your theme stays in your browser. The current contact form validates entries on your device and does not deliver them to ARQUENOX."],
      ["Why we use it", "We use account information to provide the account you request and maintain your session. We use rate-limit information to protect the service. We remember your theme only when you enable that setting. Where data protection law requires a lawful basis, these activities may rely on providing the requested service, legitimate interests in keeping it secure, or consent for optional browser storage."],
      ["Access and disclosure", "Account information is handled by the website’s account service. Access may be required to operate, maintain, or secure the website, or to comply with a legal obligation. This build contains no advertising or third-party analytics integrations."],
      ["How long information is kept", "Sessions expire after seven days and signing out revokes the current session. Sign-in attempt counters expire after ten minutes. Account records remain in the account database until they are removed. Optional theme storage can be deleted from Cookie settings. Your cookie choice remains until you change it or clear the site’s storage."],
      ["Your rights and choices", "Depending on your location and applicable law, you may have rights to access, correct, or delete personal data, restrict or object to its use, request a copy in a portable format, or complain to a data protection authority. You can withdraw your optional storage choice at any time through Cookie settings."],
      ["Children and sensitive information", "The account service is intended for adults. Do not enter financial records, identity documents, or other sensitive information into the website’s forms."],
      ["Changes to this policy", "Review the current policy before sharing information. If the website starts using data for materially different purposes, this notice and the relevant controls should be updated before that use begins."],
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "Terms for using the ARQUENOX website and its account features.",
    sections: [
      ["Scope", "These terms govern use of this website and its account features. Any investment, trading, financial services, or software engagement is governed by the separate agreement for that service."],
      ["Information and investment risk", "Website content is general information. It does not constitute investment advice, a recommendation, an offer, or a solicitation. Investments can lose value, including the capital invested. Check the applicable documents and seek independent advice before acting."],
      ["Accounts", "Keep your password confidential, use a strong and unique password, and sign out of shared devices. You must have permission to access any account you use. Access may be restricted where necessary to protect the site, other users, or comply with law."],
      ["Acceptable use", "Use the site lawfully. Do not impersonate others, interfere with the site or other accounts, upload harmful material, or attempt to access restricted information without permission."],
      ["Content and intellectual property", "ARQUENOX and its licensors retain their rights in the site’s branding, content, and materials. You may view the website for lawful, personal or internal business purposes. Other uses require permission except where the law permits them."],
      ["Availability and external links", "The site and its content may change or be unavailable from time to time. Third-party sites and services have their own terms and privacy practices."],
      ["Liability and mandatory rights", "To the extent permitted by law, ARQUENOX is not responsible for losses arising from reliance on general website information. These terms do not limit liability that the law prohibits limiting or remove mandatory consumer or other statutory rights."],
      ["Changes to these terms", "The current website terms are published here. Separate signed agreements and any mandatory notice requirements continue to apply."],
    ],
  },
  cookies: {
    title: "Cookie Policy",
    intro: "What ARQUENOX saves in your browser and how you can change your choice.",
    sections: [
      ["Sign-in cookie", "The production account service uses __Host-arquenox. The local development server uses arquenox_session. The cookie is set on sign-in or signup, is needed to keep you signed in, and expires after seven days. Signing out deletes it and revokes the session."],
      ["Cookie choice", "arquenox-cookie-choice-v1 is a local storage entry that remembers whether you allowed optional storage. It stays until you change your choice or clear the site’s browser data."],
      ["Optional theme preference", "tessera-theme is a local storage entry that remembers light or dark mode if you allow optional storage. If you reject optional storage or withdraw permission, the preference is removed and theme changes apply only to the current visit."],
      ["Analytics and advertising", "The current website has no analytics or advertising cookies. Allowing optional storage enables the theme preference only."],
      ["Change your settings", "Use Cookie settings below or in the footer. You can also clear site data in your browser. Clearing the session cookie signs you out of this browser. Sign out through your account to revoke that session on the server."],
    ],
  },
} satisfies Record<string, { title: string; intro: string; sections: [string, string][] }>;

const operator = import.meta.env.VITE_LEGAL_OPERATOR?.trim();
const privacyEmail = import.meta.env.VITE_PRIVACY_EMAIL?.trim();
const operatorAddress = import.meta.env.VITE_LEGAL_ADDRESS?.trim();

export function LegalPage({ page }: { page: keyof typeof legalPages }) {
  const policy = legalPages[page];
  return (
    <article className="mx-auto max-w-[1350px] px-5 pb-24 pt-32 md:px-10 md:pt-44">
      <Eyebrow>ARQUENOX</Eyebrow>
      <h1 className="t-xl mt-6"><Heading as="span" scroll={false}>{policy.title}</Heading></h1>
      <p className="t-lead mt-6 max-w-xl">{policy.intro}</p>
      <nav aria-label="Site policies" className="my-10 flex flex-wrap gap-x-6 gap-y-3 border-y py-4 hairline">
        {Object.entries(legalPages).map(([key, value]) => <TLink key={key} to={"/" + key} aria-current={key === page ? "page" : undefined} className="tlink">{value.title}</TLink>)}
      </nav>
      <div className="max-w-4xl">
        {policy.sections.map(([heading, body]) => (
          <section key={heading} className="border-b py-7 hairline">
            <h2 className="t-md">{heading}</h2>
            <p className="mt-4">{body}</p>
          </section>
        ))}
        {(operator || operatorAddress || privacyEmail) && (
          <section className="border-b py-7 hairline">
            <h2 className="t-md">Website operator and contact</h2>
            {operator && <p className="mt-4">{operator}</p>}
            {operatorAddress && <p>{operatorAddress}</p>}
            {privacyEmail && <a href={"mailto:" + privacyEmail} className="tlink mt-2 inline-block">{privacyEmail}</a>}
          </section>
        )}
        {page !== "terms" && <CookieSettingsButton className="tlink mt-8" />}
      </div>
    </article>
  );
}
