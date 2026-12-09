---
name: Portfolio
description: Personal portfolio for Kellbis Salazar — software programmer apprentice.
colors:
  ground: "#f5f2ed"
  ground-alt: "#ebe7e0"
  rule: "#1a1d21"
  cell-border: "#1a1d21"
  cell-border-light: "rgba(26, 29, 33, 0.2)"
  active: "#0a9396"
  active-hover: "#087b7e"
  active-lighter: "rgba(10, 147, 150, 0.08)"
  silver-sheen: "rgba(192, 192, 192, 0.15)"
  text: "#1a1d21"
  text-secondary: "rgba(26, 29, 33, 0.6)"
  text-on-dark: "#f5f2ed"
  text-on-active: "#ffffff"
  cell-hover-rule: "#1a1d21"
  copy-success: "#16c47f"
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
  xxl: "48px"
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
  tech-badge:
    border: "1px solid {colors.rule}"
    padding: "{spacing.md}"
    backgroundColor: "{colors.ground}"
  tech-badge-hover:
    borderColor: "{colors.active}"
    backgroundColor: "{colors.active-lighter}"
  project-cell:
    border: "2px solid {colors.rule}"
    padding: "{spacing.lg}"
  project-cell-hover:
    borderColor: "{colors.active}"
  button-primary:
    backgroundColor: "{colors.active}"
    textColor: "{colors.text-on-active}"
    padding: "6px 14px"
    border: "none"
    fontWeight: 500
  button-primary-hover:
    backgroundColor: "{colors.active-hover}"
  button-secondary:
    border: "1px solid {colors.rule}"
    textColor: "{colors.text}"
    padding: "6px 14px"
    backgroundColor: "transparent"
  button-secondary-hover:
    backgroundColor: "{colors.silver-sheen}"
  study-card:
    border: "2px solid {colors.rule}"
    padding: 0
    overflow: "hidden"
  year-tag:
    backgroundColor: "{colors.rule}"
    textColor: "{colors.text-on-dark}"
    fontFamily: "{typography.cartouche.fontFamily}"
    fontSize: "0.7rem"
    letterSpacing: "0.08em"
    padding: "2px 10px"
---

## Data Fields

### projects.data.js

Fields stored for future implementation (not yet rendered):

- `imageCard` — mobile screenshot of each project
- `imageBackground` — desktop/banner screenshot of each project (currently used as card background)
- `bgColor` — solid color or gradient used as loading placeholder for card backgrounds
- `projectTechIcons` — icon mappings for technology tags (currently rendered as plain text)

### previewMe.data.js

- `socialMediaLinks.gitHubProfile` — single GitHub profile URL (currently used via `previewContentMeSocialMediaBox`)
