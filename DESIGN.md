# Design

## Direction

**THESIS:** Trust is built through visible routine, not promises — the page shows what a visit looks like (report, checklist, walk) instead of just claiming "cuidado".

**OWN-WORLD:** Photo-led editorial register, inherited from the approved `base` reference. Deep ink blue structures the page; electric blue drives action; citric yellow marks memorable care moments. The high-energy palette is balanced by candid, warm pet-care photography and generous pale-blue space.

**STORY:** A tutor in Grande São Paulo who travels or works long hours sees Sylvia's in-home care approach, understands the pet stays home instead of going to a hotel/creche, and messages her on WhatsApp.

**FIRST VIEWPORT:** Left-aligned headline + subline, electric-blue WhatsApp CTA, Instagram secondary CTA, right-side rounded-arch photo of Sylvia with pets, with a citric care-note circle.

**FORM:** Brief-pinned direction — the user supplied the palette, slogan, and full section structure up front, so no concept-seed roll was run (per `new-work.md`, "a user- or brief-pinned direction beats the roll, always").

## Palette

Approved base palette: ink blue structure, electric blue action and citric yellow highlights.

| Token | Hex | Role |
|---|---|---|
| `--background` | `#F6F7FF` | Pale blue paper — dominant field |
| `--foreground` | `#101F46` | Deep ink — text, structure and dark timeline |
| `--primary` | `#426CFF` | Electric blue — CTA/action |
| `--primary-strong` | `#3158DF` | Electric blue hover/active |
| `--on-primary` | `#FFFFFF` | Text on primary — ~4.34:1; buttons use bold/semibold weight to stay legible |
| `--card` | `#FFFFFF` | Card surfaces |
| `--muted` | `#DBE3FF` | Soft blue section backgrounds |
| `--acid` | `#D6FF58` | Citric yellow highlight/note moments |
| `--muted-foreground` | `#526387` | Secondary text |
| `--border` | `#C8D3FA` | Dividers, card borders |

## Typography

- **Display/headings:** Paytone One — `--font-paytone-one`, graphic and friendly without becoming childish.
- **Body:** DM Sans — `--font-dm-sans`, direct and highly legible.

## Components

- `site-header` — sticky, translucent-on-scroll, WhatsApp CTA always visible, hamburger nav under `md`.
- `hero` — split layout, rounded-arch Sylvia/pets photograph and citric care-note circle.
- `about-section` — real portrait (`sylvia-portrait.png`), circular frame, paw-glyph badge.
- `services-section` — four alternating photo-and-copy editorial panels (Visitas, Passeios, Monitoramento, Medicamentos).
- `benefits-section` — 4-item icon list on muted background.
- `how-it-works-section` — dark-ink 4-step numbered flow with citric nodes and a connecting line on large screens.
- `testimonials-section` — **honest placeholder** (dashed-border empty-state cards), no fabricated quotes; swap in real depoimentos as Sylvia collects them.
- `faq-section` — accessible accordion (single-open, `aria-expanded`/`aria-controls`, keyboard-operable).
- `site-footer` — terracota CTA band + slim legal bar.

Icons are custom line-art SVGs in `icons.tsx` (no emoji, no external icon package for the signature marks), consistent stroke width, single paw-print signature mark (`PawGlyph`).

## Known placeholders (replace when real content exists)

- **Gallery:** four demonstrative pet images, visibly marked for replacement by real care records.
- **Testimonials:** structural placeholder only — no real pet-sitting depoimentos on hand yet.
- **Pricing:** intentionally absent — site defers to WhatsApp contact, per `PRODUCT.md`.

## Accessibility & responsiveness notes

- All interactive targets ≥44px min-height/width (header CTA, buttons, nav links).
- Visible focus rings (`focus-visible:outline`) on every link/button.
- FAQ accordion uses proper `aria-expanded`/`aria-controls`/`role="region"` wiring.
- `prefers-reduced-motion` respected globally (see `globals.css`).
- Verified responsive at desktop (1440px) via live browser check; mobile/tablet breakpoints (`sm:`/`lg:`) follow the same grid/flex-stacking patterns already verified in production on the `fatima` sibling project.
