---
name: Happi-Day
description: Little moments for daily mood check-ins.
colors:
  ground: "#fff6ed"
  ink: "#3e2248"
  muted: "#7a626d"
  coral: "#b94131"
  coral-hover: "#a53529"
  surface: "#fbe9dc"
  line: "#dfcbbf"
  action-text: "#fff8ef"
  field: "#fff9f2"
  field-border: "#cbb4aa"
  rail-hover: "#523159"
  rail-active: "#60416a"
  mood-low: "#c9c5e6"
  mood-down: "#bed9df"
  mood-okay: "#efcf75"
  mood-good: "#c2d7ad"
  mood-great: "#f4ad94"
typography:
  display:
    fontFamily: "Bricolage Grotesque Variable, sans-serif"
    fontSize: "clamp(2.5rem, 4vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.03
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque Variable, sans-serif"
    fontSize: "43px"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  title:
    fontFamily: "DM Sans Variable, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    letterSpacing: "-0.02em"
  body:
    fontFamily: "DM Sans Variable, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "DM Sans Variable, sans-serif"
    fontSize: "12px"
    fontWeight: 600
rounded:
  icon: "10px"
  field: "12px"
  action: "13px"
  panel: "22px"
  chip: "24px"
spacing:
  compact: "8px"
  small: "12px"
  field-inline: "16px"
  panel-inline: "24px"
  section: "28px"
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.action-text}"
    rounded: "{rounded.action}"
    padding: "17px 22px"
  button-primary-hover:
    backgroundColor: "{colors.coral-hover}"
  button-icon:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.icon}"
    padding: "10px"
  button-text:
    backgroundColor: "transparent"
    textColor: "{colors.coral}"
    typography: "{typography.label}"
    padding: "8px 0"
  reason-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "9px 16px"
  reason-chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  reason-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "14px 16px"
  daily-panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "21px 24px 28px"
  nav-item:
    backgroundColor: "transparent"
    rounded: "{rounded.field}"
    padding: "15px 18px"
  nav-item-active:
    backgroundColor: "{colors.rail-active}"
    textColor: "{colors.ground}"
---

# Design System: Happi-Day

## Overview

**Creative North Star: "Little moments"**

Warm peach ground, plum ink and navigation, coral actions, and five expressive mood faces make daily check-ins approachable. Bricolage Grotesque gives the headings a distinct voice; DM Sans keeps forms, labels, and saved entries clear.

The interface uses soft edges and crisp, flat color fields. Faces carry the expression, with a short settling motion when selected. Desktop has a persistent plum rail; mobile brings the same destinations into a fixed bottom navigation.

**Key Characteristics:**

- Warm peach ground with plum text and desktop navigation.
- Coral primary actions and visible keyboard focus.
- Five colored faces paired with written mood labels.
- Rounded fields, pill reasons, and flat tonal panels.
- Responsive navigation and reduced-motion support.

## Colors

The palette combines warm surfaces with a dark plum structure and five distinct mood colors. Frontmatter contains the normative values extracted from the implementation.

### Primary

- **Coral:** primary buttons, text actions, links, carets, and keyboard focus. Coral hover darkens the filled action without changing its geometry.

### Secondary

- **Lavender / Low, Blue / Down, Yellow / Okay, Green / Good, Peach / Great:** circular mood faces, repeated in saved entries and the welcome screen. These colors identify feelings, not action priority.

### Neutral

- **Warm peach ground:** the page and mobile navigation background; reversed text on plum surfaces.
- **Plum ink:** primary text, desktop rail, selected reason chips, selected mood outlines, and confirmation notices.
- **Muted plum:** dates, secondary copy, labels, and supporting notes.
- **Peach surface:** today panel and subtle hover/selected areas.
- **Warm line / field border:** dividers and form boundaries. Fields are a paler peach than the panel.
- **Rail hover / rail active:** two lighter plum fields distinguish navigation state from the rail itself.

**The Labeled Feeling Rule.** Always pair an interactive mood face with its written label; color and facial expression do not carry the selection alone.

## Typography

**Display Font:** Bricolage Grotesque Variable, with sans-serif fallback.

**Body Font:** DM Sans Variable, with sans-serif fallback. Both are imported locally through Fontsource in the app entry point.

