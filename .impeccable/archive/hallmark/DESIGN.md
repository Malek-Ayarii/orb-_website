---
name: Orbelle
description: Sterling silver from Tunis, handed over on a numbered counter ticket.
colors:
  counter-paper: "#e7e1d4"
  ticket-paper: "#f2ede3"
  stub-paper: "#ebe4d6"
  carbon-blue: "#1d2a4a"
  carbon-deep: "#16203a"
  carbon-copy-text: "#cfd6e6"
  stamp-violet: "#6b3fa0"
  ink: "#141414"
  body-ink: "#3a3630"
  pencil: "#5d574e"
  field-line: "#7a7366"
  form-rule: "rgb(29 42 74 / 0.24)"
  error-red: "#a3261a"
typography:
  display:
    fontFamily: "Bodoni Moda, Bodoni 72, serif"
    fontSize: "clamp(52px, 5.6vw, 84px)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Bodoni Moda, Bodoni 72, serif"
    fontSize: "clamp(38px, 4.4vw, 60px)"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Bodoni Moda, Bodoni 72, serif"
    fontSize: "23px"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  body-long:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.08em"
  number:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    letterSpacing: "0.04em"
    fontFeature: "tnum"
  hand:
    fontFamily: "Kalam, cursive"
    fontSize: "clamp(34px, 3.2vw, 44px)"
    fontWeight: 400
    lineHeight: 1.1
    fontFeature: "tnum"
  display-arabic:
    fontFamily: "Amiri, serif"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0em"
  hand-arabic:
    fontFamily: "Aref Ruqaa, Amiri, serif"
    fontWeight: 400
rounded:
  none: "0px"
  punch: "50%"
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  section: "clamp(64px, 9vw, 120px)"
  ticket: "clamp(28px, 3.4vw, 52px)"
  stub: "18px"
  grid: "24px"
  rule-row: "11px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ticket-paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 30px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.carbon-blue}"
    textColor: "{colors.ticket-paper}"
  button-primary-disabled:
    backgroundColor: "transparent"
    textColor: "{colors.pencil}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 30px"
    height: "52px"
  button-quiet-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ticket-paper}"
  button-small:
    rounded: "{rounded.none}"
    padding: "8px 16px"
    height: "44px"
  button-on-carbon:
    backgroundColor: "{colors.ticket-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  ticket:
    backgroundColor: "{colors.ticket-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.ticket}"
  counterfoil:
    backgroundColor: "{colors.stub-paper}"
    textColor: "{colors.body-ink}"
    padding: "16px 52px"
  product-stub:
    backgroundColor: "{colors.ticket-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.stub}"
  stub-badge:
    backgroundColor: "{colors.ticket-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "3px 10px"
  count-badge:
    backgroundColor: "{colors.carbon-blue}"
    textColor: "{colors.ticket-paper}"
    rounded: "{rounded.none}"
    height: "18px"
  field-input:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "10px 2px"
    height: "50px"
  choice-selected:
    backgroundColor: "{colors.stub-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "14px 16px"
  tab-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ticket-paper}"
    rounded: "{rounded.none}"
    height: "44px"
  nav-item-current:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  stamp:
    textColor: "{colors.stamp-violet}"
    rounded: "{rounded.punch}"
    size: "132px"
  terms-band:
    backgroundColor: "{colors.carbon-blue}"
    textColor: "{colors.carbon-copy-text}"
  footer:
    backgroundColor: "{colors.carbon-deep}"
    textColor: "{colors.carbon-copy-text}"
---

# Design System: Orbelle

## Overview

**Creative North Star: "The Hallmark Ticket"**

Every Orbelle piece is handed over the way a Tunis jewelry counter does it: on a numbered paper ticket, stamped Argent 925 in violet ink, priced by hand in ballpoint, with the box, the card and the pay-on-delivery terms on the counterfoil. The storefront is a stack of those tickets on a counter. Each product gets its own ticket. The bag, checkout and confirmation are receipts. Tracking an order adds stamps to its ticket. Luxury here means restraint: few pieces, plenty of room, printed type set with care. Nothing flashes, counts down or shouts a discount.

