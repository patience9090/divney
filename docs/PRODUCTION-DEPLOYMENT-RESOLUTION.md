# Production deployment resolution — 24 December 2026

The existing website has been deployed successfully at **https://divney.vercel.app**. Email delivery is **not verified**.

## Ownership and access

- Vercel account: `jpatience549-5004` (`jpatience549@gmail.com`).
- Team: `patience`, slug `pj20`, ID `team_YXQQFv0PsgjNxobshZAQ193f`.
- Existing project: `divney`, ID `prj_IOilRYaqmq0ylhcpkTiSNwDous7X`.
- GitHub repository: `patience9090/divney`, repository ID `1335061675`.
- Existing Git connection: GitHub; production branch `main`; Git deployments enabled.
- Project settings inspected: Vite, repository root, Node.js 24.x, default build/install/output settings. No production environment variables were configured.

The ChatGPT Vercel connection returned 404 for this project, deployment and alias, and listed only another project. The already authenticated local Vercel CLI accessed `pj20/divney` successfully under the **same account and team**. The project exists: the 404 is specific to the connector's resource visibility/authorization, not a wrong team or a missing production project. The exact underlying connector grant restriction is not exposed by the inspected API responses. No permission expansion was needed to deploy through GitHub.

There was no `.vercel/project.json` or repository linkage in this checkout. Local CLI linkage is not required for the existing GitHub deployment pipeline; commands used explicit project/team scope. No replacement project was created and no guessed project linkage was written.

## Cause and release

Local and remote `main` both pointed to `9782a6e67b6a56672a48bc1f0b0b8dd1e79a97b4`, the older production site. The updated site and FormSubmit integration were uncommitted and had never reached GitHub. The GitHub integration itself was working.

Verified website source, required assets, build scripts and submission tests were committed and pushed to the existing `main` branch:

- Commit: `5cbcb885969325363832b783a0d844982a1c26ea`.
- Deployment: `dpl_Ego2krQsDsjynC4ANFkQC72kjZpH`.
- Existing project deployment URL: `https://divney-1trgp4l8r-pj20.vercel.app`.
- Production URL retained: `https://divney.vercel.app`.
- Result: **READY**, production, automatically triggered by GitHub.
- Build logs confirmed the correct repository, branch and commit; dependency installation, Vite compilation, ten-page prerendering and deployment completed. The build took about 11 seconds from initialization to READY. The only logged warnings concerned npm's cache-dir setting, not build failures.

No Vercel project settings, Git connection, domains, account, plan or infrastructure were changed. The release contains the existing local website's routing configuration for its prerendered pages. Drafts and investigation records were not pushed. Subsequent unrelated local edits were left untouched.

## Verification

- Local production build succeeded.
- Submission and brand checks: nine tests passed; static verification covered ten routes, 264 internal links and 43 asset references.
- Local browser check covered all ten routes and mocked negative/positive service replies. A negative reply showed an error and retained the fields; only explicit acceptance cleared the form and produced success. Mocked responses are not evidence of real email delivery.
- Public production browser check covered all ten routes, all HTTP 200, with no page errors.
- The public contact page now has **Send Enquiry**, FormSubmit consent and the recipient mail link. The older **Prepare Enquiry** button is absent.
- Production JavaScript: `/assets/index-R7xzUMs1.js`.

## Controlled live enquiry

The user confirmed **`deravinglobal@gmail.com`** before the test. The configured address uses an uppercase initial (`Deravinglobal@gmail.com`), which identifies the same Gmail mailbox.

One actual submission was made through the deployed form. Its name began `TEST ENQUIRY - production integration check` and its message began `CLEARLY LABELLED AUTHORISED TECHNICAL TEST - 24 December 2026`. The form's normal subject was `New website enquiry: 30-Day Digital Freedom Accelerator`.

