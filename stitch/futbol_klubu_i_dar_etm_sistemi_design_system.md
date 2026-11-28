---
name: "Futbol Klubu İdarəetmə Sistemi"
description: "Clean, modern, sporty light-mode design system for a football club management platform serving Directors, Trainers, and Players/Parents in Azerbaijani."
---

## Overview

**Futbol Klubu İdarəetmə Sistemi** is a multi-role football (soccer) club operations and finance platform used by club **Directors**, **Trainers**, and **Players/Parents**. The visual identity balances athletic energy with administrative clarity: crisp pure white cards (`#FFFFFF`) rest on a cool light-gray canvas (`#F6F7F9`), anchored by a bold football red (`#D62828`) primary action color and dark charcoal (`#1B1F24`) typography and navigation chrome.

The aesthetic is **Corporate / Modern Sporty**: generous whitespace, 12px rounded card corners, subtle low-opacity shadows, and clear semantic status indicators so financial balances, schedule conflicts, and attendance states can be scanned at a glance. All UI copy is written in Azerbaijani.

## Colors

The palette is built around the club's red-and-white crest, pairing high-contrast neutrals with strict semantic status colors.

- **Primary (`#D62828`):** Strong football red reserved exclusively for primary actions, active navigation states, and debt/overdue alerts.
- **Neutrals (`#FFFFFF`, `#F6F7F9`, `#1B1F24`, `#E3E6EA`):** Pure white card surfaces over a very light gray background, with dark charcoal text and crisp mid-gray borders.
- **Semantic Status:** Green (`#2E9E5B`) indicates paid invoices and present attendance; Amber (`#F2A900`) indicates pending states and schedule/conflict warnings; Red (`#D62828`) indicates debt, overdue payments, and critical conflicts.

```yaml
colors:
  primary: "#D62828"
  on-primary: "#FFFFFF"
  primary-container: "#FFEDEA"
  on-primary-container: "#93000D"
  secondary: "#FFFFFF"
  on-secondary: "#1B1F24"
  background: "#F6F7F9"
  on-background: "#1B1F24"
  surface: "#FFFFFF"
  on-surface: "#1B1F24"
  surface-container-low: "#F6F7F9"
  surface-container: "#ECEFF3"
  on-surface-variant: "#5C6470"
  outline: "#E3E6EA"
  outline-strong: "#CBD1D8"
  sidebar: "#1B1F24"
  on-sidebar: "#FFFFFF"
  sidebar-muted: "#9CA3AF"
  success: "#2E9E5B"
  on-success: "#0F291A"
  success-container: "#E8F7EE"
  on-success-container: "#166534"
  warning: "#F2A900"
  on-warning: "#1B1F24"
  warning-container: "#FEF6E0"
  on-warning-container: "#7A5200"
  error: "#D62828"
  on-error: "#FFFFFF"
  error-container: "#FFEDEA"
  on-error-container: "#93000D"
```

## Typography

Geometric sans-serif typography pairs **Poppins** for bold, confident headings and metric figures with **Inter** for high-legibility body copy, tables, and form controls. **Source Code Pro** is used for receipt numbers and tabular identifiers.

```yaml
typography:
  display-lg:
    fontFamily: "Poppins"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Poppins"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Poppins"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Web dashboards use a persistent `256px` left sidebar (`#1B1F24`) paired with a `64px` top bar and a fluid main content grid (`24px` page padding, `20px–24px` card gutters). Mobile screens use a `390px` single-column fluid layout with `16px` horizontal margins, generous `44px+` touch targets, a sticky bottom action or `64px` bottom tab bar (max 5 tabs). Spacing follows a strict 4px/8px grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on clean tonal separation—white `#FFFFFF` cards against the `#F6F7F9` canvas—reinforced by `1px` `#E3E6EA` borders and soft, diffused ambient shadows (`0 2px 8px rgba(27, 31, 36, 0.04)`). Interactive drawers and modals elevate with slightly deeper soft shadows (`0 12px 32px rgba(27, 31, 36, 0.12)`).

## Shapes

Cards, stat tiles, tables, and form containers consistently use `12px` (`rounded-md`) corners. Buttons and inputs use `10px` (`rounded`) or `12px` (`rounded-md`), while status chips, badges, and player avatars use `9999px` (`rounded-full`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and athletic: button hovers and tab switches settle in `120ms`, while drawers and side panels slide in over `220ms` with a decelerating curve. Nothing loops or animates purely for decoration.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Language:** All interface labels, headings, statuses, and sample data are in natural Azerbaijani (e.g., *Ödənilib*, *Gözləyir*, *Borc*, *Planlaşdırılıb*, *Oynanıb*, *Ləğv edilib*).
- **Tone:** Direct, sporty, and professional. Action buttons use clear verb phrases (*Daxil ol*, *Təhvil təsdiqlə*, *Məşq əlavə et*, *Yadda saxla*, *Online ödə*).
- **Numbers & Currency:** All monetary amounts use Azerbaijani Manat (`₼`) with `tabular-nums` alignment (e.g., `60 ₼`, `4 850 ₼`). Dates use `DD.MM.YYYY` or short Azerbaijani month names.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
