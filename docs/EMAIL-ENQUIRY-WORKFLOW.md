# Email enquiry composition

The enquiry form prepares a draft for the visitor to send manually. It does not deliver email or call a form submission service.

- **Send via Gmail** validates required name, email, service/programme, message and consent, then opens Gmail in a new tab with opener isolation.
- **Use another email app** performs the same validation before following a `mailto:` link.
- Recipient: `deravinglobal@gmail.com`.
- Subject: `New Website Enquiry`.
- Both drafts include labelled name, email, optional phone, selected service/programme, message and consent, separated by appropriate line breaks. The optional phone is shown as `Not provided` when empty.
- Subject and body are URL-encoded; special characters, Unicode, emoji and message line breaks are preserved.
- Form values remain available after opening a draft. No delivered/sent confirmation is displayed.
- The exact instruction below the primary button is: “Your email application will open with your enquiry ready to send.”

No Formspree endpoint or other automatic delivery service is configured. The previous FormSubmit endpoint, fetch logic, timeout, token setting, honeypot and activation requirements have been removed. Consent and privacy copy describe email composition, not delivery. No API key, backend, database or subscription has been added.

## Verification

Automated checks cover enquiry validation, equivalent Gmail/mailto drafts, Unicode and reserved-character encoding, optional fields and maximum message length. Browser checks inspect the generated URLs, block invalid details and verify that form values remain available after opening a draft.

These checks do not submit an enquiry or verify delivery to an inbox. The visitor must review and send the draft in their chosen application. No test email is sent by the website.
