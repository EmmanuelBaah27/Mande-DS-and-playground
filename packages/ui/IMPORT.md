# Mande: import onto Gesso

`canon init` read 3 stylesheets and turned Mande's colors into Gesso 0.1.0's token files (`tokens/`). Your stylesheets were not changed. Nothing uses the new tokens until you import `src/tokens.css`.

- **Roles set from your styles:** 29
- **Conflicts to decide:** 0
- **Colors with no Gesso role:** 23
- **Gesso values kept** (your styles set no value): 8
- **Values the import could not read:** 0

## Conflicts

None.

## Colors with no Gesso role

These Tailwind colors are not Gesso roles, so the import left them where they are. Decide for each: add it to Gesso as a new role, point it at an existing role, or remove it.

| Variable | Value | Where |
| --- | --- | --- |
| `--color-accent-border` | `oklch(80.0% 0.094 204)` | packages/ui/src/tokens/globals.css:357 |
| `--color-accent-subtle` | `oklch(97.0% 0.017 204)` | packages/ui/src/tokens/globals.css:356 |
| `--color-border-disabled` | `oklch(92.5% 0 0)` | packages/ui/src/tokens/globals.css:362 |
| `--color-border-strong` | `oklch(88.7% 0 0)` | packages/ui/src/tokens/globals.css:359 |
| `--color-border-subtle` | `oklch(12.5% 0.003 255 / 8%)` | packages/ui/src/tokens/globals.css:358 |
| `--color-danger` | `oklch(49.9% 0.233 28)` | packages/ui/src/tokens/globals.css:352 |
| `--color-danger-border` | `oklch(80.8% 0.162 30)` | packages/ui/src/tokens/globals.css:353 |
| `--color-danger-subtle` | `oklch(97.1% 0.026 33)` | packages/ui/src/tokens/globals.css:354 |
| `--color-destructive-hover` | `oklch(42.5% 0.198 28)` | packages/ui/src/tokens/globals.css:348 |
| `--color-disabled` | `oklch(92.5% 0 0)` | packages/ui/src/tokens/globals.css:360 |
| `--color-disabled-foreground` | `oklch(63.0% 0 0)` | packages/ui/src/tokens/globals.css:361 |
| `--color-info` | `oklch(58.3% 0.187 255)` | packages/ui/src/tokens/globals.css:298 |
| `--color-info-border` | `oklch(75.3% 0.128 248)` | packages/ui/src/tokens/globals.css:300 |
| `--color-info-subtle` | `oklch(96.6% 0.017 248)` | packages/ui/src/tokens/globals.css:299 |
| `--color-inverted-foreground` | `oklch(100.0% 0 0)` | packages/ui/src/tokens/globals.css:350 |
| `--color-overlay` | `oklch(12.5% 0 0 / 50%)` | packages/ui/src/tokens/globals.css:364 |
| `--color-primary-hover` | `oklch(90.5% 0.184 119)` | packages/ui/src/tokens/globals.css:347 |
| `--color-subtle` | `oklch(98.3% 0 0)` | packages/ui/src/tokens/globals.css:349 |
| `--color-success-border` | `oklch(83.0% 0.140 147)` | packages/ui/src/tokens/globals.css:304 |
| `--color-success-subtle` | `oklch(96.4% 0.028 149)` | packages/ui/src/tokens/globals.css:303 |
| `--color-text-tertiary` | `oklch(63.0% 0 0)` | packages/ui/src/tokens/globals.css:363 |
| `--color-warning-border` | `oklch(78.8% 0.131 64)` | packages/ui/src/tokens/globals.css:308 |
| `--color-warning-subtle` | `oklch(96.6% 0.017 70)` | packages/ui/src/tokens/globals.css:307 |

## Stylesheets nothing imports

No other file in the repo names these, so the import did not read them. If they are old copies, consider removing them.

- `packages/ui/src/tokens/colors.css`
- `packages/ui/src/tokens/semantic.css`

## Roles set from your styles

