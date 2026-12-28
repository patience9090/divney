# FormSubmit investigation — 24 December 2026

## Finding

The configured workspace recipient is `Deravinglobal@gmail.com`, consistent with the public company email in index.html and corporate data. This establishes consistency, not ownership or mailbox deliverability; the client must confirm the spelling is her mailbox.

The production contact page at https://divney.vercel.app/contact serves an older build (`/assets/index-BHuu-vt1.js`). Its form explicitly says “No form endpoint is configured” and its button says “Prepare Enquiry”. It has no FormSubmit action. The workspace AJAX integration has not reached this production deployment. Production therefore cannot trigger FormSubmit activation through its existing contact form.

## Actual network results

- A clearly labelled authorised diagnostic enquiry was attempted by browser fetch from the production origin to `https://formsubmit.co/ajax/Deravinglobal@gmail.com`. This was a diagnostic request, not a successful submission through the production form.
- Request: POST; `Content-Type: application/json`; `Accept: application/json`; empty `_honey`; no CAPTCHA disabling flag; labelled test subject/message. Recipient address was also used as the test sender; no third party was added.
- Browser result: no HTTP status or response body; after the diagnostic's 30-second limit, AbortController aborted it. Playwright recorded `net::ERR_ABORTED`. Acceptance and activation email dispatch are unconfirmed. No service rejection message was received either.
- Separate direct AJAX POST: curl exit 28, timed out after 30013 milliseconds with zero bytes received. No HTTP status or JSON response.
- Independent OPTIONS preflight: HTTP 200; `Access-Control-Allow-Origin: *`; allowed methods GET, POST, PUT, OPTIONS; allowed headers Content-Type, Accept, X-Requested-With, Application. The chosen request headers match the documented JSON AJAX example. No explicit browser CORS error or CAPTCHA rejection was observed. Preflight alone does not establish POST success.
- Standard form POST to the documented initial activation endpoint also timed out: curl exit 28 after 20004 milliseconds with zero bytes received. No HTTP response or CAPTCHA page was received. No CAPTCHA was bypassed.

Evidence: `drafts/formsubmit-investigation/live-ajax.json` contains the actual browser events and production form markup; `production-contact.png` records the deployed page. No acceptance response has been fabricated.

## Local handling and checks

`src/lib/enquiries.js` already requires HTTP success plus JSON `success: true` or `success: "true"`. It rejects negative flags, invalid JSON, missing flags, HTTP failures and network failures; requests abort after 15 seconds. The contact UI only clears fields and displays success after that function resolves. No success-handling change was needed. `node --test scripts/enquiries.test.mjs`: 5 passed.

## Remaining work

The connected Vercel account exposes only team `pj20` (`team_YXQQFv0PsgjNxobshZAQ193f`). Project lookup for `divney`, including an explicit lookup in that team, returns 404. Production was not changed. Access to the Vercel account/team owning the existing deployment is required to release and test the integration. Do not create a replacement project to work around this.

Once project access is available, deploy the reviewed integration to the existing project, submit one labelled enquiry through its actual form and capture the service response. If recipient activation is requested, the client must open the FormSubmit confirmation email in `Deravinglobal@gmail.com` (including Spam/All Mail) and activate it, then confirm a second test arrives. An anonymous token is optional and becomes available after confirmation. No account, paid service or replacement integration is needed.

References: https://formsubmit.co/ (Send and Confirm); https://formsubmit.co/documentation; https://formsubmit.co/ajax-documentation.

