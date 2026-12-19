---
name: "Happi-Day"
description: "Little moments: a classic personal mood journal."
colors:
  ground: "#faf7f0"
  ink: "#35243e"
  muted: "#746776"
  coral: "#b94131"
  coral-hover: "#a53529"
  surface: "#f1ebdf"
  line: "#dfd6c8"
  primary-hover: "#52365d"
  action-text: "#fff8ef"
  field: "#fff9f2"
  field-border: "#cbb4aa"
  rail: "#2e2036"
  rail-hover: "#523159"
  rail-active: "#4d3a55"
  rail-text: "#e4d1e3"
  rail-current-text: "#fff6ed"
  mobile-current: "#eae4db"
  daily-paper: "#f1ede4"
  story-paper: "#eee4d5"
  word-paper: "#eae5ed"
  memory-paper: "#e5e8dd"
  card-border: "#dfd3c5"
  card-icon: "#786342"
  card-caption: "#705b6a"
  mood-low: "#c9c5e6"
  mood-down: "#bed9df"
  mood-okay: "#efcf75"
  mood-good: "#c2d7ad"
  mood-great: "#f4ad94"
  mood-selected: "#eee7ec"
  chip-selected: "#e9e1ed"
  streak-sage: "#e3e7d6"
  cover-cloth: "#4d3658"
  cover-foil: "#dfcaa2"
  cover-rule: "#99836a"
  cover-spine: "#76607e"
  cover-ribbon: "#bba271"
  welcome-gold: "#decaa6"
  opening-accent: "#8a6b48"
  disabled-bg: "#ead7c8"
  disabled-text: "#816b68"
typography:
  display:
    fontFamily: "Newsreader Variable, Georgia, serif"
    fontSize: "clamp(44px, 4.7vw, 68px)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Newsreader Variable, Georgia, serif"
    fontSize: "clamp(36px, 3.8vw, 54px)"
    fontWeight: 450
    lineHeight: 1.03
    letterSpacing: "-0.025em"
  phone-headline:
    fontFamily: "Newsreader Variable, Georgia, serif"
    fontSize: "37px"
    fontWeight: 450
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  panel-title:
    fontFamily: "Newsreader Variable, Georgia, serif"
    fontSize: "30px"
    fontWeight: 450
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  card-title:
    fontFamily: "Newsreader Variable, Georgia, serif"
    fontSize: "21px"
    fontWeight: 450
    lineHeight: 1.05
  body:
    fontFamily: "DM Sans Variable, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "DM Sans Variable, sans-serif"
    fontSize: "12px"
    fontWeight: 600
  brand:
    fontFamily: "Bricolage Grotesque Variable, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 100, 'opsz' 32"
rounded:
  icon: "10px"
  field: "12px"
  action: "12px"
  card: "12px"
  daily-panel: "16px"
  dialog: "18px"
  chip: "24px"
spacing:
  compact: "8px"
  small: "12px"
  field-inline: "16px"
  panel-inline: "24px"
  section: "28px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.action-text}"
    rounded: "{rounded.action}"
    padding: "17px 22px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.action-text}"
    rounded: "{rounded.action}"
    padding: "17px 22px"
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
  reason-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "14px 16px"
  reason-chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "8px 14px"
  reason-chip-selected:
    backgroundColor: "{colors.chip-selected}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "8px 14px"
  nav-item:
    backgroundColor: "{colors.rail}"
    textColor: "{colors.rail-text}"
    rounded: "{rounded.action}"
    padding: "15px 18px"
  nav-item-current:
    backgroundColor: "{colors.rail-active}"
    textColor: "{colors.rail-current-text}"
    rounded: "{rounded.action}"
    padding: "15px 18px"
  daily-panel:
    backgroundColor: "{colors.daily-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.daily-panel}"
    padding: "22px"
  story-card:
    backgroundColor: "{colors.story-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px"
  word-card:
    backgroundColor: "{colors.word-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px"
  memory-card:
    backgroundColor: "{colors.memory-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px"
---

# Design System: Happi-Day

## Overview

**Creative North Star: "Little moments"**

Happi-Day feels like a personal journal on warm ivory paper: literary serif headlines, clear sans-serif controls, deep plum structure and restrained gold cover details. The five expressive mood faces remain the familiar emotional vocabulary. The user requested the classic refresh after confirming the earlier layout and syncing.

The interface is calm and practical. Editorial dividers organize the main check-in; pale bordered surfaces group secondary content. A small authored cloth-cover journal gives welcome and startup a recognizable signature. Desktop uses a persistent rail; phones use bottom navigation and focused sheets.

**Key Characteristics:**

- Ivory ground, plum primary actions and restrained gold illustration details.
- Newsreader headlines, DM Sans controls and the Bricolage wordmark.
- Five labeled mood faces with an explicit selected check.
- Flat editorial check-in, muted activity cards and bounded reason collections.
- Dedicated startup, honest recovery states and reduced-motion support.