- Endpoint: `https://formsubmit.co/ajax/Deravinglobal@gmail.com`.
- Method: POST; JSON body; `Content-Type: application/json`; `Accept: application/json`.
- Honeypot: empty. No CAPTCHA disabling flag was added.
- **Actual FormSubmit HTTP response: none received.** No HTTP status, JSON acceptance, rejection message or CAPTCHA challenge was returned before timeout.
- Browser network failure: **`net::ERR_ABORTED`**, caused by the form's 15-second AbortController limit.
- Actual displayed status: **`We couldn’t send your enquiry. signal is aborted without reason`**.
- The page did not display success; the screenshot shows the test details retained.

Acceptance, activation-email dispatch and delivery to the client's inbox remain unconfirmed. A timeout cannot prove either delivery or nondelivery.

Evidence: [live browser events](../drafts/formsubmit-investigation/production-live.json), [live screenshot](../drafts/formsubmit-investigation/production-live.png), [mocked local checks](../drafts/formsubmit-investigation/local-verified.json).

## Separate FormSubmit connectivity investigation

These diagnostics did not send another activation request to the client:

| Check | Actual result |
| --- | --- |
| GET FormSubmit homepage | HTTP 200; first byte about 0.96 seconds |
| OPTIONS AJAX endpoint from production origin | HTTP 200; about 0.76 seconds; allows origin `*`, POST and Content-Type/Accept |
| HTTP/1.1 IPv4 POST to an invalid recipient, primary edge `188.114.97.0` | TLS completed in 1.35 seconds; request uploaded; no response bytes; timed out after 15.00 seconds |
| URL-encoded POST to an invalid recipient, alternate edge `188.114.96.0` | TLS completed in 0.40 seconds; request uploaded; no response bytes; timed out after 15.01 seconds |

POST stalls reproduce without a valid recipient, without browser CORS enforcement, with a URL-encoded body as well as JSON, and on both resolved IPv4 edges. No explicit CORS or CAPTCHA rejection was observed. This narrows the issue to the service/network path for POST from this test environment; it does **not** establish a global FormSubmit outage or distinguish service-side filtering/backend delay from this environment's network filtering. Increasing the website timeout would not establish acceptance.

The client's next step is to check Inbox, Spam and All Mail for activation or the labelled test. If an activation email arrives, the client can confirm it using FormSubmit's link. If nothing arrives, the next discriminating check is one controlled test of the deployed form from an independent ordinary browser/network; capture its actual response before making further integration changes. Client inbox receipt must be confirmed before calling email delivery operational. No new account, paid service or managed infrastructure is required.

References: [existing GitHub commit](https://github.com/patience9090/divney/commit/5cbcb885969325363832b783a0d844982a1c26ea), [existing Vercel deployment](https://vercel.com/pj20/divney/Ego2krQsDsjynC4ANFkQC72kjZpH), [FormSubmit activation process](https://formsubmit.co/), [AJAX documentation](https://formsubmit.co/ajax-documentation).

## Retry update � 24 December 2026, 15:13 WAT

On the user's explicit request to resend, one more labelled enquiry was submitted through the unchanged production form. This time FormSubmit responded with HTTP 200 and the following JSON:

```json
{"success":"false","message":"This form needs Activation. We've sent you an email containing an 'Activate Form' link. Just click it and your form will be actived!"}
```

The service is reachable on this attempt and explicitly reports that activation is required and that it sent an activation email. This is not acceptance of the enquiry or proof of inbox delivery. The website correctly displayed the activation error and did not show submission success. The client must check deravinglobal@gmail.com, including Spam/All Mail, and click the Activate Form link. Then a separate controlled enquiry and confirmed inbox receipt are still required before email delivery can be called operational.

Retry evidence: drafts/formsubmit-investigation/production-retry-activation.json. The production-live.json and screenshot now record this latest retry rather than the earlier timeout.

Further user-requested retry at 15:18 WAT: one labelled production-form submission timed out at the 15-second limit with net::ERR_ABORTED. No HTTP response or acceptance JSON was received. The UI displayed an error. Evidence: drafts/formsubmit-investigation/production-retry-1518-timeout.json. Inbox delivery remains unconfirmed.
