---
name: Portfolio
description: Personal portfolio for Kellbis Salazar — software programmer apprentice.
colors:
  ground: "#f5f2ed"
  ground-alt: "#ebe7e0"
  rule: "#1a1d21"
  cell-border: "#1a1d21"
  cell-border-light: "rgba(26, 29, 33, 0.2)"
  active: "#066e70"
  active-hover: "#055f63"
  active-lighter: "rgba(6, 110, 112, 0.08)"
  silver-sheen: "rgba(192, 192, 192, 0.15)"
  text: "#1a1d21"
  text-secondary: "rgba(26, 29, 33, 0.72)"
  text-on-dark: "#f5f2ed"
  text-on-active: "#ffffff"
  cell-hover-rule: "#1a1d21"
  copy-success: "#0a6e4a"
  on-dark-accent: "#7dd3d8"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(1rem, 3.5vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0.08em"
    textTransform: "uppercase"
  cartouche:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(0.75rem, 2.5vw, 0.9rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.12em"
    textTransform: "uppercase"
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(0.875rem, 2vw, 0.95rem)"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(0.8rem, 2vw, 0.9rem)"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.04em"
    textTransform: "uppercase"
  meta:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "0.55rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.06em"
    textTransform: "uppercase"
  meta-sm:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "0.6rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.06em"
    textTransform: "uppercase"
  meta-md:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "0.65rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.06em"
    textTransform: "uppercase"
  meta-lg:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.06em"
    textTransform: "uppercase"
  h2-size:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(0.85rem, 2.8vw, 1.1rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "0.08em"
    textTransform: "uppercase"
  brand:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.12em"
    textTransform: "uppercase"
rounded:
  none: "0px"
  rule: "2px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  xxl: "56px"
  xxxl: "72px"
components:
  cell:
    borderWidth: "2px"
    borderColor: "{colors.cell-border}"
    backgroundColor: "{colors.ground}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  cell-hover:
    borderColor: "{colors.active}"
    boxShadow: "inset rgba(192,192,192,0.15) 0 0 0 1px"
  cell-active:
    backgroundColor: "{colors.active}"
    textColor: "{colors.text-on-active}"
  cartouche:
    borderBottom: "1px solid {colors.rule}"
    padding: "{spacing.xs} 0"
    margin: "{spacing.md} 0"
  nav-link:
    fontFamily: "{typography.cartouche.fontFamily}"
    fontSize: "{typography.cartouche.fontSize}"
    fontWeight: 600
    letterSpacing: "0.08em"
    textTransform: "uppercase"
    color: "{colors.text}"
    padding: "{spacing.sm} 0"
    borderBottom: "1px solid transparent"
    transition: "border-color 0.2s ease"
  nav-link-hover:
    borderBottom: "1px solid {colors.active}"
  project-cell:
    border: "2px solid {colors.rule}"
    padding: "{spacing.lg}"
  project-cell-hover:
    borderColor: "{colors.active}"
  button-primary:
    backgroundColor: "{colors.active}"
    textColor: "{colors.text-on-active}"
    padding: "10px 20px"
    minHeight: "44px"
    border: "none"
    fontWeight: 500
  button-primary-hover:
    backgroundColor: "{colors.active-hover}"
  button-secondary:
    border: "1px solid {colors.rule}"
    textColor: "{colors.text}"
    padding: "10px 20px"
    minHeight: "44px"
    backgroundColor: "transparent"
  button-secondary-hover:
    backgroundColor: "{colors.silver-sheen}"
---

## Extensions beyond the ramp

Deliberate live sizes that sit outside the type ramp above (poster and stage
components introduced after the ramp was extracted):

- Poster title 1.3rem, cert plate numeral 2rem, cert caption title 1.25rem,
  research system title clamp(1.17rem, 2.34vw, 1.53rem), research "all" link
  1.35rem, about statement clamp(1.05rem, 2.5vw, 1.3rem).
- Functional text floors at meta-lg (0.7rem) or above; the smaller meta
  steps are for non-functional decoration only.

Dark mode is intentionally out of scope: the site ships one light ground.
The text-bearing tokens above are contrast-safe values — active clears
4.5:1 on both grounds and under white text; active-hover, text-secondary,
and copy-success clear 4.5:1 in the pairings the CSS uses them.

## Data Fields

### projects.data.js

Fields stored for future implementation (not yet rendered):

- `imageCard` — mobile screenshot of each project
- `imageBackground` — desktop/banner screenshot of each project (currently used as card background)
- `bgColor` — solid color or gradient used as loading placeholder for card backgrounds

### previewMe.data.js

- `socialMediaLinks.gitHubProfile` — single GitHub profile URL (currently used via `previewContentMeSocialMediaBox`)