The Little moments display treatment uses Bricolage’s full variable font: width 90 and optical size 80 for large questions and panel titles; width 88, optical size 96 and weight 800 for the wordmark. These are custom typography settings, not a newly drawn font family. Mood labels also use Bricolage at weight 600. The existing font license is unchanged. DM Sans carries compact controls and supporting information. Large headings use tight tracking; labels remain sentence case.

- **Display:** page headings use the frontmatter display role, using compact phone heading sizes (26–32px on Today and28px on secondary pages). The welcome story uses a larger responsive heading (`clamp(44px, 5vw, 76px)`), with a mobile size (38px).
- **Headline:** the welcome form heading uses the headline role, reducing on mobile (31px).
- **Title:** section headings use the title role; entry titles are slightly larger (16px). The reason field legend is stronger (17px).
- **Body:** default text uses the body family. Supporting prose typically ranges from 12–14px; paragraph line height is generous (1.65). The welcome introduction is larger (18px).
- **Label:** action labels use medium emphasis (600); compact metadata ranges from 10–13px. Times and counts use tabular numerals where implemented.

## Layout

The app fills the viewport, retaining the plum rail on desktop and bottom navigation at widths up to 760px. The desktop workspace uses fluid gutters and a 1400px maximum content width. The check-in sits in a pale bordered task surface beside a today panel; saved moments and account settings open in native dialogs. Phone prioritizes the wordmark/options, date, compact sync controls, mood question, five labeled faces, optional reason button and Save. A small status row shows today's count and latest mood. Two compact cards open the daily story and puzzle on taller phones; the bottom actions open saved moments and Little lifts. The shell reserves space for bottom navigation and safe-area padding.

The main page region and dialog body allow internal scrolling for long content, enlarged text and short windows. History pages through six moments, full notes open in a panel, and Little lifts shows one daily activity at a time. The full viewport/panel behavior is described in the final section below.

The welcome screen retains its two-column desktop composition and compact phone entry. The body supports a minimum width of320px. Native form controls, visible focus, reduced motion, and the existing palette and typefaces remain shared across both contexts.

## Elevation & Depth

Most surfaces are flat. Color fields, thin borders, and spacing establish hierarchy: plum rail, peach canvas, peach panel, and pale fields. Ordinary cards, buttons, and navigation do not cast shadows. The fixed confirmation notice is the exception, using a soft plum shadow (`0 8px 28px #3e224825`) to separate it from content.

**The Flat Surface Rule.** Keep the existing flat treatment for forms, navigation, and panels; reserve the implemented shadow for the floating notice.

## Shapes

The system uses gently rounded rectangles, pill reasons, and circular faces and markers. Fields and desktop navigation items use the field radius; primary actions are slightly rounder; the daily panel uses the largest standard corner. Mood selection frames have arched upper corners (`52px 52px 17px 17px`), reducing on mobile (`40px 40px 15px 15px`). The wordmark uses a smiling radial emblem and a peach dot. Existing emblem and mood SVGs remain the visual source for these shapes.

## Components

### Buttons

Filled coral primary actions have pale text, a modest radius, and space for a trailing arrow. They have a desktop minimum height (54px), reducing to 52px on mobile. Hover uses the darker coral. Disabled primary actions use muted peach and brown, with a disabled cursor.

Icon actions are transparent, rounded, and normally at least 44px square; compact saved-entry and schedule controls have their existing smaller sizes. Text actions use coral, with an underline on hover. Standard button state transitions last 150ms with ease timing.

### Chips

Reason chips are bordered pills with a minimum height (40px), reducing to 36px on mobile. Hover adds the peach surface. Selection fills the chip with plum and reverses its text; the source uses `aria-pressed` to expose that state.

### Cards / Containers

The desktop daily panel groups today’s count, descriptive mood patterns, compact story and puzzle cards, and a button opening saved moments in one flat peach container. At narrower desktop widths padding reduces; on mobile the outer container dissolves into the ordered page flow. The two extras cards also sit below the check-in on taller phones. Saved entries are divided rows with a face, heading, time, reasons, optional note, and delete action rather than individually elevated cards.

### Inputs / Fields

The reason textarea inputs have pale peach fills, warm borders, and rounded corners. The textarea resizes vertically on desktop with a height range (92–280px); mobile starts at 72px and uses a larger font (16px). The welcome name field uses a near-white peach fill and a slightly different warm border. Selects remain native controls with compact surrounding styling.

