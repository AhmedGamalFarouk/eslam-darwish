---
name: Eslam Anwar
description: A bilingual author site drawn from the printed jacket of أنا ونعيم الجهل.
colors:
  accent: "oklch(51% .17 37)"
  accent-ink: "oklch(99% .01 77)"
  sun: "oklch(69% .185 41)"
  ink: "oklch(22% .018 52)"
  ink-2: "oklch(34% .025 53)"
  muted: "oklch(42% .025 55)"
  paper: "oklch(97% .024 82)"
  page: "oklch(92% .05 78)"
  rule: "oklch(35% .04 52 / 32%)"
  focus: "oklch(42% .16 37)"
  shadow: "oklch(22% .046 45 / 34%)"
  shade: "oklch(22% .05 45 / 14%)"
typography:
  display:
    fontFamily: "'Newsreader Variable', serif"
    fontSize: "clamp(6.75rem,min(10.8vw,18svh),11rem)"
    fontWeight: 435
    lineHeight: 0.87
    letterSpacing: "-.04em"
  display-ar:
    fontFamily: "'Newsreader Variable', serif"
    fontSize: "clamp(6rem,min(10.4vw,15svh),10rem)"
    fontWeight: 435
    lineHeight: 1.1
  headline:
    fontFamily: "'Newsreader Variable', serif"
    fontSize: "clamp(3.65rem,6.7vw,7.25rem)"
    fontWeight: 435
    lineHeight: 1
    letterSpacing: "-.04em"
  excerpt:
    fontFamily: "'Newsreader Variable', serif"
    fontSize: "clamp(1.55rem,2.05vw,2.1rem)"
    fontWeight: 400
    lineHeight: 1.37
  body:
    fontFamily: "'DM Sans Variable', sans-serif"
    fontSize: "1rem"
    lineHeight: 1.55
  label:
    fontFamily: "'DM Sans Variable', sans-serif"
    fontSize: ".9375rem"
    fontWeight: 600
  signature:
    fontFamily: "'Allison', cursive"
    fontSize: "clamp(2.6rem,3.55vw,3.65rem)"
    fontWeight: 400
    lineHeight: 1
rounded:
  pill: "999px"
  circle: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  gutter: "clamp(2rem,7.25vw,7rem)"
  gap-columns: "clamp(2rem,6vw,6rem)"
  section-gap: "clamp(5rem,9vw,9rem)"
components:
  discover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.65rem"
  discover-hover:
    backgroundColor: "{colors.ink}"
  flip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
  language:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.2rem"
  navigation:
    textColor: "{colors.ink}"
  excerpt-switch:
    textColor: "{colors.paper}"
  excerpt-switch-hover:
    textColor: "{colors.sun}"
  scroll:
    size: "46px"
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.circle}"
    textColor: "{colors.ink}"
---

# Design System: Eslam Anwar

## Overview

**Creative North Star: "The landscape inside the jacket"**

The hills on the Arabic cover continue across the page. A book hovers above them, with a grainy orange sun behind its spine. The open sky gives the author's name room to stand beside the book.

The landscape gives way to bare paper as the reader reaches the text. A dark spread sets the back-cover passage apart. The handwritten name returns beneath the author's introduction, just above the invitation to write.

**Key Characteristics:**
- A physical Arabic edition with a right-hand spine
- Warm paper, dark ink and two intensities of orange
- Generous space around type in both scripts

## Colors

**Primary.** Vermilion marks the main action, the final period and active links. Use pale lettering on the filled action and a deeper vermilion for focus.

**Secondary.** Sun orange connects the textured disc to the opening quotation mark and the passage switch on hover.

**Neutral.** Ink and paper reverse roles for the excerpt. Softer ink carries the introduction. The deeper page tint distinguishes the contact area and the cut edges of the book.

## Typography

Newsreader carries the English headings and literary passages. DM Sans carries navigation and explanatory copy. The same CSS families load Amiri and Noto Sans Arabic for Arabic characters. Allison is reserved for Eslam Anwar's signature.

**The Arabic Spacing Rule.** Leave Arabic tracking at its natural width and increase the excerpt's line height to 1.75 so marks and descenders have room.

## Layout

Center the page within 1536px. Pair the book with text in equal columns and give the excerpt a wider reading column (2:3). Limit story copy to 45ch and the quotation to 43rem.

At 54rem and below, center the introduction above the book, collapse navigation and stack the reading sections within 40rem. Align prose to its reading direction. Keep the signature and email left to right.

## Elevation & Depth

The book has a visible page block, a shaded spine and a diffuse oval shadow below it. A slight tilt responds to hover. Turning the book reveals the actual back cover. On arrival the sun rises behind the book as the cover turns to face the reader. The cover then travels between the author page and the book page. These are the only authored movements. Honor reduced motion by making every change immediate. The expanded mobile menu casts a soft shadow over the page.

## Shapes

Preserve the rectangular jacket and the circular sun. Round the filled links, flip control and desktop language selector into capsules. Leave reading sections open across the page.

## Components

- **Navigation.** The same bar serves both pages. It follows the reader on bare paper with a hairline rule, and underlines the current section or page. The language selector keeps the current section.
- **Book.** Pair the filled discovery link with a plain excerpt link. The separate flip button names the next view and works from the keyboard.
- **Excerpt.** The author page shows one language at a time. The book page sets the Arabic beside its translation. Open Arabic passages with « and English ones with “. Keep the source credit and underlined language switch with the text. Changing the passage language leaves the page language intact.
- **Book facts.** Ruled rows beneath the questions heading. The column stays in view beside the answers on wide screens.
- **Landscape.** The hills also ground the book page. Fade the sky so no bird crosses the synopsis.
- **Contact.** Center the underlined email address. Place copy feedback below it.

## Do's and Don'ts

- Do mirror the landscape and reading order for Arabic.
- Do keep a visible focus outline against both ink and paper.
- Don't mirror the printed jacket, spine or signature.
- Don't separate the translation credit from the selected passage.
