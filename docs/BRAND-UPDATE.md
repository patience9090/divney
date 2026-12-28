# Final brand colour and hero image update

24 December 2026

The supplied Burgundy Office Collaboration image is now the full-width homepage hero. Its WebP is 106,302 bytes at the original 1840 ? 855 dimensions. The preload and high-priority image source use the new asset; the previous corporate hero asset and active references are removed. Localised responsive shading protects text readability while leaving the right-hand image subjects visible.

The six confirmed brand colours are centralised in `src/brand-tokens.css`. Burgundy headings, deep-burgundy navigation/footer, ivory content surfaces and glossy orange primary buttons apply across all ten routes. Button text uses deep burgundy to achieve 6.12:1 contrast on orange. Existing logo, copy, typography, spacing, section order and animations are retained.

Production preview testing exposed clean URLs returning the homepage's pre-rendered HTML. `scripts/prerender.mjs` now also emits clean-URL HTML files for local preview, and `vercel.json` maps each known route to its matching pre-rendered page. This removes direct-navigation hydration warnings.

## Verification

- Production build passes.
- Nine enquiry/brand tests pass, including text and control contrast checks.
- Ten routes, 264 internal links and 23 asset references verified.
- All ten routes tested in headless Microsoft Edge at 375, 768, 1024, 1440 and 1920px. No horizontal overflow or page errors.
- Desktop dropdown/Escape, mobile menu/Escape, solid scrolling navigation, hero program CTA, FAQ expand/collapse, enquiry validation/focus and testimonial carousel checked.
- Screenshots with both reduced motion and normal hero motion captured in `drafts/brand-review/` (excluded from production).
- No lint or type-check commands/configuration exist in this JavaScript repository. Vite successfully compiles the JavaScript/JSX and CSS; no separate lint/type-check result is claimed.

## Review

Local built-site preview: http://127.0.0.1:4173/

Screenshots: `drafts/brand-review/home-1440.png`, `drafts/brand-review/home-375.png`, plus 768/1024/1920 variants and services/contact/footer views.

The connected Vercel team `pj20` cannot access the `divney` project (404). A hosted review deployment is pending the correct project connection or a chosen separate review destination. No production deployment, push or domain changes were performed.
