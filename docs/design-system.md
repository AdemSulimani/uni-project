# Design system — Mountain Hiking & Exploration Platform

Shared reference for the look and feel. Read this before adding UI so we don't
end up with four shades of green and three button styles.

## Files

| File | Holds | Rule |
|---|---|---|
| `assets/css/tokens.css` | All colours, type, spacing, radius, shadow | Only place a raw hex value may appear |
| `assets/css/base.css` | Reset, headings, layout primitives, focus ring | No components here |
| `assets/css/components.css` | Buttons, badges, site chrome | References tokens only, never raw hex |
| `assets/css/style.css` | Entry point — imports the three above | Pages link only this |
| `pages/styleguide.html` | Live reference of everything | Open it to see the system |

Pages link `assets/css/style.css` and nothing else.

## Typography — Poppins

Loaded from Google Fonts at weights **400, 500, 600, 700**.

Poppins is a geometric sans with a tall x-height and wide letterforms. Two
consequences are built into the scale:

- **Negative tracking on display sizes** (`--tracking-tight`, -0.02em). Without
  it, large headings sprawl across the line.
- **Generous body line-height** (1.6). The tall x-height makes tight leading
  read as cramped.

Weights below 400 are deliberately not loaded — Poppins Light disappears over
the photographic hero images this project will use.

| Token | Size | Use |
|---|---|---|
| `--text-display` | fluid 42→64px | Hero `h1` only, via `.display` |
| `--text-4xl` | 42px | `h1` |
| `--text-3xl` | 34px | `h2` |
| `--text-2xl` | 28px | `h3` |
| `--text-xl` | 22px | `h4` |
| `--text-lg` | 18px | Lead paragraphs, via `.lead` |
| `--text-base` | 16px | Body |
| `--text-sm` | 14px | Meta, captions |
| `--text-xs` | 12px | Badges, eyebrows |

Helper classes: `.display`, `.lead`, `.prose` (caps measure at 68ch),
`.eyebrow` (uppercase overline), `.text-muted`, `.text-strong`.

## Colour

Tokens come in two layers. **Components must only ever use the semantic
layer** (`--text`, `--surface`, `--border`, `--pine-600`…), never invent a hex.

| Ramp | Base | Role |
|---|---|---|
| **Pine** | `--pine-600` `#1B5E43` | Primary brand and main actions. Conifer forest, trail signage |
| **Granite** | `--granite-800` `#262E35` | Text and neutrals. Blue-tinted, so it reads colder and more alpine than flat grey |
| **Ember** | `--ember-600` `#B05A17` | Accent and hero CTA. Summit sunrise, trail blaze markers |
| **Sky** | `--sky-600` `#236487` | Links, informational UI, altitude and water data |
| **Clay** | `--clay-500` `#9C7B59` | Supporting earth tone for maps and illustration |

### Contrast

Every action colour is checked against **WCAG AA** (4.5:1 for normal text) with
white text:

| Pair | Ratio |
|---|---|
| white on `--pine-600` | 7.7:1 |
| white on `--sky-600` | 6.5:1 |
| white on `--signal-danger` | 6.5:1 |
| white on `--ember-600` | 4.9:1 |
| `--text` on white | 12.5:1 |
| `--text-muted` on white | 6.9:1 |

Two traps worth knowing:

- **Don't lighten the ember button.** `--ember-500` and anything lighter drops
  below 4.5:1 with white text. For a lighter amber, switch the label to
  `--pine-900`.
- **`--granite-500` is not a text colour.** It lands at 4.42:1 on white, just
  under AA. `--text-muted` points at `--granite-600` for that reason.

### Trail difficulty

| Level | Colour | Marker |
|---|---|---|
| Easy | `--difficulty-easy` (pine) | Circle |
| Moderate | `--difficulty-moderate` (sky) | Square |
| Hard | `--difficulty-hard` (ember) | Diamond |
| Expert | `--difficulty-expert` (granite-900) | Diamond |

Follows the green-circle / blue-square / black-diamond convention hikers
already read instinctively. Signalled on three channels — colour, shape and
text label — so it survives colour-blindness and greyscale printing. **Never
ship the marker without the label.**

## Buttons

Always `.btn` plus exactly one variant.

```html
<button class="btn btn--primary">Start planning</button>
<a class="btn btn--secondary" href="#">View map</a>
```

| Variant | Use for |
|---|---|
| `.btn--primary` | The main action: Save route, Start planning |
| `.btn--accent` | The single hero CTA on a page — **one per view** |
| `.btn--secondary` | Side-by-side alternatives: View map, Download GPX |
| `.btn--ghost` | Low-weight actions inside cards and toolbars |
| `.btn--inverse` | On dark hero sections over summit photography |
| `.btn--danger` | Destructive only: Delete route, Remove from log |

Sizes `.btn--sm` / default / `.btn--lg`. Modifiers `.btn--block` (full width —
the default in mobile forms) and `.btn--icon` (square; **requires an
`aria-label`**). Wrap rows in `.btn-group`.

Default height is 44px to meet the touch-target minimum, since this gets used
on a phone with cold hands.

## Rules

1. No raw hex outside `tokens.css`.
2. One `.btn--accent` per view. Two makes neither feel primary.
3. Never remove the focus ring. `:focus-visible` is set globally in `base.css`
   and only shows for keyboard users.
4. Colour is never the only carrier of meaning — pair it with text or shape.
5. New component → new section in `components.css`, and add it to the style
   guide so the next person can find it.

## Later: dark mode

Tokens are already split into palette and semantic layers for this. A dark
theme means re-pointing the semantic aliases under
`@media (prefers-color-scheme: dark)` — the ramps and every component stay
untouched. Re-check button contrast when doing it.