All buttons, links, inputs, selects, and textareas receive a visible outline (3px) with an offset (4px). Plum rail and notice controls use peach focus outlines; mobile rail controls return to coral. Errors remain visible in darker coral text or a bordered pale-coral alert.

### Navigation

Desktop navigation stacks outlined icons and written labels within the plum rail. Transparent items gain a lighter plum field on hover and a distinct active field; the current destination also exposes `aria-current="page"`. Mobile moves the same destinations to the bottom, stacks each icon above its label, and uses a peach active field with plum text. The leave-demo action remains separate, becoming a compact header action on mobile. A keyboard-visible skip link reaches main content.

### Mood selector

Five inline SVG faces preserve the order Low, Down, Okay, Good, Great. Each is a real radio choice with a visible label. Selection adds a peach field, plum border, and plum circular check marker; focus outlines the entire choice. The face settles once (240ms, `cubic-bezier(.16, 1, .3, 1)`) from a small upward shift, rotation, and scale to rest. The mobile choices are tighter, with faces up to 54px wide.

**The Reduced Motion Rule.** Under `prefers-reduced-motion: reduce`, remove animations and transitions and use automatic scroll behavior, as the current stylesheet does.

### Notices

Saved and deleted confirmations use a fixed plum notice with pale text, an icon, a dismiss action, and an optional underlined peach undo action. It centers within the desktop workspace and spans between mobile side gutters above bottom navigation. It is the sole shadowed component.

## Do's and Don'ts

### Do:

- **Do** keep peach surfaces, plum structure, and coral actions in their established roles.
- **Do** retain a written label and a non-color selected indicator for every mood choice.
- **Do** reuse the existing SVG faces and emblem, locally loaded typefaces, and outlined icon style.
- **Do** preserve visible keyboard focus and reduced-motion behavior across new components.
- **Do** adapt navigation and content order at the existing mobile breakpoint.

### Don't:

- **Don't** replace mood labels or selected check markers with color alone.
- **Don't** add shadows to ordinary fields, panels, or navigation when extending the flat system.
- **Don't** animate the selected face continuously or retain its settling animation under reduced motion.
- **Don't** let fixed mobile navigation or notices cover the last actionable content.

## Daily little lifts

A separate Operate surface presents one to three short, optional activities as divided rows. The list grows across distinct check-in days, capped at three, and the 31-idea calendar rotation stays stable across reloads. Alternatives replace the visible ideas. All moods are welcome; the copy promises no particular outcome. Sources and context open in an About these ideas panel. No new colors, fonts, shadows or raster assets are introduced.

## Username session entry

The cloud welcome defaults to Username and Start my journal, with short instructions and a separate action for an existing journal. Access-loss guidance appears at sign-out; recovery requirements appear in Journal options. Existing email login remains an alternate text action. The journal shows its name rather than a session label or a blank email address. Optional recovery and local import controls sit in Journal options so Save remains visible at 375×667. Recovery uses a native disclosure and the existing pale fields, coral text actions and visible focus treatment. Anonymous sign-out asks for confirmation because clearing that session can remove access.

## Viewport workspace, panels and installation

The journal shell fills `100dvh`, with a persistent desktop rail and a 72px header, or a 54px phone header and reserved bottom navigation. A flexible workspace uses up to 1400px of content. Today gives the main check-in and today’s moments in separate columns on desktop; phone uses a compact moments link and two bottom actions for saved moments and activities. Optional forms no longer add height to the page. Long content, zoom and small landscape windows may scroll inside the page region or panel to preserve access and legibility.

A shared native dialog handles optional reasons, saved moments, account settings, account controls, full notes and activity context. Desktop uses a centered peach panel; phone uses a bottom sheet with a grip. A translucent plum backdrop protects focus. Close, Escape, backdrop and deliberate downward header drag dismiss the panel. Nested Escape stops at the top panel. Focus returns to the trigger; deletion focuses a remaining control in the active panel. Errors, confirmation and Undo render inside the active panel rather than behind its inert backdrop. Reasons keep their draft when closed; the main check-in stays mounted across section navigation. Panel arrival is a short settling movement and respects reduced motion.