| Role | Value | Comes from |
| --- | --- | --- |
| `background` | `oklch(100.0% 0 0)` | --color-background (packages/ui/src/tokens/globals.css:318) -> --semantic-neutral-bg (packages/ui/src/tokens/globals.css:396) -> --color-neutral-white (packages/ui/src/tokens/globals.css:16) |
| `foreground` | `oklch(12.5% 0.003 255)` | --color-foreground (packages/ui/src/tokens/globals.css:319) -> --semantic-neutral-text (packages/ui/src/tokens/globals.css:402) -> --color-neutral-900 (packages/ui/src/tokens/globals.css:26) |
| `card` | `oklch(100.0% 0 0)` | --color-card (packages/ui/src/tokens/globals.css:327) -> --semantic-surface-card (packages/ui/src/tokens/globals.css:458) -> --color-neutral-white (packages/ui/src/tokens/globals.css:16) |
| `card-foreground` | `oklch(12.5% 0.003 255)` | --color-card-foreground (packages/ui/src/tokens/globals.css:328) -> --semantic-neutral-text (packages/ui/src/tokens/globals.css:402) -> --color-neutral-900 (packages/ui/src/tokens/globals.css:26) |
| `popover` | `oklch(100.0% 0 0)` | --color-popover (packages/ui/src/tokens/globals.css:324) -> --semantic-surface-card (packages/ui/src/tokens/globals.css:458) -> --color-neutral-white (packages/ui/src/tokens/globals.css:16) |
| `popover-foreground` | `oklch(12.5% 0.003 255)` | --color-popover-foreground (packages/ui/src/tokens/globals.css:325) -> --semantic-neutral-text (packages/ui/src/tokens/globals.css:402) -> --color-neutral-900 (packages/ui/src/tokens/globals.css:26) |
| `primary` | `oklch(89.0% 0.205 119)` | --color-primary (packages/ui/src/tokens/globals.css:330) -> --semantic-primary-bg (packages/ui/src/tokens/globals.css:407) -> --color-lime-500 (packages/ui/src/tokens/globals.css:45) |
| `primary-foreground` | `oklch(12.5% 0.003 255)` | --color-primary-foreground (packages/ui/src/tokens/globals.css:331) -> --semantic-primary-text-on-bg (packages/ui/src/tokens/globals.css:412) -> --color-neutral-900 (packages/ui/src/tokens/globals.css:26) |
| `secondary` | `oklch(96.5% 0 0)` | --color-secondary (packages/ui/src/tokens/globals.css:333) -> --semantic-neutral-bg-muted (packages/ui/src/tokens/globals.css:398) -> --color-neutral-100 (packages/ui/src/tokens/globals.css:18) |
| `secondary-foreground` | `oklch(12.5% 0.003 255)` | --color-secondary-foreground (packages/ui/src/tokens/globals.css:334) -> --semantic-neutral-text (packages/ui/src/tokens/globals.css:402) -> --color-neutral-900 (packages/ui/src/tokens/globals.css:26) |
| `muted` | `oklch(96.5% 0 0)` | --color-muted (packages/ui/src/tokens/globals.css:321) -> --semantic-neutral-bg-muted (packages/ui/src/tokens/globals.css:398) -> --color-neutral-100 (packages/ui/src/tokens/globals.css:18) |
| `muted-foreground` | `oklch(50.0% 0.012 255)` | --color-muted-foreground (packages/ui/src/tokens/globals.css:322) -> --semantic-neutral-text-secondary (packages/ui/src/tokens/globals.css:403) -> --color-neutral-500 (packages/ui/src/tokens/globals.css:22) |
| `accent` | `oklch(98.3% 0 0)` | --color-accent (packages/ui/src/tokens/globals.css:336) -> --semantic-neutral-bg-subtle (packages/ui/src/tokens/globals.css:397) -> --color-neutral-50 (packages/ui/src/tokens/globals.css:17) |
| `accent-foreground` | `oklch(12.5% 0.003 255)` | --color-accent-foreground (packages/ui/src/tokens/globals.css:337) -> --semantic-neutral-text (packages/ui/src/tokens/globals.css:402) -> --color-neutral-900 (packages/ui/src/tokens/globals.css:26) |
| `destructive` | `oklch(49.9% 0.233 28)` | --color-destructive (packages/ui/src/tokens/globals.css:339) -> --semantic-danger-bg (packages/ui/src/tokens/globals.css:426) -> --color-red-500 (packages/ui/src/tokens/globals.css:119) |
| `destructive-foreground` | `oklch(100.0% 0 0)` | --color-destructive-foreground (packages/ui/src/tokens/globals.css:340) -> --semantic-danger-text-on-bg (packages/ui/src/tokens/globals.css:431) -> --color-neutral-white (packages/ui/src/tokens/globals.css:16) |
| `success` | `oklch(53.5% 0.172 144)` | --color-success (packages/ui/src/tokens/globals.css:302) -> --semantic-success-text (packages/ui/src/tokens/globals.css:417) -> --color-green-500 (packages/ui/src/tokens/globals.css:133) |
| `warning` | `oklch(64.6% 0.210 61)` | --color-warning (packages/ui/src/tokens/globals.css:306) -> --semantic-warning-text (packages/ui/src/tokens/globals.css:423) -> --color-orange-500 (packages/ui/src/tokens/globals.css:89) |
| `border` | `oklch(92.5% 0 0)` | --color-border (packages/ui/src/tokens/globals.css:342) -> --semantic-neutral-border (packages/ui/src/tokens/globals.css:399) -> --color-neutral-200 (packages/ui/src/tokens/globals.css:19) |
| `input` | `oklch(92.5% 0 0)` | --color-input (packages/ui/src/tokens/globals.css:343) -> --semantic-neutral-border (packages/ui/src/tokens/globals.css:399) -> --color-neutral-200 (packages/ui/src/tokens/globals.css:19) |
| `ring` | `oklch(50.0% 0.012 255)` | --color-ring (packages/ui/src/tokens/globals.css:344) -> --semantic-focus-ring (packages/ui/src/tokens/globals.css:462) -> --color-neutral-500 (packages/ui/src/tokens/globals.css:22) |
| `sidebar` | `hsl(0 0% 98%)` (not on a palette shade) | --color-sidebar (packages/ui/src/tokens/globals.css:389) -> --sidebar (packages/ui/src/tokens/globals.css:465) |
| `sidebar-foreground` | `hsl(240 5.3% 26.1%)` (not on a palette shade) | --color-sidebar-foreground (packages/ui/src/tokens/globals.css:387) -> --sidebar-foreground (packages/ui/src/tokens/globals.css:466) |
| `sidebar-primary` | `hsl(240 5.9% 10%)` (not on a palette shade) | --color-sidebar-primary (packages/ui/src/tokens/globals.css:385) -> --sidebar-primary (packages/ui/src/tokens/globals.css:467) |
| `sidebar-primary-foreground` | `hsl(0 0% 98%)` (not on a palette shade) | --color-sidebar-primary-foreground (packages/ui/src/tokens/globals.css:383) -> --sidebar-primary-foreground (packages/ui/src/tokens/globals.css:468) |
| `sidebar-accent` | `hsl(240 4.8% 95.9%)` (not on a palette shade) | --color-sidebar-accent (packages/ui/src/tokens/globals.css:381) -> --sidebar-accent (packages/ui/src/tokens/globals.css:469) |
| `sidebar-accent-foreground` | `hsl(240 5.9% 10%)` (not on a palette shade) | --color-sidebar-accent-foreground (packages/ui/src/tokens/globals.css:379) -> --sidebar-accent-foreground (packages/ui/src/tokens/globals.css:470) |
| `sidebar-border` | `hsl(220 13% 91%)` (not on a palette shade) | --color-sidebar-border (packages/ui/src/tokens/globals.css:377) -> --sidebar-border (packages/ui/src/tokens/globals.css:471) |
| `sidebar-ring` | `hsl(217.2 91.2% 59.8%)` (not on a palette shade) | --color-sidebar-ring (packages/ui/src/tokens/globals.css:375) -> --sidebar-ring (packages/ui/src/tokens/globals.css:472) |

## Gesso values kept

Your styles set no value for these roles, so they keep Gesso's: `success-foreground`, `warning-foreground`, `chart-1`, `chart-2`, `chart-3`, `chart-4`, `chart-5`, `scrim`.

These Gesso shades are still in `tokens/color.primitives.tokens.json`, because your styles have no shade by that name. Gesso's own roles and palette may point at them: `neutral.0`, `neutral.950`, `neutral.1000`, `amber.50`, `amber.100`, `amber.300`, `amber.500`, `amber.600`, `amber.700`, `amber.900`.
