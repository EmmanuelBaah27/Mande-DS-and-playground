# Gesso design system

Gesso is the base design system that new products start from. It has neutral values and no brand. A product gets its own copy of Gesso and then changes it freely. Read this file, `GRID.md` and `TASTE.md` before you change Gesso or build with it.

## Files

Gesso is laid out like a product's design-system package (`packages/ui`), so `canon init` can copy this folder as it is.

| Path | What it holds |
| --- | --- |
| `gesso.json` | Name, version, file map and the packages Gesso needs |
| `tokens/*.tokens.json` | The tokens, in the [W3C Design Tokens format](https://www.designtokens.org/) (2025.10). These are the source. |
| `gesso.resolver.json` | Which token files make the light foundation, and the dark theme on top |
| `styles.template.css` | The CSS around the generated tokens |
| `src/styles.css` | The stylesheet a product imports. It loads Tailwind, then `src/tokens.css`. |
| `src/tokens.css` | Generated. Every token as a CSS variable and Tailwind theme value. |
| `TOKENS.md`, `TOKENS.json` | Generated. Every token with its value in each theme, as a page and as data. |
| `src/components/ui/` | The components |
| `src/index.ts` | Exports every component |

Never edit a generated file. Edit the token files or the template, then run `pnpm lab tokens` in Canon. `pnpm lab tokens --check` and `pnpm verify:design` fail when a generated file is out of date.

## Rule 1: keep shadcn's role names

Gesso's color roles use shadcn's names: `background`, `foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, `chart-1` to `chart-5`, the `sidebar` roles, each `-foreground` pair, and `--radius`. Because of this, a component added with shadcn works in Gesso with no renaming.

- Never rename or remove a shadcn role.
- Set your own value for any role.
- Add a role when a product needs a job that shadcn has no name for. Gesso adds `destructive-foreground`, `success`, `success-foreground`, `warning`, `warning-foreground` and `scrim`.
- Keep `input` and `ring` at 3:1 contrast or more against `background` and `card` in both themes, so people can find a field and see focus (WCAG 1.4.11). Gesso's `input` is darker than shadcn's default for this reason. A test checks it.

## Tokens

| Group | Tokens | Use |
| --- | --- | --- |
| Color primitives | `primitive-neutral-0` to `-1000`; `red`, `amber`, `green` and `blue` shades | Raw values only. Components never use them directly. |
| Color roles | The shadcn roles plus Gesso's additions | Every color in a component. Each role has a light and a dark value. |
| Color palette | `bg-neutral-100`, `text-red-600` and the like | An exact shade that must not change with the theme. Rare. |
| Text | `text-xs` (12), `text-sm` (14), `text-base` (16), `text-lg` (18), `text-xl` (20), `text-2xl` (24) | Base interface text is `text-sm`. |
| Font | `font-sans`, `font-mono`; weights `regular`, `medium`, `semibold` | The system font stacks, so Gesso needs no font package. |
| Radius | `rounded-sm` to `rounded-2xl`; roles `shape-control`, `shape-field`, `shape-badge`, `shape-surface`, `shape-overlay` | Components use the roles. |
| Spacing | `control-sm` (32), `control` (40), `control-lg` (48), `badge` (24), `dialog-max` | Named sizes. Everything else uses the 8px grid. |
| Elevation | `shadow-xs`, `shadow-sm`, `shadow-lg` | Fields and buttons, cards, dialogs. |
| Motion | `duration-fast`, `duration-enter`, `duration-exit`; `ease-out`, `ease-in-out` | Under 300ms. |

Every token has a `$description`. Gesso data, such as `status`, goes under `$extensions["dev.canon"]`.

### Token docs

Each token carries its own guidance in its token file, so the docs change with the value. Canon defines the fields once, in `scripts/token-docs.mjs`:

| Field | Where | What it says |
| --- | --- | --- |
| Description | `$description` | What the token is |
| Usage | `$extensions["dev.canon"].docs.usage` | When to use it |
| Do | `$extensions["dev.canon"].docs.do` (a list) | What to do with it |
| Don't | `$extensions["dev.canon"].docs.dont` (a list) | What not to do with it |
| Accessibility | `$extensions["dev.canon"].docs.accessibility` | Contrast, motion or other access needs |
| Status | `$extensions["dev.canon"].status` | `stable` (default), `compatibility` or `deprecated` |

A group can carry docs too. A token without its own shows its group's, the way `$description` works. Every Gesso token shows a description, usage, do and don't; a test checks it. Edit them in the token file, or open a token on Canon's Tokens page for Gesso and choose **Edit docs**. Canon saves the edit to the token file, never changes the value, and rebuilds the generated files.

## Components

| Component | Variants and sizes | States and accessibility |
| --- | --- | --- |
| Button | `default`, `secondary`, `outline`, `ghost`, `destructive`, `link`; `sm`, `default`, `lg`, `icon`, `icon-sm`, `icon-lg` | Hover, focus ring, disabled, `aria-invalid`. A native button, or any element through `asChild`. An icon-only button needs an `aria-label`. |
| Input | Native input types | Placeholder, focus ring, disabled, `aria-invalid`. Always give it a label where it is used. |
| Card | `Card` with `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter` | A plain container. Give it a heading when it is a page region. |
| Dialog | The `scrim` role dims the page behind it. `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` | Traps focus, closes on Escape, returns focus to the trigger. Every dialog needs a `DialogTitle`. |
| Badge | `default`, `secondary`, `outline`, `success`, `warning`, `destructive` | Status text stays readable in both themes. A badge link gets a hover fill. |

Each component keeps shadcn's API: the same props, `data-slot` attributes and `asChild`. Its classes use only Gesso's tokens.

## Add or change a component

1. Start from shadcn's version of the component, so it shares shadcn's foundation. Change its `@/lib/utils` import to the relative `../../lib/utils`, so Gesso keeps working wherever the folder is copied.
2. Restyle it with Gesso's roles and tokens. Do not add raw colors, sizes or shadows. If a token is missing, add it to the token files with a `$description`.
3. Import only Gesso's own files (with relative paths) and the packages listed in `gesso.json`.
4. Cover the default, hover, focus, disabled and invalid states in light and dark.
5. Add it to `gesso.json`, `src/index.ts`, this file, and Canon's Gesso preview.

## Check your work

- `pnpm lab tokens --check`: the generated files match the token files.
- `pnpm test`: Rule 1, no brand values, and that Gesso imports only what it declares.
- Open Canon, pick Gesso, and look at the tokens and components in light and dark.