History displays six moments per page and a descriptive mood summary and clamps note previews to two lines, with the complete note available through Read note. Daily little lifts shows one of the day’s one to three activities at a time. Both retain explicit page controls. Horizontal touch navigation starts outside forms and interactive controls; a swipe across the activity card changes only its activity. The extra reason prompts scroll horizontally. Vertical movement, cancellation and secondary touches do not change sections. Pinch zoom stays available. Buttons remain available everywhere, and arrow keys move navigation focus.

The outlined Install app control becomes an icon on phone and disappears after verified installation or standalone launch. The remembered flag is separate from journal data and contains no identity. The browser’s related-app API can detect a prior installation when supported; a fresh install offer resets the flag for reinstalling. The manifest’s self-reference uses the production app ID. Safari’s separate-storage behavior and browser detection limits are stated in the help/docs. App icons continue to derive from the authored smiling emblem.

## Connect an existing journal

The Operate welcome surface separates **Connect existing journal** from creating a new username journal. Connection uses the existing pale fields, outlined coral action, plum headings and visible focus. Code entry is paired with a written device name and explicit inline errors; a failed connection keeps inputs available for retry. On every connected device, including recovered sessions, a native disclosure inside Journal options contains generation, a selectable grouped code, copy action and visible expiry. Only the original session sees the divided connected-device list and removal controls. Instructions refer to the other device rather than assuming the source is a phone. No new palette, fonts, shadows or image assets are introduced.

## Release updates

An available release opens the existing native Panel with a plain heading, a warning to save unfinished work and **Update now / Later**. Postponing preserves the current form and leaves a compact outlined **Update available** control. On phone the reminder sits above bottom navigation and its safe area; on PC it sits in the lower-right corner. The panel reuses the current type, focus treatment and reduced-motion behavior. No extra decoration or image assets.

## Interface language

Keep everyday screens brief and familiar. Say **Your journal**, **Saving…** and **Add demo entries** rather than naming cloud storage, sessions or imports. The welcome form has no technical disclaimer. Put essential consequences beside their action: losing access at sign-out, saving unfinished work before updating, keeping connection codes private and the demo staying in this browser. Recovery and install help give only the next steps and relevant limits; provider and infrastructure details belong in setup documentation.

## Spontaneous moments and daily extras

Check-ins have no time selector; their save timestamp appears in History. Legacy schedule fields remain in stored journals for compatibility and existing entries keep their recorded times. Today uses a compact status row and its side panel for saved moments and patterns. Twelve original stories rotate with the local calendar day; a short setup opens in the shared panel, with the punchline revealed deliberately. The daily word puzzle uses the same compact-card entry and offers an optional first-letter hint. Six stored reason categories remain unchanged; ten additional horizontal prompts add editable words to the note so cloud saves need no schema change. Insights count recent recorded moods and selected reasons; they do not infer a cause or promise a mood change.


## November 2026 personal collection refresh

Welcome uses a deeper plum field with a compact line of angled expressive faces and a pale rounded entry area on phone. Interior cards use paper, lilac and sage to distinguish reading, word play and matching. Today keeps a small visit sprout beside the moment summary on phone; desktop groups visits and a daily evidence-informed wellbeing practice in the side panel. Personal reason chips form a bounded scrolling collection, with explicit add and edit/delete controls. Never imply a streak means a happier person. Success confirmations last two seconds; deletion Undo remains available. Games load on demand.


## Classic journal direction (November 28)

The user requested a more premium, classic appearance after the first refresh. Main headlines and reading titles now use self-hosted Newsreader Variable (weight axis), with real italic for literary emphasis. DM Sans retains controls, body copy and mood labels; the Bricolage wordmark uses an open width. Ivory #faf7f0, plum #35243e, muted plum #746776, paper #f1ebdf and line #dfd6c8 replace the previous peach-heavy frame. Restrained gold #dfcaa2 belongs to the authored journal-cover illustration, with a single soft shadow to suggest its physical form. This is a deliberate exception to the earlier flat-surface rule for that illustration only.

The check-in uses editorial dividers instead of a large rounded container. Side summaries remain on softly bordered paper. The daily reading and game cards keep muted category colors and serif titles. Startup shows a centered cloth-cover journal and a brief status; the cover arrives once and a small status dot breathes until loaded. Both honor reduced motion. No fake minimum loading time, estimated progress or sign-out action appears during ordinary startup. Genuine failures keep existing recovery controls.
