---
name: Love Letter — Overseas Standalone Site
description: A free online love letter maker — romantic, elegant, hand-lettered feel
colors:
  rose: "#e07a8e"
  rose-light: "#f5d6dd"
  rose-pale: "#fce8ed"
  rose-deep: "#c26176"
  cream: "#fdf6f3"
  warm-white: "#fffaf8"
  charcoal: "#2d1b1b"
  text: "#4a2c2c"
  text-muted: "#8c6a6a"
  gold: "#d4a373"
  gold-light: "#f0d5b0"
  shadow: "rgba(180, 80, 100, 0.12)"
typography:
  display:
    fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2.6rem, 6vw, 4.2rem)"
    fontWeight: 700
    lineHeight: 1.2
  headline:
    fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif"
    fontSize: "2.2rem"
    fontWeight: 700
    lineHeight: 1.3
  title:
    fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif"
    fontSize: "1.2rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    letterSpacing: "0.5px"
rounded:
  sm: "10px"
  md: "16px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  xl: "80px"
components:
  button-primary:
    backgroundColor: "{colors.rose}"
    textColor: "#fff"
    rounded: "{rounded.md}"
    padding: "14px 32px"
  button-primary-hover:
    backgroundColor: "{colors.rose-deep}"
    rounded: "{rounded.md}"
  button-secondary:
    backgroundColor: "{colors.warm-white}"
    textColor: "{colors.rose-deep}"
    rounded: "{rounded.md}"
    border: "2px solid {colors.rose-light}"
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.rose-deep}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  card:
    backgroundColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
    boxShadow: "0 4px 24px rgba(0,0,0,0.04)"
  input:
    backgroundColor: "{colors.warm-white}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    border: "2px solid #eee"
    padding: "14px 16px"
  input-focus:
    borderColor: "{colors.rose}"
    boxShadow: "0 0 0 4px rgba(224, 122, 142, 0.10)"
    backgroundColor: "#fff"
  nav:
    backgroundColor: "rgba(253, 246, 243, 0.88)"
    textColor: "{colors.text}"
    rounded: "0"
    height: "auto"
---

# Design System: The Velvet Note

## 1. Overview

**Creative North Star: "The Velvet Note"**

A love letter should feel like one — warm, personal, tactile. The Velvet Note design system translates the texture of handwritten correspondence into screen: cream paper backgrounds, rose-ink accents, gentle shadows that suggest a stack of letters, and typography that pairs editorial serif warmth with clean sans readability.

This system explicitly rejects anything that breaks the romantic illusion: no cartoon decorations, no blinking animations, no cold tech interfaces. Every pixel serves the feeling of opening a letter.

**Key Characteristics:**
- Warm cream-and-rose palette with soft contrast
- Editorial serif headlines with clean sans body text
- Gentle elevation through soft shadows, not harsh layers
- Rounded but not pill-shaped elements (16px radius max)
- Minimalist elegance: decoration is purposeful, not ornamental
- Content breathes — spacing varies for rhythm, not identical padding

## 2. Colors: The Rose-Ink Palette

The palette is anchored by a warm cream base and rose accents, inspired by vintage letter paper and rose ink. Chroma stays moderate — high-saturation colors would break the gentle mood.

