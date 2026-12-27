---
name: Eslam Anwar
description: A bilingual author site staged as an Egyptian marionette theatre, where the visitor is the hand.
colors:
  blue: "#0f3399"
  orange: "#ff7121"
  lamp: "#f2c233"
  light: "#eaf2fc"
  ink: "#071030"
typography:
  display:
    fontFamily: "'Rakkas', serif"
    fontWeight: 400
    lineHeight: 1
  display-ar:
    fontFamily: "'Rakkas', serif"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "'Zain', sans-serif"
    fontSize: "1.25rem"
    lineHeight: 1.5
  label:
    fontFamily: "'Zain', sans-serif"
    fontWeight: 700
rounded:
  action: ".5rem"
components:
  cta:
    backgroundColor: "{colors.lamp}"
    textColor: "{colors.ink}"
    rounded: "{rounded.action}"
  cta-hover:
    backgroundColor: "{colors.light}"
  bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.light}"
---

# Design System: Eslam Anwar

## Overview

**Creative North Star: "You are the hand"**

The hand on the cover reaches into the page and holds the real book on strings. It follows the visitor's pointer, and the book swings beneath it. The narrator could be anyone, so one man hangs three times under three names. The fourth set of strings is empty.

**Key Characteristics:**
- Flat colour owns whole sections, like painted scenery
- Artwork traced from the author's own cover
- Film-poster lettering at full size in both scripts
- One physical behaviour, shared by everything on strings

## Colors

**Blue** is the stage and the closing letter. **Orange** is the puppeteer's hand and the scenes about the book. **Lamp** yellow marks the main action on blue and the author's own words. **Light** carries the excerpt. **Ink** is the control bar, the answers and all line work.

Set only ink on orange and lamp. Orange and lamp may be lettering on ink. White lettering on orange fails contrast.

## Typography

Rakkas revives the hand lettering of Egyptian film posters and covers Arabic and Latin in one voice. Use it for names, titles, figure labels and the narrator's last question. Zain carries everything a visitor reads or presses, in 400 and 700.

Never track Arabic. Give Arabic running text a line height near 1.65.

## Layout

The author's name stands on both sides of the book. The rig is drawn on a 1000 x 1450 grid scaled by `--u`, so fingertips, strings and book always meet. The name is sized from the space left beside the book.

At 60rem and below, the rig sits above a centered name, the menu collapses and reading sections stack. The figures stay four across at every width.

## Motion

`src/swing.ts` runs one sprung hand and one damped pendulum. Pointer movement and scrolling feed it. It stops when everything is still. The book moves less than the figures because it sits beside the links. The hand lowers the book once on arrival, and the cover travels between the two pages. With reduced motion, everything hangs still.

## Components

- **Control bar.** Solid ink, always present, with an orange block under the current section. Strings start behind it.
- **Book.** Click it or use the flip button. The button names the next view.
- **Figures.** Labels share one baseline while the men hang at different heights. The last strings end in knots.
- **Excerpt.** The final question is set as a poster. Keep the credit and the language control with the text. The book page shows both languages.
- **Answers.** Lamp questions on ink, with the facts held in view beside them on wide screens.

## Do's and Don'ts

- Do mirror the hand, strings and hills for Arabic.
- Do hang things only when the string has something to hold, except where its absence is the point.
- Don't mirror or recolour the printed cover.
- Don't add gradients, soft shadows or paper texture. Depth comes from overlap.
- Don't let the flock cross lettering.
