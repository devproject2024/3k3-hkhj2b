# ARQUENOX

Use Node.js 24 or later. Run `npm ci`, `npm run build`, then `npm start`. Open http://127.0.0.1:3000 to use the site and account service together.

In production, run the server behind an HTTPS reverse proxy. Set `NODE_ENV=production`, `PUBLIC_ORIGIN` to the public HTTPS origin, and `DATA_DIR` to a persistent, private directory for the SQLite database. Back up that directory. `HOST` and `PORT` control the listener. The server serves the built single-file site and same-origin account API. A static-only host can display the public pages but needs a reverse proxy to the account API for login and signup.

Accounts use usernames and passwords. Sessions expire after seven days and can be revoked by signing out. Rate limits use the connecting socket address and username. A reverse proxy sharing a socket address across users should enforce its own edge limits and have its capacity reviewed before launch.

## Before publishing the policies

Set `VITE_LEGAL_OPERATOR`, `VITE_LEGAL_ADDRESS`, and `VITE_PRIVACY_EMAIL` at build time to display the verified operator and privacy contact. Confirm the applicable jurisdiction, hosting providers and data locations, retention and deletion procedures, complaint contact, and effective date. Review the terms and disclosures for the jurisdictions served and for any regulated activities. Update the policies and storage controls before adding analytics, advertising, or a contact-form delivery service.

## Publish people and research

In **About → People**, choose **Add person** and download the profile JSON. Put it in `src/content/people/` and rebuild. Each unique slug becomes a profile at `/#/people/<slug>`. Set `founder` to `true` to list the profile on Founders. You can add `photo` (a public image URL), `idea` (text), and `principles` (an array of strings) in the JSON. The example profiles are marked `sample`.

Add research entries to `src/content/research.ts`. Use a unique slug to generate `/#/research/<slug>`. For Markdown or text, store the file in `src/content/research/`, import it with `?raw`, and use `content: { kind: "markdown", body }` or `content: { kind: "text", body }`. For a PDF, import the document with `?inline` and use `content: { kind: "pdf", url, filename: "report.pdf" }`. You can also set `url` to an approved public PDF URL. Rebuild to publish the updated library.