The material is paper. The page itself is the counter (warm, slightly darker paper), and tickets sit on it with a soft lift, punched perforations and a stub-colored counterfoil. Carbon blue is the second field: the ruled lines, the masthead rule, the carbon-copy terms band and the footer. There are three voices of type: Bodoni for what the house names (pieces, headlines), Readex Pro for anything printed on the form, and a ballpoint hand for numbers written on the ticket (prices, order numbers). Violet ink appears where a stamp would land and nowhere else.

This system covers the customer storefront (`storefront/`) in French, English and Tunisian (right to left). The back office (`backoffice/`, Angular) is a separate staff tool built for operating orders. Its look is not covered here and should not borrow from this file.

**Key Characteristics:**
- Paper on paper: counter ground, ticket paper, stub paper, lifted by one soft shadow.
- Square everything. The only circles are punched notches and the stamp.
- Perforations (dashed rules with punched notches) divide a ticket into stub and body.
- Three type voices: Bodoni names things, Readex prints the form, a ballpoint hand writes the figures.
- Violet stamp ink is the single accent, and it carries meaning: stamped, focused, or currently here.
- One authored motion: the stamp pressing onto the ticket.

## Colors

Warm paper neutrals, carbon blue for structure, and one violet ink used sparingly.

### Primary
- **Stamp Violet** (stamp-violet): The ink of the round stamp (the 925 hallmark, "added", each order status). It is also the keyboard focus ring and the single current state: the current nav item underline, the active step on the tracking ticket, and a pressed wishlist heart. 6.3:1 on ticket paper.

### Secondary
- **Carbon Blue** (carbon-blue): The second field. Masthead and section-head rules (2px), order totals, the tracking steps rule, the terms band, the count badge, the cut-off and undo outlines, button hover, and the ballpoint ink of handwritten prices and numbers. Also the selection highlight and the caret.
- **Carbon Deep** (carbon-deep): The footer, the carbon copy at the bottom of every page.
- **Carbon Copy Text** (carbon-copy-text): Text on carbon blue or carbon deep (9.7:1 and 11:1). On carbon, headings and emphasis switch to ticket paper.

### Neutral
- **Counter Paper** (counter-paper): The page ground and the color of the punched notches, so a punch reads as a hole through the ticket.
- **Ticket Paper** (ticket-paper): Every ticket, stub, receipt, form panel and coupon. Also the text color on ink and carbon.
- **Stub Paper** (stub-paper): The counterfoil strip, image wells before a photo loads, and a selected choice.
- **Ink** (ink): Text and the primary button. The default selected state for tabs, sizes and the language switch.
- **Body Ink** (body-ink): Running text in paragraphs, counterfoils and assurances.
- **Pencil** (pencil): Secondary text: ticket numbers, notes, field labels, breadcrumbs (6.1:1 on ticket paper, 5.5:1 on counter).
- **Field Line** (field-line): Input underlines, the borders of selects, size boxes, steppers and choices, and the scrollbar thumb. Used for lines, never for text.
- **Form Rule** (form-rule): Ruled lines, dashed perforations and hairline dividers. Carbon blue at 24%.
- **Error Red** (error-red): Errors and the cancelled order notice only.

### Named Rules
**The Stamp Ink Rule.** Violet only marks a stamp, a focus ring, or the one current state on screen (where you are, which step the order is at, a piece you have saved). Badges, counts, cut-off notes, undo bars and hover states use ink or carbon. If violet shows up and nothing is stamped, focused or current, it is wrong.

**The Ballpoint Rule.** Handwritten figures are carbon blue. Prices are never violet, red or struck through.

## Typography

**Display Font:** Bodoni Moda, optical size axis (falling back to Bodoni 72, serif)
**Body Font:** Readex Pro, Latin and Arabic (falling back to system-ui)
**Hand Font:** Kalam (prices and numbers only)
**Tunisian (Arabic script):** Amiri for display, Aref Ruqaa for the hand, Readex Pro for text

