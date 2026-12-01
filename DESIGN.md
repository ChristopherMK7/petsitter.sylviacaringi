# Design

## Direction

**THESIS:** Trust is built through visible routine, not promises — the page shows what a visit looks like (report, checklist, walk) instead of just claiming "cuidado".

**OWN-WORLD:** Warm editorial register from the user-approved `paleta.md`: cream paper, coffee-brown structure, terracotta action. No secondary accent: the pet photography carries the remaining color. (The earlier ink-blue/electric-blue/citric palette is kept in `palettes/azul-tinta.css` with revert steps.)

**STORY:** A tutor in Grande São Paulo who travels or works long hours sees Sylvia's in-home care approach, understands the pet stays home instead of going to a hotel/creche, and messages her on WhatsApp.

**FIRST VIEWPORT:** Left-aligned headline + subline, electric-blue WhatsApp CTA, Instagram secondary CTA, right-side rounded-arch photo of Sylvia with pets, with a citric care-note circle.

**FORM:** Brief-pinned direction — the user supplied the palette, slogan, and full section structure up front, so no concept-seed roll was run (per `new-work.md`, "a user- or brief-pinned direction beats the roll, always").

## Palette

Approved palette (`paleta.md`, 60/30/10). Alternative kept at `palettes/azul-tinta.css`.

| Token | Hex | Role |
|---|---|---|
| `--background` | `#FAF6F0` | Creme Areia, dominant field (60%) |
| `--foreground` | `#2C201C` | Café Profundo, text, structure, dark timeline (30%) |
| `--primary` | `#C05C3D` | Terracota, CTA fills and accents (10%) |
| `--primary-strong` | `#A44A2E` | Hover/active fill and terracotta used as text (about 5:1 on cream) |
| `--on-primary` | `#FFFFFF` | Text on primary, about 4.3:1: keep bold/semibold or large |
| `--card` | `#FFFCF8` | Card surfaces |
| `--muted` | `#EFE6D8` | Soft sand section backgrounds |
| `--acid` | `#F1E0C5` | Sand highlight (token name inherited from the blue palette) |
| `--muted-foreground` | `#6B5A52` | Secondary text (about 6:1 on cream) |
| `--border` | `#E2D5C3` | Dividers, card borders |

Plain `--primary` (`#C05C3D`) is about 4:1 on cream: use it for fills and hover states, `text-primary-strong` for text.

## Typography

- **Display/headings:** Fraunces (variable, weight 600) — `--font-fraunces`, warm serif that fits the calm, in-home tone. Previously Paytone One.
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

- **Gallery:** four free animal-only photos from Unsplash (Unsplash License, no attribution required), captioned as illustrative, to be replaced by real care records. Files: `public/images/care/galeria-*.jpg`.
- **Sylvia + pets images** (`sylvia-hero.png`, `visitas.png`, `passeios.png`, `monitoramento.png`, `saude.png`) are the user's own generated images and stay as they are.
- **Testimonials:** structural placeholder only — no real pet-sitting depoimentos on hand yet.
- **Pricing:** intentionally absent — site defers to WhatsApp contact, per `PRODUCT.md`.

## Accessibility & responsiveness notes

- All interactive targets ≥44px min-height/width (header CTA, buttons, nav links).
- Visible focus rings (`focus-visible:outline`) on every link/button.
- FAQ accordion uses proper `aria-expanded`/`aria-controls`/`role="region"` wiring.
- `prefers-reduced-motion` respected globally (see `globals.css`).
- Verified responsive at desktop (1440px) via live browser check; mobile/tablet breakpoints (`sm:`/`lg:`) follow the same grid/flex-stacking patterns already verified in production on the `fatima` sibling project.
