---
name: Portfolio
description: Personal portfolio for Kellbis Salazar — software developer and technical researcher.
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
  hero-headword:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(2.2rem, 6vw, 4.2rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "0.04em"
    textTransform: "uppercase"
  section-head:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(1rem, 2.6vw, 1.35rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.12em"
    textTransform: "uppercase"
  project-name:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(1rem, 2.2vw, 1.4rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.06em"
    textTransform: "uppercase"
  research-title:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(1.15rem, 2.4vw, 1.55rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.02em"
  research-count:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.04em"
  research-all:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.05em"
    textTransform: "uppercase"
  contact-headword:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(2rem, 7vw, 5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
    textTransform: "uppercase"
  contact-mail:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(1rem, 2.6vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.02em"
  plate-numeral:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(1.4rem, 7cqw, 2.6rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.08em"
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
  field:
    position: "fixed, full viewport, behind the page"
    surface: "WebGL fbm contour lines, one teal binding contour, paper grain"
    motion: "scroll translates the field monotonically; velocity widens the warp; pointer proximity bends locally; no idle drift"
  nav:
    position: "sticky top"
    background: "color-mix(in srgb, ground 88%, transparent)"
    borderBottom: "1px solid {colors.cell-border-light}"
    backdropFilter: "blur(8px)"
  nav-link:
    fontFamily: "{typography.meta-lg.fontFamily}"
    fontSize: "{typography.meta-lg.fontSize}"
    fontWeight: 600
    letterSpacing: "0.08em"
    textTransform: "uppercase"
    color: "{colors.text}"
    padding: "{spacing.sm} 0"
    borderBottom: "1px solid transparent"
    transition: "border-color 0.2s ease, color 0.2s ease"
  nav-link-hover:
    borderBottom: "1px solid {colors.active}"
    color: "{colors.active}"
  lang-switch:
    border: "1px solid {colors.rule}"
    buttons: "ES / EN, uppercase, 32px min height"
    active: "background {colors.active}, color {colors.text-on-active}"
  sheet:
    background: "color-mix(in srgb, ground 94%, transparent)"
    borderLeft: "1px solid {colors.cell-border-light}"
    borderRight: "1px solid {colors.cell-border-light}"
    padding: "0 {spacing.xxl}"
  section-head:
    borderBottom: "1px solid {colors.rule}"
    paddingBottom: "{spacing.sm}"
    marginBottom: "{spacing.xxl}"
    heading: "Space Grotesk 700 uppercase, section-head ramp"
    number: "meta-lg, tabular numerals, right aligned"
  hero:
    layout: "2 columns 1.2fr / 0.8fr, min-height calc(100svh - nav)"
    headword: "hero-headword ramp, two lines"
    gloss: "Space Grotesk 0.75rem uppercase tracked, 32px leading rule"
    status: "bordered pill, 7px active dot"
    actions: "solid contact button + underlined view work"
  hero-frame:
    border: "1px solid {colors.rule}"
    padding: "{spacing.md}"
    background: "{colors.ground-alt}"
    image: "square, grayscale, 300px max"
  btn:
    primary: "rule ground, text-on-dark, 10px 18px, hover active"
    secondary: "underlined display text, 44px min height"
  project-row:
    layout: "88px number / flexible body / 220px media, 1px ruled rows"
    media: "16:10, hairline border, 4% zoom on hover"
    links: "uppercase display text with underline"
  skills-group:
    layout: "2 columns, 4 groups"
    heading: "meta-lg uppercase with rule below"
    item: "inline-flex, teal dot, 16px icon"
  certs-register:
    layout: "64px number / 90px year / name / verify link"
    rows: "1px cell-border-light, meta type, year tabular"
    verify: "uppercase display link, opens in new tab"
  research-feature:
    layout: "1fr feature + 260px aside"
    card: "shared .card placard; home feature uses a 180px side plate on desktop and a 4:5 thumbnail beside the header on mobile"
    aside: "ground-alt panel: count, note, optional private-system facet, all-articles CTA"
  contact:
    borderTop: "1px solid {colors.rule}"
    headword: "contact-headword ramp"
    mail: "contact-mail ramp, rule underline"
    row: "copy email + GitHub, uppercase display links"
  footer:
    borderTop: "1px solid {colors.rule}"
    layout: "space-between, uppercase meta"
  card:
    border: "1px solid {colors.rule}"
    background: "{colors.ground}"
    hover: "{colors.active-lighter}"
    title: "Space Grotesk 600, 0.95rem, mixed case"
---

## World

The page is a sheet of paper laid over a living field. The field is a
topographic map of the work: fbm contour lines, one teal binding contour,
paper grain, and a monotonic drift that scroll drives. The sheet carries the
portfolio in a ruled ledger — hairline rows, numbered work, certifications as
a printed register, the latest article as a placard with an archive CTA. The
sheet is 94% paper so the field stays faintly visible through it; the hero,
contact band and footer sit directly on the field.

The field renders on demand, not on an idle timer: scroll translates the
sampled domain monotonically (no phase reversal), velocity widens the warp and
settles when movement stops, and pointer proximity bends the contours locally.
Reduced motion renders one frame and stills every reveal.

## Layout

- Sticky nav: brand, section links, ES/EN switch. Mobile wraps to two rows and
  scrolls the link row horizontally, keeping the active link in view.
- Hero: two columns, name and availability left, framed portrait plate right;
  portrait moves above the text below 900px.
- Sheet: five ruled sections (Work, Skills, Certifications, Articles, About)
  with numbered heads 01/05–05/05.
- Contact: closing band outside the sheet on the field, then the footer.
- Anchor targets keep `scroll-margin-top` for the sticky nav; article pages
  link to `#section-research` and `#section-contact`.

## Type and motion

Space Grotesk display, Inter body; uppercase tracked lexicon for labels,
status and footer. The type ramp is extended in the frontmatter above for the
hero headword, section heads, project names, research feature, contact
headword, contact mail and card plate numerals. Body measure stays 65–75ch.

One quiet rise per section (IntersectionObserver adds `.is-in`; opacity,
translate and a clip-path wipe on the head). The language switch fades the
sections and labels through `src/language/transition.js`. The field's motion
is the single authored moment; everything else is a hover underline or a 4%
image zoom.

## Keep

- Paper `#f5f2ed` / ink `#1a1d21` / teal `#066e70`, Space Grotesk display,
  Inter body.
- Uppercase tracked lexicon (labels, status, footer).
- The ledger: hairline rules, numbered rows, quiet thumbnails.
- EN/ES copy swap on every string, with a real ES/EN switch in the nav.
- Article preview: latest record only + count + CTA to `/articles/` (the
  filterable archive). Never dump the whole archive on the home page.

## Anti-references

Hero video. Parallax card stacks. Gradient blobs. Glassmorphism. Particle
starfields. Any canvas that animates while idle. IPA pronunciation glosses.
Scroll hints parked over the contact band. Showing both languages at once.