### Primary
- **Rose** (#e07a8e / oklch(68% 0.12 10)): The signature accent. Used for CTA buttons, links, decorative borders. Applied sparingly — its rarity is its power.
- **Rose-Deep** (#c26176 / oklch(58% 0.11 10)): Hover states, brand text, stronger emphasis.

### Neutral
- **Cream** (#fdf6f3 / oklch(97% 0.006 30)): Page background. A tinted warm off-white.
- **Warm White** (#fffaf8 / oklch(99% 0.003 30)): Card backgrounds, elevated surfaces. Near-white with a blush-warm tilt.
- **Charcoal** (#2d1b1b / oklch(25% 0.02 20)): Primary text on hero, headings. A warm near-black.
- **Text** (#4a2c2c / oklch(35% 0.025 20)): Body text. Dark brown-rose.
- **Text Muted** (#8c6a6a / oklch(50% 0.03 20)): Secondary text, metadata, placeholders.

### Accent
- **Gold** (#d4a373 / oklch(72% 0.08 70)): Warm accent for footer links, decorative highlights.
- **Rose-Light** (#f5d6dd) & **Rose-Pale** (#fce8ed): Background tints for badges, feature notes, subtle highlights.

### Named Rules
**The Rarity Rule.** The primary rose accent appears on ≤10% of any section. Its restraint is what makes it read as romantic rather than saccharine. When rose appears, it should feel intentional.

**The Warm-White Default Rule.** Elevated surfaces (cards, modals) use warm white, not pure white (#fff). Pure white reads clinical; warm white reads like paper.

## 3. Typography

**Display Font:** Playfair Display (700) — editorial serif with high contrast
**Body Font:** Inter (400/500/600) — clean, modern sans
**Script Font:** Great Vibes (cursive) — for signatures/brand wordmark

**Character:** The pairing of Playfair Display's sharp serifs with Inter's clean warmth creates a "personal but legible" voice. Like a love letter written in beautiful handwriting but printed on clean paper.

### Hierarchy
- **Display** (700, clamp(2.6rem, 6vw, 4.2rem), 1.2): Hero heading only. Gradient treatment (rose to rose-deep) for the emphasized span.
- **Headline** (700, 2.2rem, 1.3): Section headings. Always Playfair Display.
- **Title** (600, 1.0–1.2rem, 1.4): Card titles, feature names. Playfair Display.
- **Body** (400, 1rem, 1.7): Paragraphs, descriptions. Inter, max-width 65–75ch. Color uses text (#4a2c2c) or text-muted (#8c6a6a) for secondary content.
- **Label** (600, 0.7–0.85rem, 1.2, 0.5px letter-spacing): Badges, step labels, form labels. Uppercase when used as step badges.

## 4. Elevation

The system uses soft shadows for depth, not tonal layering. Shadows are subtle — enough to suggest a stack of letter papers, not a material UI.

### Shadow Vocabulary
- **Card at rest** (`0 4px 24px rgba(180, 80, 100, 0.12)` or `rgba(0,0,0,0.04)`): Default surface elevation.
- **Card hover** (`0 8px 36px rgba(224, 122, 142, 0.10)`): Raised state on interactive cards.
- **Button** (`0 4px 18px rgba(224, 122, 142, 0.35)`): CTA buttons with rose glow.
- **Button hover** (`0 8px 30px rgba(224, 122, 142, 0.45)`): Elevated CTA on interaction.

### Named Rules
**The Stack Rule.** Surfaces have one layer of shadow at rest. Hover elevates the shadow. Two layers of shadow (card-within-card) are forbidden — nested cards are never the right answer.

## 5. Components

### Buttons
- **Shape:** Rounded but not pill (50px border-radius as default)
- **Primary:** Linear gradient rose→rose-deep, white text, 14px 32px padding. Shadow glows rose.
- **Hover:** TranslateY(-2px), shadow intensifies. All transitions use cubic-bezier(0.22, 1, 0.36, 1) for a natural ease-out.
- **Secondary:** Warm white background, rose-deep text, 2px rose-light border. Hover: rose-pale background.
- **Ghost:** Transparent, rose-deep text, minimal padding. Hover: rose-pale background.
- **Small variant:** 10px 20px padding, 0.875rem font.

### Cards / Containers
- **Corner Style:** 16px radius (--radius)
- **Background:** Warm white (#fffaf8) or pure white
- **Shadow Strategy:** Soft ambient at rest, elevated on hover
- **Border:** 1px solid rgba(224, 122, 142, 0.06–0.08) — barely perceptible, provides edge definition
- **Internal Padding:** 40px 36px (form card), 32px 24px (feature cards), 28px 16px (step items)

### Inputs / Fields
- **Style:** 2px soft border (#eee), warm white background, 14px 16px padding, 10px radius
- **Focus:** Rose border, 4px rose-tinted glow (rgba(224, 122, 142, 0.10)), background shifts to white
- **Textarea:** Min-height 200px, vertical resize, line-height 1.7

### Navigation
- **Style:** Fixed top bar, translucent cream background with 12px backdrop-blur
- **Brand:** Great Vibes script font, 1.5rem, rose-deep color, heart icon
- **Links:** Inter 500, 0.9rem. Hover: rose-deep.
- **Mobile:** Non-button links hidden at ≤768px.

### Step Guide (How It Works)
- **Layout:** Horizontal row on desktop, arrow-connected. Column layout on mobile.
- **Cards:** Small white cards (max-width 200px), centered text, 28px padding, 16px radius
- **Icons:** SVGs at 32px for steps 2-4 (button shape, QR code, phone scan)

## 6. Do's and Don'ts

### Do:
- **Do** use the rose palette sparingly — one accent per section is enough
- **Do** vary spacing between sections for rhythm; don't make every section identical
- **Do** use Playfair Display for headings and Inter for body text
- **Do** keep line length between 65–75ch for body paragraphs
- **Do** use soft shadows for elevation; avoid harsh or dark shadows
- **Do** prefer warm white (#fffaf8) over pure white (#fff)
- **Do** use the cubic-bezier(0.22, 1, 0.36, 1) ease curve for all interactive transitions

### Don't:
- **Don't** use gradient text anywhere except the hero H1 span
- **Don't** use cartoon elements, bright blinking colors, or children's card style
- **Don't** use glassmorphism (backdrop-blur overlays) as decoration — it's only for the letter card on view.html
- **Don't** use side-stripe borders (border-left/right > 1px as accent)
- **Don't** use pure black (#000) anywhere — tint all neutrals warm
- **Don't** use bounce or elastic easing curves — stick to exponential ease-out
- **Don't** animate CSS layout properties
- **Don't** use identical card grids repeated without visual variation
- **Don't** restate headings or repeat section titles in body copy — every word earns its place
- **Don't** use em dashes — use commas, colons, or periods instead
