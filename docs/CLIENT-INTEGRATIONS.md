# Optional client integrations

Book details and booking links are configured independently through Vite environment variables. Leave optional values blank until the client supplies approved details.

## Book showcase

The book showcase is visible by default with the approved title and subtitle artwork. “Get her book” opens a prefilled Gmail draft to the DVG team asking to join the waitlist and requesting availability and purchase details.

- `VITE_BOOK_COVER_IMAGE`: optional public image path (for example, `/images/book-cover.jpg`) or HTTPS image URL. If blank, the title and subtitle are styled as a cover.
- `VITE_BOOK_TITLE`: optional official title override.
- `VITE_BOOK_DESCRIPTION`: optional approved subtitle override.
- `VITE_BOOK_PURCHASE_URL`: leave blank until an official purchase page is supplied; the current CTA uses email.

Add any supplied overrides to the deployment environment and rebuild the site.

## Book a Call

The “Book a Call with Lady Gee” buttons open `https://calendly.com/deravinglobal/30min` in a new tab by default. Set `VITE_BOOK_CALL_URL` to another approved HTTPS calendar page to override it.

Add any overrides to the deployment environment and rebuild the site. No booking account, database or site-side booking maintenance is needed.