**Character:** A high-contrast didone names each piece like an engraved house name, over a plain, even printed sans that reads like a form. A quick ballpoint hand gives the price the feel of being written at the counter.

### Hierarchy
- **Display** (Bodoni 500, clamp(52px, 5.6vw, 84px), 0.98, -0.025em): The featured piece's name on the counter ticket. Product pages use clamp(44px, 4.8vw, 72px), other page titles clamp(42px, 5vw, 68px).
- **Headline** (Bodoni 500, clamp(38px, 4.4vw, 60px), 1.04, -0.015em): Section titles, the gift ticket, the coupon. The terms band uses clamp(34px, 3.6vw, 48px).
- **Title** (Bodoni 500, 23px, 1.15): Piece names on stubs and bag lines. Panel titles (summary, form groups, next steps) run 28-30px.
- **Body** (Readex 400, 16px, 1.6): Interface text. Long text (product descriptions, info pages, coupon) is 17px/1.75 with a 52ch measure on product pages and 720px on info pages.
- **Label** (Readex 500, 13-14px, 0.08em, uppercase): Buttons, nav items, footer column titles, and the printed field name beside a value (Order number). In Tunisian: no capitals, no tracking.
- **Number** (Readex 400, 13px, 0.04em, tabular figures, pencil): The ticket number ("Ticket N° ...").
- **Hand** (Kalam 400, tabular figures, carbon blue): Prices at 21-24px on stubs, 38-44px on the counter and product tickets; the order number at 34px; the numbered next steps at 22px.

### Named Rules
**The Three Voices Rule.** Bodoni names, Readex prints, the hand writes figures. The hand never sets a sentence, and Bodoni never sets interface controls.

**The Joined Script Rule.** In Tunisian, `--case` and `--track` drop to none and 0, headings go to Amiri 700 at line-height 1.35, and the hand becomes Aref Ruqaa. Capitals and letter spacing break Arabic joins.

## Layout

Content sits in a single wrap (max 1360px, gutter clamp(20px, 4vw, 56px)). Sections are separated by a large, even gap (clamp(64px, 9vw, 120px)), and each section head sits on a 2px carbon rule with the title at the start and its control (tabs, link) at the end.

The home page opens with one wide counter ticket: the photo takes about 55% at full height, a vertical perforation, then the ticket number, the name with the stamp beside it, two ruled fact lines, the handwritten price, the add button, and a counterfoil strip along the foot (free delivery, pay on delivery). The product page is the same ticket at full size with a sticky gallery. Stubs (one piece per ticket) sit in a 4-column grid (3 under 1100px, 2 under 640px; gaps 40px by 24px, 28px by 12px on phones). Bag and checkout use a split (lines plus a 320-420px summary) that stacks under 1100px.

Ruled form lines carry facts: label at the start, value at the end, 11px rows on a form-rule hairline. Everything uses logical properties (inline start and end), so the whole layout mirrors for Tunisian.

Breakpoints: 1360px (tool labels show beside header icons), 1100px (nav drops to a scrolling second row, grids lose a column, split stacks), 860px (counter and product tickets stack photo over body and the perforation turns horizontal), 640px (phone: two-column stubs, the counter ticket runs edge to edge and keeps the name, price and add button in the first screen).

## Elevation & Depth

Depth is paper lifted off a counter: a hairline contact shadow plus one long, soft, negatively spread shadow tinted with carbon blue. Only paper objects lift (tickets, stubs, receipt panels, the search slip). Bands of carbon, the counterfoil and everything inside a ticket stay flat. Holes are shown by color, not shadow: punched notches are filled with counter paper.

