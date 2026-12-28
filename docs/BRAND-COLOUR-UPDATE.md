# Burgundy and glossy orange — delivery notes

Applied the confirmed palette across the existing website. Layout, typography, spacing, routes, content, responsive rules and animation behaviour are retained. Production has not been deployed.

## Palette and usage

| Token | Confirmed colour | Usage |
|---|---|---|
| --brand-burgundy | #800020 | Headings, links, secondary buttons, focused controls, featured panels |
| --brand-deep-burgundy | #4A0018 | Navigation, footer, dark feature section, hero overlay, primary button text |
| --brand-orange | #FF7900 | Primary actions, active indicators, decorative accents and timeline connector |
| --brand-light-orange | #FFAA45 | Restrained button gloss, light accents and dark-surface hover states |
| --brand-ivory | #FFF8F2 | Main content background and supporting text on dark surfaces |
| --brand-white | #FFFFFF | Cards, form fields and dark-surface headings |

src/brand-tokens.css is the central palette. Derived surfaces, borders, muted text, gradients and overlay opacity use the six base colours through CSS variables and color-mix. Small labels on ivory use burgundy rather than orange to maintain text contrast. Primary button gloss uses deep burgundy text throughout both gradient endpoints.

## Updated files and surfaces

- src/brand-tokens.css: palette and semantic tokens.
- src/brand-theme.css: shared colour treatment across buttons, header/dropdowns/mobile navigation, hero text, dark sections/footer, cards, forms, focus/error/disabled states, FAQs, carousel and timeline.
- src/corporate.css, src/corporate-hero.css and src/experience.css: old hardcoded colour values replaced by tokens without changing layout or motion declarations.
- Retired stylesheets (styles.css, dark-theme.css, premium-polish.css, layout-system.css, results.css, about-portraits.css) also reference the palette rather than leaving older brand colours in source. They remain unimported.
- src/main.jsx: loads tokens before existing styles and colour finish afterward.
- drafts/timeline-preview.jsx: internal timeline uses the same branding; publication approval remains unchanged.
- index.html: browser theme colour is deep burgundy.
- scripts/brand-assets.py: existing code-drawn sharing card regenerated using the central palette. public/deravin-social.png keeps its original wording, type and arrangement.
- scripts/brand-colours.test.mjs and package.json: palette, token and contrast checks included with existing tests.

Existing conference and approved founder photograph files remain byte-for-byte unchanged. During the colour update, a concurrent workspace edit selected /images/deravin-burgundy-collaboration.webp (106,302 bytes) as the hero and updated its preload/test reference. That edit was retained; the image file was not altered by this colour implementation. Its burgundy left field and orange/neutral corporate composition were inspected directly. No image filters, face edits, skin-tone changes or clothing changes were applied. The hero is tinted through a separate overlay; its right edge stays lightly overlaid on desktop. The tablet overlay keeps a readable background behind the text. Header translucency keeps white navigation readable over a bright photo and still transitions to a solid deep burgundy when scrolling.

The existing logo design and logo/favicon image files are retained, as requested, pending the client’s new logo. Historical colour pixels inside those retained logo files are the intentional exception to the source-colour cleanup; the live wordmark design is unchanged and its CSS accent follows the new palette. No replacement logo was introduced.

## Verification

- Production build: passed; 10 pages pre-rendered.
- Existing route/content tests: passed; 10 routes, 264 internal link references and 23 asset references.
- Five enquiry-adapter tests: passed.
- Four palette/contrast tests: passed; all six colours, no hardcoded hex/RGB in component stylesheets, no undefined active tokens, normal text/button contrast and non-text border/focus contrast checked.
- Selected contrast results: burgundy on ivory 10.30:1; deep burgundy on orange 6.12:1; deep burgundy on the light-orange gloss 8.50:1; ivory on deep burgundy 15.30:1. Overlay checks include a worst-case white photograph behind the text. These token-level checks do not replace a rendered-page accessibility audit.
- Existing application/component JavaScript, content and photograph files were checked against the before-colour backup. The only component difference is the concurrent hero-image source selection noted above; the colour implementation changes stylesheet imports in main.jsx.
- Responsive geometry and animation declarations were retained; CSS compiles successfully.
- No TypeScript configuration or configured lint command exists in this JavaScript project. No TypeScript or ESLint result is claimed.
- Browser access host remains unavailable. Desktop/tablet/mobile screenshots, computed-style inspection and visual sign-off remain pending; no rendered-browser review or console test is claimed.

## Preview

Local preview: http://localhost:5173 while the existing dev server is running. No hosted preview or production deployment was created. Review the colour update before any production release.

Source/assets snapshot: .backup/before-brand-colours.zip.
