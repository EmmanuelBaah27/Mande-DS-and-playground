# Gesso grid

Layout rules for Gesso's components. A product that starts from Gesso keeps these rules until its owner changes them.

## 1. 8px base grid

Every padding, gap, margin, control height and fixed size is a multiple of 8. A 4px half-step is allowed only inside a control, such as the gap between an icon and its label.

- Control heights: 32 (`sm`), 40 (default), 48 (`lg`).
- Badge height: 24.
- Gaps between groups: 16, 24 or 32. Gaps inside a group: 8.

## 2. Radius by job

Pick a radius by what the element does, not by its size.

| Role | Value | Use |
| --- | --- | --- |
| `shape-badge` | 4 | Badges and chips |
| `shape-control` | 6 | Buttons and toggles |
| `shape-field` | 6 | Inputs |
| `shape-surface` | 12 | Cards |
| `shape-overlay` | 12 | Dialogs, menus and popovers |

A nested radius is the outer radius minus the inset. If that is 4 or less, use `shape-badge`.

## 3. Surfaces

Cards and dialogs have a 24px inset on every side. A card's header, content and footer share that inset, with a 24px gap between them.

## 4. Type budget

- One family for interface text (`font-sans`) and one for code (`font-mono`).
- Per component: at most three sizes and three weights. Pick sizes from 12, 14, 16, 18, 20 and 24, and weights from 400, 500 and 600.
- Base interface text is 14px (`text-sm`). Titles use `text-lg` with `font-semibold`.
