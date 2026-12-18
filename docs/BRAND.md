# Khatwa brand tokens

The active app follows the supplied Khatwa.html mobile walkthrough. The React Native implementation lives in apps/mobile/src/walkthrough/. Keep All Round Gothic Book and Demi from §3.3 in place of Outfit. The wordmark and step mark are the supplied images.

The walkthrough uses light mode, white surfaces, navy #001e43 for text and primary buttons, and Process Blue #0082cb for accents. Use its container-relative sizing, 6.2cqw screen padding, pill controls, outlines, photo crops, transitions and reduced motion rules. Sign-in and payment reuse the same header, search field, choice rows, totals and footer.

Use brand and label for navy, bg for white and gold for Process Blue. The tables below also support the archived native screens. Dark and semantic variants, fixed type sizes and legacy component dimensions remain available to those screens. Run npm run tokens after editing token tables.

### 3.1 Colour

| Token              | Light                    | Dark                     | Use                                                                                                                                                                     |
| ------------------ | ------------------------ | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bg`               | `#ffffff`                | `#001e43`                | Page background (dark: the book's navy pages)                                                                                                                           |
| `surface`          | `#ffffff`                | `#0f2c4e`                | DS `surface`: cards, list groups, sheets, bars, open time slots, the selected segment; always with a `separator` edge (dark: navy + 6% white)                           |
| `surface-2`        | `#f5f6f7`                | `#001a3b`                | DS `surface-sunken`: fields, search, segmented track, icon buttons, their chat bubbles, disabled buttons, neutral pills (navy 4% on white; dark: navy + 10% black-navy) |
| `label`            | `#001e43`                | `#ffffff`                | Primary text and icons                                                                                                                                                  |
| `label-2`          | `#4d627b`                | `#b8c0ca`                | Secondary text (navy 70% / white 70%; 4.5:1 on surface)                                                                                                                 |
| `label-3`          | `#8c9aaa`                | `#66788e`                | Disabled text and unavailable slots only                                                                                                                                |
| `separator`        | `#e0e4e8`                | `#294261`                | DS `line`: card and list edges, row dividers, the tab bar edge                                                                                                          |
| `control-border`   | `#7a8a9d`                | `#738398`                | DS `control-border`: outlines of fields, chips, secondary buttons, open time slots, the selected segment; switch off track                                              |
| `brand`            | `#001e43`                | `#59aedd`                | Primary buttons and solid panels use navy in the walkthrough. |
| `brand-text`       | `#001e43`                | `#59aedd`                | Navy links, prices and text buttons. |
| `brand-tint`       | `#e6f2fa`                | `#00325e`                | Quiet selected backgrounds, notices                                                                                                                                     |
| `on-brand`         | `#ffffff`                | `#001e43`                | Text on `brand`                                                                                                                                                         |
| `band`             | `#001e43`                | `#0f2c4e`                | Brand panel: Home header band, welcome                                                                                                                                  |
| `band-label`       | `#ffffff`                | `#ffffff`                | Text and icons on `band`                                                                                                                                                |
| `band-label-2`     | `#b8c0ca`                | `#b8c0ca`                | Secondary text on `band`                                                                                                                                                |
| `band-control`     | `rgba(255,255,255,0.16)` | `rgba(255,255,255,0.12)` | Capsules on `band`                                                                                                                                                      |
| `board`            | `#001e43`                | `#0f2c4e`                | Home's "Starting soon near you" board                                                                                                                                   |
| `board-line`       | `rgba(255,255,255,0.08)` | `rgba(255,255,255,0.10)` | Hairlines between the board's rows                                                                                                                                      |
| `gold`             | `#0082cb`                | `#59aedd`                | Accent fill (was gold): stars, confirmation ring. Also the walkthrough Process Blue                                                                                       |
| `gold-ink`         | `#0064a2`                | `#59aedd`                | Accent as readable text                                                                                                                                                 |
| `gold-tint`        | `#e6f2fa`                | `#00325e`                | Background behind `gold-ink`                                                                                                                                            |
| `success`          | `#0064a2`                | `#59aedd`                | Confirmed status, switches on                                                                                                                                           |
| `success-tint`     | `#e6f2fa`                | `#00325e`                | Confirmed pill background                                                                                                                                               |
| `warning`          | `#001e43`                | `#ffffff`                | Pending, policy notes: ink plus an icon and words                                                                                                                       |
| `warning-tint`     | `#e6f2fa`                | `#00325e`                | Pending pill, policy banner                                                                                                                                             |
| `danger`           | `#001e43`                | `#ffffff`                | Destructive actions and errors: ink plus an icon and words, never colour alone                                                                                          |
| `glass-fill`       | `#ffffff`                | `#0f2c4e`                | Bars and floating controls (flat; no glass, D82)                                                                                                                        |
| `glass-clear`      | `#ffffff`                | `#0f2c4e`                | Floating controls over photos and maps                                                                                                                                  |
| `glass-tint`       | `#ffffff`                | `#0f2c4e`                | Prominent floating control                                                                                                                                              |
| `glass-label`      | `#001e43`                | `#ffffff`                | Glyphs and labels on bars                                                                                                                                               |
| `glass-tint-label` | `#001e43`                | `#ffffff`                | Label on a prominent floating control                                                                                                                                   |
| `glass-stroke`     | `#e0e4e8`                | `#294261`                | Outline of bars and floating controls                                                                                                                                   |
| `glass-highlight`  | `rgba(255,255,255,0)`    | `rgba(255,255,255,0)`    | Unused (no sheen, D82)                                                                                                                                                  |
| `glass-selected`   | `#e6f2fa`                | `#00325e`                | Selected capsule in a bar (active tab)                                                                                                                                  |
| `glass-frosted`    | `#ffffff`                | `#0f2c4e`                | Bar fill                                                                                                                                                                |
| `scrim`            | `rgba(0,30,67,0.55)`     | `rgba(0,30,67,0.72)`     | Navy overlay behind the skill picker. |