### Shadow Vocabulary
- **Ticket lift** (`box-shadow: 0 1px 1px rgb(29 42 74 / 0.08), 0 18px 36px -24px rgb(29 42 74 / 0.45)`): Counter, product, gift and receipt tickets.
- **Stub lift** (`box-shadow: 0 1px 1px rgb(29 42 74 / 0.08), 0 14px 28px -22px rgb(29 42 74 / 0.5)`): Product stubs in grids.
- **Receipt lift** (`box-shadow: 0 1px 1px rgb(29 42 74 / 0.08), 0 18px 36px -26px rgb(29 42 74 / 0.45)`): Bag lines, the order summary and checkout field panels.

### Named Rules
**The One Sheet Rule.** A ticket lifts once. Stubs placed inside a ticket (the gift list) lose their shadow and background and become ruled entries on that ticket. Never put a lifted card inside a lifted card.

## Shapes

Every container and control is square (0px): tickets, buttons, inputs, tabs, badges, the count, the language switch. Circles appear only where the real object has them: the punched notches at each end of a perforation (24px, counter paper), the stamp's double ring, the tear edge of the carbon bands (a row of 5px half-punches along the top of the terms band and footer), and the small ring bullets of the gift guide.

Perforations are 2px dashed form-rule lines, vertical between photo and body on wide screens and horizontal between photo and stub body. The coupon is a tear-off: a 2px dashed outline set 14px inside its edge. Photos are cropped 4:5 for pieces (5:4 then 16:10 on the stacked counter ticket) on a stub-paper well.

## Components

### Buttons
Printed and square, ink on paper.
- **Shape:** Square corners (0px), 52px tall, 1px border in the fill color.
- **Primary:** Ink fill, ticket-paper text, label type (14px, 500, uppercase, 0.08em), 12px by 30px padding.
- **Hover / Focus:** Fill and border shift to carbon blue (0.25s). Focus is a 2px violet outline, 3px offset.
- **Quiet:** Transparent with an ink border and ink text; fills with ink on hover. Used for secondary actions (see all, choose size on stubs).
- **Small:** 44px tall (40px on stubs), 8px by 16px, 13px.
- **On carbon:** Ticket-paper fill with ink text; hover goes to carbon-copy text color. Focus rings on carbon use carbon-copy text color.
- **Disabled:** Transparent, field-line border, pencil text, not-allowed cursor.
- **Text links:** 500 weight, 1px underline in form-rule offset 5px, darkening to currentColor on hover.

### Tabs and selectors
- **Style:** A row of square cells in a 1px ink frame, separated by 1px ink rules, 44px tall.
- **State:** The pressed cell fills with ink and ticket-paper text. The same treatment is used by the language switch (field-line frame) and ring sizes (56 by 52px boxes; checked fills with ink).

### Tickets / Containers
- **Corner Style:** Square (0px).
- **Background:** Ticket paper on counter paper.
- **Shadow Strategy:** Ticket lift (see Elevation & Depth).
- **Border:** None. Divisions are perforations and form rules.
- **Internal Padding:** clamp(28px, 3.4vw, 52px) for big tickets, 18px for stubs (14px by 12px on phones).
- **Counterfoil:** A stub-paper strip along the foot of a ticket with the terms in body ink, 14px.

### Product Stub
One piece per ticket. A 4:5 photo that holds still, then a horizontal perforation and the body: ticket number, piece name in Bodoni 23px, the handwritten price and a small quiet button (Add, or Size when the piece has sizes, or a sold-out note). A "New" badge sits square at the top start of the photo (ticket paper, 1px ink border, 12px). The wishlist heart sits at the top end on a translucent paper square; pressed, it turns violet.

### Inputs / Fields
- **Style:** Ruled form lines: no box, a 1px field-line underline, 50px tall, 17px text, transparent on the paper panel. Textareas and selects in filters take a full 1px field-line box.
- **Labels:** Always visible above the field, 14px 500; hints in pencil.
- **Focus:** The underline turns violet with a 1px violet shadow beneath (no outline).
- **Error:** The underline turns error red; the message sits below in error red, saying what to do.
- **Choices:** Radio options are square 1px field-line boxes; the checked one takes an ink border and stub-paper fill.