This document describes the current classic UI. Its frontmatter is the machine-readable token source; `.impeccable/design.json` adds preview snippets, tonal ramps, motion, shadows and responsive metadata. Implementation evidence is `src/styles.css`, `src/Icons.tsx`, `src/JournalCover.tsx`, `src/OpeningJournal.tsx`, `src/CheckIn.tsx`, `src/JournalApp.tsx`, `src/CloudAccount.tsx`, `src/Panel.tsx` and `src/DailyExtras.tsx`. The final classic rules in the stylesheet override earlier declarations; the source still contains older cascade layers.

## Colors

### Primary

Deep plum (`ink`) carries headlines, body text and primary filled actions. The primary hover uses `primary-hover`; primary button text uses `action-text`. Coral remains the text-action and keyboard-focus accent, with its existing hover tone.

### Secondary

The five mood colors belong to labeled emotional choices. Muted story, word and memory paper colors distinguish the three activity cards. Sage supports the visit sprout; the selected mood and reason-chip tints are separate tokens.

### Tertiary

Gold is restrained: cover foil, its thin rule and ribbon, welcome italic emphasis and the opening status dot. The decorative cover uses cloth plum, distinct from the deeper navigation rail.

### Neutral

Ivory ground, paper surface, daily-panel paper, muted plum text and fine warm rules establish the journal. The reason textarea retains its slightly peach field fill and border. Desktop navigation uses the rail, hover, active and text tokens; phone current navigation uses the pale `mobile-current` tone. Disabled primary controls retain the implemented muted peach pair.

**The Labeled Feeling Rule.** Always pair an interactive mood face with its written label; color and facial expression do not carry the selection alone.

## Typography

Newsreader Variable with Georgia/serif fallback supplies the literary headlines and reading titles. DM Sans Variable supplies body copy, inputs, navigation and mood labels. Bricolage Grotesque Variable remains the wordmark, with open width (100), optical size (32) and weight (700). Newsreader normal and real italic Latin weight-variable files are self-hosted; unsupported scripts fall back.

The frontmatter records the main roles. Desktop welcome display scales from 44 to 68px; the check-in question scales from 36 to 54px. On phones the check-in question is 37px with a compact .98 line-height. Welcome display is 34px, reducing to 30px on short phones; the entry form title is 48px on desktop and 36px on phone. Dialog headings are 30px. Extra-card titles are 21px, reducing to 19px on phone. Most working UI text is 12–16px; small metadata is 10–13px. Story paragraphs use 16px text, 1.7 line-height and a 62ch maximum measure. These are observed component sizes, not a new universal scale.

**The Clear Control Rule.** Use Newsreader for headlines and reading titles; keep controls, mood labels and journal body copy in DM Sans.

## Layout

The journal shell fills `100dvh`. A desktop rail and a 72px topbar frame a fluid workspace capped at 1400px. The main check-in and side summary occupy two columns; the check-in aligns at the top with fine horizontal dividers, rather than filling a large rounded box. The side summary groups today's moments, visit streak, daily practice, descriptive patterns and activity links.

At 760px and below, the rail becomes bottom navigation and the side panel dissolves into the main reading order. A 54px phone header, safe-area padding and reserved navigation space protect controls. The question is followed by moment and streak summaries, five moods, optional reasons and Save. On taller phones the three daily cards sit below; at heights up to 700px they remain available in Little lifts to keep check-in controls accessible. Internal scrolling handles long content, enlarged type, keyboards and short landscape windows. The 1000px, 1200px and 1600px rules adjust desktop density and gutters.

Welcome is split into plum storytelling and an ivory form on desktop. Phone stacks a compact plum header with a small journal cover above the form. Startup centers the journal cover, literary message and status between the brand and a quiet footer. It uses the actual loading duration.

Spacing uses small working gaps (8–12px), field insets (16px), panel insets (24px) and larger section separation (28px). Component-specific exceptions are preserved in the snippets, including desktop check-in padding (30px 0 22px) and phone padding (13px 0 8px).

## Elevation & Depth

Flat fields, borders and tonal layering define the interface. A translucent plum dialog backdrop (`#21132880`) separates protected focus from the page. There are two authored shadows: the floating notice (`0 8px 28px #3e224825`) and the physical journal cover (`9px 15px 27px #170e2026`). The cover's offset and rotation describe an illustrated object; they are not a general card treatment.

**The Flat Surface Rule.** Keep forms, panels and navigation flat; reserve the two implemented soft shadows for the journal-cover illustration and floating notice.

## Shapes

Fields, primary buttons and activity cards use softly squared corners (12px); icon targets use 10px, the daily summary uses 16px and dialogs use 18px. On phone, dialog positioning remains a bottom sheet with the current 18px rounding applied by the final classic rule. Reason chips are pills (24px); native mood radio labels retain the face-shaped selected outline (40px 40px 12px 12px). The main check-in has square corners and horizontal rules. The cover alone has an asymmetric bound-book silhouette (3px 12px 12px 3px), a spine line and notched ribbon.

## Components

### Buttons and fields