### 3.2 Shadow, blur, radius, spacing

| Token                  | Value                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------ |
| `shadow-glass` (light) | `0 0 0 rgba(0,0,0,0)`                                                                            |
| `shadow-glass` (dark)  | `0 0 0 rgba(0,0,0,0)`                                                                            |
| `shadow-card`          | light `0 0 0 rgba(0,0,0,0)`; dark `0 0 0 rgba(0,0,0,0)`. No shadows: the book applies no effects |
| `shadow-primary`       | light `0 0 0 rgba(0,0,0,0)`; dark `0 0 0 rgba(0,0,0,0)`                                          |
| `shadow-thumb`         | light `0 0 0 rgba(0,0,0,0)`; dark `0 0 0 rgba(0,0,0,0)`                                          |
| `glass-blur`           | 24                                                                                               |
| `glass-blur-clear`     | 14                                                                                               |
| `radius-sm`            | 12 (slots, date tiles, thumbnails)                                                               |
| `radius-md`            | 20 (cards, bubbles; DS radius-card)                                                              |
| `radius-lg`            | 28 (sheets, floating bars; DS radius-sheet)                                                      |
| `radius-pill`          | 999 (buttons, chips, search, tabs)                                                               |
| `radius-device`        | 55                                                                                               |
| `space-1…8`            | 4, 8, 12, 16, 20, 24, 32                                                                         |
| `touch`                | 44 minimum touch target                                                                          |

### 3.3 Type scale

All Round Gothic Demi for headlines, titles, labels and key statements; All Round Gothic (Book) for body text (book, Typography page). Boldye is for the logo only, which ships as a picture. Trial font files until the licence is bought; missing characters come from the system font (D82).

| Style        | Size / line  | Weight | Use                                                         |
| ------------ | ------------ | ------ | ----------------------------------------------------------- |
| largeTitle   | Demi 34 / 41 | 600    | Screen titles                                               |
| title1       | Demi 28 / 34 | 600    | Screen headings, sheet titles                               |
| title2       | Demi 22 / 28 | 600    | Section titles                                              |
| title3       | Demi 20 / 25 | 600    | Prices in footers, sub-sections                             |
| headline     | Demi 17 / 22 | 600    | Names, row titles, button labels                            |
| body         | Book 17 / 22 | 400    | Default text, chat                                          |
| callout      | Book 16 / 21 | 400    | Bios, review text                                           |
| subheadline  | Book 15 / 20 | 400    | Metadata, chips, segmented labels                           |
| footnote     | Book 13 / 18 | 400    | Policy notes, secondary metadata                            |
| caption1     | Demi 12 / 16 | 600    | Tab labels, badges, timestamps. **Nothing smaller**         |
| brandHero    | Demi 36 / 40 | 600    | Welcome headline only                                       |
| brandTitle   | Demi 30 / 34 | 600    | Instructor name on profile hero only                        |
| brandConfirm | Demi 32 / 36 | 600    | Booking confirmation headline only                          |
| arBody       | 17 / 26      | 400    | Arabic body (system font until the Arabic typeface arrives) |
| arHeadline   | 17 / 26      | 700    | Arabic names and row titles                                 |
