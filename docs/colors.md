# Meridian brand colors

Extracted from the Meridian homepage. Use these so the presentation follows their brand.

## Primary brand colors

| Role | CSS variable | Hex | Usage |
|------|--------------|-----|--------|
| **Vibrant orange** | `--meridian-orange` | `#FF7A2F` | Signature color: “Get a demo” CTA, gradient bottom, highlight bars, sphere accents |
| **Black** | `--meridian-black` | `#000000` | Logo, main heading, “Check my AI score” button, nav links |
| **White** | `--meridian-white` | `#FFFFFF` | Main background, cards, search bar, text on orange/black buttons |

## Secondary / supporting

| Role | CSS variable | Hex | Usage |
|------|--------------|-----|--------|
| **Dark gray** | `--meridian-dark` | `#222222` | Supporting text, body copy, analysis card text |
| **Light gray** | `--meridian-border` | `#E0E0E0` | Borders, subtle dividers |
| **Muted text** | `--meridian-muted` | `#555555` | Secondary copy, nav |
| **Subtle bg** | `--meridian-bg-subtle` | `#F8F8F8` | Slight depth (e.g. right side of hero) |

## Accent / UI indicators

| Role | CSS variable | Hex | Usage |
|------|--------------|-----|--------|
| **Green** | `--meridian-success` | `#16a34a` | Positive change (+3%, +2%) |
| **Red** | `--meridian-negative` | `#dc2626` | Negative change (-1), alert icon |
| **Light blue / cyan** | `--meridian-accent-cyan` | `#06b6d4` | Small icons (e.g. in orange bar) |

## Gradients

| Role | CSS variable | Usage |
|------|--------------|--------|
| **Hero gradient** | `--meridian-gradient` | Top: white → bottom: Meridian orange (left hero section) |

## In the app

- **Primary CTAs:** `bg-primary text-primary-foreground` (orange, white text).
- **Secondary CTA (black):** `bg-secondary text-secondary-foreground`.
- **Headings / body:** `text-foreground`, `text-muted-foreground`.
- **Background:** `bg-background` (white).
- **Success/negative:** use `--meridian-success` / `--meridian-negative` or chart colors.