### Navigation
- **Masthead:** Counter paper over a 2px carbon-blue rule. Logo (horizontal lockup, 46px, 30px on phones) at the start, five nav items, then search, tracking, wishlist and bag icons (44px targets), then the language switch.
- **Nav items:** Label type, 14px uppercase. Hover draws a 2px ink underline from the center (0.35s); the current page keeps a 2px violet underline.
- **Count:** A square 18px carbon-blue badge with paper figures on the bag and wishlist icons.
- **Responsive:** Under 1100px the nav becomes a scrolling second row; under 640px tracking moves into the nav and the wishlist icon hides. Checkout shows only the logo and the way back to the bag.

### The Stamp (signature)
A round violet ink stamp: a 3px outer ring, a 1.2px inner ring, words set around the ring (Argent 925, or the newsletter name), and one word or figure in the middle (925, Added, an order status). It sits rotated -11deg at 90% opacity with multiply blending, so it reads as ink on paper. Sizes: 104-132px beside the counter name, 112px on product tickets, 110px on receipts, 88-92px for confirmations, 76px on phones. Arabic ring text is not letter-spaced.

It presses once per action: on adding to the bag, on joining the newsletter, on the order confirmation, and each time a tracked order's status changes. The press is 340ms on cubic-bezier(0.16, 1, 0.3, 1): from scale 1.35, rotate -4deg and transparent, to rotate -11deg, scale 1, 0.9 opacity. Under prefers-reduced-motion it appears without the press.

### Carbon bands
The terms band (carbon blue) and the footer (carbon deep) are the carbon copy: a punched tear edge on top, carbon-copy text, ticket-paper headings, dashed carbon-copy dividers between columns, the white text-only logo in the footer.

### Receipt and tracking
The order confirmation and tracking are a receipt ticket: the "Order number" label beside the handwritten number, the stamp at the end, then four steps on a 2px carbon rule split by dashed dividers. Done steps go to ink 500, the current step to violet 600. A cancelled order replaces the steps with a 1px error-red notice and a way to get in touch. The totals sit under a horizontal perforation with a 2px carbon rule over the total.

## Do's and Don'ts

### Do:
- **Do** put each piece on its own ticket: ticket number, Bodoni name, handwritten price, one action.
- **Do** keep violet for the stamp, focus rings and the one current state (nav item, tracking step, saved heart).
- **Do** write prices and order numbers in the hand font in carbon blue with tabular figures.
- **Do** divide tickets with perforations (2px dashed form-rule, 24px counter-paper notches) and list facts on ruled lines.
- **Do** keep every corner square (0px); use circles only for notches, stamps and the punched tear edge.
- **Do** lift paper with the ticket lift shadow only, once per sheet.
- **Do** switch to Amiri and Aref Ruqaa, drop capitals and tracking, and use logical properties so Tunisian mirrors fully.
- **Do** theme the browser's own parts from the palette: carbon selection, carbon caret and accent color, field-line scrollbar, violet focus outline.
- **Do** honor prefers-reduced-motion by turning off all animation and transitions.

### Don't:
- **Don't** use violet for badges, counts, cut-off notices, undo bars, prices or hover states; those take ink or carbon.
- **Don't** round a container or control, and don't make pill shapes; the count badge is square.
- **Don't** set a small label above a heading. Uppercase label type names a control, a footer column or a field beside its value, never a heading's introduction.
- **Don't** put a lifted card inside a ticket; flatten what sits inside it into ruled entries.
- **Don't** animate anything else the way the stamp presses: no entrance animations, no scroll effects. State changes stay short color or underline transitions.
- **Don't** add countdowns, scrolling promo banners, struck-through prices or urgency badges.
- **Don't** use the hand font for sentences, or Bodoni for controls.
- **Don't** put a border and a shadow on the same surface; a paper sheet is lifted by shadow, a control is drawn by its border.
- **Don't** show stand-in images as real pieces; product photos must be of the real pieces, cropped 4:5 on stub paper.
