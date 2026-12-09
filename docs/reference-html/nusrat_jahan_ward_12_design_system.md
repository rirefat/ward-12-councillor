---
name: "Ward 12 Community Editorial"
description: "Warm, documentary-editorial design system for Nusrat Jahan, fictional Community Development Advocate in Ward 12, Dhaka."
---

## Overview

Ward 12 Community Editorial is an independently art-directed civic storytelling system built around warmth, approachability, and documentary authenticity. Rather than a loud, corporate-blue campaign aesthetic, it pairs unhurried editorial typography with generous warm-cream breathing room, forest-green civic accents, and natural-light neighborhood photography.

The target audience spans Ward 12 residents—parents, students, shopkeepers, and elders—reading on both mobile phones and desktop screens in English and Bangla. Every surface should feel like a thoughtfully printed neighborhood journal: personal, grounded, and inviting participation.

**Do's and Don'ts:**
- **Do** use warm cream (`#F7F5EF`) as the primary ground and beige (`#E9E4D8`) for tonal section shifts and subtle cards.
- **Do** use Instrument Sans for clean, authoritative civic headlines and section titles, paired with Plus Jakarta Sans for all navigation, metadata, and body copy.
- **Do** frame photography in clean, uncropped editorial proportions with gentle rounded corners or crisp hairline edges, prioritizing natural faces and documentary scenes.
- **Don't** use corporate blues, heavy drop shadows, neon glows, uppercase eyebrow chips on every element, or `border-l-4` accent stripes.
- **Don't** use `backdrop-blur` or glassmorphic overlays; keep headers and cards tactile, matte, and grounded.

## Colors

The palette anchors on five core tones: Forest Green (`#245B45`) for primary actions and civic focus, Warm Cream (`#F7F5EF`) as the paper-like canvas, Beige (`#E9E4D8`) for secondary tonal surfaces, Charcoal (`#292D2A`) for high-legibility ink, and Muted Olive (`#8A927C`) for understated borders and quiet metadata. Text-bearing muted roles step down to `secondary-40` (`#59614D`) to guarantee WCAG AA contrast against Warm Cream and Beige.

```yaml
colors:
  forest-green: "#245B45"
  warm-cream: "#F7F5EF"
  beige: "#E9E4D8"
  charcoal: "#292D2A"
  muted-olive: "#8A927C"
  primary-30: "#17503B"
  primary-40: "#326852"
  primary-90: "#B5EFD2"
  secondary-40: "#59614D"
  beige-80: "#CBC6BB"
  light:
    primary: "#245B45"
    on-primary: "#FFFFFF"
    primary-container: "#B5EFD2"
    on-primary-container: "#002115"
    secondary: "#59614D"
    on-secondary: "#FFFFFF"
    surface: "#F7F5EF"
    surface-container-low: "#FEFCF6"
    surface-container: "#E9E4D8"
    surface-container-high: "#E4E2DD"
    on-surface: "#292D2A"
    on-surface-variant: "#59614D"
    outline: "#8A927C"
    outline-variant: "#CBC6BB"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#410002"
```

## Typography

A clean, modern civic typography hierarchy pairs **Instrument Sans** for crisp, authoritative headlines and section titles with **Plus Jakarta Sans** for readable body copy, Bangla/English bilingual UI controls, and factual project metadata. Line lengths stay between 45 and 70 characters for comfortable reading.

```yaml
typography:
  display-lg:
    fontFamily: "Instrument Sans"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 54px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Instrument Sans"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.4px
  display-md:
    fontFamily: "Instrument Sans"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Instrument Sans"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Instrument Sans"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Instrument Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.1px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

The layout uses a 12-column editorial grid with a max container width of `1280px` on desktop, collapsing naturally to a single-column vertical flow on mobile (`320px–767px`) where photography leads and headlines stay scannable. A strict `4px` / `8px` spacing scale creates generous editorial whitespace between sections (`64px`–`96px`) and calm internal card padding (`24px`–`32px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is expressed through **tonal layers** and **low-contrast hairline outlines** (`outline-variant`) rather than drop shadows. Warm Cream (`#F7F5EF`) forms the base sheet, Beige (`#E9E4D8`) anchors editorial callouts and participation bands, and `surface-container-low` (`#FEFCF6`) lifts interactive form fields and story cards gently without visual clutter.

## Shapes

Corner radii are restrained and tactile: subtle `4px` to `8px` radii for editorial photographs, input fields, and cards, and pill (`9999px`) or soft `6px` radii for primary buttons and language toggles.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried, quiet, and organic—like turning a page in a neighborhood journal. Interactive links use understated underline transitions, gallery photographs reveal softly on hover via subtle scale and opacity shifts, and section transitions never scroll-jack or distract. All animations respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  image-reveal:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  section-enter:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, grounded, neighborly, and factual. Speaks in first person ("I", "our neighborhood") without grandstanding, campaign slogans, or buzzwords.
- **Capitalisation:** Sentence case for body copy, navigation links, and form labels; editorial title case or sentence case for Playfair Display headlines.
- **Transparency:** Every fictional candidate detail, community project, and story is clearly labeled as a fictional sample / demo.
- **Button and action labels:** Clear verb phrases ("Read My Story", "Share a Suggestion", "Send Message").
- **Numbers and dates:** Clean, consistent date formatting (e.g., `October 2026`, `March 14, 2026`) with `tabular-nums` where appropriate.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