Primary actions are plum with light text, 12px corners, 17px 22px padding and a minimum height of 54px. Hover changes to the primary-hover tone; press scales gently to .985. The check-in button is 52px minimum on phone. Disabled primary actions use the documented muted pair. Icon actions provide at least 44px targets; text actions remain coral. Visible focus uses a 3px coral outline, generally offset 4px, with light focus treatment inside the rail or notice. Inputs retain 16px text on phone. Reason textareas use 14px 16px padding and 120px minimum height inside the sheet.

### Naming feelings

Each mood face has a distinct expression and retains a written label and checked state. After a mood is selected, an optional link opens a native sheet with multiple selectable feeling words. Selections have a visible check as well as a tint; the user can skip the step. The words are included in the entry note so the existing history and cloud schema continue to work.

### Personal reason collection

Reusable reason chips wrap inside a bounded scrolling collection: up to 210px/28dvh on desktop, 190px/26dvh on phone. Their selected state has a plum border and pale tint, with `aria-pressed`. Edit reveals separate, named delete controls. The explicit add row and custom text stay beneath the list. New words are remembered only after a successful mood save; deletion hides future choices without rewriting past entries. Keep all error and draft feedback in the active panel.

### Navigation and history

Desktop navigation uses the plum rail with a lighter current item. Phone uses an ivory bar with a pale current item. Today, Little lifts and History remain available through buttons; arrow keys move navigation focus. Horizontal touch gestures outside controls change sections; swiping an activity changes only that activity. History uses a compact Monday-first monthly calendar with mood filtering and full-note panels. Selecting a date shows all of its moments in a compact desktop column or a phone sheet. The month opens at the latest saved date; arrow keys move through dates across month boundaries. Previous/Next month, Today and a month picker provide direct navigation. Desktop also offers JSON export. Saved entries remain divided rows, not elevated cards.

### Calendar history

A month is a table of seven weekday columns and four to six week rows, with fine warm rules. Each date is a native button: the date, count and individual mood dots summarize actual entries without averaging them. Selected dates use plum with ivory text; today is underlined. The accessible name includes the full date, count and recorded mood names, and arrow keys maintain a single tab stop while moving across months. A labeled mood legend explains the colors. Horizontal touch swipes on the calendar change only its month: left advances, right goes back. A deliberate 70px movement with horizontal dominance distinguishes swipes from taps and vertical scrolling. Cancelled or secondary touches and mouse drags do not change months; a completed swipe suppresses its incidental click. Vertical pan and pinch zoom remain enabled.

Desktop cells have a 68px minimum height, with a 1.6:1 calendar/detail column ratio and a 28px gap. Narrow desktop windows stack the day details. Phone cells use 58px minimum height, reducing to 47px on short screens; the month heading stays on one line at 24px. The day sheet reuses the native panel and places errors, confirmation and Undo inside it. Patterns open separately to keep the calendar compact. The full journal export remains a desktop action. No saved timestamp or journal data is changed by this view.

### Daily extras and wellbeing

Story, word puzzle and matching-game cards use their muted paper tones, serif titles and outlined SVG icons. They open the shared dialog and games load on demand. Sixteen original stories rotate by local day; the word puzzle offers a hint and the matching game has no timer. Daily practices link to the NHS and WHO sources. A sprout marks the consecutive-day visit streak; it is an invitation to return, not a measure of mood.

### Journal cover and startup

`JournalCover` is authored HTML/CSS and inline SVG, not a downloaded image. Its default dimensions are 184×234px; startup and welcome scale it for the viewport. The cover is decorative and hidden from assistive technology. `OpeningJournal` gives normal authentication and initial history loading a shared screen, with `role="status"` on the opening message. It contains no sign-out or retry control. Genuine loading errors use the existing recovery screen and actionable retry.

### Panels, feedback and motion

Native dialogs contain optional reasons, saved moments, account settings, notes, stories and games. Close, Escape, backdrop and deliberate downward header drag dismiss them; focus returns to the trigger. Save feedback lasts two seconds. Delete confirmation retains Undo until dismissed or replaced. Update offers and installation controls preserve access to the working UI.

Controls transition in 150ms. A selected face settles once in 240ms; dialogs arrive in 180ms. The cover arrives once in 650ms with `cubic-bezier(.16,1,.3,1)` and the loading dot breathes in 1.4s alternating cycles. The live loading duration is never stretched to show animation.

**The Reduced Motion Rule.** Honor reduced motion by removing animations and transitions and using automatic scroll behavior.

## Do's and Don'ts

### Do

- Do use ivory paper, plum structure and primary actions, and restrained gold illustration details.
- Do retain written mood labels, checked states, visible keyboard focus and native radio behavior.
- Do use the existing SVG faces, emblem and journal-cover artwork with locally loaded fonts.
- Do preserve drafts when panels close and when sections change.
- Do let long content, zoom and short windows scroll inside the page or panel.

### Don't

- Don't use coral as the primary filled button color; coral remains for text actions and focus.
- Don't add shadows to ordinary fields, cards, panels or navigation.
- Don't show recovery or sign-out actions during normal startup or impose a fake minimum loading time.
- Don't let fixed navigation, notices or the update offer obscure the last actionable content.
- Don't turn a visit streak into a mood target or promise constant happiness.
