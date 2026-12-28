# HextaUI design rules

Token values live in `app/globals.css`. This file says when to use them. `pnpm registry:sync` ships them to customers.

## Rules

1. **Fill, not outline.** A control is a fill, a panel is a quieter fill, the page is plain.
2. **Never a fill, a border and a shadow on one element.**
3. **Shadows only on things that float:** menus, popovers, dialogs, toasts. The one exception is the hard 1px `shadow-raised` under a tray's inner box.
4. **Spacing separates sections.** Lines are for table rows, tree and timeline connectors, and Separator.
5. **One primary button per view.**
6. **If removing it breaks nothing, remove it.**
7. **Neutral by default.** Color is for status, brand and real content.
8. **Quiet scrollbars.** Scrollbars are thin with no track, set once in `app/globals.css`. A one-line strip hides its scrollbar and fades at the edge (`no-scrollbar scroll-fade-x`).

## Tray

An outer fill holds the actions and a raised box inside holds the content. It is how `<Card>` looks by default when it has a `CardContent` and at least one other part. A card with a single part stays flat, and `variant="plain"` turns the tray off.

- Use it when content comes with its own actions, such as a form with Save or a demo with its code.
- Skip it for stat cards, lists, tables, menus and navigation. Without actions the second box is clutter.
- One level only. Never a tray inside a tray.

## Covers

Pages that list articles or comparisons use `CoverCard` in a `CoverGrid`. The image is a soft color haze drawn from the page's own path by `lib/cover-art.ts`, so it is unique and never changes.

- Each palette is one hue at three lightness steps plus one accent within 60° of it. Opposite hues mix to gray.
- Vividness is a share of what the hue can show in sRGB, not one fixed chroma.
- Add the page to `lib/cover-pages.ts`, or the build has no image for it.

## Tokens

- **`control`**: resting fill of inputs, selects, neutral buttons and badges.
  - Avoid on anything that covers content. It is see-through, so text shows behind it. Mix `foreground` into `popover` instead, as Message Scroller's button does.
- **`control-hover`**: hovered or open control.
- **`control-active`**: pressed control.
- **`control-off`**: unchecked checkbox, radio and switch. Stronger than other fills because it is small.
- **`control-muted`**: placeholder and quiet text on a control. `muted-foreground` drops below 4.5:1 there.
- **`control-edge`**: transparent outline that appears when the system asks for more contrast. Every control fill carries it. Set it to `var(--input)` to bring outlines back.
- **`--control-h`**: default control height, 32px with a mouse and 40px on touch. Small is 4px less, large 4px more, both derived from it.
- **`panel`**: cards, alerts, items, accordions and other surfaces in the page. See-through, so a card still shows on a gray panel.
- **`raised`** and **`shadow-raised`**: the inner box of a tray and its hard 1px shadow. Solid, mixed from `card` and `foreground` so it follows custom themes, and lighter than the tray in both.
- **`stage`**: solid gray for demos, code and commands on the site. It isn't shipped to customers.
- **`muted`**: solid gray for anything in a component that must hide what is behind it.
- **`popover`**: floating surfaces.
- **`popover-edge`**: outline of floating surfaces. Very faint in light mode, where the shadow does most of the work, and slightly stronger in dark mode.

## Lines that stay

Table rows, tree and timeline connectors, Separator and Marker, focus and error rings, the ring on a selected radio card, image and color swatch outlines, slider thumbs, the inset sidebar's page edge, the line above the site footer, and the panes inside the theme editor's sample apps, which show the user's own border color.

## Radius

Controls use `rounded-md`, panels `rounded-xl`. A nested corner is the outer radius minus the padding.

## Checks

- `/docs/stress` shows every control state on every surface.
- `lib/design-rules.test.ts` counts edges per folder that do not use `control-edge` or `popover-edge`. Lower a budget when you remove some. Never raise one.
